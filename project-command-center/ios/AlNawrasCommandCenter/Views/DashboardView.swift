import SwiftUI

public struct DashboardView: View {
    @EnvironmentObject var apiService: APIService
    @EnvironmentObject var networkMonitor: NetworkMonitor
    @EnvironmentObject var localDb: LocalDatabase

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
        ScrollView(showsIndicators: false) {
            VStack(spacing: 16) {
                // Branded Liquid Glass Header
                GlassCard {
                    HStack(spacing: 12) {
                        ZStack {
                            RoundedRectangle(cornerRadius: 12, style: .continuous)
                                .fill(
                                    LinearGradient(
                                        colors: [AppColors.primaryRed, Color(red: 0.65, green: 0.10, blue: 0.10)],
                                        startPoint: .topLeading,
                                        endPoint: .bottomTrailing
                                    )
                                )
                                .frame(width: 44, height: 44)

                            if let uiImg = UIImage(contentsOfFile: Bundle.main.path(forResource: "app_logo", ofType: "png") ?? "") {
                                Image(uiImage: uiImg)
                                    .resizable()
                                    .aspectRatio(contentMode: .fit)
                                    .frame(width: 40, height: 40)
                                    .clipShape(RoundedRectangle(cornerRadius: 10, style: .continuous))
                            } else {
                                Image(systemName: "building.2.crop.circle.fill")
                                    .font(.system(size: 26))
                                    .foregroundColor(.white)
                            }
                        }

                        VStack(alignment: .leading, spacing: 2) {
                            Text("Al Nawras Steel")
                                .font(.system(size: 18, weight: .bold, design: .rounded))
                                .foregroundColor(AppColors.textPrimary)
                            Text("PROJECT COMMAND CENTER")
                                .font(.system(size: 9, weight: .bold, design: .monospaced))
                                .foregroundColor(AppColors.primaryRed)
                        }

                        Spacer()

                        GlassBadge(
                            networkMonitor.isConnected ? "NEON DB" : "OFFLINE DATA",
                            icon: networkMonitor.isConnected ? "server.rack" : "wifi.slash",
                            color: networkMonitor.isConnected ? AppColors.accentBlue : AppColors.primaryRed
                        )
                    }
                }
                .padding(.horizontal)
                .padding(.top, 4)

                // Project Health & Progress Glass Card (LOCAL FIRST IMMEDIATE RENDER)
                GlassCard {
                    VStack(alignment: .leading, spacing: 14) {
                        HStack(alignment: .top) {
                            VStack(alignment: .leading, spacing: 4) {
                                Text(dashboardData?.settings.projectName ?? "Al Nawras Steel Website Revamp")
                                    .font(.headline)
                                    .fontWeight(.bold)
                                    .foregroundColor(AppColors.textPrimary)
                                Text("Week \(dashboardData?.settings.currentWeek ?? 6) of \(dashboardData?.settings.totalWeeks ?? 12) • \(dashboardData?.settings.clientName ?? "Al Nawras Steel Management")")
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)
                            }

                            Spacer()

                            // Progress Circular Gauge
                            ZStack {
                                Circle()
                                    .stroke(Color.white.opacity(0.12), lineWidth: 6)
                                    .frame(width: 52, height: 52)
                                Circle()
                                    .trim(from: 0.0, to: CGFloat(dashboardData?.progressPercent ?? calculateProgress()) / 100.0)
                                    .stroke(
                                        LinearGradient(colors: [AppColors.primaryRed, AppColors.accentOrange], startPoint: .top, endPoint: .bottom),
                                        style: StrokeStyle(lineWidth: 6, lineCap: .round)
                                    )
                                    .rotationEffect(.degrees(-90))
                                    .frame(width: 52, height: 52)

                                Text("\(dashboardData?.progressPercent ?? calculateProgress())%")
                                    .font(.system(size: 12, weight: .black, design: .rounded))
                                    .foregroundColor(AppColors.primaryRed)
                            }
                        }

                        Divider()
                            .background(Color.white.opacity(0.12))

                        HStack(spacing: 12) {
                            MetricPill(title: "Status", value: localDb.tasks.contains { $0.isBlocked } ? "AT_RISK" : "ON_TRACK", color: AppColors.accentOrange)
                            MetricPill(title: "Tasks", value: "\(localDb.tasks.count) Total", color: AppColors.accentBlue)
                            MetricPill(title: "Blocked", value: "\(localDb.tasks.filter { $0.isBlocked }.count) Items", color: AppColors.primaryRed)
                        }
                    }
                }
                .padding(.horizontal)

                // Quick Action Buttons Grid
                HStack(spacing: 12) {
                    GlassButton("🚨 I'm Stuck", icon: "exclamationmark.shield.fill", isPrimary: true) {
                        showStuckModal = true
                    }
                    .frame(maxWidth: .infinity)

                    GlassButton("Handbook PDF", icon: "book.fill", isPrimary: false) {
                        pdfTargetPage = 1
                        showPdfModal = true
                    }
                    .frame(maxWidth: .infinity)
                }
                .padding(.horizontal)

                // Metrics 2x2 Grid
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                    UltraMetricCard(
                        title: "TASKS TODO",
                        value: "\(localDb.tasks.filter { $0.status == "TODO" }.count)",
                        subtitle: "\(localDb.tasks.filter { $0.status == "IN_PROGRESS" }.count) In Progress",
                        icon: "checkmark.square.fill",
                        color: AppColors.accentBlue
                    )

                    UltraMetricCard(
                        title: "BLOCKED ITEMS",
                        value: "\(localDb.tasks.filter { $0.isBlocked }.count)",
                        subtitle: "Requires Attention",
                        icon: "exclamationmark.triangle.fill",
                        color: AppColors.primaryRed
                    )

                    UltraMetricCard(
                        title: "KNOWLEDGE MEMORIES",
                        value: "\(localDb.memories.count)",
                        subtitle: "\(localDb.memories.filter { $0.clientConfirmed }.count) Client Confirmed",
                        icon: "brain.head.profile",
                        color: AppColors.accentPurple
                    )

                    UltraMetricCard(
                        title: "CLIENT DECISIONS",
                        value: "\(localDb.decisions.count)",
                        subtitle: "Approved Requirements",
                        icon: "checkmark.seal.fill",
                        color: AppColors.accentGreen
                    )
                }
                .padding(.horizontal)

                // Today's Reminders Glass Card
                VStack(alignment: .leading, spacing: 8) {
                    HStack {
                        Image(systemName: "bell.badge.fill")
                            .foregroundColor(AppColors.primaryRed)
                        Text("TODAY'S REMINDERS")
                            .font(.system(size: 11, weight: .bold, design: .monospaced))
                            .foregroundColor(AppColors.textMuted)
                        Spacer()
                        NavigationLink(destination: ReminderCenterView()) {
                            HStack(spacing: 3) {
                                Text("View All")
                                Image(systemName: "chevron.right")
                            }
                            .font(.caption2)
                            .fontWeight(.bold)
                            .foregroundColor(AppColors.primaryRed)
                        }
                    }
                    .padding(.horizontal)

                    let todayReminders = localDb.taskReminders.filter { Calendar.current.isDateInToday($0.scheduledAt) && $0.status == "SCHEDULED" }
                    if todayReminders.isEmpty {
                        GlassCard(padding: 12) {
                            HStack(spacing: 10) {
                                Image(systemName: "checkmark.circle.fill")
                                    .foregroundColor(AppColors.accentGreen)
                                Text("No pending reminders scheduled for today")
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)
                                Spacer()
                            }
                        }
                        .padding(.horizontal)
                    } else {
                        ForEach(todayReminders.prefix(3)) { item in
                            GlassCard(padding: 10) {
                                HStack {
                                    GlassBadge(item.reminderTimeText, color: AppColors.primaryRed)
                                    Text(item.taskTitle)
                                        .font(.subheadline)
                                        .fontWeight(.semibold)
                                        .foregroundColor(AppColors.textPrimary)
                                        .lineLimit(1)
                                    Spacer()
                                    Button(action: {
                                        localDb.completeTask(taskId: item.taskId)
                                    }) {
                                        Image(systemName: "checkmark.circle")
                                            .foregroundColor(AppColors.accentGreen)
                                            .font(.title3)
                                    }
                                }
                            }
                            .padding(.horizontal)
                        }
                    }
                }

                // Recent Active Tasks Section
                VStack(alignment: .leading, spacing: 10) {
                    Text("ACTIVE TASKS & REQUIREMENTS")
                        .font(.system(size: 11, weight: .bold, design: .monospaced))
                        .foregroundColor(AppColors.textMuted)
                        .padding(.horizontal)

                    if localDb.tasks.isEmpty {
                        GlassCard {
                            VStack(spacing: 8) {
                                Text("No tasks in local memory yet")
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)
                            }
                            .frame(maxWidth: .infinity)
                        }
                        .padding(.horizontal)
                    } else {
                        ForEach(localDb.tasks.prefix(5)) { task in
                            GlassCard(padding: 12) {
                                HStack {
                                    VStack(alignment: .leading, spacing: 3) {
                                        Text(task.title)
                                            .font(.subheadline)
                                            .fontWeight(.semibold)
                                            .foregroundColor(AppColors.textPrimary)
                                        Text("\(task.category) • Due \(task.dueDate.isEmpty ? "Soon" : task.dueDate)")
                                            .font(.caption2)
                                            .foregroundColor(AppColors.textSecondary)
                                    }
                                    Spacer()

                                    GlassBadge(
                                        task.priority,
                                        color: task.priority == "CRITICAL" ? AppColors.primaryRed : AppColors.accentBlue
                                    )
                                }
                            }
                            .padding(.horizontal)
                        }
                    }
                }
            }
            .padding(.bottom, 80)
        }
        .task {
            await loadDashboardBackground()
        }
    }

    private func calculateProgress() -> Int {
        let total = localDb.tasks.count
        guard total > 0 else { return 50 }
        let done = localDb.tasks.filter { $0.status == "DONE" }.count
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
                .foregroundColor(AppColors.textMuted)
            Text(value)
                .font(.system(size: 11, weight: .bold, design: .rounded))
                .foregroundColor(color)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(8)
        .background(color.opacity(0.12))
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
        GlassCard(padding: 14) {
            VStack(alignment: .leading, spacing: 8) {
                HStack {
                    Text(title)
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(AppColors.textMuted)
                    Spacer()
                    Image(systemName: icon)
                        .font(.caption)
                        .foregroundColor(color)
                }

                Text(value)
                    .font(.system(size: 26, weight: .black, design: .rounded))
                    .foregroundColor(AppColors.textPrimary)

                Text(subtitle)
                    .font(.caption2)
                    .foregroundColor(color)
                    .fontWeight(.medium)
            }
        }
    }
}
