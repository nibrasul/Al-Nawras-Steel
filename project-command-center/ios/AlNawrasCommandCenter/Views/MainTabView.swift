import SwiftUI

public struct MainTabView: View {
    @EnvironmentObject var apiService: APIService
    @EnvironmentObject var networkMonitor: NetworkMonitor
    @EnvironmentObject var offlineManager: OfflineQueueManager
    @EnvironmentObject var speechManager: SpeechRecognizerManager
    @EnvironmentObject var notificationManager: NotificationManager

    @State private var selectedTab: Int = 0
    @State private var showStuckModal: Bool = false
    @State private var showPdfModal: Bool = false
    @State private var pdfTargetPage: Int = 1

    public init() {}

    public var body: some View {
        TabView(selection: $selectedTab) {
            DashboardView(showStuckModal: $showStuckModal, showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                .tabItem {
                    Label("Home", systemImage: "house.fill")
                }
                .tag(0)

            TasksView()
                .tabItem {
                    Label("Tasks", systemImage: "checkmark.square.fill")
                }
                .tag(1)

            MemoryView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                .tabItem {
                    Label("Knowledge", systemImage: "brain.head.profile")
                }
                .tag(2)

            AiAssistantView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                .tabItem {
                    Label("AI", systemImage: "sparkles")
                }
                .tag(3)

            MoreMenuView(showStuckModal: $showStuckModal, showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                .tabItem {
                    Label("More", systemImage: "ellipsis.circle.fill")
                }
                .tag(4)
        }
        .accentColor(.red)
        .sheet(isPresented: $showStuckModal) {
            StuckModeView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
        }
        .sheet(isPresented: $showPdfModal) {
            PDFKitContainerView(pageNumber: $pdfTargetPage)
        }
        .onAppear {
            Task {
                await offlineManager.syncWithServer(apiService: apiService)
            }
        }
    }
}
