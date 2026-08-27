# API Integration Guide — iOS

## Service Implementation: `Services/APIService.swift`

All iOS network requests target versioned `/api/v1/*` REST endpoints on the Express server:

- `GET /api/v1/health` — Connection & database health check
- `GET /api/v1/dashboard` — Project metrics & stats
- `GET /api/v1/tasks` & `POST /api/v1/tasks` — Task CRUD
- `GET /api/v1/memories` & `POST /api/v1/memories` — Project Memory CRUD
- `GET /api/v1/doubts` & `POST /api/v1/doubts` — Doubts & Solutions
- `POST /api/v1/ai/ask` — AI Assistant query with RAG context
- `POST /api/v1/ai/stuck` — Emergency Stuck Mode breakdown
- `POST /api/v1/sync/batch` — Offline queue batch synchronization

## Security Protocol
Neon database URL (`DATABASE_URL`) and server secrets are strictly kept server-side and never compiled into Swift binaries.
