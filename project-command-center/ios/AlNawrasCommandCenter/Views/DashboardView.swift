import SwiftUI
import SwiftData

public struct DashboardView: View {
    @EnvironmentObject var apiService: APIService
    @EnvironmentObject var networkMonitor: NetworkMonitor

    @Query public var localTasks: [TaskEntity]
    @Query public var localMemories: [MemoryEntity]
    @Query public var localDecisions: [DecisionEntity]

    @Binding var showStuckModal: Bool
    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int

    @State private var dashboardData: DashboardData? = nil
    @State private var errorMessage: String? = nil

    public init(showStuckModal: Binding<Bool>, showPdfModal: Binding<Bool>, pdfTargetPage: Binding<Int>) {
        self._showStuckModal = showStuckModal
        self._showPdfModal = showPdfModal
        self._pdfTargetPage = pdfTargetPage
    }

    public var body: some View {
        NavigationStack {
            ZStack {
                Color(.systemGroupedBackground)
                    .ignoresSafeArea()

                ScrollView(showsIndicators: false) {
                    VStack(spacing: 16) {
                        // Custom Branded App Header
                        HStack(spacing: 12) {
                            ZStack {
                                RoundedRectangle(cornerRadius: 10, style: .continuous)
                                    .fill(
                                        LinearGradient(
                                            colors: [.red, Color(red: 0.7, green: 0.1, blue: 0.1)],
                                            startPoint: .topLeading,
                                            endPoint: .bottomTrailing
                                        )
                                    )
                                    .frame(width: 40, height: 40)

                                if let uiImg = UIImage(contentsOfFile: Bundle.main.path(forResource: "app_logo", ofType: "png") ?? "") {
                                    Image(uiImage: uiImg)
                                        .resizable()
                                        .aspectRatio(contentMode: .fit)
                                        .frame(width: 38, height: 38)
                                        .clipShape(RoundedRectangle(cornerRadius: 9, style: .continuous))
                                } else {
                                    Image("AppLogo")
                                        .resizable()
                                        .aspectRatio(contentMode: .fit)
                                        .frame(width: 38, height: 38)
                                        .clipShape(RoundedRectangle(cornerRadius: 9, style: .continuous))
                                }
                            }

                            VStack(alignment: .leading, spacing: 2) {
                                Text("Al Nawras Steel")
                                    .font(.system(size: 17, weight: .bold, design: .rounded))
                                Text("PROJECT COMMAND CENTER")
                                    .font(.system(size: 9, weight: .bold, design: .monospaced))
                                    .foregroundColor(.red)
                            }

                            Spacer()

                            // Connection & Offline Mode Badge
                            HStack(spacing: 5) {
                                Circle()
                                    .fill(networkMonitor.isConnected ? Color.green : Color.red)
                                    .frame(width: 6, height: 6)
                                Text(networkMonitor.isConnected ? "NEON DB" : "OFFLINE DATA")
                                    .font(.system(size: 9, weight: .black))
                                    .foregroundColor(networkMonitor.isConnected ? .blue : .red)
                            }
                            .padding(.horizontal, 8)
                            .padding(.vertical, 4)
                            .background(networkMonitor.isConnected ? Color.blue.opacity(0.12) : Color.red.opacity(0.12))
                            .cornerRadius(12)
                        }
                        .padding(.horizontal)
                        .padding(.top, 4)

                        // Main Health & Metrics Dashboard Card (ALWAYS RENDERS IMMEDIATELY)
                        VStack(alignment: .leading, spacing: 14) {
                            HStack(alignment: .top) {
                                VStack(alignment: .leading, spacing: 4) {
                                    Text(dashboardData?.settings.projectName ?? "Al Nawras Steel Website Revamp")
                                        .font(.headline)
                                        .fontWeight(.bold)
                                    Text("Week \(dashboardData?.settings.currentWeek ?? 6) of \(dashboardData?.settings.totalWeeks ?? 12) • \(dashboardData?.settings.clientName ?? "Al Nawras Steel Management")")
                                        .font(.caption)
                                        .foregroundColor(.secondary)
                                }

                                Spacer()

                                // Progress Circular Gauge
                                ZStack {
                                    Circle()
                                        .stroke(Color.gray.opacity(0.2), lineWidth: 5)
                                        .frame(width: 48, height: 48)
                                    Circle()
                                        .trim(from: 0.0, to: CGFloat(dashboardData?.progressPercent ?? calculateProgress()) / 100.0)
                                        .stroke(
                                            LinearGradient(colors: [.red, .orange], startPoint: .top, endPoint: .bottom),
                                            style: StrokeStyle(lineWidth: 5, lineCap: .round)
                                        )
                                        .rotationEffect(.degrees(-90))
                                        .frame(width: 48, height: 48)

                                    Text("\(dashboardData?.progressPercent ?? calculateProgress())%")
                                        .font(.system(size: 12, weight: .black))
                                        .foregroundColor(.red)
                                }
                            }

                            Divider()

                            HStack(spacing: 12) {
                                MetricPill(title: "Status", value: localTasks.contains { $0.isBlocked } ? "AT_RISK" : "ON_TRACK", color: .orange)
                                MetricPill(title: "Tasks", value: "\(localTasks.count) Total", color: .blue)
                                MetricPill(title: "Blocked", value: "\(localTasks.filter { $0.isBlocked }.count) Items", color: .red)
                            }
                        }
                        .padding()
                        .background(Color(.secondarySystemGroupedBackground))
                        .cornerRadius(20)
                        .padding(.horizontal)

                        // Quick Action Buttons Grid
                        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                            Button(action: { showStuckModal = true }) {
                                HStack {
                                    Image(systemName: "exclamationmark.shield.fill")
                                        .foregroundColor(.red)
                                    Text("🚨 I'm Stuck")
                                        .fontWeight(.bold)
                                        .foregroundColor(.red)
                                }
                                .frame(maxWidth: .infinity)
                                .padding()
                                .background(Color.red.opacity(0.12))
                                .cornerRadius(14)
                            }

                            Button(action: {
                                pdfTargetPage = 1
                                showPdfModal = true
                            }) {
                                HStack {
                                    Image(systemName: "book.fill")
                                        .foregroundColor(.blue)
                                    Text("Handbook PDF")
                                        .fontWeight(.bold)
                                        .foregroundColor(.blue)
                                }
                                .frame(maxWidth: .infinity)
                                .padding()
                                .background(Color.blue.opacity(0.12))
                                .cornerRadius(14)
                            }
                        }
                        .padding(.horizontal)

                        // Metrics 2x2 Grid
                        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                            UltraMetricCard(
                                title: "TASKS TODO",
                                value: "\(localTasks.filter { $0.status == "TODO" }.count)",
                                subtitle: "\(localTasks.filter { $0.status == "IN_PROGRESS" }.count) In Progress",
                                icon: "checkmark.square.fill",
                                color: .blue
                            )

                            UltraMetricCard(
                                title: "BLOCKED ITEMS",
                                value: "\(localTasks.filter { $0.isBlocked }.count)",
                                subtitle: "Requires Attention",
                                icon: "exclamationmark.triangle.fill",
                                color: .red
                            )

                            UltraMetricCard(
                                title: "KNOWLEDGE MEMORIES",
                                value: "\(localMemories.count)",
                                subtitle: "\(localMemories.filter { $0.clientConfirmed }.count) Client Confirmed",
                                icon: "brain.head.profile",
                                color: .purple
                            )

                            UltraMetricCard(
                                title: "CLIENT DECISIONS",
                                value: "\(localDecisions.count)",
                                subtitle: "Approved Requirements",
                                icon: "checkmark.seal.fill",
                                color: .green
                            )
                        }
                        .padding(.horizontal)

                        // Recent Critical Items List
                        VStack(alignment: .leading, spacing: 10) {
                            Text("ACTIVE TASKS & REQUIREMENTS")
                                .font(.system(size: 11, weight: .bold, design: .monospaced))
                                .foregroundColor(.secondary)
                                .padding(.horizontal)

                            ForEach(localTasks.prefix(5)) { task in
                                HStack {
                                    VStack(alignment: .leading, spacing: 3) {
                                        Text(task.title)
                                            .font(.subheadline)
                                            .fontWeight(.semibold)
                                        Text("\(task.category) • Due \(task.dueDate.isEmpty ? "Soon" : task.dueDate)")
                                            .font(.caption2)
                                            .foregroundColor(.secondary)
                                    }
                                    Spacer()

                                    Text(task.priority)
                                        .font(.system(size: 8, weight: .black))
                                        .padding(.horizontal, 6)
                                        .padding(.vertical, 3)
                                        .background(task.priority == "CRITICAL" ? Color.red.opacity(0.15) : Color.blue.opacity(0.15))
                                        .foregroundColor(task.priority == "CRITICAL" ? .red : .blue)
                                        .cornerRadius(4)
                                }
                                .padding()
                                .background(Color(.secondarySystemGroupedBackground))
                                .cornerRadius(12)
                                .padding(.horizontal)
                            }
                        }
                    }
                    .padding(.bottom, 20)
                }
            }
            .navigationBarHidden(true)
            .task {
                await loadDashboardBackground()
            }
        }
    }

    private func calculateProgress() -> Int {
        let total = localTasks.count
        guard total > 0 else { return 50 }
        let done = localTasks.filter { $0.status == "DONE" }.count
        return Int((Double(done) / Double(total)) * 100)
    }

    private func loadDashboardBackground() async {
        do {
            let fetched = try await apiService.fetchDashboard()
            dashboardData = fetched
        } catch {
            errorMessage = error.localizedDescription
        }
    }
}

public struct MetricPill: View {
    public var title: String
    public var value: String
    public var color: Color

    public var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(title.uppercased())
                .font(.system(size: 8, weight: .bold))
                .foregroundColor(.secondary)
            Text(value)
                .font(.system(size: 11, weight: .bold))
                .foregroundColor(color)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(8)
        .background(color.opacity(0.08))
        .cornerRadius(8)
    }
}

public struct UltraMetricCard: View {
    public var title: String
    public var value: String
    public var subtitle: String
    public var icon: String
    public var color: Color

    public var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text(title)
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(.secondary)
                Spacer()
                Image(systemName: icon)
                    .font(.caption)
                    .foregroundColor(color)
            }

            Text(value)
                .font(.system(size: 26, weight: .black, design: .rounded))
                .foregroundColor(.primary)

            Text(subtitle)
                .font(.caption2)
                .foregroundColor(color)
                .fontWeight(.medium)
        }
        .padding(14)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color(.secondarySystemGroupedBackground))
        .cornerRadius(16)
        .shadow(color: Color.black.opacity(0.03), radius: 6, x: 0, y: 2)
    }
}

