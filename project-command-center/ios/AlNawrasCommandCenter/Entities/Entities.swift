import Foundation

public struct TaskEntity: Identifiable, Codable {
    public var id: String
    public var title: String
    public var taskDescription: String
    public var priority: String
    public var status: String
    public var category: String
    public var dueDate: String
    public var assignedTo: String
    public var isBlocked: Bool
    public var blockedReason: String?
    public var sourceDocument: String?
    public var pdfPage: Int?
    public var reminderEnabled: Bool
    public var reminderDate: Date?
    public var reminderTime: String?
    public var reminderOffset: String?
    public var reminderIdentifier: String?
    public var reminderStatus: String // NONE, SCHEDULED, DELIVERED, CANCELLED, COMPLETED
    public var createdAt: String
    public var updatedAt: String
    public var syncStatus: String
    public var serverVersion: Int

    public init(
        id: String = UUID().uuidString,
        title: String,
        taskDescription: String = "",
        priority: String = "MEDIUM",
        status: String = "TODO",
        category: String = "General",
        dueDate: String = "",
        assignedTo: String = "Team",
        isBlocked: Bool = false,
        blockedReason: String? = nil,
        sourceDocument: String? = nil,
        pdfPage: Int? = nil,
        reminderEnabled: Bool = false,
        reminderDate: Date? = nil,
        reminderTime: String? = nil,
        reminderOffset: String? = nil,
        reminderIdentifier: String? = nil,
        reminderStatus: String = "NONE",
        createdAt: String = ISO8601DateFormatter().string(from: Date()),
        updatedAt: String = ISO8601DateFormatter().string(from: Date()),
        syncStatus: String = "PENDING_UPLOAD",
        serverVersion: Int = 1
    ) {
        self.id = id
        self.title = title
        self.taskDescription = taskDescription
        self.priority = priority
        self.status = status
        self.category = category
        self.dueDate = dueDate
        self.assignedTo = assignedTo
        self.isBlocked = isBlocked
        self.blockedReason = blockedReason
        self.sourceDocument = sourceDocument
        self.pdfPage = pdfPage
        self.reminderEnabled = reminderEnabled
        self.reminderDate = reminderDate
        self.reminderTime = reminderTime
        self.reminderOffset = reminderOffset
        self.reminderIdentifier = reminderIdentifier
        self.reminderStatus = reminderStatus
        self.createdAt = createdAt
        self.updatedAt = updatedAt
        self.syncStatus = syncStatus
        self.serverVersion = serverVersion
    }
}

public struct MemoryEntity: Identifiable, Codable {
    public var id: String
    public var title: String
    public var category: String
    public var content: String
    public var problem: String
    public var solution: String
    public var source: String
    public var sourceType: String
    public var verificationStatus: String
    public var clientConfirmed: Bool
    public var tagsJson: String
    public var relatedModule: String
    public var pdfPage: Int?
    public var isArchived: Bool
    public var createdAt: String
    public var updatedAt: String
    public var syncStatus: String
    public var serverVersion: Int

    public init(
        id: String = UUID().uuidString,
        title: String,
        category: String = "Requirements",
        content: String,
        problem: String = "",
        solution: String = "",
        source: String = "Manual",
        sourceType: String = "MANUAL_INPUT",
        verificationStatus: String = "AI_EXTRACTED",
        clientConfirmed: Bool = false,
        tagsJson: String = "[]",
        relatedModule: String = "General",
        pdfPage: Int? = nil,
        isArchived: Bool = false,
        createdAt: String = ISO8601DateFormatter().string(from: Date()),
        updatedAt: String = ISO8601DateFormatter().string(from: Date()),
        syncStatus: String = "PENDING_UPLOAD",
        serverVersion: Int = 1
    ) {
        self.id = id
        self.title = title
        self.category = category
        self.content = content
        self.problem = problem
        self.solution = solution
        self.source = source
        self.sourceType = sourceType
        self.verificationStatus = verificationStatus
        self.clientConfirmed = clientConfirmed
        self.tagsJson = tagsJson
        self.relatedModule = relatedModule
        self.pdfPage = pdfPage
        self.isArchived = isArchived
        self.createdAt = createdAt
        self.updatedAt = updatedAt
        self.syncStatus = syncStatus
        self.serverVersion = serverVersion
    }
}

public struct MemoryVersionEntity: Identifiable, Codable {
    public var id: String
    public var memoryId: String
    public var versionNumber: Int
    public var previousTitle: String
    public var previousContent: String
    public var previousStatus: String
    public var previousCategory: String
    public var changedAt: String
    public var changeReason: String?

    public init(
        id: String = UUID().uuidString,
        memoryId: String,
        versionNumber: Int,
        previousTitle: String,
        previousContent: String,
        previousStatus: String,
        previousCategory: String,
        changedAt: String = ISO8601DateFormatter().string(from: Date()),
        changeReason: String? = nil
    ) {
        self.id = id
        self.memoryId = memoryId
        self.versionNumber = versionNumber
        self.previousTitle = previousTitle
        self.previousContent = previousContent
        self.previousStatus = previousStatus
        self.previousCategory = previousCategory
        self.changedAt = changedAt
        self.changeReason = changeReason
    }
}

public struct DoubtEntity: Identifiable, Codable {
    public var id: String
    public var doubtQuestion: String
    public var context: String
    public var category: String
    public var priority: String
    public var status: String
    public var resolution: String?
    public var pdfPage: Int?
    public var createdAt: String
    public var updatedAt: String
    public var syncStatus: String

    public init(
        id: String = UUID().uuidString,
        doubtQuestion: String,
        context: String = "",
        category: String = "General",
        priority: String = "MEDIUM",
        status: String = "OPEN",
        resolution: String? = nil,
        pdfPage: Int? = nil,
        createdAt: String = ISO8601DateFormatter().string(from: Date()),
        updatedAt: String = ISO8601DateFormatter().string(from: Date()),
        syncStatus: String = "PENDING_UPLOAD"
    ) {
        self.id = id
        self.doubtQuestion = doubtQuestion
        self.context = context
        self.category = category
        self.priority = priority
        self.status = status
        self.resolution = resolution
        self.pdfPage = pdfPage
        self.createdAt = createdAt
        self.updatedAt = updatedAt
        self.syncStatus = syncStatus
    }
}

public struct DecisionEntity: Identifiable, Codable {
    public var id: String
    public var date: String
    public var decisionText: String
    public var reasonText: String
    public var impactText: String
    public var approvedBy: String
    public var relatedModule: String
    public var pdfPage: Int?
    public var createdAt: String
    public var syncStatus: String

    public init(
        id: String = UUID().uuidString,
        date: String = ISO8601DateFormatter().string(from: Date()),
        decisionText: String,
        reasonText: String = "",
        impactText: String = "",
        approvedBy: String = "Client",
        relatedModule: String = "General",
        pdfPage: Int? = nil,
        createdAt: String = ISO8601DateFormatter().string(from: Date()),
        syncStatus: String = "PENDING_UPLOAD"
    ) {
        self.id = id
        self.date = date
        self.decisionText = decisionText
        self.reasonText = reasonText
        self.impactText = impactText
        self.approvedBy = approvedBy
        self.relatedModule = relatedModule
        self.pdfPage = pdfPage
        self.createdAt = createdAt
        self.syncStatus = syncStatus
    }
}

public struct MeetingEntity: Identifiable, Codable {
    public var id: String
    public var title: String
    public var date: String
    public var attendeesJson: String
    public var summary: String
    public var decisionsJson: String
    public var actionItemsJson: String
    public var syncStatus: String

    public init(
        id: String = UUID().uuidString,
        title: String,
        date: String = ISO8601DateFormatter().string(from: Date()),
        attendeesJson: String = "[]",
        summary: String = "",
        decisionsJson: String = "[]",
        actionItemsJson: String = "[]",
        syncStatus: String = "PENDING_UPLOAD"
    ) {
        self.id = id
        self.title = title
        self.date = date
        self.attendeesJson = attendeesJson
        self.summary = summary
        self.decisionsJson = decisionsJson
        self.actionItemsJson = actionItemsJson
        self.syncStatus = syncStatus
    }
}

public struct DocumentEntity: Identifiable, Codable {
    public var id: String
    public var filename: String
    public var fileType: String
    public var fileSize: Int
    public var totalPages: Int
    public var localPath: String
    public var isDownloaded: Bool
    public var cloudSyncStatus: String
    public var createdAt: String

    public init(
        id: String = UUID().uuidString,
        filename: String,
        fileType: String,
        fileSize: Int,
        totalPages: Int = 1,
        localPath: String = "",
        isDownloaded: Bool = true,
        cloudSyncStatus: String = "SYNCED",
        createdAt: String = ISO8601DateFormatter().string(from: Date())
    ) {
        self.id = id
        self.filename = filename
        self.fileType = fileType
        self.fileSize = fileSize
        self.totalPages = totalPages
        self.localPath = localPath
        self.isDownloaded = isDownloaded
        self.cloudSyncStatus = cloudSyncStatus
        self.createdAt = createdAt
    }
}

public struct DownloadItemEntity: Identifiable, Codable {
    public var id: String
    public var name: String
    public var itemDescription: String
    public var category: String
    public var totalBytes: Int64
    public var downloadedBytes: Int64
    public var progressPercent: Double
    public var status: String
    public var priority: Int
    public var localPath: String
    public var createdAt: String

    public init(
        id: String,
        name: String,
        itemDescription: String,
        category: String,
        totalBytes: Int64 = 0,
        downloadedBytes: Int64 = 0,
        progressPercent: Double = 0.0,
        status: String = "NOT_STARTED",
        priority: Int = 1,
        localPath: String = "",
        createdAt: String = ISO8601DateFormatter().string(from: Date())
    ) {
        self.id = id
        self.name = name
        self.itemDescription = itemDescription
        self.category = category
        self.totalBytes = totalBytes
        self.downloadedBytes = downloadedBytes
        self.progressPercent = progressPercent
        self.status = status
        self.priority = priority
        self.localPath = localPath
        self.createdAt = createdAt
    }
}

public struct AIConversationEntity: Identifiable, Codable {
    public var id: String
    public var title: String
    public var createdAt: String
    public var lastMessageAt: String

    public init(
        id: String = UUID().uuidString,
        title: String = "New Conversation",
        createdAt: String = ISO8601DateFormatter().string(from: Date()),
        lastMessageAt: String = ISO8601DateFormatter().string(from: Date())
    ) {
        self.id = id
        self.title = title
        self.createdAt = createdAt
        self.lastMessageAt = lastMessageAt
    }
}

public struct AIMessageEntity: Identifiable, Codable {
    public var id: String
    public var conversationId: String
    public var sender: String
    public var text: String
    public var sourceDocument: String?
    public var pageNumber: Int?
    public var verificationStatus: String?
    public var timestamp: String

    public init(
        id: String = UUID().uuidString,
        conversationId: String,
        sender: String,
        text: String,
        sourceDocument: String? = nil,
        pageNumber: Int? = nil,
        verificationStatus: String? = nil,
        timestamp: String = ISO8601DateFormatter().string(from: Date())
    ) {
        self.id = id
        self.conversationId = conversationId
        self.sender = sender
        self.text = text
        self.sourceDocument = sourceDocument
        self.pageNumber = pageNumber
        self.verificationStatus = verificationStatus
        self.timestamp = timestamp
    }
}

public struct SyncOperationEntity: Identifiable, Codable {
    public var operationId: String
    public var id: String { operationId }
    public var entityType: String
    public var action: String
    public var payloadJson: String
    public var syncStatus: String
    public var retryCount: Int
    public var createdAt: String

    public init(
        operationId: String = "OP-IOS-\(Date().timeIntervalSince1970)-\(UUID().uuidString.prefix(4))",
        entityType: String,
        action: String,
        payloadJson: String,
        syncStatus: String = "QUEUED",
        retryCount: Int = 0,
        createdAt: String = ISO8601DateFormatter().string(from: Date())
    ) {
        self.operationId = operationId
        self.entityType = entityType
        self.action = action
        self.payloadJson = payloadJson
        self.syncStatus = syncStatus
        self.retryCount = retryCount
        self.createdAt = createdAt
    }
}

public struct TaskReminderEntity: Identifiable, Codable {
    public var id: String
    public var taskId: String
    public var taskTitle: String
    public var scheduledAt: Date
    public var reminderTimeText: String
    public var reminderType: String // "BEFORE_OFFICE", "CUSTOM_TIME", "DUE_TIME", "OFFSET"
    public var status: String // "SCHEDULED", "DELIVERED", "CANCELLED", "COMPLETED", "SNOOZED"
    public var notificationIdentifier: String
    public var createdAt: String
    public var updatedAt: String

    public init(
        id: String = UUID().uuidString,
        taskId: String,
        taskTitle: String = "",
        scheduledAt: Date,
        reminderTimeText: String = "09:00 AM",
        reminderType: String = "BEFORE_OFFICE",
        status: String = "SCHEDULED",
        notificationIdentifier: String = "",
        createdAt: String = ISO8601DateFormatter().string(from: Date()),
        updatedAt: String = ISO8601DateFormatter().string(from: Date())
    ) {
        self.id = id
        self.taskId = taskId
        self.taskTitle = taskTitle
        self.scheduledAt = scheduledAt
        self.reminderTimeText = reminderTimeText
        self.reminderType = reminderType
        self.status = status
        self.notificationIdentifier = notificationIdentifier.isEmpty ? "task-reminder-\(taskId)" : notificationIdentifier
        self.createdAt = createdAt
        self.updatedAt = updatedAt
    }
}

public struct ProjectSettingsEntity: Codable {
    public var officeStartTime: String
    public var officeEndTime: String
    public var defaultReminderTime: String
    public var timezone: String
    public var notificationsEnabled: Bool
    public var dailySummaryEnabled: Bool
    public var weekendRemindersEnabled: Bool

    public static let `default` = ProjectSettingsEntity(
        officeStartTime: "10:00 AM",
        officeEndTime: "06:00 PM",
        defaultReminderTime: "09:00 AM",
        timezone: TimeZone.current.identifier,
        notificationsEnabled: true,
        dailySummaryEnabled: false,
        weekendRemindersEnabled: true
    )

    public init(
        officeStartTime: String = "10:00 AM",
        officeEndTime: String = "06:00 PM",
        defaultReminderTime: String = "09:00 AM",
        timezone: String = TimeZone.current.identifier,
        notificationsEnabled: Bool = true,
        dailySummaryEnabled: Bool = false,
        weekendRemindersEnabled: Bool = true
    ) {
        self.officeStartTime = officeStartTime
        self.officeEndTime = officeEndTime
        self.defaultReminderTime = defaultReminderTime
        self.timezone = timezone
        self.notificationsEnabled = notificationsEnabled
        self.dailySummaryEnabled = dailySummaryEnabled
        self.weekendRemindersEnabled = weekendRemindersEnabled
    }
}

