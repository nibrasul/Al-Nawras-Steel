import Foundation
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

    public func processQuery(_ query: String, localDb: LocalDatabase, isOnline: Bool) async -> AIQueryResponse {
        let convResult = await LocalConversationEngine.shared.process(
            message: query,
            source: .voice,
            localDb: localDb
        )

        return AIQueryResponse(
            answer: convResult.text,
            source: convResult.sourceTitle,
            pageNumber: convResult.pageNumber,
            verificationStatus: convResult.verificationStatus
        )
    }
}
