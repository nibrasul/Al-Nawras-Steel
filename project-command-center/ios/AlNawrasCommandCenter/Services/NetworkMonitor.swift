import Foundation
import Network
import Combine

@MainActor
public class NetworkMonitor: ObservableObject {
    private let monitor = NWPathMonitor()
    private let queue = DispatchQueue(label: "NetworkMonitorQueue")

    @Published public var isConnected: Bool = true
    @Published public var isSyncing: Bool = false
    @Published public var statusDescription: String = "Connected"

    public init() {
        monitor.pathUpdateHandler = { [weak self] path in
            DispatchQueue.main.async {
                let connected = path.status == .satisfied
                self?.isConnected = connected
                self?.statusDescription = connected ? "🟢 Connected" : "🔴 Offline"
            }
        }
        monitor.start(queue: queue)
    }
}
