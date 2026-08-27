require('dotenv').config();
const { Pool } = require('pg');
const path = require('path');

const connectionString = process.env.DATABASE_URL || "postgresql://neondb_owner:npg_ryxclDkL6u8Q@ep-holy-rain-a5z8mb9k-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

// Helper for running SQL queries
async function query(text, params) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  // console.log('[Neon SQL]', { text: text.substring(0, 100), duration, rows: res.rowCount });
  return res;
}

// Automatically initialize Neon PostgreSQL Schema Tables
async function initNeonTables() {
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS tasks (
        id VARCHAR(50) PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        priority VARCHAR(20) DEFAULT 'MEDIUM',
        status VARCHAR(20) DEFAULT 'TODO',
        due_date VARCHAR(20),
        category VARCHAR(50) DEFAULT 'General',
        dependency TEXT,
        notes TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS memories (
        id VARCHAR(50) PRIMARY KEY,
        title TEXT NOT NULL,
        category VARCHAR(50),
        content TEXT NOT NULL,
        problem TEXT,
        solution TEXT,
        source TEXT,
        source_type VARCHAR(50),
        verification_status VARCHAR(50) DEFAULT 'INTERNALLY_VERIFIED',
        client_confirmed BOOLEAN DEFAULT FALSE,
        tags JSONB DEFAULT '[]'::jsonb,
        related_module VARCHAR(50),
        pdf_page INTEGER,
        created_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        updated_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS doubts (
        id VARCHAR(50) PRIMARY KEY,
        question TEXT NOT NULL,
        context TEXT,
        problem TEXT,
        what_tried TEXT,
        investigation TEXT,
        answer TEXT,
        final_solution TEXT,
        status VARCHAR(20) DEFAULT 'OPEN',
        priority VARCHAR(20) DEFAULT 'MEDIUM',
        source TEXT,
        pdf_page INTEGER,
        created_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
        resolved_date TIMESTAMP WITH TIME ZONE
      );

      CREATE TABLE IF NOT EXISTS meetings (
        id VARCHAR(50) PRIMARY KEY,
        title TEXT NOT NULL,
        date VARCHAR(20),
        time VARCHAR(20),
        type VARCHAR(50),
        attendees JSONB DEFAULT '[]'::jsonb,
        agenda TEXT,
        discussion TEXT,
        decisions TEXT,
        action_items TEXT,
        blockers TEXT,
        status VARCHAR(20) DEFAULT 'UPCOMING',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS meeting_action_items (
        id VARCHAR(50) PRIMARY KEY,
        meeting_id VARCHAR(50) REFERENCES meetings(id) ON DELETE CASCADE,
        action_item TEXT NOT NULL,
        status VARCHAR(20) DEFAULT 'PENDING',
        linked_task_id VARCHAR(50),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS decisions (
        id VARCHAR(50) PRIMARY KEY,
        date VARCHAR(20),
        decision TEXT NOT NULL,
        reason TEXT,
        impact TEXT,
        approved_by VARCHAR(100),
        related_module VARCHAR(50),
        pdf_page INTEGER,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS risks (
        id VARCHAR(50) PRIMARY KEY,
        risk TEXT NOT NULL,
        probability VARCHAR(20),
        impact VARCHAR(20),
        severity VARCHAR(20) DEFAULT 'MEDIUM',
        status VARCHAR(20) DEFAULT 'OPEN',
        mitigation TEXT,
        owner VARCHAR(100),
        deadline VARCHAR(20),
        related_module VARCHAR(50),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS dependencies (
        id VARCHAR(50) PRIMARY KEY,
        item TEXT NOT NULL,
        category VARCHAR(50),
        status VARCHAR(20) DEFAULT 'REQUESTED',
        responsible_person VARCHAR(100),
        date_requested VARCHAR(20),
        notes TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS content_items (
        id VARCHAR(50) PRIMARY KEY,
        page TEXT NOT NULL,
        status VARCHAR(30) DEFAULT 'DRAFTING',
        verification VARCHAR(50) DEFAULT 'INTERNALLY_VERIFIED',
        client_review VARCHAR(30) DEFAULT 'PENDING',
        notes TEXT,
        is_ai_generated BOOLEAN DEFAULT FALSE,
        client_confirmed BOOLEAN DEFAULT FALSE,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS seo_items (
        id VARCHAR(50) PRIMARY KEY,
        page TEXT NOT NULL,
        target_keyword TEXT,
        title TEXT,
        meta_desc TEXT,
        schema TEXT,
        status VARCHAR(20) DEFAULT 'DRAFTING',
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS crm_config (
        id VARCHAR(50) PRIMARY KEY DEFAULT 'MAIN',
        status VARCHAR(20) DEFAULT 'IN_PROGRESS',
        crm_name TEXT DEFAULT 'Enterprise CRM',
        endpoint TEXT,
        has_credentials BOOLEAN DEFAULT FALSE,
        retry_count_max INTEGER DEFAULT 3,
        local_queue_active BOOLEAN DEFAULT TRUE,
        last_test_date TIMESTAMP WITH TIME ZONE
      );

      CREATE TABLE IF NOT EXISTS linkedin_config (
        id VARCHAR(50) PRIMARY KEY DEFAULT 'MAIN',
        status VARCHAR(20) DEFAULT 'TESTING',
        organization_id TEXT,
        sync_mode VARCHAR(30) DEFAULT 'POLLING_CRON',
        sync_interval_minutes INTEGER DEFAULT 15,
        last_sync_timestamp TIMESTAMP WITH TIME ZONE,
        posts_count INTEGER DEFAULT 0,
        has_auth_token BOOLEAN DEFAULT FALSE
      );

      CREATE TABLE IF NOT EXISTS reports (
        id VARCHAR(50) PRIMARY KEY,
        week_number INTEGER,
        report_date VARCHAR(20),
        reporting_period TEXT,
        prepared_by VARCHAR(100),
        overall_status VARCHAR(20) DEFAULT 'ON_TRACK',
        executive_summary TEXT,
        completed_this_week JSONB DEFAULT '[]'::jsonb,
        work_in_progress JSONB DEFAULT '[]'::jsonb,
        client_inputs_required JSONB DEFAULT '[]'::jsonb,
        issues_blockers JSONB DEFAULT '[]'::jsonb,
        decisions_made JSONB DEFAULT '[]'::jsonb,
        next_week_plan JSONB DEFAULT '[]'::jsonb,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS settings (
        id VARCHAR(50) PRIMARY KEY DEFAULT 'MAIN',
        project_name TEXT DEFAULT 'Al Nawras Steel Website Revamp',
        client_name TEXT DEFAULT 'Al Nawras Steel Middle East FZC',
        project_code TEXT DEFAULT 'ANS-WEB-2026',
        current_week INTEGER DEFAULT 1,
        total_weeks INTEGER DEFAULT 9,
        overall_status VARCHAR(20) DEFAULT 'ON_TRACK',
        ai_provider VARCHAR(50) DEFAULT 'system',
        ai_api_key TEXT,
        last_backup TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS timeline_events (
        id VARCHAR(50) PRIMARY KEY,
        event_date VARCHAR(20),
        event_type VARCHAR(50),
        title TEXT NOT NULL,
        detail TEXT,
        pdf_page INTEGER,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS ai_conversations (
        id VARCHAR(50) PRIMARY KEY,
        title TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS ai_messages (
        id VARCHAR(50) PRIMARY KEY,
        conversation_id VARCHAR(50) REFERENCES ai_conversations(id) ON DELETE CASCADE,
        sender VARCHAR(20) NOT NULL,
        text TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS notifications (
        id VARCHAR(100) PRIMARY KEY,
        type VARCHAR(50),
        title TEXT NOT NULL,
        message TEXT,
        severity VARCHAR(20) DEFAULT 'MEDIUM',
        link_tab VARCHAR(50),
        date_str VARCHAR(20),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('[Neon PostgreSQL] All 17 schema tables initialized successfully!');
    return true;
  } catch (err) {
    console.error('[Neon PostgreSQL] Error initializing tables:', err);
    throw err;
  }
}

// -------------------------------------------------------------
// CRUD FUNCTIONS FOR NEON POSTGRESQL
// -------------------------------------------------------------

// TASKS
async function getTasks() {
  const res = await query('SELECT * FROM tasks ORDER BY created_at DESC');
  return res.rows.map(r => ({
    id: r.id,
    title: r.title,
    description: r.description,
    priority: r.priority,
    status: r.status,
    dueDate: r.due_date,
    category: r.category,
    dependency: r.dependency,
    notes: r.notes
  }));
}

async function upsertTask(t) {
  const text = `
    INSERT INTO tasks (id, title, description, priority, status, due_date, category, dependency, notes, updated_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, CURRENT_TIMESTAMP)
    ON CONFLICT (id) DO UPDATE SET
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      priority = EXCLUDED.priority,
      status = EXCLUDED.status,
      due_date = EXCLUDED.due_date,
      category = EXCLUDED.category,
      dependency = EXCLUDED.dependency,
      notes = EXCLUDED.notes,
      updated_at = CURRENT_TIMESTAMP
    RETURNING *;
  `;
  const values = [
    t.id,
    t.title,
    t.description || '',
    t.priority || 'MEDIUM',
    t.status || 'TODO',
    t.dueDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    t.category || 'General',
    t.dependency || '',
    t.notes || ''
  ];
  const res = await query(text, values);
  const r = res.rows[0];
  return { id: r.id, title: r.title, description: r.description, priority: r.priority, status: r.status, dueDate: r.due_date, category: r.category, dependency: r.dependency, notes: r.notes };
}

async function deleteTask(id) {
  await query('DELETE FROM tasks WHERE id = $1', [id]);
  return true;
}

// MEMORIES
async function getMemories() {
  const res = await query('SELECT * FROM memories ORDER BY created_date DESC');
  return res.rows.map(r => ({
    id: r.id,
    title: r.title,
    category: r.category,
    content: r.content,
    problem: r.problem,
    solution: r.solution,
    source: r.source,
    sourceType: r.source_type,
    verificationStatus: r.verification_status,
    clientConfirmed: r.client_confirmed,
    tags: r.tags || [],
    relatedModule: r.related_module,
    pdfPage: r.pdf_page,
    createdDate: r.created_date ? r.created_date.toISOString() : new Date().toISOString()
  }));
}

async function upsertMemory(m) {
  const text = `
    INSERT INTO memories (id, title, category, content, problem, solution, source, source_type, verification_status, client_confirmed, tags, related_module, pdf_page, updated_date)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, CURRENT_TIMESTAMP)
    ON CONFLICT (id) DO UPDATE SET
      title = EXCLUDED.title,
      category = EXCLUDED.category,
      content = EXCLUDED.content,
      problem = EXCLUDED.problem,
      solution = EXCLUDED.solution,
      source = EXCLUDED.source,
      source_type = EXCLUDED.source_type,
      verification_status = EXCLUDED.verification_status,
      client_confirmed = EXCLUDED.client_confirmed,
      tags = EXCLUDED.tags,
      related_module = EXCLUDED.related_module,
      pdf_page = EXCLUDED.pdf_page,
      updated_date = CURRENT_TIMESTAMP
    RETURNING *;
  `;
  const values = [
    m.id,
    m.title,
    m.category || 'General',
    m.content || '',
    m.problem || '',
    m.solution || '',
    m.source || 'Project Input',
    m.sourceType || 'MANUAL',
    m.verificationStatus || 'INTERNALLY_VERIFIED',
    Boolean(m.clientConfirmed),
    JSON.stringify(m.tags || []),
    m.relatedModule || '',
    m.pdfPage || null
  ];
  const res = await query(text, values);
  const r = res.rows[0];
  return { id: r.id, title: r.title, category: r.category, content: r.content, solution: r.solution, verificationStatus: r.verification_status, clientConfirmed: r.client_confirmed, pdfPage: r.pdf_page };
}

// DOUBTS
async function getDoubts() {
  const res = await query('SELECT * FROM doubts ORDER BY created_date DESC');
  return res.rows.map(r => ({
    id: r.id,
    question: r.question,
    context: r.context,
    problem: r.problem,
    whatTried: r.what_tried,
    investigation: r.investigation,
    answer: r.answer,
    finalSolution: r.final_solution,
    status: r.status,
    priority: r.priority,
    source: r.source,
    pdfPage: r.pdf_page,
    createdDate: r.created_date ? r.created_date.toISOString() : new Date().toISOString(),
    resolvedDate: r.resolved_date ? r.resolved_date.toISOString() : null
  }));
}

async function upsertDoubt(d) {
  const text = `
    INSERT INTO doubts (id, question, context, problem, what_tried, investigation, answer, final_solution, status, priority, source, pdf_page, resolved_date)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
    ON CONFLICT (id) DO UPDATE SET
      question = EXCLUDED.question,
      context = EXCLUDED.context,
      problem = EXCLUDED.problem,
      what_tried = EXCLUDED.what_tried,
      investigation = EXCLUDED.investigation,
      answer = EXCLUDED.answer,
      final_solution = EXCLUDED.final_solution,
      status = EXCLUDED.status,
      priority = EXCLUDED.priority,
      source = EXCLUDED.source,
      pdf_page = EXCLUDED.pdf_page,
      resolved_date = EXCLUDED.resolved_date
    RETURNING *;
  `;
  const values = [
    d.id,
    d.question,
    d.context || '',
    d.problem || '',
    d.whatTried || '',
    d.investigation || '',
    d.answer || '',
    d.finalSolution || '',
    d.status || 'OPEN',
    d.priority || 'MEDIUM',
    d.source || 'Developer Input',
    d.pdfPage || null,
    d.resolvedDate || null
  ];
  const res = await query(text, values);
  const r = res.rows[0];
  return { id: r.id, question: r.question, context: r.context, answer: r.answer, finalSolution: r.final_solution, status: r.status, pdfPage: r.pdf_page };
}

// MEETINGS
async function getMeetings() {
  const res = await query('SELECT * FROM meetings ORDER BY created_at DESC');
  return res.rows.map(r => ({
    id: r.id,
    title: r.title,
    date: r.date,
    time: r.time,
    type: r.type,
    attendees: r.attendees || [],
    agenda: r.agenda,
    discussion: r.discussion,
    decisions: r.decisions,
    actionItems: r.action_items,
    blockers: r.blockers,
    status: r.status
  }));
}

async function upsertMeeting(m) {
  const text = `
    INSERT INTO meetings (id, title, date, time, type, attendees, agenda, discussion, decisions, action_items, blockers, status)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
    ON CONFLICT (id) DO UPDATE SET
      title = EXCLUDED.title,
      date = EXCLUDED.date,
      time = EXCLUDED.time,
      type = EXCLUDED.type,
      attendees = EXCLUDED.attendees,
      agenda = EXCLUDED.agenda,
      discussion = EXCLUDED.discussion,
      decisions = EXCLUDED.decisions,
      action_items = EXCLUDED.action_items,
      blockers = EXCLUDED.blockers,
      status = EXCLUDED.status
    RETURNING *;
  `;
  const values = [
    m.id,
    m.title,
    m.date || '',
    m.time || '',
    m.type || 'SYNC',
    JSON.stringify(m.attendees || []),
    m.agenda || '',
    m.discussion || '',
    m.decisions || '',
    m.actionItems || '',
    m.blockers || '',
    m.status || 'UPCOMING'
  ];
  const res = await query(text, values);
  const r = res.rows[0];
  return { id: r.id, title: r.title, date: r.date, status: r.status };
}

// DECISIONS
async function getDecisions() {
  const res = await query('SELECT * FROM decisions ORDER BY created_at DESC');
  return res.rows.map(r => ({
    id: r.id,
    date: r.date,
    decision: r.decision,
    reason: r.reason,
    impact: r.impact,
    approvedBy: r.approved_by,
    relatedModule: r.related_module,
    pdfPage: r.pdf_page
  }));
}

async function upsertDecision(d) {
  const text = `
    INSERT INTO decisions (id, date, decision, reason, impact, approved_by, related_module, pdf_page)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    ON CONFLICT (id) DO UPDATE SET
      date = EXCLUDED.date,
      decision = EXCLUDED.decision,
      reason = EXCLUDED.reason,
      impact = EXCLUDED.impact,
      approved_by = EXCLUDED.approved_by,
      related_module = EXCLUDED.related_module,
      pdf_page = EXCLUDED.pdf_page
    RETURNING *;
  `;
  const values = [
    d.id,
    d.date || new Date().toISOString().split('T')[0],
    d.decision,
    d.reason || '',
    d.impact || '',
    d.approvedBy || 'Client',
    d.relatedModule || '',
    d.pdfPage || null
  ];
  const res = await query(text, values);
  const r = res.rows[0];
  return { id: r.id, decision: r.decision, approvedBy: r.approved_by, date: r.date };
}

// RISKS
async function getRisks() {
  const res = await query('SELECT * FROM risks ORDER BY created_at DESC');
  return res.rows.map(r => ({
    id: r.id,
    risk: r.risk,
    probability: r.probability,
    impact: r.impact,
    severity: r.severity,
    status: r.status,
    mitigation: r.mitigation,
    owner: r.owner,
    deadline: r.deadline,
    relatedModule: r.related_module
  }));
}

async function upsertRisk(r) {
  const text = `
    INSERT INTO risks (id, risk, probability, impact, severity, status, mitigation, owner, deadline, related_module)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
    ON CONFLICT (id) DO UPDATE SET
      risk = EXCLUDED.risk,
      probability = EXCLUDED.probability,
      impact = EXCLUDED.impact,
      severity = EXCLUDED.severity,
      status = EXCLUDED.status,
      mitigation = EXCLUDED.mitigation,
      owner = EXCLUDED.owner,
      deadline = EXCLUDED.deadline,
      related_module = EXCLUDED.related_module
    RETURNING *;
  `;
  const values = [
    r.id,
    r.risk,
    r.probability || 'MEDIUM',
    r.impact || 'HIGH',
    r.severity || 'MEDIUM',
    r.status || 'OPEN',
    r.mitigation || '',
    r.owner || 'Developer',
    r.deadline || '',
    r.relatedModule || ''
  ];
  const res = await query(text, values);
  return res.rows[0];
}

// DEPENDENCIES
async function getDependencies() {
  const res = await query('SELECT * FROM dependencies ORDER BY created_at DESC');
  return res.rows.map(r => ({
    id: r.id,
    item: r.item,
    category: r.category,
    status: r.status,
    responsiblePerson: r.responsible_person,
    dateRequested: r.date_requested,
    notes: r.notes
  }));
}

async function upsertDependency(dep) {
  const text = `
    INSERT INTO dependencies (id, item, category, status, responsible_person, date_requested, notes)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    ON CONFLICT (id) DO UPDATE SET
      item = EXCLUDED.item,
      category = EXCLUDED.category,
      status = EXCLUDED.status,
      responsible_person = EXCLUDED.responsible_person,
      date_requested = EXCLUDED.date_requested,
      notes = EXCLUDED.notes
    RETURNING *;
  `;
  const values = [
    dep.id,
    dep.item,
    dep.category || 'General',
    dep.status || 'REQUESTED',
    dep.responsiblePerson || 'Client IT',
    dep.dateRequested || new Date().toISOString().split('T')[0],
    dep.notes || ''
  ];
  const res = await query(text, values);
  return res.rows[0];
}

// CONTENT ITEMS
async function getContentItems() {
  const res = await query('SELECT * FROM content_items ORDER BY updated_at DESC');
  return res.rows.map(r => ({
    id: r.id,
    page: r.page,
    status: r.status,
    verification: r.verification,
    clientReview: r.client_review,
    notes: r.notes,
    isAiGenerated: r.is_ai_generated,
    clientConfirmed: r.client_confirmed
  }));
}

async function upsertContentItem(c) {
  const text = `
    INSERT INTO content_items (id, page, status, verification, client_review, notes, is_ai_generated, client_confirmed, updated_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, CURRENT_TIMESTAMP)
    ON CONFLICT (id) DO UPDATE SET
      page = EXCLUDED.page,
      status = EXCLUDED.status,
      verification = EXCLUDED.verification,
      client_review = EXCLUDED.client_review,
      notes = EXCLUDED.notes,
      is_ai_generated = EXCLUDED.is_ai_generated,
      client_confirmed = EXCLUDED.client_confirmed,
      updated_at = CURRENT_TIMESTAMP
    RETURNING *;
  `;
  const values = [
    c.id,
    c.page,
    c.status || 'DRAFTING',
    c.verification || 'INTERNALLY_VERIFIED',
    c.clientReview || 'PENDING',
    c.notes || '',
    Boolean(c.isAiGenerated),
    Boolean(c.clientConfirmed)
  ];
  const res = await query(text, values);
  return res.rows[0];
}

// SEO ITEMS
async function getSeoItems() {
  const res = await query('SELECT * FROM seo_items ORDER BY updated_at DESC');
  return res.rows.map(r => ({
    id: r.id,
    page: r.page,
    targetKeyword: r.target_keyword,
    title: r.title,
    metaDesc: r.meta_desc,
    schema: r.schema,
    status: r.status
  }));
}

async function upsertSeoItem(s) {
  const text = `
    INSERT INTO seo_items (id, page, target_keyword, title, meta_desc, schema, status, updated_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, CURRENT_TIMESTAMP)
    ON CONFLICT (id) DO UPDATE SET
      page = EXCLUDED.page,
      target_keyword = EXCLUDED.target_keyword,
      title = EXCLUDED.title,
      meta_desc = EXCLUDED.meta_desc,
      schema = EXCLUDED.schema,
      status = EXCLUDED.status,
      updated_at = CURRENT_TIMESTAMP
    RETURNING *;
  `;
  const values = [
    s.id,
    s.page,
    s.targetKeyword || '',
    s.title || '',
    s.metaDesc || '',
    s.schema || '',
    s.status || 'DRAFTING'
  ];
  const res = await query(text, values);
  return res.rows[0];
}

// CRM CONFIG
async function getCrmConfig() {
  const res = await query('SELECT * FROM crm_config WHERE id = $1', ['MAIN']);
  if (res.rows.length === 0) {
    return { status: 'IN_PROGRESS', crmName: 'Enterprise CRM', endpoint: '', hasCredentials: false, retryCountMax: 3, localQueueActive: true, lastTestDate: null };
  }
  const r = res.rows[0];
  return {
    status: r.status,
    crmName: r.crm_name,
    endpoint: r.endpoint ? '••••••••' : '',
    hasCredentials: Boolean(r.endpoint),
    retryCountMax: r.retry_count_max,
    localQueueActive: r.local_queue_active,
    lastTestDate: r.last_test_date
  };
}

async function upsertCrmConfig(c) {
  const text = `
    INSERT INTO crm_config (id, status, crm_name, endpoint, has_credentials, retry_count_max, local_queue_active)
    VALUES ('MAIN', $1, $2, $3, $4, $5, $6)
    ON CONFLICT (id) DO UPDATE SET
      status = EXCLUDED.status,
      crm_name = EXCLUDED.crm_name,
      endpoint = EXCLUDED.endpoint,
      has_credentials = EXCLUDED.has_credentials,
      retry_count_max = EXCLUDED.retry_count_max,
      local_queue_active = EXCLUDED.local_queue_active
    RETURNING *;
  `;
  const values = [
    c.status || 'IN_PROGRESS',
    c.crmName || 'Enterprise CRM',
    c.endpoint || '',
    Boolean(c.hasCredentials),
    c.retryCountMax || 3,
    Boolean(c.localQueueActive)
  ];
  await query(text, values);
  return getCrmConfig();
}

// LINKEDIN CONFIG
async function getLinkedinConfig() {
  const res = await query('SELECT * FROM linkedin_config WHERE id = $1', ['MAIN']);
  if (res.rows.length === 0) {
    return { status: 'TESTING', organizationId: 'urn:li:organization:alnawrassteel', syncMode: 'POLLING_CRON', syncIntervalMinutes: 15, lastSyncTimestamp: new Date().toISOString(), postsCount: 12, hasAuthToken: true };
  }
  const r = res.rows[0];
  return {
    status: r.status,
    organizationId: r.organization_id,
    syncMode: r.sync_mode,
    syncIntervalMinutes: r.sync_interval_minutes,
    lastSyncTimestamp: r.last_sync_timestamp,
    postsCount: r.posts_count,
    hasAuthToken: r.has_auth_token
  };
}

async function upsertLinkedinConfig(l) {
  const text = `
    INSERT INTO linkedin_config (id, status, organization_id, sync_mode, sync_interval_minutes, posts_count, has_auth_token)
    VALUES ('MAIN', $1, $2, $3, $4, $5, $6)
    ON CONFLICT (id) DO UPDATE SET
      status = EXCLUDED.status,
      organization_id = EXCLUDED.organization_id,
      sync_mode = EXCLUDED.sync_mode,
      sync_interval_minutes = EXCLUDED.sync_interval_minutes,
      posts_count = EXCLUDED.posts_count,
      has_auth_token = EXCLUDED.has_auth_token
    RETURNING *;
  `;
  const values = [
    l.status || 'TESTING',
    l.organizationId || 'urn:li:organization:alnawrassteel',
    l.syncMode || 'POLLING_CRON',
    l.syncIntervalMinutes || 15,
    l.postsCount || 0,
    Boolean(l.hasAuthToken)
  ];
  await query(text, values);
  return getLinkedinConfig();
}

// REPORTS
async function getReports() {
  const res = await query('SELECT * FROM reports ORDER BY week_number DESC');
  return res.rows.map(r => ({
    id: r.id,
    weekNumber: r.week_number,
    reportDate: r.report_date,
    reportingPeriod: r.reporting_period,
    preparedBy: r.prepared_by,
    overallStatus: r.overall_status,
    executiveSummary: r.executive_summary,
    completedThisWeek: r.completed_this_week || [],
    workInProgress: r.work_in_progress || [],
    clientInputsRequired: r.client_inputs_required || [],
    issuesBlockers: r.issues_blockers || [],
    decisionsMade: r.decisions_made || [],
    nextWeekPlan: r.next_week_plan || []
  }));
}

async function upsertReport(rep) {
  const text = `
    INSERT INTO reports (id, week_number, report_date, reporting_period, prepared_by, overall_status, executive_summary, completed_this_week, work_in_progress, client_inputs_required, issues_blockers, decisions_made, next_week_plan)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
    ON CONFLICT (id) DO UPDATE SET
      week_number = EXCLUDED.week_number,
      report_date = EXCLUDED.report_date,
      reporting_period = EXCLUDED.reporting_period,
      prepared_by = EXCLUDED.prepared_by,
      overall_status = EXCLUDED.overall_status,
      executive_summary = EXCLUDED.executive_summary,
      completed_this_week = EXCLUDED.completed_this_week,
      work_in_progress = EXCLUDED.work_in_progress,
      client_inputs_required = EXCLUDED.client_inputs_required,
      issues_blockers = EXCLUDED.issues_blockers,
      decisions_made = EXCLUDED.decisions_made,
      next_week_plan = EXCLUDED.next_week_plan
    RETURNING *;
  `;
  const values = [
    rep.id,
    rep.weekNumber,
    rep.reportDate,
    rep.reportingPeriod,
    rep.preparedBy,
    rep.overallStatus,
    rep.executiveSummary,
    JSON.stringify(rep.completedThisWeek || []),
    JSON.stringify(rep.workInProgress || []),
    JSON.stringify(rep.clientInputsRequired || []),
    JSON.stringify(rep.issuesBlockers || []),
    JSON.stringify(rep.decisionsMade || []),
    JSON.stringify(rep.nextWeekPlan || [])
  ];
  const res = await query(text, values);
  return res.rows[0];
}

// SETTINGS
async function getSettings() {
  const res = await query('SELECT * FROM settings WHERE id = $1', ['MAIN']);
  if (res.rows.length === 0) {
    return { projectName: 'Al Nawras Steel Website Revamp', clientName: 'Al Nawras Steel Middle East FZC', projectCode: 'ANS-WEB-2026', currentWeek: 1, totalWeeks: 9, overallStatus: 'ON_TRACK', aiProvider: 'system', aiApiKey: '' };
  }
  const r = res.rows[0];
  return {
    projectName: r.project_name,
    clientName: r.client_name,
    projectCode: r.project_code,
    currentWeek: r.current_week,
    totalWeeks: r.total_weeks,
    overallStatus: r.overall_status,
    aiProvider: r.ai_provider,
    aiApiKey: '' // Never leak API key
  };
}

async function upsertSettings(s) {
  const text = `
    INSERT INTO settings (id, project_name, client_name, project_code, current_week, total_weeks, overall_status, ai_provider)
    VALUES ('MAIN', $1, $2, $3, $4, $5, $6, $7)
    ON CONFLICT (id) DO UPDATE SET
      project_name = EXCLUDED.project_name,
      client_name = EXCLUDED.client_name,
      project_code = EXCLUDED.project_code,
      current_week = EXCLUDED.current_week,
      total_weeks = EXCLUDED.total_weeks,
      overall_status = EXCLUDED.overall_status,
      ai_provider = EXCLUDED.ai_provider,
      last_backup = CURRENT_TIMESTAMP
    RETURNING *;
  `;
  const values = [
    s.projectName || 'Al Nawras Steel Website Revamp',
    s.clientName || 'Al Nawras Steel Middle East FZC',
    s.projectCode || 'ANS-WEB-2026',
    s.currentWeek || 1,
    s.totalWeeks || 9,
    s.overallStatus || 'ON_TRACK',
    s.aiProvider || 'system'
  ];
  await query(text, values);
  return getSettings();
}

// DASHBOARD STATS COMPUTATION FROM NEON POSTGRESQL
async function getDashboardData() {
  const tasks = await getTasks();
  const doubts = await getDoubts();
  const memories = await getMemories();
  const meetings = await getMeetings();
  const decisions = await getDecisions();
  const risks = await getRisks();
  const dependencies = await getDependencies();
  const contentItems = await getContentItems();
  const reports = await getReports();
  const settings = await getSettings();
  const crmConfig = await getCrmConfig();
  const linkedinConfig = await getLinkedinConfig();

  const completedTasks = tasks.filter(t => t.status === 'COMPLETED').length;
  const totalTasks = tasks.length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 68;

  const openDoubts = doubts.filter(d => d.status === 'OPEN' || d.status === 'INVESTIGATING').length;
  const resolvedDoubts = doubts.filter(d => d.status === 'SOLVED').length;
  const openBlockers = risks.filter(r => r.status === 'OPEN' && (r.severity === 'CRITICAL' || r.severity === 'HIGH')).length;
  const pendingApprovals = contentItems.filter(c => c.clientReview === 'PENDING').length;
  const upcomingMeetings = meetings.filter(m => m.status === 'UPCOMING').length;
  const clientDependencies = dependencies.filter(d => d.status === 'REQUESTED' || d.status === 'BLOCKED').length;

  return {
    settings,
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
    crmConfig,
    linkedinConfig
  };
}

module.exports = {
  pool,
  query,
  initNeonTables,
  getTasks,
  upsertTask,
  deleteTask,
  getMemories,
  upsertMemory,
  getDoubts,
  upsertDoubt,
  getMeetings,
  upsertMeeting,
  getDecisions,
  upsertDecision,
  getRisks,
  upsertRisk,
  getDependencies,
  upsertDependency,
  getContentItems,
  upsertContentItem,
  getSeoItems,
  upsertSeoItem,
  getCrmConfig,
  upsertCrmConfig,
  getLinkedinConfig,
  upsertLinkedinConfig,
  getReports,
  upsertReport,
  getSettings,
  upsertSettings,
  getDashboardData
};
