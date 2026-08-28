import Foundation
import SwiftData
import Combine

@MainActor
public final class LocalAIProvider: ObservableObject {
    public static let shared = LocalAIProvider()

    @Published public var selectedProvider: AIProviderMode = .auto
    @Published public var isModelLoaded: Bool = true

    public enum AIProviderMode: String, CaseIterable, Identifiable {
        case localAI = "On-Device AI"
        case cloudAI = "Cloud AI"
        case auto = "Auto (Hybrid)"

        public var id: String { rawValue }
    }

    public struct AIQueryResponse {
        public let answer: String
        public let source: String
        public let pageNumber: Int?
        public let verificationStatus: String
    }

    public init() {}

    public func processQuery(_ query: String, context: ModelContext, isOnline: Bool) async -> AIQueryResponse {
        let ragResults = LocalRAGEngine.shared.retrieveRelevantContext(query: query, context: context)

        if let topMatch = ragResults.first {
            return AIQueryResponse(
                answer: "Based on project records: \(topMatch.text)",
                source: topMatch.source,
                pageNumber: topMatch.pageNumber,
                verificationStatus: topMatch.verificationStatus
            )
        } else {
            return AIQueryResponse(
                answer: "I couldn't find a confirmed project record for '\(query)'. Would you like to create a doubt or record a new decision?",
                source: "Project Assistant",
                pageNumber: nil,
                verificationStatus: "UNVERIFIED"
            )
        }
    }
}
