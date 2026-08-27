# Project Memory Management & Version History

The **Project Memory System** maintains the verified ground truth of the Al Nawras Steel Revamp project with version control and audit logging.

---

## 1. Full Memory CRUD Operations

- **CREATE**: Manually add or convert document extractions into memories.
- **READ**: Filter by category (`LinkedIn`, `CRM`, `SEO`, `Requirements`, `General`) or status (`CLIENT_CONFIRMED`, `INTERNALLY_VERIFIED`, `AI_EXTRACTED`).
- **EDIT**: Update title, content, status, or category. Saves previous version to `memory_versions` table.
- **DELETE**: Permanent removal with modal confirmation sheet (`DELETE FROM memories WHERE id = $1`).
- **ARCHIVE / RESTORE**: Toggle `ARCHIVED` status without losing record history.

---

## 2. Memory Version Control (`memory_versions`)

Whenever an existing memory is modified, its previous state is archived in `memory_versions`:

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | VARCHAR(50) | Unique version record ID |
| `memory_id` | VARCHAR(50) | Parent memory ID |
| `version_number` | INTEGER | Revision counter (1, 2, 3...) |
| `previous_title` | TEXT | Snapshot of title before edit |
| `previous_content` | TEXT | Snapshot of content before edit |
| `previous_status` | VARCHAR(50) | Snapshot of verification status |
| `changed_at` | TIMESTAMP | Timestamp of edit |
| `change_reason` | TEXT | Reason for revision |

---

## 3. Provenance Querying

When querying AI about project decisions (e.g., *"Why do we believe LinkedIn should update automatically?"*), the engine returns:
```text
CLIENT CONFIRMED: Automatically display posts from official Al Nawras Steel LinkedIn page.
Source: Client Discussion / Handbook Page 8
Verification: CLIENT_CONFIRMED
Provenance ID: MEM-001 (Version 2)
```
