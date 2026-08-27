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
            ScrollView {
                VStack(spacing: 16) {
                    // Network Status Bar
                    HStack {
                        Text(networkMonitor.statusDescription)
                            .font(.caption)
                            .fontWeight(.bold)
                        Spacer()
                        Text("NEON POSTGRESQL")
                            .font(.caption2)
                            .fontWeight(.heavy)
                            .padding(.horizontal, 8)
                            .padding(.vertical, 3)
                            .background(Color.blue.opacity(0.2))
                            .foregroundColor(.blue)
                            .cornerRadius(6)
                    }
                    .padding(.horizontal)

                    if isLoading {
                        ProgressView("Loading Dashboard Data...")
                            .padding(.top, 40)
                    } else if let data = dashboardData {
                        // Health Card
                        VStack(alignment: .leading, spacing: 10) {
                            HStack {
                                Text("PROJECT HEALTH: \(data.settings.overallStatus)")
                                    .font(.caption)
                                    .fontWeight(.bold)
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 4)
                                    .background(data.settings.overallStatus == "ON_TRACK" ? Color.green.opacity(0.2) : Color.orange.opacity(0.2))
                                    .foregroundColor(data.settings.overallStatus == "ON_TRACK" ? .green : .orange)
                                    .cornerRadius(6)

                                Spacer()

                                Text("\(data.progressPercent)%")
                                    .font(.title2)
                                    .fontWeight(.black)
                                    .foregroundColor(.red)
                            }

                            Text("\(data.settings.projectName) • Week \(data.settings.currentWeek) of \(data.settings.totalWeeks)")
                                .font(.subheadline)
                                .fontWeight(.bold)

                            ProgressView(value: Double(data.progressPercent), total: 100.0)
                                .accentColor(.red)

                            HStack(spacing: 12) {
                                Label("\(data.stats.openBlockers) Blockers", systemImage: "exclamationmark.triangle.fill")
                                    .font(.caption2)
                                    .foregroundColor(.red)
                                Label("\(data.stats.clientDependencies) Client Items", systemImage: "link")
                                    .font(.caption2)
                                    .foregroundColor(.orange)
                            }
                        }
                        .padding()
                        .background(Color(.secondarySystemBackground))
                        .cornerRadius(16)
                        .padding(.horizontal)

                        // Emergency Button
                        Button(action: { showStuckModal = true }) {
                            HStack {
                                Image(systemName: "exclamationmark.octagon.fill")
                                Text("🚨 I'M STUCK — EMERGENCY TROUBLESHOOTING")
                                    .fontWeight(.bold)
                            }
                            .font(.subheadline)
                            .foregroundColor(.white)
                            .frame(maxWidth: .infinity)
                            .padding()
                            .background(Color.red)
                            .cornerRadius(12)
                        }
                        .padding(.horizontal)

                        // Metric Grid Cards
                        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                            MetricCard(title: "TOTAL TASKS", value: "\(data.stats.totalTasks)", subtitle: "\(data.stats.completedTasks) Completed", color: .blue)
                            MetricCard(title: "OPEN DOUBTS", value: "\(data.stats.openDoubts)", subtitle: "\(data.stats.resolvedDoubts) Solved", color: .orange)
                            MetricCard(title: "MEMORIES", value: "\(data.stats.totalMemories)", subtitle: "\(data.stats.verifiedMemories) Client Confirmed", color: .green)
                            MetricCard(title: "DEPENDENCIES", value: "\(data.stats.clientDependencies)", subtitle: "Client IT Deliverables", color: .purple)
                        }
                        .padding(.horizontal)

                        // Recent Deliverables Stack
                        VStack(alignment: .leading, spacing: 12) {
                            Text("SPRINT DELIVERABLES")
                                .font(.caption)
                                .fontWeight(.bold)
                                .foregroundColor(.gray)

                            ForEach(data.recentTasks) { task in
                                HStack {
                                    VStack(alignment: .leading, spacing: 4) {
                                        Text(task.title)
                                            .font(.subheadline)
                                            .fontWeight(.semibold)
                                        Text("\(task.category ?? "General") • Due \(task.dueDate ?? "")")
                                            .font(.caption2)
                                            .foregroundColor(.gray)
                                    }
                                    Spacer()
                                    Text(task.status)
                                        .font(.caption2)
                                        .fontWeight(.bold)
                                        .padding(.horizontal, 6)
                                        .padding(.vertical, 2)
                                        .background(task.status == "COMPLETED" ? Color.green.opacity(0.2) : Color.amberOpacity)
                                        .foregroundColor(task.status == "COMPLETED" ? .green : .orange)
                                        .cornerRadius(4)
                                }
                                .padding()
                                .background(Color(.secondarySystemBackground))
                                .cornerRadius(12)
                            }
                        }
                        .padding(.horizontal)
                    }
                }
                .padding(.vertical)
            }
            .navigationTitle("Command Center")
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

extension Color {
    static var amberOpacity: Color { Color.orange.opacity(0.2) }
}

public struct MetricCard: View {
    public var title: String
    public var value: String
    public var subtitle: String
    public var color: Color

    public var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(title)
                .font(.caption2)
                .fontWeight(.bold)
                .foregroundColor(color)
            Text(value)
                .font(.title)
                .fontWeight(.black)
            Text(subtitle)
                .font(.caption2)
                .foregroundColor(.gray)
        }
        .padding()
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color(.secondarySystemBackground))
        .cornerRadius(12)
    }
}
