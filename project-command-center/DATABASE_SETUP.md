# Database Setup & Configuration Guide

## Environment Configuration

Create `project-command-center/.env` containing:

```env
DATABASE_URL="postgresql://neondb_owner:npg_Q4dC3kcyhsqm@ep-wild-fog-ayne4584-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require"
PORT=3100
HOST="0.0.0.0"
APP_URL="http://localhost:3100"
API_URL="http://localhost:3100/api/v1"
```

## Initializing Database Tables

On server startup (`node server.js`), `initNeonTables()` automatically executes `CREATE TABLE IF NOT EXISTS` statements for all 17 schema tables.

To manually re-run migration:

```bash
node lib/migrate_to_neon.js
```
