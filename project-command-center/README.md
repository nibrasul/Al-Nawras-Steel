# Al Nawras Steel — Project Command Center & AI Assistant

An isolated, self-contained internal developer project-management operating system and RAG AI knowledge assistant for the **Al Nawras Steel Website Revamp & Digital Integration Project** (`ANS-WEB-2026`).

---

## 🔒 ABSOLUTE NON-DISRUPTION GUARANTEE

The Project Command Center lives **100% inside `project-command-center/`**. Zero existing website production files, routes, components, database schemas, or dependencies in the main Al Nawras project root have been modified.

* Main Website Port: `http://localhost:3000` (Untouched)
* Command Center Port: `http://localhost:3100` (Isolated)

---

## 🚀 QUICK START & RUN INSTRUCTIONS

```bash
# 1. Navigate to isolated Command Center directory
cd project-command-center

# 2. Install isolated dependencies (already installed)
npm install

# 3. Start Command Center server
npm run dev
```

Open your browser to: **`http://localhost:3100`**

---

## 🌟 CORE CAPABILITIES

1. **AI Project Assistant & 🚨 I'M STUCK Mode**:
   - Answers technical project questions using verified context retrieved from Project Memory, Solved Doubts, Decisions, Meetings, and the Execution Handbook PDF.
   - Outputs structured answers: `ANSWER`, `RECOMMENDED SOLUTION`, `ACTION REQUIRED`, `PROJECT STATUS`, `SOURCE & PAGE REFERENCE`.

2. **PDF Page-Indexed Knowledge Base & Viewer**:
   - Parses `AL_NAWRAS_STEEL_PROJECT_EXECUTION_HANDBOOK.pdf` page by page.
   - Clicking any page citation (e.g., *Handbook Page 22*) launches an integrated PDF viewer positioned directly at page 22. Zero hallucinated page numbers.

3. **Living Project Memory & Doubt Management**:
   - Log new doubts, investigations, and solutions.
   - Solved doubts automatically promote into permanent Project Memory.

4. **3x Weekly Meetings & Report Generator**:
   - Track Monday Kickoff, Wednesday Sync, and Friday Review meetings.
   - Auto-generate formatted Friday progress reports.

5. **Search Everything (Cmd + K)**:
   - Unified instant search across Tasks, Doubts, Memories, Handbook Pages, Decisions, Meetings, Risks, and Dependencies.

---

## 📁 DOCUMENTATION INDEX

* [ARCHITECTURE.md](./ARCHITECTURE.md) — Isolated server architecture & RAG context priority.
* [SETUP.md](./SETUP.md) — Local setup, port configuration, and environment vars.
* [DATABASE.md](./DATABASE.md) — Local persistent JSON database schema & atomic backup strategy.
* [AI_KNOWLEDGE.md](./AI_KNOWLEDGE.md) — AI retrieval logic & citation verification rules.
* [MEMORY_SYSTEM.md](./MEMORY_SYSTEM.md) — Project Memory lifecycle & verification status engine.
* [PDF_INDEXING.md](./PDF_INDEXING.md) — PDF text parsing & page-level index mapping.
* [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) — "I'm Stuck" mode operation & common solutions.
* [SECURITY.md](./SECURITY.md) — Credential protection & isolated API proxy rules.
* [CHANGELOG.md](./CHANGELOG.md) — Isolated Command Center change history.
