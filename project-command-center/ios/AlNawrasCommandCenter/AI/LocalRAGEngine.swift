import Foundation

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
    public func retrieveRelevantContext(query: String, localDb: LocalDatabase) -> [RAGResult] {
        var results: [RAGResult] = []
        let lowerQuery = query.lowercased()

        // 1. Search Client Decisions
        for d in localDb.decisions {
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

        // 2. Search Verified Memories
        for m in localDb.memories {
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

        // 3. Search Solved Doubts
        for d in localDb.doubts {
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

        return results.sorted(by: { $0.score > $1.score })
    }
}
