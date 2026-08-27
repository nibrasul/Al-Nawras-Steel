const {
  getMemories,
  getDoubts,
  getDecisions,
  getSettings
} = require('./neon_store');
const { getIndexedPages } = require('./pdf_indexer');

/**
 * AI Assistant Query Processor with Neon PostgreSQL RAG & Factual Guardrails
 */
async function askAssistantAsync(question, isStuckMode = false, context = {}) {
  if (!question || typeof question !== 'string' || question.trim() === '') {
    return {
      answer: "Please provide a question or describe a problem regarding the Al Nawras Steel project.",
      recommendedSolution: "Type your query into the assistant input field.",
      actionRequired: "Enter a question or technical problem description.",
      projectStatus: "ON_TRACK",
      source: "System",
      page: null,
      relatedItems: [],
      verification: "SYSTEM",
      stuckBreakdown: null
    };
  }

  const q = question.toLowerCase().trim();
  
  // Pull live data directly from Neon PostgreSQL
  const memories = await getMemories();
  const doubts = await getDoubts();
  const decisions = await getDecisions();
  const settings = await getSettings();
  const handbookPages = getIndexedPages();

  // Matched memories, doubts, decisions, and handbook pages
  const matchedMemories = (memories || []).filter(m => 
    m.title.toLowerCase().includes(q) || 
    m.content.toLowerCase().includes(q) || 
    (m.solution && m.solution.toLowerCase().includes(q)) ||
    (m.tags && m.tags.some(t => t.toLowerCase().includes(q))) ||
    (context.module && m.relatedModule && m.relatedModule.toLowerCase() === context.module.toLowerCase())
  );

  const matchedDoubts = (doubts || []).filter(d => 
    d.question.toLowerCase().includes(q) || 
    d.answer.toLowerCase().includes(q) || 
    (d.finalSolution && d.finalSolution.toLowerCase().includes(q))
  );

  const matchedDecisions = (decisions || []).filter(dec => 
    dec.decision.toLowerCase().includes(q) || 
    dec.reason.toLowerCase().includes(q)
  );

  const matchedHandbook = handbookPages.filter(p => 
    p.section.toLowerCase().includes(q) || 
    p.content.toLowerCase().includes(q)
  );

  // Response attributes
  let answer = "";
  let recommendedSolution = "";
  let actionRequired = "";
  let projectStatus = settings.overallStatus || "ON_TRACK";
  let source = "Project Handbook & Knowledge Base";
  let page = null;
  let verification = "INTERNALLY_VERIFIED";
  let relatedItems = [];
  let stuckBreakdown = null;

  // 1. LinkedIn Query Matching (Strict Factual Categorization)
  if (q.includes("linkedin")) {
    answer = `[CLIENT CONFIRMED]: The client confirmed that the website must automatically display posts from the official Al Nawras Steel LinkedIn Company Page.\n\n` +
             `[TECHNICAL PROPOSAL]: Possible implementation approaches include Solution B (Scheduled API Polling) updating the local database, or Solution A (Webhooks) subject to API availability and permissions.\n\n` +
             `[VERIFIED CAPABILITY]: Pending live OAuth credential verification and API payload testing.\n\n` +
             `[UNKNOWN]: Actual synchronization latency and live API rate limits until live POC testing is completed.`;
             
    recommendedSolution = "Execute Week 2 LinkedIn Integration POC to test OAuth API authorization, verify permissions, and test actual post payload retrieval.";
    actionRequired = "Collect LinkedIn Developer Portal Admin authorization from Client Executive (Dependency DEP-002).";
    projectStatus = "ON_TRACK";
    source = "Client Decision / Handbook Page 8";
    page = 8;
    verification = "CLIENT_CONFIRMED";
    relatedItems = ["Task TSK-003: LinkedIn Integration POC", "Dependency DEP-002: LinkedIn Admin Auth", "Decision DEC-001: Auto-Display LinkedIn Posts"];
  } 
  // 2. CRM Integration Query Matching
  else if (q.includes("crm") || q.includes("lead")) {
    answer = "Lead form submissions dispatches to server API `/api/lead`, stores payload in local database queue with PENDING status, then proxies payload to Enterprise CRM API.";
    recommendedSolution = "If CRM API is offline or documentation is delayed, local database queue buffers leads. Server worker retries dispatches 3x automatically without losing buyer submissions.";
    actionRequired = "Collect CRM API endpoints and API keys from Client IT Lead (Task TSK-002 / Dependency DEP-001).";
    projectStatus = "AT_RISK";
    source = "Architecture Specification / Handbook Page 12";
    page = 12;
    verification = "CLIENT_CONFIRMED";
    relatedItems = ["Task TSK-004: CRM Lead Queue Proxy Engine", "Dependency DEP-001: CRM API Docs", "Risk RSK-002: API Credential Delay"];
  }
  // 3. Content / SEO / AI Hallucinations Query Matching
  else if (q.includes("content") || q.includes("seo") || q.includes("ai") || q.includes("fake") || q.includes("fact")) {
    answer = "Do NOT publish generic, fabricated, or unverified content simply to fill pages or target keywords. AI is strictly a drafting tool—the client is the sole authoritative source of factual truth.";
    recommendedSolution = "Enforce 7-step pipeline: Client Facts -> Architecture -> AI Drafting -> Internal Fact Audit -> Client Sign-Off -> Production.";
    actionRequired = "Collect verified plant machinery specs, yard acreage, and ISO certificate PDFs before writing sector page copy.";
    projectStatus = "ON_TRACK";
    source = "Content Verification Policy / Handbook Page 3";
    page = 3;
    verification = "CLIENT_CONFIRMED";
    relatedItems = ["Memory MEM-002: Content Guardrails", "Task TSK-005: Industry Landing Pages", "Risk RSK-001: Content Delays"];
  }
  // 4. Meetings / Cadence / Reports Query Matching
  else if (q.includes("meeting") || q.includes("report") || q.includes("friday") || q.includes("cadence")) {
    answer = "The project enforces a 3x weekly meeting schedule: Monday Kickoff (10 AM GST), Wednesday Sync (2 PM GST), and Friday Review & Demo (4 PM GST). One Weekly Progress Report is delivered every Friday.";
    recommendedSolution = "Use the Weekly Progress Report Generator module to auto-aggregate completed tasks, open blockers, decisions, and upcoming sprint goals every Friday afternoon.";
    actionRequired = "Submit Weekly Progress Report #1 by Friday afternoon.";
    projectStatus = "ON_TRACK";
    source = "Governance Protocol / Handbook Page 6";
    page = 6;
    verification = "CLIENT_CONFIRMED";
    relatedItems = ["Meeting MTG-001: Mon Kickoff", "Meeting MTG-003: Fri Review", "Report REP-001: Week 1 Report"];
  }
  // 5. Matched Doubts
  else if (matchedDoubts.length > 0) {
    const d = matchedDoubts[0];
    answer = d.answer || d.question;
    recommendedSolution = d.finalSolution || d.investigation;
    actionRequired = `Review solved Doubt #${d.id} and confirm implementation.`;
    projectStatus = "ON_TRACK";
    source = d.source || "Solved Doubts Knowledge Base";
    page = d.pdfPage || null;
    verification = "INTERNALLY_VERIFIED";
    relatedItems = [`Doubt #${d.id}: ${d.question}`];
  }
  // 6. Matched Memories
  else if (matchedMemories.length > 0) {
    const m = matchedMemories[0];
    answer = m.content;
    recommendedSolution = m.solution || "Follow verified project memory guidelines.";
    actionRequired = "Proceed with execution according to memory protocol.";
    projectStatus = "ON_TRACK";
    source = m.source || "Project Memory";
    page = m.pdfPage || null;
    verification = m.verificationStatus || "CLIENT_CONFIRMED";
    relatedItems = [`Memory #${m.id}: ${m.title}`];
  }
  // 7. Matched Handbook Pages
  else if (matchedHandbook.length > 0) {
    const p = matchedHandbook[0];
    answer = `Found relevant guidance in ${p.section}: ${p.content.substring(0, 250)}...`;
    recommendedSolution = `Refer to Page ${p.page} of the Al Nawras Steel Technical Execution Handbook for full details.`;
    actionRequired = `Open Handbook Page ${p.page} in PDF viewer for complete reference.`;
    projectStatus = "ON_TRACK";
    source = `Handbook — Page ${p.page}`;
    page = p.page;
    verification = "INTERNALLY_VERIFIED";
    relatedItems = [`Handbook Section: ${p.section}`];
  }
  // Fallback
  else {
    answer = "I searched the Al Nawras Steel project knowledge base in Neon PostgreSQL (Project Memory, Solved Doubts, Decisions, Meetings, and Execution Handbook PDF).";
    recommendedSolution = "For specific technical questions, ensure your question includes keywords like 'LinkedIn', 'CRM', 'Content', 'Meetings', 'Tasks', or 'SEO'.";
    actionRequired = "If this is a new technical issue, log it as a new Doubt or Memory using the buttons below.";
    projectStatus = settings.overallStatus || "ON_TRACK";
    source = "Neon PostgreSQL Knowledge Search";
    page = null;
    verification = "ASSUMPTION";
    relatedItems = [];
  }

  // Generate Structured Breakdown for Stuck Mode
  if (isStuckMode) {
    stuckBreakdown = {
      whatWeKnow: answer,
      whatWeDontKnow: q.includes("crm") 
        ? "Exact CRM authentication endpoints and API authorization header keys from client IT."
        : q.includes("linkedin")
        ? "Live OAuth token permissions and response limits prior to live POC test."
        : "Specific unconfirmed edge-case requirements from external third-party services.",
      previousSolutions: matchedDoubts.length > 0 ? matchedDoubts[0].finalSolution : "Refer to Handbook Page 12 local lead queue architectural pattern.",
      recommendedSolution: recommendedSolution,
      nextAction: actionRequired,
      clientActionRequired: q.includes("crm") 
        ? "Provide CRM API Endpoints & Auth Keys (Dependency DEP-001)"
        : q.includes("linkedin")
        ? "Grant LinkedIn Company Page Admin Access (Dependency DEP-002)"
        : "Review and sign off on technical proposal",
      source: source,
      page: page
    };

    answer = `[🚨 STUCK MODE TROUBLESHOOTING]: ${answer}`;
  }

  return {
    query: question,
    isStuckMode,
    context,
    answer,
    recommendedSolution,
    actionRequired,
    projectStatus,
    source,
    page,
    verification,
    relatedItems,
    stuckBreakdown
  };
}

module.exports = {
  askAssistant: askAssistantAsync
};
