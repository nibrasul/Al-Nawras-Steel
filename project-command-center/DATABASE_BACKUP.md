# Database Backup Protocol

## Legacy Storage Preservation

The previous JSON database file located at:

```text
project-command-center/data/db.json
```

is preserved in its entirety as a legacy migration source and backup snapshot.

Do NOT delete `db.json`.

All live CRUD operations persist directly to Neon PostgreSQL via `lib/neon_store.js`.
