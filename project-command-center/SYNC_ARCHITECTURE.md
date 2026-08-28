# Synchronization Architecture & Endpoints

The **Synchronization Engine** syncs local SwiftData changes with Neon PostgreSQL via Express backend APIs whenever internet connectivity is restored.

---

## 1. Incremental Sync Endpoints (`/api/v1/sync/*`)

- `GET /api/v1/sync/bootstrap`: Provides download manifests, SHA-256 package checksums, and package sizes.
- `POST /api/v1/sync/push`: Flushes local pending operations (`syncStatus = PENDING_UPLOAD`) to Neon PostgreSQL.
- `POST /api/v1/sync/pull`: Pulls incremental server updates.
- `POST /api/v1/sync/batch`: Batch sync endpoint.
- `GET /api/v1/sync/status`: Connection status check.

---

## 2. Conflict Resolution (`ConflictResolverView.swift`)

When a record is modified both locally on iOS and remotely on Neon:
- Flagged with `⚠ CONFLICT DETECTED`.
- Options: `Keep Mine`, `Keep Server`, `Merge`.
- Client-confirmed decisions are protected from silent overwrite.
