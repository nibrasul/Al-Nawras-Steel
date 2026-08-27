# Offline Queue & Batch Synchronization Protocol

## Implementation: `Services/OfflineQueueManager.swift`

When network connection is lost (`NWPathMonitor` reports `isConnected == false`):

1. Operation is assigned a unique ID (`OP-IOS-<timestamp>-<uuid>`).
2. Payload is stored locally in `UserDefaults` (`alnawras_ios_offline_queue`).
3. When network reconnects, `syncWithServer(apiService:)` posts all pending items in a single HTTP request to `/api/v1/sync/batch`.
4. Server inserts/upserts records into Neon PostgreSQL using `ON CONFLICT (id) DO UPDATE` idempotency.
