import Foundation
import SwiftData

public final class LocalRAGEngine {
    public static let shared = LocalRAGEngine()

    public struct RAGResult {
        public let text: String
        public let source: String
        public let pageNumber: Int?
        public let verificationStatus: String
        public let score: Double
    }

    public init() {}

    @MainActor
    public func retrieveRelevantContext(query: String, context: ModelContext) -> [RAGResult] {
        var results: [RAGResult] = []
        let lowerQuery = query.lowercased()

        // 1. Search Client Decisions
        let decDescriptor = FetchDescriptor<DecisionEntity>()
        if let decisions = try? context.fetch(decDescriptor) {
            for d in decisions {
                if d.decisionText.lowercased().contains(lowerQuery) || d.reasonText.lowercased().contains(lowerQuery) {
                    results.append(RAGResult(
                        text: "\(d.decisionText) (Reason: \(d.reasonText))",
                        source: "Client Decision",
                        pageNumber: d.pdfPage,
                        verificationStatus: "CLIENT_CONFIRMED",
                        score: 1.0
                    ))
                }
            }
        }

        // 2. Search Verified Memories
        let memDescriptor = FetchDescriptor<MemoryEntity>()
        if let memories = try? context.fetch(memDescriptor) {
            for m in memories {
                if m.title.lowercased().contains(lowerQuery) || m.content.lowercased().contains(lowerQuery) {
                    results.append(RAGResult(
                        text: "\(m.title): \(m.content)",
                        source: m.source,
                        pageNumber: m.pdfPage,
                        verificationStatus: m.verificationStatus,
                        score: m.clientConfirmed ? 0.95 : 0.8
                    ))
                }
            }
        }

        // 3. Search Solved Doubts
        let doubtDescriptor = FetchDescriptor<DoubtEntity>()
        if let doubts = try? context.fetch(doubtDescriptor) {
            for d in doubts {
                if d.doubtQuestion.lowercased().contains(lowerQuery) || (d.resolution?.lowercased().contains(lowerQuery) ?? false) {
                    results.append(RAGResult(
                        text: "Doubt: \(d.doubtQuestion) -> Resolution: \(d.resolution ?? "Open")",
                        source: "Solved Doubt",
                        pageNumber: d.pdfPage,
                        verificationStatus: "INTERNALLY_VERIFIED",
                        score: 0.75
                    ))
                }
            }
        }

        // Sort results by score priority
        return results.sorted(by: { $0.score > $1.score })
    }
}
