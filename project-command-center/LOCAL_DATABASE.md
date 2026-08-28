# SwiftData Local Persistence Architecture

The **SwiftData Local Database** (`Entities/Entities.swift` and `Services/LocalDatabase.swift`) serves as the primary runtime database for the iOS Command Center.

---

## 1. SwiftData Entity Models

| Entity Name | Description | Sync Tracking Attributes |
| :--- | :--- | :--- |
| `TaskEntity` | Project tasks, priorities, categories, blockers | `id`, `createdAt`, `updatedAt`, `syncStatus` |
| `MemoryEntity` | Verified knowledge, client requirements, sources | `id`, `createdAt`, `updatedAt`, `syncStatus` |
| `MemoryVersionEntity` | History revisions of edited memories | `id`, `memoryId`, `versionNumber`, `changedAt` |
| `DoubtEntity` | Open & solved technical doubts | `id`, `createdAt`, `updatedAt`, `syncStatus` |
| `DecisionEntity` | Logged client decisions & approved specs | `id`, `createdAt`, `syncStatus` |
| `MeetingEntity` | Meeting summaries & action items | `id`, `date`, `syncStatus` |
| `DocumentEntity` | Local document metadata & file paths | `id`, `fileType`, `cloudSyncStatus` |
| `DownloadItemEntity` | Package download progress & status | `id`, `totalBytes`, `downloadedBytes`, `status` |
| `AIConversationEntity` | Conversation chat sessions | `id`, `createdAt`, `lastMessageAt` |
| `AIMessageEntity` | Individual prompt/response messages | `id`, `conversationId`, `sourceDocument` |
| `SyncOperationEntity` | Pending offline mutations queue | `operationId`, `entityType`, `action`, `payloadJson` |

---

## 2. Zero-Second UI Startup Guarantee

All views (`DashboardView`, `TasksView`, `MemoryView`, `MeetingsView`) query SwiftData `@Query` properties directly. The application renders UI instantly upon launch even with Airplane Mode ON.
