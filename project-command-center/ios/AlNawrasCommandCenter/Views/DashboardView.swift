import SwiftUI

public struct DashboardView: View {
    @EnvironmentObject var apiService: APIService
    @EnvironmentObject var networkMonitor: NetworkMonitor

    @Binding var showStuckModal: Bool
    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int

    @State private var dashboardData: DashboardData? = nil
    @State private var isLoading: Bool = true
    @State private var errorMessage: String? = nil

    public var body: some View {
        NavigationStack {
            ZStack {
                // Adaptive Modern Industrial Background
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

                            // Connection Badge
                            HStack(spacing: 5) {
                                Circle()
                                    .fill(networkMonitor.isConnected ? Color.green : Color.red)
                                    .frame(width: 6, height: 6)
                                Text("NEON DB")
                                    .font(.system(size: 9, weight: .black))
                                    .foregroundColor(.blue)
                            }
                            .padding(.horizontal, 8)
                            .padding(.vertical, 4)
                            .background(Color.blue.opacity(0.12))
                            .cornerRadius(12)
                        }
                        .padding(.horizontal)
                        .padding(.top, 4)

                        if isLoading {
                            VStack(spacing: 12) {
                                ProgressView()
                                    .tint(.red)
                                Text("Loading Live Project Intelligence...")
                                    .font(.caption)
                                    .foregroundColor(.gray)
                            }
                            .frame(maxWidth: .infinity, minHeight: 200)
                        } else if let data = dashboardData {
                            // Glassmorphic Health Card
                            VStack(alignment: .leading, spacing: 14) {
                                HStack(alignment: .top) {
                                    VStack(alignment: .leading, spacing: 4) {
                                        Text(data.settings.projectName)
                                            .font(.headline)
                                            .fontWeight(.bold)
                                        Text("Week \(data.settings.currentWeek) of \(data.settings.totalWeeks) • \(data.settings.clientName)")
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
                                            .trim(from: 0.0, to: CGFloat(data.progressPercent) / 100.0)
                                            .stroke(
                                                LinearGradient(colors: [.red, .orange], startPoint: .top, endPoint: .bottom),
                                                style: StrokeStyle(lineWidth: 5, lineCap: .round)
                                            )
                                            .rotationEffect(.degrees(-90))
                                            .frame(width: 48, height: 48)

                                        Text("\(data.progressPercent)%")
                                            .font(.system(size: 12, weight: .black))
                                            .foregroundColor(.red)
                                    }
                                }

                                HStack(spacing: 10) {
                                    HStack(spacing: 4) {
                                        Circle().fill(Color.green).frame(width: 6, height: 6)
                                        Text(data.settings.overallStatus)
                                            .font(.caption2)
                                            .fontWeight(.bold)
                                            .foregroundColor(.green)
                                    }
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 4)
                                    .background(Color.green.opacity(0.12))
                                    .cornerRadius(6)

                                    Spacer()

                                    HStack(spacing: 12) {
                                        Label("\(data.stats.openBlockers) Blockers", systemImage: "exclamationmark.triangle.fill")
                                            .font(.caption2)
                                            .fontWeight(.semibold)
                                            .foregroundColor(.red)

                                        Label("\(data.stats.clientDependencies) Dependencies", systemImage: "link")
                                            .font(.caption2)
                                            .fontWeight(.semibold)
                                            .foregroundColor(.orange)
                                    }
                                }
                            }
                            .padding(16)
                            .background(Color(.secondarySystemGroupedBackground))
                            .cornerRadius(18)
                            .shadow(color: Color.black.opacity(0.04), radius: 8, x: 0, y: 2)
                            .padding(.horizontal)

                            // Emergency "I'm Stuck" Button
                            Button(action: { showStuckModal = true }) {
                                HStack(spacing: 10) {
                                    ZStack {
                                        Circle()
                                            .fill(Color.white.opacity(0.2))
                                            .frame(width: 28, height: 28)
                                        Image(systemName: "exclamationmark.octagon.fill")
                                            .font(.system(size: 14, weight: .bold))
                                            .foregroundColor(.white)
                                    }

                                    Text("🚨 I'M STUCK — EMERGENCY TROUBLESHOOTING")
                                        .font(.system(size: 12, weight: .black))
                                        .foregroundColor(.white)

                                    Spacer()

                                    Image(systemName: "chevron.right")
                                        .font(.caption)
                                        .fontWeight(.bold)
                                        .foregroundColor(.white.opacity(0.7))
                                }
                                .padding(.horizontal, 14)
                                .padding(.vertical, 12)
                                .background(
                                    LinearGradient(
                                        colors: [.red, Color(red: 0.8, green: 0.1, blue: 0.1)],
                                        startPoint: .leading,
                                        endPoint: .trailing
                                    )
                                )
                                .cornerRadius(14)
                                .shadow(color: Color.red.opacity(0.3), radius: 6, x: 0, y: 3)
                            }
                            .padding(.horizontal)

                            // Grid Cards (2x2)
                            LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)], spacing: 12) {
                                UltraMetricCard(title: "SPRINT TASKS", value: "\(data.stats.totalTasks)", subtitle: "\(data.stats.completedTasks) Completed", icon: "checkmark.square.fill", color: Color.blue)
                                UltraMetricCard(title: "OPEN DOUBTS", value: "\(data.stats.openDoubts)", subtitle: "\(data.stats.resolvedDoubts) Solved", icon: "questionmark.circle.fill", color: Color.orange)
                                UltraMetricCard(title: "PROJECT MEMORY", value: "\(data.stats.totalMemories)", subtitle: "\(data.stats.verifiedMemories) Confirmed", icon: "brain.head.profile", color: Color.green)
                                UltraMetricCard(title: "CLIENT ITEMS", value: "\(data.stats.clientDependencies)", subtitle: "Deliverables", icon: "link", color: Color.purple)
                            }
                            .padding(.horizontal)

                            // Sprint Deliverables Section
                            VStack(alignment: .leading, spacing: 10) {
                                HStack {
                                    Text("CURRENT SPRINT DELIVERABLES")
                                        .font(.caption)
                                        .fontWeight(.bold)
                                        .foregroundColor(.secondary)
                                    Spacer()
                                    NavigationLink(destination: TasksView()) {
                                        Text("View All")
                                            .font(.caption)
                                            .fontWeight(.bold)
                                            .foregroundColor(.red)
                                    }
                                }

                                ForEach(data.recentTasks) { task in
                                    HStack(spacing: 12) {
                                        ZStack {
                                            Circle()
                                                .fill(task.status == "COMPLETED" ? Color.green.opacity(0.15) : Color.orange.opacity(0.15))
                                                .frame(width: 32, height: 32)
                                            Image(systemName: task.status == "COMPLETED" ? "checkmark" : "clock.fill")
                                                .font(.caption)
                                                .fontWeight(.bold)
                                                .foregroundColor(task.status == "COMPLETED" ? .green : .orange)
                                        }

                                        VStack(alignment: .leading, spacing: 2) {
                                            Text(task.title)
                                                .font(.subheadline)
                                                .fontWeight(.semibold)
                                                .lineLimit(1)
                                            Text("\(task.category ?? "General") • Due \(task.dueDate ?? "TBD")")
                                                .font(.caption2)
                                                .foregroundColor(.gray)
                                        }

                                        Spacer()

                                        Text(task.priority)
                                            .font(.system(size: 9, weight: .bold))
                                            .padding(.horizontal, 6)
                                            .padding(.vertical, 3)
                                            .background(task.priority == "CRITICAL" || task.priority == "HIGH" ? Color.red.opacity(0.12) : Color.blue.opacity(0.12))
                                            .foregroundColor(task.priority == "CRITICAL" || task.priority == "HIGH" ? .red : .blue)
                                            .cornerRadius(4)
                                    }
                                    .padding(12)
                                    .background(Color(.secondarySystemGroupedBackground))
                                    .cornerRadius(14)
                                }
                            }
                            .padding(.horizontal)
                        }
                    }
                    .padding(.vertical, 8)
                }
            }
            .navigationBarHidden(true)
            .refreshable {
                await loadDashboard()
            }
            .task {
                await loadDashboard()
            }
        }
    }

    private func loadDashboard() async {
        isLoading = true
        do {
            dashboardData = try await apiService.fetchDashboard()
            isLoading = false
        } catch {
            errorMessage = error.localizedDescription
            isLoading = false
        }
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
