import Foundation

public final class LocalRAGEngine {
    public static let shared = LocalRAGEngine()

    public struct RAGResult: Identifiable {
        public let id = UUID()
        public let text: String
        public let topic: String
        public let source: String
        public let pageNumber: Int?
        public let verificationStatus: String
        public let score: Double
    }

    public init() {}

    @MainActor
    public func retrieveRelevantContext(query: String, tokens: [String] = [], localDb: LocalDatabase) -> [RAGResult] {
        var results: [RAGResult] = []
        let lowerQuery = query.lowercased()
        
        let searchTokens = tokens.isEmpty ?
            lowerQuery.components(separatedBy: CharacterSet.alphanumerics.inverted).filter { $0.count > 2 } :
            tokens.map { $0.lowercased() }

        // Helper score calculator
        func computeScore(content: String, baseWeight: Double) -> Double {
            let lowerContent = content.lowercased()
            if lowerContent.contains(lowerQuery) {
                return baseWeight * 1.5
            }
            var matchedTokenCount = 0
            for t in searchTokens {
                if lowerContent.contains(t) {
                    matchedTokenCount += 1
                }
            }
            guard matchedTokenCount > 0 else { return 0.0 }
            return baseWeight * (Double(matchedTokenCount) / Double(max(1, searchTokens.count)))
        }

        // 1. Search Client Decisions (Highest Priority)
        for d in localDb.decisions {
            let combined = "\(d.decisionText) \(d.reasonText)"
            let score = computeScore(content: combined, baseWeight: 1.0)
            if score > 0.15 {
                results.append(RAGResult(
                    text: "\(d.decisionText). Approved by \(d.approvedBy). Reason: \(d.reasonText)",
                    topic: d.relatedModule,
                    source: "Client Decision Log",
                    pageNumber: d.pdfPage,
                    verificationStatus: "CLIENT_CONFIRMED",
                    score: score
                ))
            }
        }

        // 2. Search Verified Memories
        for m in localDb.memories {
            let combined = "\(m.title) \(m.content)"
            let baseWeight = m.clientConfirmed ? 0.95 : 0.85
            let score = computeScore(content: combined, baseWeight: baseWeight)
            if score > 0.15 {
                results.append(RAGResult(
                    text: "\(m.title): \(m.content)",
                    topic: m.category,
                    source: m.source.isEmpty ? "Project Memory" : m.source,
                    pageNumber: m.pdfPage,
                    verificationStatus: m.verificationStatus,
                    score: score
                ))
            }
        }

        // 3. Search Solved Doubts
        for d in localDb.doubts {
            let combined = "\(d.doubtQuestion) \(d.resolution ?? "") \(d.context)"
            let score = computeScore(content: combined, baseWeight: 0.80)
            if score > 0.15 {
                results.append(RAGResult(
                    text: "Question: \(d.doubtQuestion) -> Solution: \(d.resolution ?? "Under Review")",
                    topic: "Doubts & Solutions",
                    source: "Solved Doubt",
                    pageNumber: d.pdfPage,
                    verificationStatus: d.status == "SOLVED" ? "CLIENT_CONFIRMED" : "INTERNALLY_VERIFIED",
                    score: score
                ))
            }
        }

        // 4. Search Project Tasks
        for t in localDb.tasks {
            let combined = "\(t.title) \(t.category) \(t.priority) \(t.status)"
            let score = computeScore(content: combined, baseWeight: 0.70)
            if score > 0.15 {
                results.append(RAGResult(
                    text: "Task: \(t.title) [Category: \(t.category), Priority: \(t.priority), Status: \(t.status)]",
                    topic: t.category,
                    source: t.sourceDocument ?? "Task System",
                    pageNumber: t.pdfPage,
                    verificationStatus: "TASK",
                    score: score
                ))
            }
        }

        // 5. Search Meetings
        for m in localDb.meetings {
            let combined = "\(m.title) \(m.summary)"
            let score = computeScore(content: combined, baseWeight: 0.65)
            if score > 0.15 {
                results.append(RAGResult(
                    text: "Meeting '\(m.title)' (\(m.date)): \(m.summary)",
                    topic: "Meetings",
                    source: "Meeting Minutes",
                    pageNumber: nil,
                    verificationStatus: "INTERNALLY_VERIFIED",
                    score: score
                ))
            }
        }

        return results.sorted(by: { $0.score > $1.score })
    }
}
