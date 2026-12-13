import SwiftUI

@main
public struct AlNawrasCommandCenterApp: App {
    @StateObject private var apiService = APIService()
    @StateObject private var networkMonitor = NetworkMonitor()
    @StateObject private var offlineManager = OfflineQueueManager()
    @StateObject private var speechManager = SpeechRecognizerManager()
    @StateObject private var notificationManager = NotificationManager()
    @StateObject private var localDb = LocalDatabase.shared

    @State private var isShowingSplash: Bool = true

    public init() {
        Task { @MainActor in
            TaskReminderManager.shared.rebuildAllRemindersFromDatabase(localDb: LocalDatabase.shared)
        }
    }

    public var body: some Scene {
        WindowGroup {
            ZStack {
                MainTabView()
                    .environmentObject(apiService)
                    .environmentObject(networkMonitor)
                    .environmentObject(offlineManager)
                    .environmentObject(speechManager)
                    .environmentObject(notificationManager)
                    .environmentObject(localDb)
                    .onAppear {
                        TaskReminderManager.shared.rebuildAllRemindersFromDatabase(localDb: localDb)
                    }

                if isShowingSplash {
                    SplashScreenView(isShowingSplash: $isShowingSplash)
                        .transition(.opacity.combined(with: .scale(scale: 1.05)))
                        .zIndex(1)
                }
            }
        }
    }
}
