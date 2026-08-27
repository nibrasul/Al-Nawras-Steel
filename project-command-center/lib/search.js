const {
  getMemories,
  getDoubts,
  getDecisions,
  getTasks,
  getMeetings,
  getRisks
} = require('./neon_store');
const { getIndexedPages } = require('./pdf_indexer');

async function searchEverythingAsync(query) {
  if (!query || typeof query !== 'string' || query.trim() === '') {
    return { query: '', results: [] };
  }

  const q = query.toLowerCase().trim();
  const memories = await getMemories();
  const doubts = await getDoubts();
  const decisions = await getDecisions();
  const tasks = await getTasks();
  const meetings = await getMeetings();
  const risks = await getRisks();
  const handbookPages = getIndexedPages();
  const results = [];

  const matches = (text) => text && typeof text === 'string' && text.toLowerCase().includes(q);

  // 1. Search Memories
  (memories || []).forEach(m => {
    if (matches(m.title) || matches(m.content) || matches(m.problem) || matches(m.solution) || (m.tags && m.tags.some(t => matches(t)))) {
      results.push({
        id: m.id,
        type: 'PROJECT_MEMORY',
        badge: 'Project Memory',
        title: m.title,
        snippet: m.solution || m.content,
        source: m.source || 'Project Memory',
        page: m.pdfPage || null,
        status: m.verificationStatus || 'CLIENT_CONFIRMED',
        item: m
      });
    }
  });

  // 2. Search Doubts
  (doubts || []).forEach(d => {
    if (matches(d.question) || matches(d.answer) || matches(d.problem) || matches(d.finalSolution) || matches(d.context)) {
      results.push({
        id: d.id,
        type: 'DOUBT_SOLUTION',
        badge: 'Doubt & Solution',
        title: d.question,
        snippet: d.finalSolution || d.answer,
        source: d.source || 'Developer Doubts',
        page: d.pdfPage || null,
        status: d.status,
        item: d
      });
    }
  });

  // 3. Search Decisions
  (decisions || []).forEach(dec => {
    if (matches(dec.decision) || matches(dec.reason) || matches(dec.impact)) {
      results.push({
        id: dec.id,
        type: 'DECISION',
        badge: 'Decision Log',
        title: dec.decision,
        snippet: `Approved by: ${dec.approvedBy || 'Client'} • Impact: ${dec.impact}`,
        source: `Decision (${dec.date})`,
        page: dec.pdfPage || null,
        status: 'CONFIRMED',
        item: dec
      });
    }
  });

  // 4. Search Tasks
  (tasks || []).forEach(t => {
    if (matches(t.title) || matches(t.description) || matches(t.notes) || matches(t.category)) {
      results.push({
        id: t.id,
        type: 'TASK',
        badge: 'Task',
        title: t.title,
        snippet: t.description,
        source: `Due ${t.dueDate} (${t.priority})`,
        page: null,
        status: t.status,
        item: t
      });
    }
  });

  // 5. Search Meetings
  (meetings || []).forEach(mtg => {
    if (matches(mtg.title) || matches(mtg.discussion) || matches(mtg.decisions) || matches(mtg.actionItems)) {
      results.push({
        id: mtg.id,
        type: 'MEETING',
        badge: 'Meeting Note',
        title: `${mtg.title} (${mtg.date})`,
        snippet: mtg.decisions || mtg.discussion || mtg.agenda,
        source: 'Meeting Minutes',
        page: null,
        status: mtg.status,
        item: mtg
      });
    }
  });

  // 6. Search Risks
  (risks || []).forEach(r => {
    if (matches(r.risk) || matches(r.mitigation) || matches(r.owner)) {
      results.push({
        id: r.id,
        type: 'RISK',
        badge: 'Risk & Blocker',
        title: r.risk,
        snippet: `Mitigation: ${r.mitigation} (Owner: ${r.owner})`,
        source: `Severity: ${r.severity}`,
        page: null,
        status: r.status,
        item: r
      });
    }
  });

  // 7. Search Handbook PDF Pages
  (handbookPages || []).forEach(p => {
    if (matches(p.section) || matches(p.content)) {
      results.push({
        id: `PDF-P${p.page}`,
        type: 'HANDBOOK_PAGE',
        badge: 'Handbook PDF',
        title: `Page ${p.page} — ${p.section}`,
        snippet: p.content.length > 200 ? p.content.substring(0, 200) + '...' : p.content,
        source: 'Al Nawras Technical Execution Handbook',
        page: p.page,
        status: 'VERIFIED',
        item: p
      });
    }
  });

  return {
    query: q,
    count: results.length,
    results
  };
}

module.exports = {
  searchEverything: searchEverythingAsync
};
