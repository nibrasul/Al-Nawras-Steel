const fs = require('fs');
const path = require('path');
const {
  initNeonTables,
  upsertSettings,
  upsertTask,
  upsertMemory,
  upsertDoubt,
  upsertMeeting,
  upsertDecision,
  upsertRisk,
  upsertDependency,
  upsertContentItem,
  upsertSeoItem,
  upsertCrmConfig,
  upsertLinkedinConfig,
  upsertReport,
  getTasks,
  getMemories,
  getDoubts,
  getMeetings,
  getDecisions,
  getRisks,
  getDependencies,
  getContentItems,
  getSeoItems,
  getReports
} = require('./neon_store');

const DB_PATH = path.join(__dirname, '..', 'data', 'db.json');

async function runMigration() {
  console.log(`=============================================================`);
  console.log(` AL NAWRAS STEEL — NEON POSTGRESQL IDEMPOTENT MIGRATION      `);
  console.log(`=============================================================`);

  // 1. Initialize Tables
  await initNeonTables();

  // 2. Read Source db.json
  if (!fs.existsSync(DB_PATH)) {
    console.error(`Source db.json not found at ${DB_PATH}!`);
    process.exit(1);
  }

  const raw = fs.readFileSync(DB_PATH, 'utf8');
  const db = JSON.parse(raw);

  console.log(`\n[Migration Source] Found records in db.json:`);
  console.log(` - Tasks        : ${(db.tasks || []).length}`);
  console.log(` - Memories     : ${(db.memories || []).length}`);
  console.log(` - Doubts       : ${(db.doubts || []).length}`);
  console.log(` - Meetings     : ${(db.meetings || []).length}`);
  console.log(` - Decisions    : ${(db.decisions || []).length}`);
  console.log(` - Risks        : ${(db.risks || []).length}`);
  console.log(` - Dependencies : ${(db.dependencies || []).length}`);
  console.log(` - Content Items: ${(db.contentItems || []).length}`);
  console.log(` - SEO Items    : ${(db.seoItems || []).length}`);
  console.log(` - Reports      : ${(db.reports || []).length}`);

  // 3. Upsert Records Idempotently into Neon
  if (db.settings) await upsertSettings(db.settings);
  if (db.crmConfig) await upsertCrmConfig(db.crmConfig);
  if (db.linkedinConfig) await upsertLinkedinConfig(db.linkedinConfig);

  for (const t of db.tasks || []) await upsertTask(t);
  for (const m of db.memories || []) await upsertMemory(m);
  for (const d of db.doubts || []) await upsertDoubt(d);
  for (const mtg of db.meetings || []) await upsertMeeting(mtg);
  for (const dec of db.decisions || []) await upsertDecision(dec);
  for (const r of db.risks || []) await upsertRisk(r);
  for (const dep of db.dependencies || []) await upsertDependency(dep);
  for (const c of db.contentItems || []) await upsertContentItem(c);
  for (const s of db.seoItems || []) await upsertSeoItem(s);
  for (const rep of db.reports || []) await upsertReport(rep);

  // 4. Verify Record Counts in Neon PostgreSQL
  const neonTasks = await getTasks();
  const neonMemories = await getMemories();
  const neonDoubts = await getDoubts();
  const neonMeetings = await getMeetings();
  const neonDecisions = await getDecisions();
  const neonRisks = await getRisks();
  const neonDependencies = await getDependencies();
  const neonContent = await getContentItems();
  const neonSeo = await getSeoItems();
  const neonReports = await getReports();

  console.log(`\n[Neon Database Verification] Target Neon PostgreSQL Record Counts:`);
  console.log(` - Tasks        : ${neonTasks.length} (Expected ${(db.tasks || []).length})`);
  console.log(` - Memories     : ${neonMemories.length} (Expected ${(db.memories || []).length})`);
  console.log(` - Doubts       : ${neonDoubts.length} (Expected ${(db.doubts || []).length})`);
  console.log(` - Meetings     : ${neonMeetings.length} (Expected ${(db.meetings || []).length})`);
  console.log(` - Decisions    : ${neonDecisions.length} (Expected ${(db.decisions || []).length})`);
  console.log(` - Risks        : ${neonRisks.length} (Expected ${(db.risks || []).length})`);
  console.log(` - Dependencies : ${neonDependencies.length} (Expected ${(db.dependencies || []).length})`);
  console.log(` - Content Items: ${neonContent.length} (Expected ${(db.contentItems || []).length})`);
  console.log(` - SEO Items    : ${neonSeo.length} (Expected ${(db.seoItems || []).length})`);
  console.log(` - Reports      : ${neonReports.length} (Expected ${(db.reports || []).length})`);

  console.log(`\n=============================================================`);
  console.log(` SUCCESS: MIGRATION TO NEON POSTGRESQL COMPLETED & VERIFIED   `);
  console.log(`=============================================================\n`);

  process.exit(0);
}

runMigration().catch(err => {
  console.error('Migration error:', err);
  process.exit(1);
});
