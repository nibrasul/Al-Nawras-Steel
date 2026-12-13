import SwiftUI

public struct MainTabView: View {
    @EnvironmentObject var apiService: APIService
    @EnvironmentObject var networkMonitor: NetworkMonitor
    @EnvironmentObject var offlineManager: OfflineQueueManager
    @EnvironmentObject var speechManager: SpeechRecognizerManager
    @EnvironmentObject var notificationManager: NotificationManager
    @EnvironmentObject var localDb: LocalDatabase

    @State private var selectedTab: Int = 0
    @State private var showStuckModal: Bool = false
    @State private var showPdfModal: Bool = false
    @State private var pdfTargetPage: Int = 1

    private let tabItems: [TabItemData] = [
        TabItemData(tag: 0, title: "Home", icon: "house.fill"),
        TabItemData(tag: 1, title: "Tasks", icon: "checkmark.square.fill"),
        TabItemData(tag: 2, title: "Knowledge", icon: "brain.head.profile"),
        TabItemData(tag: 3, title: "AI", icon: "mic.fill"),
        TabItemData(tag: 4, title: "More", icon: "ellipsis.circle.fill")
    ]

    public init() {}

    public var body: some View {
        ZStack(alignment: .bottom) {
            LiquidBackgroundView()
                .ignoresSafeArea()

            VStack(spacing: 0) {
                // Global Connection & Offline Status Glass Banner
                if !networkMonitor.isConnected {
                    HStack(spacing: 6) {
                        Circle().fill(Color.red).frame(width: 6, height: 6)
                        Text("🔴 OFFLINE MODE — SwiftData local active. Changes auto-queue for Neon sync.")
                            .font(.system(size: 10, weight: .bold, design: .rounded))
                            .foregroundColor(AppColors.textPrimary)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 6)
                    .background(Color.red.opacity(0.25))
                    .border(Color.red.opacity(0.4), width: 0.5)
                } else if offlineManager.queuedOperations.count > 0 {
                    HStack(spacing: 6) {
                        Circle().fill(Color.orange).frame(width: 6, height: 6)
                        Text("🟡 SYNCING \(offlineManager.queuedOperations.count) PENDING OPERATIONS TO NEON POSTGRESQL...")
                            .font(.system(size: 10, weight: .bold, design: .rounded))
                            .foregroundColor(AppColors.textPrimary)
                    }
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 6)
                    .background(Color.orange.opacity(0.25))
                    .border(Color.orange.opacity(0.4), width: 0.5)
                }

                // Main Tab Display Containers with Single Navigation Stack per Root Tab
                ZStack {
                    switch selectedTab {
                    case 0:
                        NavigationStack {
                            DashboardView(showStuckModal: $showStuckModal, showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                                .liquidBackground()
                        }
                    case 1:
                        NavigationStack {
                            TasksView()
                                .liquidBackground()
                        }
                    case 2:
                        NavigationStack {
                            MemoryView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                                .liquidBackground()
                        }
                    case 3:
                        NavigationStack {
                            VoiceAiView()
                                .liquidBackground()
                        }
                    default:
                        NavigationStack {
                            MoreMenuView(showStuckModal: $showStuckModal, showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                                .liquidBackground()
                        }
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)
            }

            // Floating Liquid Glass Bottom Navigation Bar
            GlassTabBar(selectedTab: $selectedTab, items: tabItems)
        }
        .sheet(isPresented: $showStuckModal) {
            StuckModeView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)
                .liquidBackground()
        }
        .sheet(isPresented: $showPdfModal) {
            PDFKitContainerView(pageNumber: $pdfTargetPage)
                .liquidBackground()
        }
        .onAppear {
            Task {
                await offlineManager.syncWithServer(apiService: apiService)
            }
        }
    }
}
