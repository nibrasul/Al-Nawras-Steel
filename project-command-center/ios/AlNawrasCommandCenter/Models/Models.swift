import Foundation

// MARK: - Core Project Data Models

public struct TaskItem: Identifiable, Codable, Hashable {
    public var id: String
    public var title: String
    public var description: String?
    public var priority: String
    public var status: String
    public var dueDate: String?
    public var category: String?
    public var dependency: String?
    public var notes: String?

    public init(id: String, title: String, description: String? = nil, priority: String = "MEDIUM", status: String = "TODO", dueDate: String? = nil, category: String? = "General", dependency: String? = nil, notes: String? = nil) {
        self.id = id
        self.title = title
        self.description = description
        self.priority = priority
        self.status = status
        self.dueDate = dueDate
        self.category = category
        self.dependency = dependency
        self.notes = notes
    }
}

public struct MemoryItem: Identifiable, Codable, Hashable {
    public var id: String
    public var title: String
    public var category: String?
    public var content: String
    public var problem: String?
    public var solution: String?
    public var source: String?
    public var sourceType: String?
    public var verificationStatus: String
    public var clientConfirmed: Bool?
    public var tags: [String]?
    public var relatedModule: String?
    public var pdfPage: Int?
    public var createdDate: String?
}

public struct DoubtItem: Identifiable, Codable, Hashable {
    public var id: String
    public var question: String
    public var context: String?
    public var problem: String?
    public var whatTried: String?
    public var investigation: String?
    public var answer: String?
    public var finalSolution: String?
    public var status: String
    public var priority: String
    public var source: String?
    public var pdfPage: Int?
    public var createdDate: String?
    public var resolvedDate: String?
}

public struct MeetingItem: Identifiable, Codable, Hashable {
    public var id: String
    public var title: String
    public var date: String?
    public var time: String?
    public var type: String?
    public var attendees: [String]?
    public var agenda: String?
    public var discussion: String?
    public var decisions: String?
    public var actionItems: String?
    public var blockers: String?
    public var status: String
}

public struct DecisionItem: Identifiable, Codable, Hashable {
    public var id: String
    public var date: String?
    public var decision: String
    public var reason: String?
    public var impact: String?
    public var approvedBy: String?
    public var relatedModule: String?
    public var pdfPage: Int?
}

public struct RiskItem: Identifiable, Codable, Hashable {
    public var id: String
    public var risk: String
    public var probability: String?
    public var impact: String?
    public var severity: String
    public var status: String
    public var mitigation: String?
    public var owner: String?
    public var deadline: String?
    public var relatedModule: String?
}

public struct DependencyItem: Identifiable, Codable, Hashable {
    public var id: String
    public var item: String
    public var category: String?
    public var status: String
    public var responsiblePerson: String?
    public var dateRequested: String?
    public var notes: String?
}

public struct ContentItem: Identifiable, Codable, Hashable {
    public var id: String
    public var page: String
    public var status: String
    public var verification: String
    public var clientReview: String
    public var notes: String?
    public var isAiGenerated: Bool?
    public var clientConfirmed: Bool?
}

public struct SeoItem: Identifiable, Codable, Hashable {
    public var id: String
    public var page: String
    public var targetKeyword: String?
    public var title: String?
    public var metaDesc: String?
    public var schema: String?
    public var status: String
}

public struct CrmConfig: Codable, Hashable {
    public var status: String
    public var crmName: String
    public var endpoint: String
    public var hasCredentials: Bool
    public var retryCountMax: Int
    public var localQueueActive: Bool
    public var lastTestDate: String?
}

public struct LinkedinConfig: Codable, Hashable {
    public var status: String
    public var organizationId: String
    public var syncMode: String
    public var syncIntervalMinutes: Int
    public var lastSyncTimestamp: String?
    public var postsCount: Int
    public var hasAuthToken: Bool
}

public struct WeeklyReport: Identifiable, Codable, Hashable {
    public var id: String
    public var weekNumber: Int
    public var reportDate: String?
    public var reportingPeriod: String?
    public var preparedBy: String?
    public var overallStatus: String
    public var executiveSummary: String?
    public var completedThisWeek: [String]?
    public var workInProgress: [String]?
    public var clientInputsRequired: [String]?
    public var issuesBlockers: [String]?
    public var decisionsMade: [String]?
    public var nextWeekPlan: [String]?
}

public struct TimelineItem: Identifiable, Codable, Hashable {
    public var id: String
    public var date: String
    public var type: String
    public var title: String
    public var detail: String?
    public var pdfPage: Int?
}

public struct NotificationItem: Identifiable, Codable, Hashable {
    public var id: String
    public var type: String
    public var title: String
    public var message: String
    public var severity: String
    public var linkTab: String
    public var date: String?
}

public struct SettingsData: Codable, Hashable {
    public var projectName: String
    public var clientName: String
    public var projectCode: String
    public var currentWeek: Int
    public var totalWeeks: Int
    public var overallStatus: String
    public var aiProvider: String
    public var aiApiKey: String
}

public struct DashboardStats: Codable, Hashable {
    public var totalTasks: Int
    public var completedTasks: Int
    public var pendingTasks: Int
    public var openDoubts: Int
    public var resolvedDoubts: Int
    public var totalMemories: Int
    public var verifiedMemories: Int
    public var openBlockers: Int
    public var clientDependencies: Int
    public var pendingApprovals: Int
    public var upcomingMeetings: Int
    public var totalDecisions: Int
    public var totalReports: Int
}

public struct DashboardData: Codable {
    public var settings: SettingsData
    public var progressPercent: Int
    public var stats: DashboardStats
    public var recentTasks: [TaskItem]
    public var recentMemories: [MemoryItem]
    public var recentDoubts: [DoubtItem]
    public var recentDecisions: [DecisionItem]
    public var crmConfig: CrmConfig
    public var linkedinConfig: LinkedinConfig
}

public struct StuckBreakdown: Codable, Hashable {
    public var whatWeKnow: String?
    public var whatWeDontKnow: String?
    public var previousSolutions: String?
    public var recommendedSolution: String?
    public var nextAction: String?
    public var clientActionRequired: String?
    public var source: String?
    public var page: Int?
}

public struct AiResponse: Codable {
    public var query: String
    public var isStuckMode: Bool
    public var answer: String
    public var recommendedSolution: String
    public var actionRequired: String
    public var projectStatus: String
    public var source: String
    public var page: Int?
    public var verification: String
    public var relatedItems: [String]?
    public var stuckBreakdown: StuckBreakdown?
}

public struct OfflineOperation: Codable, Identifiable {
    public var id: String { operationId }
    public var operationId: String
    public var entityType: String
    public var action: String
    public var createdAt: String
    public var payloadData: Data
    public var syncStatus: String
}
