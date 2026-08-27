require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const os = require('os');

let qrcodeTerminal = null;
try {
  qrcodeTerminal = require('qrcode-terminal');
} catch (e) {}

const neonStore = require('./lib/neon_store');
const { indexPdfPages, getIndexedPages } = require('./lib/pdf_indexer');
const { searchEverything } = require('./lib/search');
const { askAssistant } = require('./lib/ai_assistant');
const { generateWeeklyReport } = require('./lib/report_generator');

const app = express();
const PORT = process.env.PORT || 3100;
const HOST = process.env.HOST || '0.0.0.0';

// Server-Sent Events clients registry for realtime sync
let sseClients = [];

function broadcastEvent(eventType, payload = {}) {
  const data = `data: ${JSON.stringify({ type: eventType, timestamp: new Date().toISOString(), payload })}\n\n`;
  sseClients.forEach(res => res.write(data));
}

function getLanIp() {
  const interfaces = os.networkInterfaces();
  for (const devName in interfaces) {
    const iface = interfaces[devName];
    for (let i = 0; i < iface.length; i++) {
      const alias = iface[i];
      if (alias.family === 'IPv4' && alias.address !== '127.0.0.1' && !alias.internal) {
        return alias.address;
      }
    }
  }
  return '127.0.0.1';
}

app.use(cors());
app.use(express.json());

// Serve static frontend UI, PWA manifest, service worker, and PDF handbook
app.use(express.static(path.join(__dirname, 'public')));

// Boot initialization: ensure Neon tables exist and PDF index loaded
neonStore.initNeonTables().catch(err => console.error('[Server] Neon initialization error:', err));
indexPdfPages();

// -------------------------------------------------------------
// V1 API ROUTER (/api/v1)
// -------------------------------------------------------------
const v1Router = express.Router();

// 1. Health & Status
v1Router.get('/health', async (req, res) => {
  res.json({
    status: 'OK',
    system: 'Al Nawras Steel Project Command Center',
    database: 'Neon PostgreSQL (Primary)',
    version: 'v1',
    port: PORT,
    host: HOST,
    lanIp: getLanIp(),
    timestamp: new Date().toISOString()
  });
});

// 2. Dashboard Metrics
v1Router.get('/dashboard', async (req, res) => {
  try {
    const data = await neonStore.getDashboardData();
    res.json(data);
  } catch (err) {
    console.error('Error fetching dashboard from Neon:', err);
    res.status(500).json({ error: 'Failed to retrieve project metrics' });
  }
});

// 3. Real-Time SSE Stream
v1Router.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  res.write(`data: ${JSON.stringify({ type: 'CONNECTED', database: 'Neon PostgreSQL', timestamp: new Date().toISOString() })}\n\n`);
  sseClients.push(res);

  req.on('close', () => {
    sseClients = sseClients.filter(c => c !== res);
  });
});

// 4. Batch Offline Sync
v1Router.post('/sync/batch', async (req, res) => {
  const { operations } = req.body;
  if (!Array.isArray(operations)) {
    return res.status(400).json({ error: 'Validation Error: operations array is required' });
  }

  let syncCount = 0;
  try {
    for (const op of operations) {
      const { entityType, action, payload } = op;
      if (!payload || !payload.title && !payload.question && !payload.decision && !payload.item) continue;

      if (entityType === 'task' && action === 'create') {
        const id = payload.id || `TSK-${Date.now()}`;
        await neonStore.upsertTask({ id, ...payload });
        syncCount++;
      } else if (entityType === 'doubt' && action === 'create') {
        const id = payload.id || `DBT-${Date.now()}`;
        await neonStore.upsertDoubt({ id, ...payload });
        syncCount++;
      } else if (entityType === 'memory' && action === 'create') {
        const id = payload.id || `MEM-${Date.now()}`;
        await neonStore.upsertMemory({ id, ...payload });
        syncCount++;
      } else if (entityType === 'decision' && action === 'create') {
        const id = payload.id || `DEC-${Date.now()}`;
        await neonStore.upsertDecision({ id, ...payload });
        syncCount++;
      }
    }

    if (syncCount > 0) {
      broadcastEvent('DATA_MUTATED', { syncCount });
    }

    res.json({ success: true, processedCount: syncCount });
  } catch (err) {
    console.error('Batch sync error:', err);
    res.status(500).json({ error: 'Batch synchronization failed' });
  }
});

// 5. Search Everything
v1Router.get('/search', async (req, res) => {
  const queryStr = req.query.q || '';
  const searchResults = await searchEverything(queryStr);
  res.json(searchResults);
});

// 6. AI Assistant & Stuck Mode
v1Router.post('/ai/ask', async (req, res) => {
  const { question, context } = req.body;
  if (!question || typeof question !== 'string') {
    return res.status(400).json({ error: 'Validation Error: question string is required' });
  }
  const response = await askAssistant(question, false, context || {});
  res.json(response);
});

v1Router.post('/ai/stuck', async (req, res) => {
  const { problem, context } = req.body;
  if (!problem || typeof problem !== 'string') {
    return res.status(400).json({ error: 'Validation Error: problem description string is required' });
  }
  const response = await askAssistant(problem, true, context || {});
  res.json(response);
});

// 7. Notifications & Timeline
v1Router.get('/notifications', async (req, res) => {
  try {
    const tasks = await neonStore.getTasks();
    const risks = await neonStore.getRisks();
    const dependencies = await neonStore.getDependencies();
    const doubts = await neonStore.getDoubts();
    const meetings = await neonStore.getMeetings();
    const notifications = [];

    const todayStr = new Date().toISOString().split('T')[0];

    tasks.filter(t => t.status !== 'COMPLETED' && t.dueDate && t.dueDate < todayStr).forEach(t => {
      notifications.push({
        id: `NOTIF-TSK-${t.id}`,
        type: 'OVERDUE_TASK',
        title: `Overdue Task: ${t.title}`,
        message: `Task is past due date (${t.dueDate}). Priority: ${t.priority}`,
        severity: 'HIGH',
        linkTab: 'tasks',
        date: t.dueDate
      });
    });

    risks.filter(r => r.status === 'OPEN' && (r.severity === 'CRITICAL' || r.severity === 'HIGH')).forEach(r => {
      notifications.push({
        id: `NOTIF-RSK-${r.id}`,
        type: 'BLOCKER',
        title: `Critical Blocker: ${r.risk}`,
        message: `Mitigation: ${r.mitigation} (Owner: ${r.owner})`,
        severity: 'CRITICAL',
        linkTab: 'risks',
        date: todayStr
      });
    });

    dependencies.filter(d => d.status === 'REQUESTED' || d.status === 'BLOCKED').forEach(d => {
      notifications.push({
        id: `NOTIF-DEP-${d.id}`,
        type: 'CLIENT_DEPENDENCY',
        title: `Pending Client Item: ${d.item}`,
        message: `Responsible: ${d.responsiblePerson} (Requested: ${d.dateRequested})`,
        severity: 'MEDIUM',
        linkTab: 'dependencies',
        date: d.dateRequested
      });
    });

    doubts.filter(d => d.status === 'OPEN').forEach(d => {
      notifications.push({
        id: `NOTIF-DBT-${d.id}`,
        type: 'OPEN_DOUBT',
        title: `Open Doubt: ${d.question}`,
        message: d.context || 'Awaiting investigation.',
        severity: 'MEDIUM',
        linkTab: 'doubts',
        date: d.createdDate
      });
    });

    meetings.filter(m => m.status === 'UPCOMING').forEach(m => {
      notifications.push({
        id: `NOTIF-MTG-${m.id}`,
        type: 'UPCOMING_MEETING',
        title: `Upcoming Meeting: ${m.title}`,
        message: `${m.date} at ${m.time}`,
        severity: 'LOW',
        linkTab: 'meetings',
        date: m.date
      });
    });

    res.json({ count: notifications.length, notifications });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

v1Router.get('/timeline', async (req, res) => {
  try {
    const decisions = await neonStore.getDecisions();
    const tasks = await neonStore.getTasks();
    const doubts = await neonStore.getDoubts();
    const memories = await neonStore.getMemories();
    const timeline = [];

    (decisions || []).forEach(dec => {
      timeline.push({
        id: dec.id,
        date: dec.date,
        type: 'DECISION',
        title: dec.decision,
        detail: `Approved by: ${dec.approvedBy} • Impact: ${dec.impact}`,
        pdfPage: dec.pdfPage || null
      });
    });

    (tasks || []).forEach(t => {
      timeline.push({
        id: t.id,
        date: t.dueDate,
        type: 'TASK',
        title: `Task (${t.status}): ${t.title}`,
        detail: t.description,
        pdfPage: null
      });
    });

    (doubts || []).forEach(d => {
      if (d.resolvedDate) {
        timeline.push({
          id: d.id,
          date: d.resolvedDate.split('T')[0],
          type: 'SOLUTION',
          title: `Solved Doubt: ${d.question}`,
          detail: d.finalSolution || d.answer,
          pdfPage: d.pdfPage || null
        });
      }
    });

    (memories || []).forEach(m => {
      timeline.push({
        id: m.id,
        date: m.createdDate ? m.createdDate.split('T')[0] : '2026-08-28',
        type: 'MEMORY',
        title: `Project Memory: ${m.title}`,
        detail: m.content,
        pdfPage: m.pdfPage || null
      });
    });

    timeline.sort((a, b) => new Date(b.date) - new Date(a.date));
    res.json(timeline);
  } catch (err) {
    res.status(500).json({ error: 'Failed to build project timeline' });
  }
});

// 8. CRUD ENTITY ENDPOINTS
// TASKS
v1Router.get('/tasks', async (req, res) => {
  const tasks = await neonStore.getTasks();
  res.json(tasks);
});

v1Router.post('/tasks', async (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'Validation Error: title is required' });
  }
  const existingTasks = await neonStore.getTasks();
  const newTask = {
    id: req.body.id || `TSK-${String(existingTasks.length + 1).padStart(3, '0')}`,
    status: 'TODO',
    priority: 'MEDIUM',
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    category: 'General',
    ...req.body
  };
  const created = await neonStore.upsertTask(newTask);
  broadcastEvent('TASK_CREATED', created);
  res.status(201).json(created);
});

v1Router.patch('/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const existingTasks = await neonStore.getTasks();
  const found = existingTasks.find(t => t.id === id);
  if (!found) return res.status(404).json({ error: `Task ${id} not found` });

  const updated = await neonStore.upsertTask({ ...found, ...req.body, id });
  broadcastEvent('TASK_UPDATED', updated);
  res.json(updated);
});

v1Router.put('/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const existingTasks = await neonStore.getTasks();
  const found = existingTasks.find(t => t.id === id);
  if (!found) return res.status(404).json({ error: `Task ${id} not found` });

  const updated = await neonStore.upsertTask({ ...found, ...req.body, id });
  broadcastEvent('TASK_UPDATED', updated);
  res.json(updated);
});

v1Router.delete('/tasks/:id', async (req, res) => {
  await neonStore.deleteTask(req.params.id);
  broadcastEvent('TASK_DELETED', { id: req.params.id });
  res.json({ success: true, message: `Task ${req.params.id} deleted` });
});

// MEMORIES
v1Router.get('/memories', async (req, res) => {
  const memories = await neonStore.getMemories();
  res.json(memories);
});

v1Router.post('/memories', async (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'Validation Error: title is required' });
  }
  const existing = await neonStore.getMemories();
  const newMem = {
    id: req.body.id || `MEM-${String(existing.length + 1).padStart(3, '0')}`,
    verificationStatus: 'INTERNALLY_VERIFIED',
    clientConfirmed: false,
    tags: [],
    ...req.body
  };
  const created = await neonStore.upsertMemory(newMem);
  broadcastEvent('MEMORY_CREATED', created);
  res.status(201).json(created);
});

// DOUBTS
v1Router.get('/doubts', async (req, res) => {
  const doubts = await neonStore.getDoubts();
  res.json(doubts);
});

v1Router.post('/doubts', async (req, res) => {
  const { question } = req.body;
  if (!question || typeof question !== 'string') {
    return res.status(400).json({ error: 'Validation Error: question is required' });
  }
  const existing = await neonStore.getDoubts();
  const newDoubt = {
    id: req.body.id || `DBT-${String(existing.length + 1).padStart(3, '0')}`,
    status: 'OPEN',
    priority: 'MEDIUM',
    ...req.body
  };
  const created = await neonStore.upsertDoubt(newDoubt);
  broadcastEvent('DOUBT_CREATED', created);
  res.status(201).json(created);
});

v1Router.patch('/doubts/:id', async (req, res) => {
  const { id } = req.params;
  const existing = await neonStore.getDoubts();
  const found = existing.find(d => d.id === id);
  if (!found) return res.status(404).json({ error: `Doubt ${id} not found` });

  const updated = await neonStore.upsertDoubt({ ...found, ...req.body, id });
  broadcastEvent('DOUBT_UPDATED', updated);
  res.json(updated);
});

// MEETINGS
v1Router.get('/meetings', async (req, res) => {
  const meetings = await neonStore.getMeetings();
  res.json(meetings);
});

v1Router.post('/meetings', async (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'Validation Error: title is required' });
  }
  const existing = await neonStore.getMeetings();
  const newMtg = {
    id: req.body.id || `MTG-${String(existing.length + 1).padStart(3, '0')}`,
    status: 'UPCOMING',
    ...req.body
  };
  const created = await neonStore.upsertMeeting(newMtg);
  broadcastEvent('MEETING_CREATED', created);
  res.status(201).json(created);
});

// DECISIONS
v1Router.get('/decisions', async (req, res) => {
  const decisions = await neonStore.getDecisions();
  res.json(decisions);
});

v1Router.post('/decisions', async (req, res) => {
  const { decision } = req.body;
  if (!decision || typeof decision !== 'string') {
    return res.status(400).json({ error: 'Validation Error: decision is required' });
  }
  const existing = await neonStore.getDecisions();
  const newDec = {
    id: req.body.id || `DEC-${String(existing.length + 1).padStart(3, '0')}`,
    date: new Date().toISOString().split('T')[0],
    approvedBy: 'Client',
    ...req.body
  };
  const created = await neonStore.upsertDecision(newDec);
  broadcastEvent('DECISION_CREATED', created);
  res.status(201).json(created);
});

// RISKS & DEPENDENCIES
v1Router.get('/risks', async (req, res) => {
  res.json(await neonStore.getRisks());
});

v1Router.post('/risks', async (req, res) => {
  const existing = await neonStore.getRisks();
  const newRisk = {
    id: req.body.id || `RSK-${String(existing.length + 1).padStart(3, '0')}`,
    status: 'OPEN',
    severity: 'MEDIUM',
    ...req.body
  };
  const created = await neonStore.upsertRisk(newRisk);
  broadcastEvent('RISK_CREATED', created);
  res.status(201).json(created);
});

v1Router.get('/dependencies', async (req, res) => {
  res.json(await neonStore.getDependencies());
});

v1Router.post('/dependencies', async (req, res) => {
  const existing = await neonStore.getDependencies();
  const newDep = {
    id: req.body.id || `DEP-${String(existing.length + 1).padStart(3, '0')}`,
    status: 'REQUESTED',
    dateRequested: new Date().toISOString().split('T')[0],
    ...req.body
  };
  const created = await neonStore.upsertDependency(newDep);
  broadcastEvent('DEPENDENCY_CREATED', created);
  res.status(201).json(created);
});

v1Router.get('/content', async (req, res) => {
  res.json(await neonStore.getContentItems());
});

v1Router.get('/seo', async (req, res) => {
  res.json(await neonStore.getSeoItems());
});

v1Router.get('/reports', async (req, res) => {
  res.json(await neonStore.getReports());
});

v1Router.post('/reports/generate', async (req, res) => {
  const reports = await neonStore.getReports();
  const weekNum = req.body.weekNumber || reports.length + 1;
  const result = generateWeeklyReport(weekNum);
  await neonStore.upsertReport({ id: `REP-00${weekNum}`, weekNumber: weekNum, ...result });
  broadcastEvent('REPORT_GENERATED', result);
  res.json(result);
});

// MOUNT V1 ROUTER & BACKWARD-COMPATIBLE ALIASES
app.use('/api/v1', v1Router);
app.use('/api', v1Router); // Alias /api directly to /api/v1 for existing web UI calls

// Serve PDF handbook pages
app.get('/api/v1/handbook/pages', (req, res) => res.json(getIndexedPages()));
app.get('/api/v1/handbook/page/:num', (req, res) => {
  const num = Number(req.params.num);
  const found = getIndexedPages().find(p => p.page === num);
  if (!found) return res.status(404).json({ error: `Page ${num} not found` });
  res.json(found);
});

// Single Page Application Fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// -------------------------------------------------------------
// SERVER STARTUP & TERMINAL DASHBOARD
// -------------------------------------------------------------
app.listen(PORT, HOST, () => {
  const lanIp = getLanIp();
  const lanUrl = `http://${lanIp}:${PORT}`;
  const localUrl = `http://localhost:${PORT}`;

  console.log(`\n=============================================================`);
  console.log(` AL NAWRAS STEEL PROJECT COMMAND CENTER & AI ASSISTANT RUNNING`);
  console.log(`=============================================================`);
  console.log(` 🟢 Server Status    : ONLINE`);
  console.log(` 🐘 Database Engine  : NEON POSTGRESQL (Single Source of Truth)`);
  console.log(` 💻 Desktop Local    : ${localUrl}`);
  console.log(` 📱 Phone on Wi-Fi   : ${lanUrl}`);
  console.log(` ⚡ API Versioning   : /api/v1/*`);
  console.log(` 📂 Port             : ${PORT}`);
  console.log(` 📚 Handbook RAG     : INDEXED (18 Pages Loaded)`);
  console.log(` 🔄 Real-Time SSE    : ACTIVE (/api/v1/events)`);
  console.log(`=============================================================`);

  if (qrcodeTerminal) {
    console.log(`\n 📱 SCAN THIS QR CODE ON YOUR PHONE CAMERA TO CONNECT:\n`);
    qrcodeTerminal.generate(`${lanUrl}`, { small: true });
  } else {
    console.log(` 📱 Open ${lanUrl} in your phone browser to connect.`);
  }

  console.log(`=============================================================\n`);
});

module.exports = app;
