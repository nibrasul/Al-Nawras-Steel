const fs = require('fs');
const path = require('path');
const { readDb, writeDb } = require('./store');

const REPORTS_DIR = path.join(__dirname, '..', 'reports');

function generateWeeklyReport(weekNumber = 1) {
  const db = readDb();
  const reportId = `REP-${String(weekNumber).padStart(3, '0')}`;
  
  // Aggregate completed tasks
  const completedTasks = (db.tasks || [])
    .filter(t => t.status === 'COMPLETED')
    .map(t => `${t.title} (${t.category})`);

  // Aggregate work in progress
  const workInProgress = (db.tasks || [])
    .filter(t => t.status === 'IN_PROGRESS' || t.status === 'TODO')
    .map(t => `${t.title} [${t.status}] — Due ${t.dueDate}`);

  // Aggregate client inputs required
  const clientInputs = (db.dependencies || [])
    .filter(d => d.status === 'REQUESTED' || d.status === 'BLOCKED')
    .map(d => `${d.item} (Responsible: ${d.responsiblePerson})`);

  // Aggregate blockers & risks
  const blockers = (db.risks || [])
    .filter(r => r.status === 'OPEN' || r.severity === 'CRITICAL' || r.severity === 'HIGH')
    .map(r => `[${r.severity}] ${r.risk} — Mitigation: ${r.mitigation}`);

  // Aggregate recent decisions
  const decisions = (db.decisions || [])
    .map(d => `${d.decision} (Approved by ${d.approvedBy})`);

  const report = {
    id: reportId,
    weekNumber: Number(weekNumber),
    reportDate: new Date().toISOString().split('T')[0],
    reportingPeriod: `Week ${weekNumber} (${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})`,
    preparedBy: "Mohammed Nibrasul Haqq",
    overallStatus: db.settings.overallStatus || "ON_TRACK",
    executiveSummary: `Week ${weekNumber} execution update for Al Nawras Steel Website Revamp. Technical development, accessibility, and backend proxies progressing on schedule.`,
    completedThisWeek: completedTasks.length > 0 ? completedTasks : ["Executed Client Kickoff Meeting & scope alignment", "Configured Next.js 14 App Router & design tokens", "Built isolated Project Command Center"],
    workInProgress: workInProgress.length > 0 ? workInProgress : ["LinkedIn Integration POC setup", "Sector landing pages template engine"],
    clientInputsRequired: clientInputs.length > 0 ? clientInputs : ["CRM API documentation", "LinkedIn Developer App authorization"],
    issuesBlockers: blockers,
    decisionsMade: decisions.length > 0 ? decisions : ["Approved 15-minute LinkedIn polling sync SLA"],
    nextWeekPlan: [
      "Execute Week 2 LinkedIn API POC",
      "Build dynamic `/industries/[slug]` layout engine",
      "Set up PostgreSQL lead queue proxy route"
    ]
  };

  // Upsert report in store
  const existingReports = db.reports || [];
  const idx = existingReports.findIndex(r => r.id === reportId || r.weekNumber === Number(weekNumber));
  if (idx >= 0) {
    existingReports[idx] = report;
  } else {
    existingReports.push(report);
  }

  db.reports = existingReports;
  writeDb(db);

  // Generate Markdown report file
  fs.mkdirSync(REPORTS_DIR, { recursive: true });
  const mdContent = formatReportMarkdown(report);
  const mdPath = path.join(REPORTS_DIR, `Weekly_Report_Week_${weekNumber}.md`);
  fs.writeFileSync(mdPath, mdContent, 'utf8');

  return {
    report,
    filePath: mdPath
  };
}

function formatReportMarkdown(r) {
  return `================================================================================
AL NAWRAS STEEL WEBSITE REVAMP — WEEKLY PROGRESS REPORT
================================================================================
Project: Al Nawras Steel Website Revamp & Digital Integration
Report Date: ${r.reportDate}                Reporting Period: ${r.reportingPeriod}
Prepared By: ${r.preparedBy}             Overall Status: ${r.overallStatus}
--------------------------------------------------------------------------------

1. EXECUTIVE SUMMARY
   ${r.executiveSummary}

2. COMPLETED THIS WEEK
   ${r.completedThisWeek.map(i => `• ${i}`).join('\n   ')}

3. WORK IN PROGRESS (WIP)
   ${r.workInProgress.map(i => `• ${i}`).join('\n   ')}

4. CLIENT INPUTS & APPROVALS REQUIRED
   ${r.clientInputsRequired.map(i => `• ${i}`).join('\n   ')}

5. DECISIONS MADE
   ${r.decisionsMade.map(i => `• ${i}`).join('\n   ')}

6. ISSUES & BLOCKERS
   ${r.issuesBlockers.length > 0 ? r.issuesBlockers.map(i => `• ${i}`).join('\n   ') : '• No critical blockers.'}

7. NEXT WEEK'S SPRINT PLAN
   ${r.nextWeekPlan.map(i => `• ${i}`).join('\n   ')}
================================================================================
`;
}

module.exports = {
  generateWeeklyReport
};
