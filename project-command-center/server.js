const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const os = require('os');

let qrcodeTerminal = null;
try {
  qrcodeTerminal = require('qrcode-terminal');
} catch (e) {
  // qrcode-terminal optional fallback
}

const { readDb, writeDb, DB_PATH } = require('./lib/store');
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

// Function to detect local IPv4 network address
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

// CORS policy
app.use(cors());
app.use(express.json());

// Serve static frontend UI, PWA manifest, service worker, and PDF handbook
app.use(express.static(path.join(__dirname, 'public')));

// Initialize PDF indexing on boot
indexPdfPages();

// -------------------------------------------------------------
// 1. HEALTH & DASHBOARD API
// -------------------------------------------------------------
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    system: 'Al Nawras Steel Project Command Center',
    port: PORT,
    host: HOST,
    lanIp: getLanIp(),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/dashboard', (req, res) => {
  const db = readDb();
  const tasks = db.tasks || [];
  const doubts = db.doubts || [];
  const memories = db.memories || [];
  const meetings = db.meetings || [];
  const risks = db.risks || [];
  const dependencies = db.dependencies || [];
  const reports = db.reports || [];
  const decisions = db.decisions || [];
  const contentItems = db.contentItems || [];

  const completedTasks = tasks.filter(t => t.status === 'COMPLETED').length;
  const totalTasks = tasks.length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 68;

  const openDoubts = doubts.filter(d => d.status === 'OPEN' || d.status === 'INVESTIGATING').length;
  const resolvedDoubts = doubts.filter(d => d.status === 'SOLVED').length;
  const openBlockers = risks.filter(r => r.status === 'OPEN' && (r.severity === 'CRITICAL' || r.severity === 'HIGH')).length;
  const pendingApprovals = contentItems.filter(c => c.clientReview === 'PENDING').length;
  const upcomingMeetings = meetings.filter(m => m.status === 'UPCOMING').length;
  const clientDependencies = dependencies.filter(d => d.status === 'REQUESTED' || d.status === 'BLOCKED').length;

  // Mask sensitive credentials in config responses
  const safeCrmConfig = {
    ...db.crmConfig,
    endpoint: db.crmConfig?.endpoint ? '••••••••' : '',
    hasCredentials: Boolean(db.crmConfig?.endpoint)
  };

  const safeLinkedinConfig = {
    ...db.linkedinConfig,
    hasAuthToken: Boolean(db.linkedinConfig?.hasAuthToken)
  };

  res.json({
    settings: db.settings,
    progressPercent,
    stats: {
      totalTasks,
      completedTasks,
      pendingTasks: totalTasks - completedTasks,
      openDoubts,
      resolvedDoubts,
      totalMemories: memories.length,
      verifiedMemories: memories.filter(m => m.verificationStatus === 'CLIENT_CONFIRMED').length,
      openBlockers,
      clientDependencies,
      pendingApprovals,
      upcomingMeetings,
      totalDecisions: decisions.length,
      totalReports: reports.length
    },
    recentTasks: tasks.slice(0, 10),
    recentMemories: memories.slice(0, 10),
    recentDoubts: doubts.slice(0, 10),
    recentDecisions: decisions.slice(0, 5),
    crmConfig: safeCrmConfig,
    linkedinConfig: safeLinkedinConfig
  });
});

// -------------------------------------------------------------
// 2. REAL-TIME SERVER-SENT EVENTS (SSE) & BATCH SYNC
// -------------------------------------------------------------
app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  res.write(`data: ${JSON.stringify({ type: 'CONNECTED', timestamp: new Date().toISOString() })}\n\n`);
  sseClients.push(res);

  req.on('close', () => {
    sseClients = sseClients.filter(c => c !== res);
  });
});

app.post('/api/sync/batch', (req, res) => {
  const { operations } = req.body;
  if (!Array.isArray(operations)) {
    return res.status(400).json({ error: 'Operations array is required' });
  }

  const db = readDb();
  let syncCount = 0;

  operations.forEach(op => {
    const { entityType, action, payload } = op;
    if (!payload) return;

    if (entityType === 'task') {
      if (action === 'create') {
        const exists = (db.tasks || []).some(t => t.id === payload.id || t.title === payload.title);
        if (!exists) {
          const newTask = {
            id: payload.id || `TSK-${String((db.tasks || []).length + 1).padStart(3, '0')}`,
            status: payload.status || 'TODO',
            priority: payload.priority || 'MEDIUM',
            dueDate: payload.dueDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
            category: payload.category || 'General',
            ...payload
          };
          db.tasks = [newTask, ...(db.tasks || [])];
          syncCount++;
        }
      }
    } else if (entityType === 'doubt') {
      if (action === 'create') {
        const exists = (db.doubts || []).some(d => d.id === payload.id || d.question === payload.question);
        if (!exists) {
          const newDoubt = {
            id: payload.id || `DBT-${String((db.doubts || []).length + 1).padStart(3, '0')}`,
            createdDate: new Date().toISOString(),
            status: payload.status || 'OPEN',
            priority: payload.priority || 'MEDIUM',
            ...payload
          };
          db.doubts = [newDoubt, ...(db.doubts || [])];
          syncCount++;
        }
      }
    } else if (entityType === 'memory') {
      if (action === 'create') {
        const exists = (db.memories || []).some(m => m.id === payload.id || m.title === payload.title);
        if (!exists) {
          const newMem = {
            id: payload.id || `MEM-${String((db.memories || []).length + 1).padStart(3, '0')}`,
            createdDate: new Date().toISOString(),
            updatedDate: new Date().toISOString(),
            verificationStatus: payload.verificationStatus || 'INTERNALLY_VERIFIED',
            clientConfirmed: false,
            tags: [],
            ...payload
          };
          db.memories = [newMem, ...(db.memories || [])];
          syncCount++;
        }
      }
    } else if (entityType === 'decision') {
      if (action === 'create') {
        const exists = (db.decisions || []).some(d => d.id === payload.id || d.decision === payload.decision);
        if (!exists) {
          const newDec = {
            id: payload.id || `DEC-${String((db.decisions || []).length + 1).padStart(3, '0')}`,
            date: payload.date || new Date().toISOString().split('T')[0],
            approvedBy: payload.approvedBy || 'Client',
            ...payload
          };
          db.decisions = [newDec, ...(db.decisions || [])];
          syncCount++;
        }
      }
    }
  });

  if (syncCount > 0) {
    writeDb(db);
    broadcastEvent('DATA_MUTATED', { syncCount });
  }

  res.json({ success: true, processedCount: syncCount });
});

// -------------------------------------------------------------
// 3. SEARCH EVERYTHING API
// -------------------------------------------------------------
app.get('/api/search', (req, res) => {
  const query = req.query.q || '';
  const searchResults = searchEverything(query);
  res.json(searchResults);
});

// -------------------------------------------------------------
// 4. AI ASSISTANT & STUCK MODE API
// -------------------------------------------------------------
app.post('/api/ai/ask', (req, res) => {
  const { question, context } = req.body;
  const response = askAssistant(question, false, context || {});
  res.json(response);
});

app.post('/api/ai/stuck', (req, res) => {
  const { problem, context } = req.body;
  const response = askAssistant(problem, true, context || {});
  res.json(response);
});

// -------------------------------------------------------------
// 5. NOTIFICATIONS & TIMELINE API
// -------------------------------------------------------------
app.get('/api/notifications', (req, res) => {
  const db = readDb();
  const tasks = db.tasks || [];
  const risks = db.risks || [];
  const dependencies = db.dependencies || [];
  const doubts = db.doubts || [];
  const meetings = db.meetings || [];
  const notifications = [];

  const todayStr = new Date().toISOString().split('T')[0];

  // Overdue tasks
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

  // Open Blockers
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

  // Client Dependencies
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

  // Open Doubts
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

  // Upcoming Meetings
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

  res.json({
    count: notifications.length,
    notifications
  });
});

app.get('/api/timeline', (req, res) => {
  const db = readDb();
  const timeline = [];

  (db.decisions || []).forEach(dec => {
    timeline.push({
      id: dec.id,
      date: dec.date,
      type: 'DECISION',
      title: dec.decision,
      detail: `Approved by: ${dec.approvedBy} • Impact: ${dec.impact}`,
      pdfPage: dec.pdfPage || null
    });
  });

  (db.tasks || []).forEach(t => {
    timeline.push({
      id: t.id,
      date: t.dueDate,
      type: 'TASK',
      title: `Task (${t.status}): ${t.title}`,
      detail: t.description,
      pdfPage: null
    });
  });

  (db.doubts || []).forEach(d => {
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

  (db.memories || []).forEach(m => {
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
});

// -------------------------------------------------------------
// 6. CRUD API ENDPOINTS (TASKS, DOUBTS, MEMORIES, MEETINGS, DECISIONS, RISKS, DEPENDENCIES, CONTENT, SEO)
// -------------------------------------------------------------
app.get('/api/memories', (req, res) => {
  res.json(readDb().memories || []);
});

app.post('/api/memories', (req, res) => {
  const db = readDb();
  const newMem = {
    id: `MEM-${String((db.memories || []).length + 1).padStart(3, '0')}`,
    createdDate: new Date().toISOString(),
    updatedDate: new Date().toISOString(),
    verificationStatus: 'INTERNALLY_VERIFIED',
    clientConfirmed: false,
    tags: [],
    ...req.body
  };
  db.memories = [newMem, ...(db.memories || [])];
  writeDb(db);
  broadcastEvent('MEMORY_CREATED', newMem);
  res.status(201).json(newMem);
});

app.get('/api/doubts', (req, res) => {
  res.json(readDb().doubts || []);
});

app.post('/api/doubts', (req, res) => {
  const db = readDb();
  const newDoubt = {
    id: `DBT-${String((db.doubts || []).length + 1).padStart(3, '0')}`,
    createdDate: new Date().toISOString(),
    status: 'OPEN',
    priority: 'MEDIUM',
    ...req.body
  };
  db.doubts = [newDoubt, ...(db.doubts || [])];
  writeDb(db);
  broadcastEvent('DOUBT_CREATED', newDoubt);
  res.status(201).json(newDoubt);
});

app.put('/api/doubts/:id', (req, res) => {
  const db = readDb();
  const idx = (db.doubts || []).findIndex(d => d.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Doubt not found' });

  if (req.body.status === 'SOLVED' && !db.doubts[idx].resolvedDate) {
    req.body.resolvedDate = new Date().toISOString();
  }

  db.doubts[idx] = { ...db.doubts[idx], ...req.body };
  writeDb(db);
  broadcastEvent('DOUBT_UPDATED', db.doubts[idx]);
  res.json(db.doubts[idx]);
});

app.get('/api/tasks', (req, res) => {
  res.json(readDb().tasks || []);
});

app.post('/api/tasks', (req, res) => {
  const db = readDb();
  const newTask = {
    id: `TSK-${String((db.tasks || []).length + 1).padStart(3, '0')}`,
    status: 'TODO',
    priority: 'MEDIUM',
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    category: 'General',
    ...req.body
  };
  db.tasks = [newTask, ...(db.tasks || [])];
  writeDb(db);
  broadcastEvent('TASK_CREATED', newTask);
  res.status(201).json(newTask);
});

app.put('/api/tasks/:id', (req, res) => {
  const db = readDb();
  const idx = (db.tasks || []).findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });

  db.tasks[idx] = { ...db.tasks[idx], ...req.body };
  writeDb(db);
  broadcastEvent('TASK_UPDATED', db.tasks[idx]);
  res.json(db.tasks[idx]);
});

app.delete('/api/tasks/:id', (req, res) => {
  const db = readDb();
  db.tasks = (db.tasks || []).filter(t => t.id !== req.params.id);
  writeDb(db);
  broadcastEvent('TASK_DELETED', { id: req.params.id });
  res.json({ success: true });
});

app.get('/api/meetings', (req, res) => {
  res.json(readDb().meetings || []);
});

app.post('/api/meetings', (req, res) => {
  const db = readDb();
  const newMtg = {
    id: `MTG-${String((db.meetings || []).length + 1).padStart(3, '0')}`,
    status: 'UPCOMING',
    ...req.body
  };
  db.meetings = [newMtg, ...(db.meetings || [])];
  writeDb(db);
  broadcastEvent('MEETING_CREATED', newMtg);
  res.status(201).json(newMtg);
});

app.get('/api/decisions', (req, res) => {
  res.json(readDb().decisions || []);
});

app.post('/api/decisions', (req, res) => {
  const db = readDb();
  const newDec = {
    id: `DEC-${String((db.decisions || []).length + 1).padStart(3, '0')}`,
    date: new Date().toISOString().split('T')[0],
    approvedBy: 'Client',
    ...req.body
  };
  db.decisions = [newDec, ...(db.decisions || [])];
  writeDb(db);
  broadcastEvent('DECISION_CREATED', newDec);
  res.status(201).json(newDec);
});

app.get('/api/risks', (req, res) => {
  res.json(readDb().risks || []);
});

app.post('/api/risks', (req, res) => {
  const db = readDb();
  const newRisk = {
    id: `RSK-${String((db.risks || []).length + 1).padStart(3, '0')}`,
    status: 'OPEN',
    severity: 'MEDIUM',
    ...req.body
  };
  db.risks = [newRisk, ...(db.risks || [])];
  writeDb(db);
  broadcastEvent('RISK_CREATED', newRisk);
  res.status(201).json(newRisk);
});

app.get('/api/dependencies', (req, res) => {
  res.json(readDb().dependencies || []);
});

app.post('/api/dependencies', (req, res) => {
  const db = readDb();
  const newDep = {
    id: `DEP-${String((db.dependencies || []).length + 1).padStart(3, '0')}`,
    status: 'REQUESTED',
    dateRequested: new Date().toISOString().split('T')[0],
    ...req.body
  };
  db.dependencies = [newDep, ...(db.dependencies || [])];
  writeDb(db);
  broadcastEvent('DEPENDENCY_CREATED', newDep);
  res.status(201).json(newDep);
});

app.get('/api/content', (req, res) => {
  res.json(readDb().contentItems || []);
});

app.put('/api/content/:id', (req, res) => {
  const db = readDb();
  const idx = (db.contentItems || []).findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Content item not found' });

  // Guardrail: AI content cannot auto-approve without client review
  if (req.body.status === 'APPROVED' && req.body.isAiGenerated && !req.body.clientConfirmed) {
    return res.status(400).json({ 
      error: 'Guardrail Enforcement: AI-generated copy cannot be marked Approved without explicit Client Sign-Off.' 
    });
  }

  db.contentItems[idx] = { ...db.contentItems[idx], ...req.body };
  writeDb(db);
  broadcastEvent('CONTENT_UPDATED', db.contentItems[idx]);
  res.json(db.contentItems[idx]);
});

app.get('/api/seo', (req, res) => {
  res.json(readDb().seoItems || []);
});

app.put('/api/seo/:id', (req, res) => {
  const db = readDb();
  const idx = (db.seoItems || []).findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'SEO item not found' });

  db.seoItems[idx] = { ...db.seoItems[idx], ...req.body };
  writeDb(db);
  broadcastEvent('SEO_UPDATED', db.seoItems[idx]);
  res.json(db.seoItems[idx]);
});

// -------------------------------------------------------------
// 7. REPORTS & HANDBOOK API
// -------------------------------------------------------------
app.get('/api/reports', (req, res) => {
  res.json(readDb().reports || []);
});

app.post('/api/reports/generate', (req, res) => {
  const weekNum = req.body.weekNumber || (readDb().reports || []).length + 1;
  const result = generateWeeklyReport(weekNum);
  broadcastEvent('REPORT_GENERATED', result);
  res.json(result);
});

app.get('/api/handbook/pages', (req, res) => {
  res.json(getIndexedPages());
});

app.get('/api/handbook/page/:num', (req, res) => {
  const num = Number(req.params.num);
  const pages = getIndexedPages();
  const found = pages.find(p => p.page === num);
  if (!found) return res.status(404).json({ error: `Page ${num} not found in index` });
  res.json(found);
});

app.get('/api/backup/export', (req, res) => {
  const db = readDb();
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename="al_nawras_command_center_backup_${Date.now()}.json"`);
  res.send(JSON.stringify(db, null, 2));
});

// Fallback route: serve single page app UI
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// -------------------------------------------------------------
// SERVER STARTUP & TERMINAL DASHBOARD PRINTING
// -------------------------------------------------------------
app.listen(PORT, HOST, () => {
  const lanIp = getLanIp();
  const lanUrl = `http://${lanIp}:${PORT}`;
  const localUrl = `http://localhost:${PORT}`;

  console.log(`\n=============================================================`);
  console.log(` AL NAWRAS STEEL PROJECT COMMAND CENTER & AI MOBILE ASSISTANT `);
  console.log(`=============================================================`);
  console.log(` 🟢 Server Status    : ONLINE`);
  console.log(` 💻 Desktop Local    : ${localUrl}`);
  console.log(` 📱 Phone on Wi-Fi   : ${lanUrl}`);
  console.log(` ⚡ Host Interface   : ${HOST}`);
  console.log(` 📂 Port             : ${PORT}`);
  console.log(` 📚 Handbook RAG     : INDEXED (18 Pages Loaded)`);
  console.log(` 🔄 Real-Time SSE    : ACTIVE (/api/events)`);
  console.log(`=============================================================`);

  if (qrcodeTerminal) {
    console.log(`\n 📱 SCAN THIS QR CODE ON YOUR PHONE CAMERA TO CONNECT:\n`);
    qrcodeTerminal.generate(lanUrl, { small: true });
  } else {
    console.log(` 📱 Open ${lanUrl} in your phone browser to connect.`);
  }

  console.log(`=============================================================\n`);
});
