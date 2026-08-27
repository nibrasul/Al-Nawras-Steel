# Smart Task Creation & Extraction Engine

The **Smart Task Engine** allows creating tasks manually, from speech commands, or extracted directly from project documents.

---

## 1. Task Creation Methods

### Method A — Manual Entry
Standard task creation with title, description, priority (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`), category, due date, and dependency tagging.

### Method B — Voice Command Parsing (`POST /api/v1/tasks/from-speech`)
User speaks a task directive (e.g., *"Create a high priority task to verify CRM API credentials by Wednesday"*).
AI parses the transcript into a task preview JSON for explicit confirmation before saving to Neon.

### Method C — Document Task Extraction (`POST /api/v1/tasks/from-document`)
Analyzes uploaded PDF/DOCX files, identifies candidate task lines, and presents a multi-select batch review screen.

---

## 2. Mandatory Confirmation Policy
AI-extracted or speech-generated tasks are **never silently inserted**. They require explicit user confirmation via the preview modal.
