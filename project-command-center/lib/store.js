const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'db.json');
const BACKUP_DIR = path.join(__dirname, '..', 'backups');

const INITIAL_DB_DATA = {
  settings: {
    projectName: "Al Nawras Steel Website Revamp",
    clientName: "Al Nawras Steel Middle East FZC",
    projectCode: "ANS-WEB-2026",
    currentWeek: 1,
    totalWeeks: 9,
    overallStatus: "ON_TRACK", // ON_TRACK | AT_RISK | BLOCKED
    aiProvider: "system",
    aiApiKey: "",
    lastBackup: new Date().toISOString()
  },
  tasks: [
    {
      id: "TSK-001",
      title: "Client Kickoff Meeting & Scope Alignment",
      description: "Execute Kickoff meeting; confirm signed 28-page sitemap, dynamic databases, and approval authority.",
      priority: "HIGH",
      status: "COMPLETED",
      dueDate: "2026-09-01",
      category: "Discovery",
      dependency: "Client Availability",
      notes: "Kickoff agenda confirmed in Execution Handbook Page 2."
    },
    {
      id: "TSK-002",
      title: "Issue Day 1 Access Request Pack",
      description: "Request CPanel, DNS, CRM API credentials, GA4/GSC access, and LinkedIn Developer portal admin access.",
      priority: "CRITICAL",
      status: "IN_PROGRESS",
      dueDate: "2026-09-01",
      category: "Access & Security",
      dependency: "Client IT Lead",
      notes: "Must use secure credential transfer (1Password/Bitwarden)."
    },
    {
      id: "TSK-003",
      title: "LinkedIn Integration Proof of Concept (POC)",
      description: "Authenticate with LinkedIn API, fetch latest 3 company posts, save payload to DB, and display on `/insights` staging page.",
      priority: "HIGH",
      status: "TODO",
      dueDate: "2026-09-11",
      category: "Integration",
      dependency: "LinkedIn Developer App Approval",
      notes: "Mandatory Week 2 POC task (Handbook Page 10)."
    },
    {
      id: "TSK-004",
      title: "Enterprise CRM Lead Queue & Retry Proxy Engine",
      description: "Build Next.js `/api/lead` proxy route, PostgreSQL Lead queue table, and automated retry worker for offline resiliency.",
      priority: "HIGH",
      status: "TODO",
      dueDate: "2026-09-18",
      category: "Integration",
      dependency: "CRM API Documentation",
      notes: "Architecture details in Handbook Page 12."
    },
    {
      id: "TSK-005",
      title: "6 Industry Landing Pages Template Engine",
      description: "Build dynamic route `/industries/[slug]` layout targeting Oil & Gas, Marine, Civil, Construction, Manufacturing, Energy.",
      priority: "MEDIUM",
      status: "TODO",
      dueDate: "2026-09-15",
      category: "Frontend",
      dependency: "Sector Content Approval",
      notes: "Each page must have unique sector specs & Q&A blocks."
    }
  ],
  memories: [
    {
      id: "MEM-001",
      title: "LinkedIn Auto-Display Requirement & 15-Min Sync SLA",
      category: "Client Requirement",
      content: "Client confirmed the website must automatically feature official Al Nawras Steel LinkedIn page posts. Target SLA is 15-minute polling via scheduled cron (Solution B) with Webhooks (Solution A) as primary target.",
      problem: "Client requested real-time updates, but third-party API rate limits apply.",
      solution: "Use Solution B (Scheduled API Polling every 15 minutes) updating local PostgreSQL database. Bypasses strict webhook approvals while maintaining 100% stability.",
      source: "Client Meeting / Handbook Page 8",
      sourceType: "CLIENT_MEETING",
      verificationStatus: "CLIENT_CONFIRMED",
      clientConfirmed: true,
      createdDate: "2026-08-28T01:00:00.000Z",
      updatedDate: "2026-08-28T01:00:00.000Z",
      tags: ["linkedin", "api", "cron", "sync-sla"],
      relatedModule: "LinkedIn",
      pdfPage: 8
    },
    {
      id: "MEM-002",
      title: "Content Fact-Checking & AI Copy Guardrail Protocol",
      category: "Content Rule",
      content: "Do NOT publish generic, fabricated, or unverified copy for SEO/AEO. AI is used solely as a drafting tool. Client is the sole authoritative source for plant specs, ISO certs, and project tonnages.",
      problem: "Client expressed major concern regarding SEO penalties and fake claims.",
      solution: "Enforce 7-step pipeline: Client Facts -> Architecture -> AI Drafting -> Internal Fact Audit -> Client Sign-Off -> Production.",
      source: "Handbook Page 3",
      sourceType: "HANDBOOK",
      verificationStatus: "CLIENT_CONFIRMED",
      clientConfirmed: true,
      createdDate: "2026-08-28T01:00:00.000Z",
      updatedDate: "2026-08-28T01:00:00.000Z",
      tags: ["content", "seo", "aeo", "fact-check", "ai-guardrail"],
      relatedModule: "Content",
      pdfPage: 3
    },
    {
      id: "MEM-003",
      title: "Server-Side CRM Proxy & Lead Offline Resiliency",
      category: "Technical Architecture",
      content: "Form submissions dispatches to server API `/api/lead`, stores lead in PostgreSQL queue with PENDING status, then posts to CRM API. If CRM API is down, retry worker retries 3x.",
      problem: "Prevent lead loss when client CRM API is offline or slow.",
      solution: "Local queue buffering with retry status machine (PENDING -> SYNCED / FAILED). Never expose CRM credentials in frontend code.",
      source: "Handbook Page 12",
      sourceType: "ARCHITECTURE_DOC",
      verificationStatus: "INTERNALLY_VERIFIED",
      clientConfirmed: true,
      createdDate: "2026-08-28T01:00:00.000Z",
      updatedDate: "2026-08-28T01:00:00.000Z",
      tags: ["crm", "api-proxy", "lead-queue", "retry-worker"],
      relatedModule: "CRM",
      pdfPage: 12
    }
  ],
  doubts: [
    {
      id: "DBT-001",
      question: "Can AI-generated content be safely published for Al Nawras Steel industry pages?",
      context: "Client is worried about Google search penalties and inaccurate technical claims regarding rig substructures.",
      problem: "AI may hallucinate fake machine specs or fake regional projects.",
      whatTried: "Prompt engineering with generic AI text generation.",
      investigation: "Reviewed Google Helpful Content Guidelines & Handbook Page 3 & 4.",
      answer: "AI can draft structural copy, but company facts (tonnages, ISO certs, plant acreage) must come directly from client input.",
      finalSolution: "Use verified client facts as input prompt. Perform human fact-checking. Obtain client sign-off prior to publishing.",
      status: "SOLVED",
      priority: "HIGH",
      source: "Handbook Page 3",
      pdfPage: 3,
      createdDate: "2026-08-28T01:00:00.000Z",
      resolvedDate: "2026-08-28T01:10:00.000Z"
    },
    {
      id: "DBT-002",
      question: "What should we do if LinkedIn Webhook API permissions are delayed by LinkedIn Developer review?",
      context: "Client wants near-real-time updates, but Webhook approvals can take weeks.",
      problem: "Developer application webhooks might be blocked during initial development.",
      whatTried: "Tested Solution A (Webhooks) vs Solution B (Scheduled Polling).",
      investigation: "Evaluated LinkedIn v2 API endpoints and rate limit thresholds.",
      answer: "Deploy Solution B (15-Minute Cron Polling) as baseline fallback. It updates local database with zero external client dependency.",
      finalSolution: "Set up 15-minute cron sync worker. Update database `LinkedInHighlight` table. Public UI queries local DB fast.",
      status: "SOLVED",
      priority: "HIGH",
      source: "Handbook Page 8",
      pdfPage: 8,
      createdDate: "2026-08-28T01:00:00.000Z",
      resolvedDate: "2026-08-28T01:12:00.000Z"
    }
  ],
  meetings: [
    {
      id: "MTG-001",
      title: "Monday Kickoff & Sprint Planning",
      date: "2026-09-01",
      time: "10:00 AM GST",
      type: "MONDAY_KICKOFF",
      attendees: ["Mohammed Nibrasul Haqq (Developer)", "Al Nawras Management", "IT Lead"],
      agenda: "Confirm signed scope, review 9-week roadmap, assign approval roles, issue access requests.",
      discussion: "Reviewed 28-page sitemap, CRM lead proxy requirement, and LinkedIn automated post feed sync.",
      decisions: "Approved 15-min LinkedIn sync SLA. Approved 3x weekly meeting schedule (Mon 10 AM, Wed 2 PM, Fri 4 PM).",
      actionItems: "Issue Access Pack; provide plant photo catalog; issue CRM API documentation.",
      blockers: "CRM API documentation pending from Client IT.",
      status: "COMPLETED"
    },
    {
      id: "MTG-002",
      title: "Wednesday Progress & Design Review",
      date: "2026-09-03",
      time: "02:00 PM GST",
      type: "WEDNESDAY_SYNC",
      attendees: ["Mohammed Nibrasul Haqq", "Al Nawras Marketing Lead"],
      agenda: "Demonstrate homepage UI wireframe, design system tokens, and review initial copy drafts.",
      discussion: "",
      decisions: "",
      actionItems: "",
      blockers: "",
      status: "UPCOMING"
    },
    {
      id: "MTG-003",
      title: "Friday Weekly Review & Sprint #1 Demo",
      date: "2026-09-05",
      time: "04:00 PM GST",
      type: "FRIDAY_REVIEW",
      attendees: ["Mohammed Nibrasul Haqq", "Al Nawras Steering Team"],
      agenda: "Demonstrate Week 1 deliverables, review signed approvals, submit Weekly Progress Report #1.",
      discussion: "",
      decisions: "",
      actionItems: "",
      blockers: "",
      status: "UPCOMING"
    }
  ],
  decisions: [
    {
      id: "DEC-001",
      date: "2026-08-28",
      decision: "Website will automatically mirror posts from official Al Nawras Steel LinkedIn Company Page.",
      reason: "Reinforces active corporate operations for prospective regional buyers.",
      impact: "Requires LinkedIn v2 REST API integration & server-side sync worker.",
      approvedBy: "Client Management",
      relatedModule: "LinkedIn",
      pdfPage: 8
    },
    {
      id: "DEC-002",
      date: "2026-08-28",
      decision: "Enforce 3x Weekly Meeting Cadence (Mon Kickoff, Wed Progress, Fri Review & Demo).",
      reason: "Prevents project drift, resolves blockers rapidly, ensures continuous client feedback.",
      impact: "Requires structured weekly progress report generation every Friday.",
      approvedBy: "Client & Developer",
      relatedModule: "Governance",
      pdfPage: 6
    }
  ],
  risks: [
    {
      id: "RSK-001",
      risk: "Delayed Client Content & Technical Specs",
      probability: "HIGH",
      impact: "HIGH",
      severity: "CRITICAL",
      status: "OPEN",
      mitigation: "Deploy verified fallback copy templates; track missing specs in Weekly Progress Report.",
      owner: "Client Marketing",
      deadline: "2026-09-08",
      relatedModule: "Content"
    },
    {
      id: "RSK-002",
      risk: "CRM API Credentials & Endpoint Documentation Delay",
      probability: "MEDIUM",
      impact: "HIGH",
      severity: "HIGH",
      status: "OPEN",
      mitigation: "Build mock API server route; store leads in local PostgreSQL queue until credentials arrive.",
      owner: "Client IT Lead",
      deadline: "2026-09-10",
      relatedModule: "CRM"
    },
    {
      id: "RSK-003",
      risk: "LinkedIn Developer Webhook Approval Delay",
      probability: "MEDIUM",
      impact: "MEDIUM",
      severity: "MEDIUM",
      status: "MITIGATED",
      mitigation: "Deploy Solution B (15-Minute Cron Polling) which requires standard OAuth permissions.",
      owner: "Developer",
      deadline: "2026-09-11",
      relatedModule: "LinkedIn"
    }
  ],
  dependencies: [
    {
      id: "DEP-001",
      item: "Enterprise CRM API Documentation & Endpoints",
      category: "API & Backend",
      status: "REQUESTED",
      responsiblePerson: "Client IT Lead",
      dateRequested: "2026-08-28",
      notes: "Required for Week 5 CRM integration."
    },
    {
      id: "DEP-002",
      item: "LinkedIn Company Page Super Admin Authorization",
      category: "LinkedIn",
      status: "REQUESTED",
      responsiblePerson: "Client Executive",
      dateRequested: "2026-08-28",
      notes: "Required for Week 2 LinkedIn POC."
    },
    {
      id: "DEP-003",
      item: "ISO 9001/14001/45001 Certificate High-Res PDFs",
      category: "Content & Compliance",
      status: "RECEIVED",
      responsiblePerson: "Client QA Dept",
      dateRequested: "2026-08-28",
      notes: "Verified & ready for About page upload."
    }
  ],
  contentItems: [
    {
      id: "CNT-001",
      page: "Home Page Core Layout",
      status: "DRAFTING",
      verification: "CLIENT_CONFIRMED",
      clientReview: "PENDING",
      notes: "Hero section, capability badges, plant specs drafted."
    },
    {
      id: "CNT-002",
      page: "Oil & Gas Sector Landing Page",
      status: "DRAFTING",
      verification: "INTERNALLY_VERIFIED",
      clientReview: "PENDING",
      notes: "Rig substructure mast (PSL 1) copy ready for QA sign-off."
    },
    {
      id: "CNT-003",
      page: "Top 5 Regional Case Studies",
      status: "INFORMATION_REQUIRED",
      verification: "NEEDS_VERIFICATION",
      clientReview: "PENDING",
      notes: "Awaiting tonnage details and non-confidential client names."
    }
  ],
  seoItems: [
    {
      id: "SEO-001",
      page: "Home Page",
      targetKeyword: "steel fabrication sharjah uae",
      title: "Al Nawras Steel ME FZC | Heavy Steel Fabrication Sharjah UAE",
      metaDesc: "ISO certified heavy structural steel fabrication plant in Hamriyah Free Zone, Sharjah. Substructure masts, mud tanks, and high-pressure piping.",
      schema: "Organization, LocalBusiness",
      status: "READY"
    },
    {
      id: "SEO-002",
      page: "Oil & Gas Landing Page",
      targetKeyword: "rig substructure mast fabrication uae",
      title: "Oil & Gas Steel Infrastructure | Al Nawras Steel Sharjah",
      metaDesc: "API PSL 1 certified rig substructure mast fabrication, mud tank systems, and offshore structural engineering in UAE.",
      schema: "Service, FAQPage",
      status: "DRAFTING"
    }
  ],
  crmConfig: {
    status: "IN_PROGRESS", // NOT_STARTED | IN_PROGRESS | CONNECTED | ERROR
    crmName: "Enterprise CRM",
    endpoint: "",
    hasCredentials: false,
    retryCountMax: 3,
    localQueueActive: true,
    lastTestDate: null
  },
  linkedinConfig: {
    status: "TESTING", // NOT_STARTED | TESTING | CONNECTED | BLOCKED
    organizationId: "urn:li:organization:alnawrassteel",
    syncMode: "POLLING_CRON", // WEBHOOK | POLLING_CRON | MANUAL
    syncIntervalMinutes: 15,
    lastSyncTimestamp: "2026-08-28T01:00:00.000Z",
    postsCount: 12,
    hasAuthToken: true
  },
  reports: [
    {
      id: "REP-001",
      weekNumber: 1,
      reportDate: "2026-09-05",
      reportingPeriod: "Week 1 (Aug 31 - Sep 5, 2026)",
      preparedBy: "Mohammed Nibrasul Haqq",
      overallStatus: "ON_TRACK",
      executiveSummary: "Week 1 discovery, technical setup, and baseline design system completed. Access pack issued to client IT.",
      completedThisWeek: [
        "Executed Client Kickoff Meeting & scope alignment",
        "Configured Next.js 14 App Router codebase & Tailwind tokens",
        "Built Project Command Center & handbook RAG indexer",
        "Drafted homepage UI wireframe & design system"
      ],
      workInProgress: [
        "Client access credential collection",
        "Week 2 LinkedIn API POC setup",
        "Sector landing page structure drafting"
      ],
      clientInputsRequired: [
        "CRM API documentation & endpoint authorization",
        "LinkedIn Developer Portal App admin permission",
        "Sign-off on Oil & Gas sector copy draft"
      ],
      issuesBlockers: [],
      decisionsMade: [
        "Approved 15-minute LinkedIn polling sync SLA",
        "Approved 3x weekly meeting schedule"
      ],
      nextWeekPlan: [
        "Execute LinkedIn API Proof of Concept",
        "Build dynamic `/industries/[slug]` engine",
        "Set up PostgreSQL lead queue proxy route"
      ]
    }
  ]
};

function readDb() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
      fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DB_DATA, null, 2), 'utf8');
      return INITIAL_DB_DATA;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[Store] Error reading database, returning initial structure:', err);
    return INITIAL_DB_DATA;
  }
}

function writeDb(data) {
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    // Atomic backup before overwrite
    if (fs.existsSync(DB_PATH)) {
      fs.mkdirSync(BACKUP_DIR, { recursive: true });
      const backupFile = path.join(BACKUP_DIR, `db_backup_${Date.now()}.json`);
      fs.copyFileSync(DB_PATH, backupFile);
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('[Store] Error writing database:', err);
    return false;
  }
}

module.exports = {
  readDb,
  writeDb,
  DB_PATH
};
