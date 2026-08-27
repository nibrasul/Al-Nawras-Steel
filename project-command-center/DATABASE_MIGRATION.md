# Database Migration Protocol — Neon PostgreSQL

## Migration Script (`lib/migrate_to_neon.js`)

The migration from legacy `data/db.json` to **Neon PostgreSQL** is automated and completely **idempotent**.

### Idempotency Mechanism
Each record from `db.json` uses its stable, original primary key (e.g. `TSK-001`, `MEM-001`, `DBT-001`, `DEC-001`).

Migration queries execute using `ON CONFLICT (id) DO UPDATE` logic:

```sql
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
  updated_at = CURRENT_TIMESTAMP;
```

Running `node lib/migrate_to_neon.js` multiple times will update existing records in place without creating duplicate records.

---

## Migration Execution & Verification

Run the migration command:

```bash
node lib/migrate_to_neon.js
```

### Verified Record Counts
- Tasks: 5 / 5
- Memories: 3 / 3
- Doubts: 2 / 2
- Meetings: 3 / 3
- Decisions: 2 / 2
- Risks: 3 / 3
- Dependencies: 3 / 3
- Content Items: 3 / 3
- SEO Items: 2 / 2
- Reports: 2 / 2

Legacy `data/db.json` remains completely preserved as a backup snapshot.
