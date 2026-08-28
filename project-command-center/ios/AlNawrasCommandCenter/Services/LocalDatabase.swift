import Foundation
import Combine

@MainActor
public final class LocalDatabase: ObservableObject {
    public static let shared = LocalDatabase()

    @Published public var tasks: [TaskEntity] = []
    @Published public var memories: [MemoryEntity] = []
    @Published public var memoryVersions: [MemoryVersionEntity] = []
    @Published public var doubts: [DoubtEntity] = []
    @Published public var decisions: [DecisionEntity] = []
    @Published public var meetings: [MeetingEntity] = []
    @Published public var documents: [DocumentEntity] = []
    @Published public var downloads: [DownloadItemEntity] = []
    @Published public var syncOperations: [SyncOperationEntity] = []

    private let dbFileURL: URL

    public init() {
        let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        self.dbFileURL = docs.appendingPathComponent("alnawras_command_local_db.json")
        loadLocalStore()
    }

    public func loadLocalStore() {
        if FileManager.default.fileExists(atPath: dbFileURL.path),
           let data = try? Data(contentsOf: dbFileURL),
           let store = try? JSONDecoder().decode(LocalStoreData.self, from: data) {
            self.tasks = store.tasks
            self.memories = store.memories
            self.memoryVersions = store.memoryVersions
            self.doubts = store.doubts
            self.decisions = store.decisions
            self.meetings = store.meetings
            self.documents = store.documents
            self.downloads = store.downloads
            self.syncOperations = store.syncOperations
        } else {
            seedDefaultData()
        }
    }

    public func saveLocalStore() {
        let store = LocalStoreData(
            tasks: tasks,
            memories: memories,
            memoryVersions: memoryVersions,
            doubts: doubts,
            decisions: decisions,
            meetings: meetings,
            documents: documents,
            downloads: downloads,
            syncOperations: syncOperations
        )
        if let data = try? JSONEncoder().encode(store) {
            try? data.write(to: dbFileURL)
        }
    }

    private func seedDefaultData() {
        self.tasks = [
            TaskEntity(id: "TSK-001", title: "Complete Phase 6 Offline Architecture Implementation", taskDescription: "Ensure app runs 100% offline on iPhone 8 with local persistence.", priority: "CRITICAL", status: "IN_PROGRESS", category: "Core App", dueDate: "Today"),
            TaskEntity(id: "TSK-002", title: "Verify CRM API Documentation with Client IT", taskDescription: "Request official CRM lead submission API specification.", priority: "HIGH", status: "BLOCKED", category: "CRM Integration", dueDate: "Tomorrow", isBlocked: true, blockedReason: "Awaiting Client IT response"),
            TaskEntity(id: "TSK-003", title: "Review LinkedIn Auto-Feed Synchronization", taskDescription: "Ensure official Al Nawras Steel LinkedIn page posts update automatically.", priority: "MEDIUM", status: "TODO", category: "Social Integration", dueDate: "Next Week")
        ]

        self.memories = [
            MemoryEntity(id: "MEM-001", title: "LinkedIn Feed Auto Display Requirement", category: "Requirements", content: "The website must automatically fetch and render company posts from the official Al Nawras Steel LinkedIn page.", source: "Client Kickoff Meeting", sourceType: "MEETING", verificationStatus: "CLIENT_CONFIRMED", clientConfirmed: true),
            MemoryEntity(id: "MEM-002", title: "Neon PostgreSQL Cloud Single Source of Truth", category: "Architecture", content: "Neon PostgreSQL hosted on AWS is the single cloud database source of truth for Web & iOS companion apps.", source: "Technical Architecture Specs", sourceType: "DOCUMENT_PARSER", verificationStatus: "INTERNALLY_VERIFIED", clientConfirmed: false)
        ]

        self.decisions = [
            DecisionEntity(id: "DEC-001", date: ISO8601DateFormatter().string(from: Date()), decisionText: "Use Express backend on port 3100 as API proxy for Neon PostgreSQL", reasonText: "Keeps database credentials server-side and secure from client decompilation.", approvedBy: "Project Architect", relatedModule: "Backend Infrastructure")
        ]

        self.downloads = [
            DownloadItemEntity(id: "PKG-DATA", name: "Project Data", itemDescription: "Tasks, memories, doubts, decisions, and meeting records.", category: "Core Data", totalBytes: 15_400_000, downloadedBytes: 15_400_000, progressPercent: 100.0, status: "COMPLETED"),
            DownloadItemEntity(id: "PKG-HANDBOOK", name: "Execution Handbook PDF", itemDescription: "Al Nawras Steel technical handbook (18 pages).", category: "Documents", totalBytes: 8_200_000, downloadedBytes: 8_200_000, progressPercent: 100.0, status: "COMPLETED"),
            DownloadItemEntity(id: "PKG-KNOWLEDGE", name: "Knowledge RAG Chunks", itemDescription: "Indexed chunks for offline AI search.", category: "AI Knowledge", totalBytes: 4_500_000, downloadedBytes: 4_500_000, progressPercent: 100.0, status: "COMPLETED"),
            DownloadItemEntity(id: "PKG-MODEL", name: "Offline AI Personal Model", itemDescription: "On-device AI model for offline assistant queries.", category: "AI Engine", totalBytes: 1_200_000_000, downloadedBytes: 1_200_000_000, progressPercent: 100.0, status: "COMPLETED")
        ]

        saveLocalStore()
    }

    public func insertTask(_ task: TaskEntity) {
        tasks.insert(task, at: 0)
        saveLocalStore()
    }

    public func updateTask(_ task: TaskEntity) {
        if let idx = tasks.firstIndex(where: { $0.id == task.id }) {
            tasks[idx] = task
            saveLocalStore()
        }
    }

    public func deleteTask(id: String) {
        tasks.removeAll { $0.id == id }
        saveLocalStore()
    }

    public func insertMemory(_ mem: MemoryEntity) {
        memories.insert(mem, at: 0)
        saveLocalStore()
    }

    public func insertDecision(_ dec: DecisionEntity) {
        decisions.insert(dec, at: 0)
        saveLocalStore()
    }

    public func insertMeeting(_ mtg: MeetingEntity) {
        meetings.insert(mtg, at: 0)
        saveLocalStore()
    }
}

public struct LocalStoreData: Codable {
    public var tasks: [TaskEntity]
    public var memories: [MemoryEntity]
    public var memoryVersions: [MemoryVersionEntity]
    public var doubts: [DoubtEntity]
    public var decisions: [DecisionEntity]
    public var meetings: [MeetingEntity]
    public var documents: [DocumentEntity]
    public var downloads: [DownloadItemEntity]
    public var syncOperations: [SyncOperationEntity]
}
