import Foundation
import Combine

public enum APIEnvironment: String, CaseIterable, Identifiable {
    case development = "Development LAN"
    case staging = "Staging"
    case production = "Production"

    public var id: String { rawValue }

    public var defaultBaseURL: String {
        switch self {
        case .development:
            return "http://172.20.10.9:3100/api/v1"
        case .staging:
            return "https://staging-command.alnawrassteel.me/api/v1"
        case .production:
            return "https://command.alnawrassteel.me/api/v1"
        }
    }
}

@MainActor
public class APIService: ObservableObject {
    @Published public var currentEnvironment: APIEnvironment = .development {
        didSet {
            UserDefaults.standard.set(currentEnvironment.rawValue, forKey: "selected_env")
        }
    }
    @Published public var customBaseURL: String = "" {
        didSet {
            UserDefaults.standard.set(customBaseURL, forKey: "custom_api_url")
        }
    }
    @Published public var isLoading: Bool = false
    @Published public var lastErrorMessage: String? = nil

    public init() {
        if let savedEnv = UserDefaults.standard.string(forKey: "selected_env"),
           let env = APIEnvironment(rawValue: savedEnv) {
            self.currentEnvironment = env
        }
        self.customBaseURL = UserDefaults.standard.string(forKey: "custom_api_url") ?? ""
    }

    public var activeBaseURL: String {
        if !customBaseURL.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            return customBaseURL.trimmingCharacters(in: .whitespacesAndNewlines)
        }
        return currentEnvironment.defaultBaseURL
    }

    // MARK: - HTTP Methods

    public func fetchDashboard() async throws -> DashboardData {
        let url = URL(string: "\(activeBaseURL)/dashboard")!
        let (data, response) = try await URLSession.shared.data(from: url)
        try validateResponse(response)
        return try JSONDecoder().decode(DashboardData.self, from: data)
    }

    public func fetchTasks() async throws -> [TaskItem] {
        let url = URL(string: "\(activeBaseURL)/tasks")!
        let (data, response) = try await URLSession.shared.data(from: url)
        try validateResponse(response)
        return try JSONDecoder().decode([TaskItem].self, from: data)
    }

    public func createTask(_ task: TaskItem) async throws -> TaskItem {
        let url = URL(string: "\(activeBaseURL)/tasks")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONEncoder().encode(task)

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        return try JSONDecoder().decode(TaskItem.self, from: data)
    }

    public func updateTaskStatus(id: String, status: String) async throws -> TaskItem {
        let url = URL(string: "\(activeBaseURL)/tasks/\(id)")!
        var request = URLRequest(url: url)
        request.httpMethod = "PATCH"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        let payload = ["status": status]
        request.httpBody = try JSONSerialization.data(withJSONObject: payload)

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        return try JSONDecoder().decode(TaskItem.self, from: data)
    }

    public func deleteTask(id: String) async throws {
        let url = URL(string: "\(activeBaseURL)/tasks/\(id)")!
        var request = URLRequest(url: url)
        request.httpMethod = "DELETE"
        let (_, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
    }

    public func fetchMemories() async throws -> [MemoryItem] {
        let url = URL(string: "\(activeBaseURL)/memories")!
        let (data, response) = try await URLSession.shared.data(from: url)
        try validateResponse(response)
        return try JSONDecoder().decode([MemoryItem].self, from: data)
    }

    public func createMemory(_ memory: MemoryItem) async throws -> MemoryItem {
        let url = URL(string: "\(activeBaseURL)/memories")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONEncoder().encode(memory)

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        return try JSONDecoder().decode(MemoryItem.self, from: data)
    }

    public func fetchDoubts() async throws -> [DoubtItem] {
        let url = URL(string: "\(activeBaseURL)/doubts")!
        let (data, response) = try await URLSession.shared.data(from: url)
        try validateResponse(response)
        return try JSONDecoder().decode([DoubtItem].self, from: data)
    }

    public func createDoubt(_ doubt: DoubtItem) async throws -> DoubtItem {
        let url = URL(string: "\(activeBaseURL)/doubts")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONEncoder().encode(doubt)

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        return try JSONDecoder().decode(DoubtItem.self, from: data)
    }

    public func fetchMeetings() async throws -> [MeetingItem] {
        let url = URL(string: "\(activeBaseURL)/meetings")!
        let (data, response) = try await URLSession.shared.data(from: url)
        try validateResponse(response)
        return try JSONDecoder().decode([MeetingItem].self, from: data)
    }

    public func fetchDecisions() async throws -> [DecisionItem] {
        let url = URL(string: "\(activeBaseURL)/decisions")!
        let (data, response) = try await URLSession.shared.data(from: url)
        try validateResponse(response)
        return try JSONDecoder().decode([DecisionItem].self, from: data)
    }

    public func createDecision(_ decision: DecisionItem) async throws -> DecisionItem {
        let url = URL(string: "\(activeBaseURL)/decisions")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONEncoder().encode(decision)

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        return try JSONDecoder().decode(DecisionItem.self, from: data)
    }

    public func fetchDependencies() async throws -> [DependencyItem] {
        let url = URL(string: "\(activeBaseURL)/dependencies")!
        let (data, response) = try await URLSession.shared.data(from: url)
        try validateResponse(response)
        return try JSONDecoder().decode([DependencyItem].self, from: data)
    }

    public func fetchRisks() async throws -> [RiskItem] {
        let url = URL(string: "\(activeBaseURL)/risks")!
        let (data, response) = try await URLSession.shared.data(from: url)
        try validateResponse(response)
        return try JSONDecoder().decode([RiskItem].self, from: data)
    }

    public func fetchTimeline() async throws -> [TimelineItem] {
        let url = URL(string: "\(activeBaseURL)/timeline")!
        let (data, response) = try await URLSession.shared.data(from: url)
        try validateResponse(response)
        return try JSONDecoder().decode([TimelineItem].self, from: data)
    }

    public func askAi(question: String, module: String = "general") async throws -> AiResponse {
        let url = URL(string: "\(activeBaseURL)/ai/ask")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        let payload: [String: Any] = [
            "question": question,
            "context": ["module": module]
        ]
        request.httpBody = try JSONSerialization.data(withJSONObject: payload)

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        return try JSONDecoder().decode(AiResponse.self, from: data)
    }

    public func askStuck(problem: String, module: String = "general") async throws -> AiResponse {
        let url = URL(string: "\(activeBaseURL)/ai/stuck")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        let payload: [String: Any] = [
            "problem": problem,
            "context": ["module": module]
        ]
        request.httpBody = try JSONSerialization.data(withJSONObject: payload)

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        return try JSONDecoder().decode(AiResponse.self, from: data)
    }

    public func sendVoiceQuery(query: String) async throws -> VoiceQueryResponse {
        let url = URL(string: "\(activeBaseURL)/ai/voice")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: ["query": query])

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        return try JSONDecoder().decode(VoiceQueryResponse.self, from: data)
    }

    // MARK: - Validation
    private func validateResponse(_ response: URLResponse) throws {
        guard let httpResponse = response as? HTTPURLResponse else {
            throw URLError(.badServerResponse)
        }
        guard (200...299).contains(httpResponse.statusCode) else {
            throw URLError(URLError.Code(rawValue: httpResponse.statusCode))
        }
    }
}

public struct VoiceQueryResponse: Codable {
    public let answer: String
    public let provenance: VoiceProvenance
    public let suggestedActions: [String]?
}

public struct VoiceProvenance: Codable {
    public let source: String
    public let pageNumber: String
    public let verificationStatus: String
    public let createdBy: String
    public let confidence: String
}

