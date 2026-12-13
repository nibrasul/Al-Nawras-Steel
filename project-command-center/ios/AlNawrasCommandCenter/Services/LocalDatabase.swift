import Foundation
import Combine

@MainActor
public final class LocalDatabase: ObservableObject {
    public static let shared = LocalDatabase()

    @Published public var tasks: [TaskEntity] = []
    @Published public var taskReminders: [TaskReminderEntity] = []
    @Published public var projectSettings: ProjectSettingsEntity = ProjectSettingsEntity.default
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
            self.taskReminders = store.taskReminders ?? []
            self.projectSettings = store.projectSettings ?? ProjectSettingsEntity.default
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
            taskReminders: taskReminders,
            projectSettings: projectSettings,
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
        let calendar = Calendar.current
        let tomorrow9AM = calendar.date(bySettingHour: 9, minute: 0, second: 0, of: calendar.date(byAdding: .day, value: 1, to: Date()) ?? Date()) ?? Date()
        let today11AM = calendar.date(bySettingHour: 11, minute: 0, second: 0, of: Date()) ?? Date()

        self.tasks = [
            TaskEntity(
                id: "TSK-001",
                title: "Complete Phase 8 Offline Reminder Architecture",
                taskDescription: "Ensure task notifications fire offline at 9:00 AM without server dependency.",
                priority: "CRITICAL",
                status: "IN_PROGRESS",
                category: "Core App",
                dueDate: "Today",
                reminderEnabled: true,
                reminderDate: today11AM,
                reminderTime: "11:00 AM",
                reminderStatus: "SCHEDULED"
            ),
            TaskEntity(
                id: "TSK-002",
                title: "Verify CRM API Documentation with Client IT",
                taskDescription: "Request official CRM lead submission API specification.",
                priority: "HIGH",
                status: "BLOCKED",
                category: "CRM Integration",
                dueDate: "Tomorrow",
                isBlocked: true,
                blockedReason: "Awaiting Client IT response",
                reminderEnabled: true,
                reminderDate: tomorrow9AM,
                reminderTime: "09:00 AM",
                reminderStatus: "SCHEDULED"
            ),
            TaskEntity(
                id: "TSK-003",
                title: "Review LinkedIn Auto-Feed Synchronization",
                taskDescription: "Ensure official Al Nawras Steel LinkedIn page posts update automatically.",
                priority: "MEDIUM",
                status: "TODO",
                category: "Social Integration",
                dueDate: "Next Week",
                reminderEnabled: false,
                reminderStatus: "NONE"
            )
        ]

        self.taskReminders = [
            TaskReminderEntity(
                taskId: "TSK-001",
                taskTitle: "Complete Phase 8 Offline Reminder Architecture",
                scheduledAt: today11AM,
                reminderTimeText: "11:00 AM",
                reminderType: "BEFORE_OFFICE",
                status: "SCHEDULED"
            ),
            TaskReminderEntity(
                taskId: "TSK-002",
                taskTitle: "Verify CRM API Documentation with Client IT",
                scheduledAt: tomorrow9AM,
                reminderTimeText: "09:00 AM",
                reminderType: "BEFORE_OFFICE",
                status: "SCHEDULED"
            )
        ]

        self.projectSettings = ProjectSettingsEntity.default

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
        if task.reminderEnabled, let date = task.reminderDate {
            let rem = TaskReminderEntity(
                taskId: task.id,
                taskTitle: task.title,
                scheduledAt: date,
                reminderTimeText: task.reminderTime ?? "09:00 AM",
                reminderType: task.reminderOffset ?? "BEFORE_OFFICE",
                status: "SCHEDULED"
            )
            taskReminders.removeAll { $0.taskId == task.id }
            taskReminders.insert(rem, at: 0)
            TaskReminderManager.shared.scheduleTaskReminder(task: task, reminderDate: date)
        }
        saveLocalStore()
    }

    public func updateTask(_ task: TaskEntity) {
        if let idx = tasks.firstIndex(where: { $0.id == task.id }) {
            tasks[idx] = task
            if task.reminderEnabled, let date = task.reminderDate {
                let rem = TaskReminderEntity(
                    taskId: task.id,
                    taskTitle: task.title,
                    scheduledAt: date,
                    reminderTimeText: task.reminderTime ?? "09:00 AM",
                    reminderType: task.reminderOffset ?? "BEFORE_OFFICE",
                    status: "SCHEDULED"
                )
                taskReminders.removeAll { $0.taskId == task.id }
                taskReminders.insert(rem, at: 0)
                TaskReminderManager.shared.scheduleTaskReminder(task: task, reminderDate: date)
            } else {
                taskReminders.removeAll { $0.taskId == task.id }
                TaskReminderManager.shared.cancelTaskReminder(taskId: task.id)
            }
            saveLocalStore()
        }
    }

    public func completeTask(taskId: String) {
        if let idx = tasks.firstIndex(where: { $0.id == taskId }) {
            tasks[idx].status = "COMPLETED"
            tasks[idx].reminderStatus = "COMPLETED"
            TaskReminderManager.shared.cancelTaskReminder(taskId: taskId)
            if let remIdx = taskReminders.firstIndex(where: { $0.taskId == taskId }) {
                taskReminders[remIdx].status = "COMPLETED"
            }
            saveLocalStore()
        }
    }

    public func deleteTask(id: String) {
        tasks.removeAll { $0.id == id }
        taskReminders.removeAll { $0.taskId == id }
        TaskReminderManager.shared.cancelTaskReminder(taskId: id)
        saveLocalStore()
    }

    public func cancelReminder(for taskId: String) {
        if let idx = tasks.firstIndex(where: { $0.id == taskId }) {
            tasks[idx].reminderEnabled = false
            tasks[idx].reminderStatus = "CANCELLED"
        }
        if let remIdx = taskReminders.firstIndex(where: { $0.taskId == taskId }) {
            taskReminders[remIdx].status = "CANCELLED"
        }
        TaskReminderManager.shared.cancelTaskReminder(taskId: taskId)
        saveLocalStore()
    }

    public func updateProjectSettings(_ settings: ProjectSettingsEntity) {
        self.projectSettings = settings
        saveLocalStore()
        TaskReminderManager.shared.scheduleDailyMorningSummary(localDb: self)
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
    public var taskReminders: [TaskReminderEntity]?
    public var projectSettings: ProjectSettingsEntity?
    public var memories: [MemoryEntity]
    public var memoryVersions: [MemoryVersionEntity]
    public var doubts: [DoubtEntity]
    public var decisions: [DecisionEntity]
    public var meetings: [MeetingEntity]
    public var documents: [DocumentEntity]
    public var downloads: [DownloadItemEntity]
    public var syncOperations: [SyncOperationEntity]
}
