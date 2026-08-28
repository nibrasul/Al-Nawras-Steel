import Foundation
import SwiftData
import Combine

@MainActor
public final class LocalDatabase: ObservableObject {
    public static let shared = LocalDatabase()

    public let modelContainer: ModelContainer
    public var mainContext: ModelContext {
        modelContainer.mainContext
    }

    public init() {
        do {
            let schema = Schema([
                TaskEntity.self,
                MemoryEntity.self,
                MemoryVersionEntity.self,
                DoubtEntity.self,
                DecisionEntity.self,
                MeetingEntity.self,
                DocumentEntity.self,
                DownloadItemEntity.self,
                AIConversationEntity.self,
                AIMessageEntity.self,
                SyncOperationEntity.self
            ])
            let modelConfiguration = ModelConfiguration(schema: schema, isStoredInMemoryOnly: false)
            self.modelContainer = try ModelContainer(for: schema, configurations: [modelConfiguration])
            seedInitialDataIfNeeded()
        } catch {
            fatalError("Failed to initialize SwiftData ModelContainer: \(error.localizedDescription)")
        }
    }

    private func seedInitialDataIfNeeded() {
        let descriptor = FetchDescriptor<TaskEntity>()
        let count = (try? mainContext.fetchCount(descriptor)) ?? 0
        if count == 0 {
            // Seed initial project tasks
            let defaultTasks = [
                TaskEntity(id: "TSK-001", title: "Complete Phase 6 Offline Architecture Implementation", taskDescription: "Ensure app runs 100% offline with SwiftData and local AI provider.", priority: "CRITICAL", status: "IN_PROGRESS", category: "Core App", dueDate: "Today"),
                TaskEntity(id: "TSK-002", title: "Verify CRM API Documentation with Client IT", taskDescription: "Request official CRM lead submission API specification.", priority: "HIGH", status: "BLOCKED", category: "CRM Integration", dueDate: "Tomorrow", isBlocked: true, blockedReason: "Awaiting Client IT response"),
                TaskEntity(id: "TSK-003", title: "Review LinkedIn Auto-Feed Synchronization", taskDescription: "Ensure official Al Nawras Steel LinkedIn page posts update automatically.", priority: "MEDIUM", status: "TODO", category: "Social Integration", dueDate: "Next Week")
            ]
            for t in defaultTasks { mainContext.insert(t) }

            // Seed initial memories
            let defaultMemories = [
                MemoryEntity(id: "MEM-001", title: "LinkedIn Feed Auto Display Requirement", category: "Requirements", content: "The website must automatically fetch and render company posts from the official Al Nawras Steel LinkedIn page.", source: "Client Kickoff Meeting", sourceType: "MEETING", verificationStatus: "CLIENT_CONFIRMED", clientConfirmed: true),
                MemoryEntity(id: "MEM-002", title: "Neon PostgreSQL Cloud Single Source of Truth", category: "Architecture", content: "Neon PostgreSQL hosted on AWS is the single cloud database source of truth for Web & iOS companion apps.", source: "Technical Architecture Specs", sourceType: "DOCUMENT_PARSER", verificationStatus: "INTERNALLY_VERIFIED", clientConfirmed: false)
            ]
            for m in defaultMemories { mainContext.insert(m) }

            // Seed initial decisions
            let defaultDecisions = [
                DecisionEntity(id: "DEC-001", date: ISO8601DateFormatter().string(from: Date()), decisionText: "Use Express backend on port 3100 as API proxy for Neon PostgreSQL", reasonText: "Keeps database credentials server-side and secure from client decompilation.", approvedBy: "Project Architect", relatedModule: "Backend Infrastructure")
            ]
            for d in defaultDecisions { mainContext.insert(d) }

            // Seed initial downloads
            let defaultDownloads = [
                DownloadItemEntity(id: "PKG-DATA", name: "Project Data", itemDescription: "Tasks, memories, doubts, decisions, and meeting records.", category: "Core Data", totalBytes: 15_400_000, downloadedBytes: 15_400_000, progressPercent: 100.0, status: "COMPLETED"),
                DownloadItemEntity(id: "PKG-HANDBOOK", name: "Execution Handbook PDF", itemDescription: "Al Nawras Steel technical handbook (18 pages).", category: "Documents", totalBytes: 8_200_000, downloadedBytes: 8_200_000, progressPercent: 100.0, status: "COMPLETED"),
                DownloadItemEntity(id: "PKG-KNOWLEDGE", name: "Knowledge RAG Chunks", itemDescription: "Indexed chunks for offline AI search.", category: "AI Knowledge", totalBytes: 4_500_000, downloadedBytes: 4_500_000, progressPercent: 100.0, status: "COMPLETED"),
                DownloadItemEntity(id: "PKG-MODEL", name: "Offline AI Personal Model", itemDescription: "On-device AI model for offline assistant queries.", category: "AI Engine", totalBytes: 1_200_000_000, downloadedBytes: 1_200_000_000, progressPercent: 100.0, status: "COMPLETED")
            ]
            for dw in defaultDownloads { mainContext.insert(dw) }

            try? mainContext.save()
        }
    }
}
