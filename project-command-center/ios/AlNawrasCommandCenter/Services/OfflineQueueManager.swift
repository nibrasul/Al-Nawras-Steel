import Foundation
import Combine

@MainActor
public class OfflineQueueManager: ObservableObject {
    @Published public var queuedOperations: [OfflineOperation] = []

    private let storageKey = "alnawras_ios_offline_queue"

    public init() {
        loadQueue()
    }

    public func enqueue(entityType: String, action: String, payloadData: Data) {
        let op = OfflineOperation(
            operationId: "OP-IOS-\(Date().timeIntervalSince1970)-\(UUID().uuidString.prefix(4))",
            entityType: entityType,
            action: action,
            createdAt: ISO8601DateFormatter().string(from: Date()),
            payloadData: payloadData,
            syncStatus: "QUEUED"
        )
        queuedOperations.append(op)
        saveQueue()
    }

    public func syncWithServer(apiService: APIService) async {
        guard !queuedOperations.isEmpty else { return }

        var batchPayload: [[String: Any]] = []

        for op in queuedOperations {
            if let jsonObj = try? JSONSerialization.jsonObject(with: op.payloadData) as? [String: Any] {
                batchPayload.append([
                    "operationId": op.operationId,
                    "entityType": op.entityType,
                    "action": op.action,
                    "createdAt": op.createdAt,
                    "payload": jsonObj
                ])
            }
        }

        guard !batchPayload.isEmpty else { return }

        let url = URL(string: "\(apiService.activeBaseURL)/sync/batch")!
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")

        do {
            request.httpBody = try JSONSerialization.data(withJSONObject: ["operations": batchPayload])
            let (_, response) = try await URLSession.shared.data(for: request)
            if let httpRes = response as? HTTPURLResponse, (200...299).contains(httpRes.statusCode) {
                queuedOperations.removeAll()
                saveQueue()
            }
        } catch {
            print("[OfflineQueueManager] Sync error:", error)
        }
    }

    private func saveQueue() {
        if let encoded = try? JSONEncoder().encode(queuedOperations) {
            UserDefaults.standard.set(encoded, forKey: storageKey)
        }
    }

    private func loadQueue() {
        if let data = UserDefaults.standard.data(forKey: storageKey),
           let decoded = try? JSONDecoder().decode([OfflineOperation].self, from: data) {
            self.queuedOperations = decoded
        }
    }
}
