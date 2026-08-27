import SwiftUI

// MARK: - MORE MENU VIEW
public struct MoreMenuView: View {
    @EnvironmentObject var apiService: APIService
    @Binding var showStuckModal: Bool
    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int

    public var body: some View {
        NavigationStack {
            List {
                Section("Core Knowledge & Governance") {
                    NavigationLink(destination: DoubtsView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)) {
                        Label("Doubts & Solved Solutions", systemImage: "questionmark.circle.fill")
                            .foregroundColor(.orange)
                    }

                    NavigationLink(destination: MeetingsView()) {
                        Label("Meetings (3x / Wk)", systemImage: "calendar")
                            .foregroundColor(.purple)
                    }

                    NavigationLink(destination: DecisionsView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage)) {
                        Label("Decision Log", systemImage: "gavel.fill")
                            .foregroundColor(.pink)
                    }

                    NavigationLink(destination: TimelineView()) {
                        Label("Project Timeline Audit", systemImage: "clock.arrow.circlepath")
                            .foregroundColor(.indigo)
                    }

                    NavigationLink(destination: ReportsView()) {
                        Label("Weekly Reports", systemImage: "doc.text.fill")
                            .foregroundColor(.cyan)
                    }
                }

                Section("Trackers & Integrations") {
                    NavigationLink(destination: DependenciesView()) {
                        Label("Client Dependencies", systemImage: "link")
                            .foregroundColor(.red)
                    }

                    NavigationLink(destination: RisksView()) {
                        Label("Risks & Blockers", systemImage: "exclamationmark.triangle.fill")
                            .foregroundColor(.red)
                    }

                    NavigationLink(destination: ContentApprovalView()) {
                        Label("Content Approval", systemImage: "checkmark.seal.fill")
                            .foregroundColor(.green)
                    }

                    NavigationLink(destination: SeoTrackerView()) {
                        Label("SEO / AEO Tracker", systemImage: "magnifyingglass.circle.fill")
                            .foregroundColor(.blue)
                    }

                    NavigationLink(destination: CrmTrackerView()) {
                        Label("CRM Queue Proxy", systemImage: "externaldrive.fill")
                            .foregroundColor(.sky)
                    }

                    NavigationLink(destination: LinkedinTrackerView()) {
                        Label("LinkedIn Sync Tracker", systemImage: "network")
                            .foregroundColor(.blue)
                    }
                }

                Section("Documents & App Settings") {
                    Button(action: {
                        pdfTargetPage = 1
                        showPdfModal = true
                    }) {
                        Label("Handbook PDF", systemImage: "book.fill")
                            .foregroundColor(.orange)
                    }

                    NavigationLink(destination: SettingsView()) {
                        Label("App Settings & Environment", systemImage: "gearshape.fill")
                            .foregroundColor(.gray)
                    }
                }
            }
            .navigationTitle("More Modules")
        }
    }
}

extension Color {
    static var sky: Color { Color.blue }
}

// MARK: - DOUBTS VIEW
public struct DoubtsView: View {
    @EnvironmentObject var apiService: APIService
    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int
    @State private var doubts: [DoubtItem] = []

    public var body: some View {
        List(doubts) { d in
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    Text(d.question)
                        .font(.headline)
                    Spacer()
                    Text(d.status)
                        .font(.caption2)
                        .fontWeight(.bold)
                        .padding(.horizontal, 6)
                        .padding(.vertical, 2)
                        .background(d.status == "SOLVED" ? Color.green.opacity(0.2) : Color.orange.opacity(0.2))
                        .foregroundColor(d.status == "SOLVED" ? .green : .orange)
                        .cornerRadius(4)
                }

                if let ctx = d.context, !ctx.isEmpty {
                    Text(ctx).font(.caption).foregroundColor(.secondary)
                }

                if let sol = d.finalSolution ?? d.answer, !sol.isEmpty {
                    Text("FINAL SOLUTION: \(sol)")
                        .font(.caption)
                        .fontWeight(.semibold)
                        .foregroundColor(.green)
                        .padding(6)
                        .background(Color.green.opacity(0.1))
                        .cornerRadius(6)
                }

                if let page = d.pdfPage {
                    Button("Handbook Page \(page)") {
                        pdfTargetPage = page
                        showPdfModal = true
                    }
                    .font(.caption2)
                    .fontWeight(.bold)
                    .foregroundColor(.orange)
                }
            }
            .padding(.vertical, 4)
        }
        .navigationTitle("Doubts & Solutions")
        .task { doubts = (try? await apiService.fetchDoubts()) ?? [] }
    }
}

// MARK: - DECISIONS VIEW
public struct DecisionsView: View {
    @EnvironmentObject var apiService: APIService
    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int
    @State private var decisions: [DecisionItem] = []

    public var body: some View {
        List(decisions) { dec in
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    Text(dec.decision)
                        .font(.headline)
                    Spacer()
                    Text(dec.date ?? "")
                        .font(.caption2)
                        .foregroundColor(.gray)
                }
                Text("Approved By: \(dec.approvedBy ?? "Client")")
                    .font(.caption)
                    .fontWeight(.bold)
                    .foregroundColor(.pink)
                if let impact = dec.impact {
                    Text("Impact: \(impact)").font(.caption).foregroundColor(.secondary)
                }
            }
        }
        .navigationTitle("Decision Log")
        .task { decisions = (try? await apiService.fetchDecisions()) ?? [] }
    }
}

// MARK: - DEPENDENCIES VIEW
public struct DependenciesView: View {
    @EnvironmentObject var apiService: APIService
    @State private var dependencies: [DependencyItem] = []

    public var body: some View {
        List(dependencies) { dep in
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    Text(dep.item).font(.headline)
                    Spacer()
                    Text(dep.status)
                        .font(.caption2).fontWeight(.bold)
                        .foregroundColor(.red)
                }
                Text("Responsible: \(dep.responsiblePerson ?? "Client IT")")
                    .font(.caption).foregroundColor(.secondary)
            }
        }
        .navigationTitle("Client Dependencies")
        .task { dependencies = (try? await apiService.fetchDependencies()) ?? [] }
    }
}

// MARK: - RISKS VIEW
public struct RisksView: View {
    @EnvironmentObject var apiService: APIService
    @State private var risks: [RiskItem] = []

    public var body: some View {
        List(risks) { r in
            VStack(alignment: .leading, spacing: 6) {
                HStack {
                    Text(r.risk).font(.headline)
                    Spacer()
                    Text(r.severity)
                        .font(.caption2).fontWeight(.bold)
                        .foregroundColor(.red)
                }
                if let mit = r.mitigation {
                    Text("Mitigation: \(mit)").font(.caption).foregroundColor(.secondary)
                }
            }
        }
        .navigationTitle("Risks & Blockers")
        .task { risks = (try? await apiService.fetchRisks()) ?? [] }
    }
}

// MARK: - CONTENT APPROVAL VIEW
public struct ContentApprovalView: View {
    public var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("CONTENT FACT-CHECKING GUARDRAIL")
                .font(.headline).fontWeight(.bold)
            Text("Do NOT publish generic or unverified copy for SEO/AEO. Client confirmation required prior to sign-off.")
                .font(.subheadline).foregroundColor(.secondary)

            VStack(alignment: .leading, spacing: 8) {
                HStack {
                    Text("Home Page Core Layout")
                        .font(.headline)
                    Spacer()
                    Text("CLIENT REVIEW PENDING")
                        .font(.caption2).fontWeight(.bold).foregroundColor(.orange)
                }
                Text("Hero section, capability badges, plant specs drafted.").font(.caption)
            }
            .padding().background(Color(.secondarySystemBackground)).cornerRadius(12)
            Spacer()
        }
        .padding()
        .navigationTitle("Content Approval")
    }
}

// MARK: - SEO TRACKER VIEW
public struct SeoTrackerView: View {
    public var body: some View {
        List {
            VStack(alignment: .leading, spacing: 6) {
                Text("Home Page Keyword: steel fabrication sharjah uae").font(.headline)
                Text("Meta: ISO certified heavy structural steel fabrication plant.").font(.caption)
                Text("Schema: Organization, LocalBusiness").font(.caption2).foregroundColor(.blue)
            }
        }
        .navigationTitle("SEO / AEO Tracker")
    }
}

// MARK: - CRM TRACKER VIEW
public struct CrmTrackerView: View {
    public var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("CRM PROXY & LEAD QUEUE").font(.headline)
            Text("Status: LOCAL QUEUE ACTIVE").font(.subheadline).foregroundColor(.green)
            Text("API Endpoint: /api/lead").font(.caption)
            Text("Credentials: •••••••• (Masked)").font(.caption).foregroundColor(.gray)
            Spacer()
        }
        .padding()
        .navigationTitle("CRM Proxy Tracker")
    }
}

// MARK: - LINKEDIN TRACKER VIEW
public struct LinkedinTrackerView: View {
    public var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Group {
                Text("CLIENT CONFIRMED:")
                    .font(.caption2).fontWeight(.bold).foregroundColor(.blue)
                Text("Website must automatically display official Al Nawras Steel LinkedIn page posts.")
                    .font(.subheadline)
            }

            Group {
                Text("TECHNICAL PROPOSAL:")
                    .font(.caption2).fontWeight(.bold).foregroundColor(.green)
                Text("Scheduled API Polling (Solution B) updating local DB every 15 minutes, or Webhooks (Solution A).")
                    .font(.subheadline)
            }

            Group {
                Text("VERIFIED CAPABILITY:")
                    .font(.caption2).fontWeight(.bold).foregroundColor(.orange)
                Text("Pending live OAuth token credential test.")
                    .font(.subheadline)
            }
            Spacer()
        }
        .padding()
        .navigationTitle("LinkedIn Sync Tracker")
    }
}

// MARK: - REPORTS VIEW
public struct ReportsView: View {
    @EnvironmentObject var apiService: APIService

    public var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("Latest Progress Report: Week 1").font(.headline)
            Text("Status: ON TRACK • Reporting Period: Week 1 (Aug 31 - Sep 5, 2026)").font(.subheadline).foregroundColor(.secondary)
            Text("Executive Summary: Discovery & architecture setup completed.").font(.body)
            Spacer()
        }
        .padding()
        .navigationTitle("Weekly Reports")
    }
}

// MARK: - TIMELINE VIEW
public struct TimelineView: View {
    @EnvironmentObject var apiService: APIService
    @State private var items: [TimelineItem] = []

    public var body: some View {
        List(items) { item in
            VStack(alignment: .leading, spacing: 4) {
                Text("\(item.date) • \(item.type)")
                    .font(.caption2).fontWeight(.bold).foregroundColor(.purple)
                Text(item.title).font(.headline)
                if let detail = item.detail {
                    Text(detail).font(.caption).foregroundColor(.secondary)
                }
            }
        }
        .navigationTitle("Project Audit Timeline")
        .task { items = (try? await apiService.fetchTimeline()) ?? [] }
    }
}

// MARK: - SETTINGS VIEW
public struct SettingsView: View {
    @EnvironmentObject var apiService: APIService

    public var body: some View {
        Form {
            Section("Active API Environment") {
                Picker("Environment", selection: $apiService.currentEnvironment) {
                    ForEach(APIEnvironment.allCases) { env in
                        Text(env.rawValue).tag(env)
                    }
                }

                TextField("Custom API URL", text: $apiService.customBaseURL)
                    .autocapitalization(.none)

                Text("Active Base URL: \(apiService.activeBaseURL)")
                    .font(.caption2)
                    .foregroundColor(.gray)
            }

            Section("Database & System") {
                HStack {
                    Text("Database")
                    Spacer()
                    Text("Neon PostgreSQL (Primary)").foregroundColor(.blue).fontWeight(.bold)
                }
                HStack {
                    Text("API Version")
                    Spacer()
                    Text("/api/v1/*").foregroundColor(.green)
                }
            }
        }
        .navigationTitle("App Settings")
    }
}
