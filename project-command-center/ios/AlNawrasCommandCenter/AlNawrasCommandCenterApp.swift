import SwiftUI

@main
public struct AlNawrasCommandCenterApp: App {
    @StateObject private var apiService = APIService()
    @StateObject private var networkMonitor = NetworkMonitor()
    @StateObject private var offlineManager = OfflineQueueManager()
    @StateObject private var speechManager = SpeechRecognizerManager()
    @StateObject private var notificationManager = NotificationManager()

    public init() {}

    public var body: some Scene {
        WindowGroup {
            MainTabView()
                .environmentObject(apiService)
                .environmentObject(networkMonitor)
                .environmentObject(offlineManager)
                .environmentObject(speechManager)
                .environmentObject(notificationManager)
        }
    }
}
