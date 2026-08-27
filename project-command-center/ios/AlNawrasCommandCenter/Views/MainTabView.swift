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
        VStack(spacing: 0) {
            // Real-Time Offline / Online Connection Banner
            if !networkMonitor.isConnected {
                HStack(spacing: 6) {
                    Circle().fill(Color.yellow).frame(width: 8, height: 8)
                    Text("🔴 OFFLINE MODE — Changes will sync automatically when connection returns.")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(.white)
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical, 4)
                .background(Color.red)
            } else if offlineManager.queuedOperations.count > 0 {
                HStack(spacing: 6) {
                    Circle().fill(Color.orange).frame(width: 8, height: 8)
                    Text("🟡 SYNCING \(offlineManager.queuedOperations.count) PENDING CHANGES TO NEON...")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(.black)
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical, 4)
                .background(Color.orange)
            }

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

                VoiceAiView()
                    .tabItem {
                        Label("Talk to AI", systemImage: "mic.fill")
                    }
                    .tag(3)

                AiAssistantView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                    .tabItem {
                        Label("Text AI", systemImage: "sparkles")
                    }
                    .tag(4)

                MoreMenuView(showStuckModal: $showStuckModal, showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                    .tabItem {
                        Label("More", systemImage: "ellipsis.circle.fill")
                    }
                    .tag(5)
            }
            .accentColor(.red)
        }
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
