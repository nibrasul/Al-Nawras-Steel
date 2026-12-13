import SwiftUI

// MARK: - MORE MENU VIEW (GLASS MODULE LAUNCHER)
public struct MoreMenuView: View {
    @EnvironmentObject var apiService: APIService
    @Binding var showStuckModal: Bool
    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int

    public init(showStuckModal: Binding<Bool>, showPdfModal: Binding<Bool>, pdfTargetPage: Binding<Int>) {
        self._showStuckModal = showStuckModal
        self._showPdfModal = showPdfModal
        self._pdfTargetPage = pdfTargetPage
    }

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 20) {
                // Glass Header
                GlassNavigationBar(
                    title: "More Modules",
                    subtitle: "PROJECT GOVERNANCE & TRACKERS",
                    statusText: "ALL SYSTEMS ACTIVE",
                    statusColor: AppColors.accentGreen
                )

                // Quick Handbook Action Card
                GlassCard {
                    HStack {
                        VStack(alignment: .leading, spacing: 4) {
                            Text("Execution Handbook PDF")
                                .font(.headline)
                                .foregroundColor(AppColors.textPrimary)
                            Text("Official project scope & contract specifications")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                        }
                        Spacer()
                        GlassButton("Open PDF", icon: "book.fill", isPrimary: true) {
                            pdfTargetPage = 1
                            showPdfModal = true
                        }
                    }
                }

                // Section 1: Core Knowledge & Governance
                VStack(alignment: .leading, spacing: 12) {
                    Text("CORE KNOWLEDGE & GOVERNANCE")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(AppColors.textMuted)

                    VStack(spacing: 10) {
                        MoreModuleRow(title: "Doubts & Solved Solutions", subtitle: "Verified answers & handbook links", icon: "questionmark.circle.fill", color: AppColors.accentOrange, destination: DoubtsView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage))
                        MoreModuleRow(title: "Meetings (3x / Wk)", subtitle: "Summaries & action items", icon: "calendar", color: AppColors.accentPurple, destination: MeetingsView())
                        MoreModuleRow(title: "Decision Log", subtitle: "Approved client specifications", icon: "gavel.fill", color: AppColors.accentPink, destination: DecisionsView(showPdfModal: $showPdfModal, pdfTargetPage: $pdfTargetPage))
                        MoreModuleRow(title: "Project Timeline Audit", subtitle: "Milestones & audit trail", icon: "clock.arrow.circlepath", color: AppColors.accentBlue, destination: TimelineView())
                        MoreModuleRow(title: "Weekly Reports", subtitle: "Executive progress updates", icon: "doc.text.fill", color: AppColors.accentCyan, destination: ReportsView())
                    }
                }

                // Section 2: Trackers & Integrations
                VStack(alignment: .leading, spacing: 12) {
                    Text("TRACKERS & INTEGRATIONS")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(AppColors.textMuted)

                    VStack(spacing: 10) {
                        MoreModuleRow(title: "Client Dependencies", subtitle: "Credentials, access & signoffs", icon: "link", color: AppColors.primaryRed, destination: DependenciesView())
                        MoreModuleRow(title: "Risks & Blockers", subtitle: "Active issues & mitigations", icon: "exclamationmark.triangle.fill", color: AppColors.accentOrange, destination: RisksView())
                        MoreModuleRow(title: "Content Approval", subtitle: "Fact-checking & signoff guardrail", icon: "checkmark.seal.fill", color: AppColors.accentGreen, destination: ContentApprovalView())
                        MoreModuleRow(title: "SEO / AEO Tracker", subtitle: "Keywords & Schema markup", icon: "magnifyingglass.circle.fill", color: AppColors.accentBlue, destination: SeoTrackerView())
                        MoreModuleRow(title: "CRM Queue Proxy", subtitle: "Local lead queue & API proxy", icon: "externaldrive.fill", color: AppColors.accentPurple, destination: CrmTrackerView())
                        MoreModuleRow(title: "LinkedIn Sync Tracker", subtitle: "Post polling & OAuth status", icon: "network", color: AppColors.accentBlue, destination: LinkedinTrackerView())
                    }
                }

                // Section 3: Reminders & Notifications
                VStack(alignment: .leading, spacing: 12) {
                    Text("SMART REMINDERS & NOTIFICATIONS")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(AppColors.textMuted)

                    VStack(spacing: 10) {
                        MoreModuleRow(title: "Task Reminder Center", subtitle: "Scheduled, today & overdue reminders", icon: "bell.badge.fill", color: AppColors.primaryRed, destination: ReminderCenterView())
                        MoreModuleRow(title: "Reminder Schedule Settings", subtitle: "Office hours & morning summary", icon: "clock.badge.checkmark", color: AppColors.accentBlue, destination: ReminderSettingsView())
                    }
                }

                // Section 4: System & Downloads
                VStack(alignment: .leading, spacing: 12) {
                    Text("SYSTEM & SETTINGS")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(AppColors.textMuted)

                    VStack(spacing: 10) {
                        MoreModuleRow(title: "Offline Data & Downloads", subtitle: "Manage offline RAG & handbook", icon: "arrow.down.circle.fill", color: AppColors.accentGreen, destination: DownloadsView())
                        MoreModuleRow(title: "App Settings & Environment", subtitle: "API endpoints & Neon database", icon: "gearshape.fill", color: Color.gray, destination: SettingsView())
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("More")
        .navigationBarTitleDisplayMode(.inline)
    }
}

// Reusable Module Row for More Menu Navigation
public struct MoreModuleRow<Destination: View>: View {
    public var title: String
    public var subtitle: String
    public var icon: String
    public var color: Color
    public var destination: Destination

    public init(title: String, subtitle: String, icon: String, color: Color, destination: Destination) {
        self.title = title
        self.subtitle = subtitle
        self.icon = icon
        self.color = color
        self.destination = destination
    }

    public var body: some View {
        NavigationLink(destination: destination) {
            GlassCard(padding: 12) {
                HStack(spacing: 14) {
                    ZStack {
                        RoundedRectangle(cornerRadius: 12, style: .continuous)
                            .fill(color.opacity(0.18))
                            .frame(width: 42, height: 42)
                        Image(systemName: icon)
                            .font(.system(size: 18, weight: .bold))
                            .foregroundColor(color)
                    }

                    VStack(alignment: .leading, spacing: 2) {
                        Text(title)
                            .font(.system(size: 15, weight: .bold, design: .rounded))
                            .foregroundColor(AppColors.textPrimary)
                        Text(subtitle)
                            .font(.caption)
                            .foregroundColor(AppColors.textSecondary)
                    }

                    Spacer()

                    Image(systemName: "chevron.right")
                        .font(.system(size: 12, weight: .bold))
                        .foregroundColor(AppColors.textMuted)
                }
            }
        }
        .buttonStyle(PlainButtonStyle())
    }
}

extension Color {
    static var sky: Color { AppColors.accentBlue }
}

// MARK: - DOUBTS VIEW
public struct DoubtsView: View {
    @EnvironmentObject var apiService: APIService
    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int
    @State private var doubts: [DoubtItem] = []
    @State private var isLoading: Bool = false

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 12) {
                if doubts.isEmpty && !isLoading {
                    GlassCard {
                        VStack(spacing: 10) {
                            Image(systemName: "questionmark.circle.fill")
                                .font(.system(size: 36))
                                .foregroundColor(AppColors.textMuted)
                            Text("No Doubts Logged")
                                .font(.headline)
                                .foregroundColor(AppColors.textPrimary)
                            Text("All technical & client questions are resolved and verified in project memory.")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                                .multilineTextAlignment(.center)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 20)
                    }
                } else {
                    ForEach(doubts) { d in
                        GlassCard {
                            VStack(alignment: .leading, spacing: 8) {
                                HStack {
                                    Text(d.question)
                                        .font(.system(size: 16, weight: .bold, design: .rounded))
                                        .foregroundColor(AppColors.textPrimary)
                                    Spacer()
                                    GlassBadge(d.status, color: d.status == "SOLVED" ? AppColors.accentGreen : AppColors.accentOrange)
                                }

                                if let ctx = d.context, !ctx.isEmpty {
                                    Text(ctx)
                                        .font(.caption)
                                        .foregroundColor(AppColors.textSecondary)
                                }

                                if let sol = d.finalSolution ?? d.answer, !sol.isEmpty {
                                    VStack(alignment: .leading, spacing: 4) {
                                        Text("VERIFIED SOLUTION:")
                                            .font(.system(size: 8, weight: .bold, design: .monospaced))
                                            .foregroundColor(AppColors.accentGreen)
                                        Text(sol)
                                            .font(.caption)
                                            .foregroundColor(AppColors.textPrimary)
                                    }
                                    .padding(8)
                                    .background(AppColors.accentGreen.opacity(0.12))
                                    .cornerRadius(8)
                                }

                                if let page = d.pdfPage {
                                    Button(action: {
                                        pdfTargetPage = page
                                        showPdfModal = true
                                    }) {
                                        HStack(spacing: 4) {
                                            Image(systemName: "book.fill")
                                            Text("Handbook Page \(page)")
                                        }
                                        .font(.caption)
                                        .fontWeight(.bold)
                                        .foregroundColor(AppColors.accentOrange)
                                    }
                                    .padding(.top, 2)
                                }
                            }
                        }
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("Doubts & Solutions")
        .task {
            isLoading = true
            doubts = (try? await apiService.fetchDoubts()) ?? []
            isLoading = false
        }
    }
}

// MARK: - DECISIONS VIEW
public struct DecisionsView: View {
    @EnvironmentObject var apiService: APIService
    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int
    @State private var decisions: [DecisionItem] = []

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 12) {
                ForEach(decisions) { dec in
                    GlassCard {
                        VStack(alignment: .leading, spacing: 6) {
                            HStack {
                                Text(dec.decision)
                                    .font(.system(size: 16, weight: .bold, design: .rounded))
                                    .foregroundColor(AppColors.textPrimary)
                                Spacer()
                                GlassBadge("APPROVED", color: AppColors.accentGreen)
                            }
                            Text("Approved By: \(dec.approvedBy ?? "Client")")
                                .font(.caption)
                                .fontWeight(.bold)
                                .foregroundColor(AppColors.accentPink)
                            if let impact = dec.impact {
                                Text("Impact: \(impact)")
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)
                            }
                        }
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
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
        ScrollView(showsIndicators: false) {
            VStack(spacing: 12) {
                ForEach(dependencies) { dep in
                    GlassCard {
                        VStack(alignment: .leading, spacing: 6) {
                            HStack {
                                Text(dep.item)
                                    .font(.headline)
                                    .foregroundColor(AppColors.textPrimary)
                                Spacer()
                                GlassBadge(dep.status, color: AppColors.primaryRed)
                            }
                            Text("Responsible: \(dep.responsiblePerson ?? "Client IT")")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                        }
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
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
        ScrollView(showsIndicators: false) {
            VStack(spacing: 12) {
                ForEach(risks) { r in
                    GlassCard {
                        VStack(alignment: .leading, spacing: 6) {
                            HStack {
                                Text(r.risk)
                                    .font(.headline)
                                    .foregroundColor(AppColors.textPrimary)
                                Spacer()
                                GlassBadge(r.severity, color: AppColors.primaryRed)
                            }
                            if let mit = r.mitigation {
                                Text("Mitigation: \(mit)")
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)
                            }
                        }
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("Risks & Blockers")
        .task { risks = (try? await apiService.fetchRisks()) ?? [] }
    }
}

// MARK: - CONTENT APPROVAL VIEW
public struct ContentApprovalView: View {
    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 16) {
                GlassCard {
                    VStack(alignment: .leading, spacing: 8) {
                        Text("CONTENT FACT-CHECKING GUARDRAIL")
                            .font(.headline).fontWeight(.bold)
                            .foregroundColor(AppColors.textPrimary)
                        Text("Do NOT publish generic or unverified copy for SEO/AEO. Client confirmation required prior to sign-off.")
                            .font(.subheadline)
                            .foregroundColor(AppColors.textSecondary)
                    }
                }

                GlassCard {
                    VStack(alignment: .leading, spacing: 8) {
                        HStack {
                            Text("Home Page Core Layout")
                                .font(.headline)
                                .foregroundColor(AppColors.textPrimary)
                            Spacer()
                            GlassBadge("REVIEW PENDING", color: AppColors.accentOrange)
                        }
                        Text("Hero section, capability badges, plant specs drafted.").font(.caption).foregroundColor(AppColors.textSecondary)
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("Content Approval")
    }
}

// MARK: - SEO TRACKER VIEW
public struct SeoTrackerView: View {
    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 12) {
                GlassCard {
                    VStack(alignment: .leading, spacing: 6) {
                        Text("Home Page Keyword: steel fabrication sharjah uae").font(.headline).foregroundColor(AppColors.textPrimary)
                        Text("Meta: ISO certified heavy structural steel fabrication plant.").font(.caption).foregroundColor(AppColors.textSecondary)
                        Text("Schema: Organization, LocalBusiness").font(.caption2).foregroundColor(AppColors.accentBlue)
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("SEO / AEO Tracker")
    }
}

// MARK: - CRM TRACKER VIEW
public struct CrmTrackerView: View {
    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 16) {
                GlassCard {
                    VStack(alignment: .leading, spacing: 8) {
                        Text("CRM PROXY & LEAD QUEUE").font(.headline).foregroundColor(AppColors.textPrimary)
                        GlassBadge("LOCAL QUEUE ACTIVE", color: AppColors.accentGreen)
                        Text("API Endpoint: /api/lead").font(.caption).foregroundColor(AppColors.textSecondary)
                        Text("Credentials: •••••••• (Masked)").font(.caption).foregroundColor(AppColors.textMuted)
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("CRM Proxy Tracker")
    }
}

// MARK: - LINKEDIN TRACKER VIEW
public struct LinkedinTrackerView: View {
    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 14) {
                GlassCard {
                    VStack(alignment: .leading, spacing: 6) {
                        GlassBadge("CLIENT CONFIRMED", color: AppColors.accentBlue)
                        Text("Website must automatically display official Al Nawras Steel LinkedIn page posts.")
                            .font(.subheadline).foregroundColor(AppColors.textPrimary)
                    }
                }

                GlassCard {
                    VStack(alignment: .leading, spacing: 6) {
                        GlassBadge("TECHNICAL PROPOSAL", color: AppColors.accentGreen)
                        Text("Scheduled API Polling (Solution B) updating local DB every 15 minutes, or Webhooks (Solution A).")
                            .font(.subheadline).foregroundColor(AppColors.textPrimary)
                    }
                }

                GlassCard {
                    VStack(alignment: .leading, spacing: 6) {
                        GlassBadge("VERIFIED CAPABILITY", color: AppColors.accentOrange)
                        Text("Pending live OAuth token credential test.")
                            .font(.subheadline).foregroundColor(AppColors.textPrimary)
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("LinkedIn Sync Tracker")
    }
}

// MARK: - REPORTS VIEW
public struct ReportsView: View {
    @EnvironmentObject var apiService: APIService

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 16) {
                GlassCard {
                    VStack(alignment: .leading, spacing: 8) {
                        Text("Latest Progress Report: Week 1").font(.headline).foregroundColor(AppColors.textPrimary)
                        GlassBadge("ON TRACK", color: AppColors.accentGreen)
                        Text("Reporting Period: Week 1 (Aug 31 - Sep 5, 2026)")
                            .font(.caption).foregroundColor(AppColors.textSecondary)
                        Text("Executive Summary: Discovery & architecture setup completed.")
                            .font(.body).foregroundColor(AppColors.textPrimary)
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("Weekly Reports")
    }
}

// MARK: - TIMELINE VIEW
public struct TimelineView: View {
    @EnvironmentObject var apiService: APIService
    @State private var items: [TimelineItem] = []

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 12) {
                ForEach(items) { item in
                    GlassCard {
                        VStack(alignment: .leading, spacing: 4) {
                            Text("\(item.date) • \(item.type)")
                                .font(.caption2).fontWeight(.bold).foregroundColor(AppColors.accentPurple)
                            Text(item.title).font(.headline).foregroundColor(AppColors.textPrimary)
                            if let detail = item.detail {
                                Text(detail).font(.caption).foregroundColor(AppColors.textSecondary)
                            }
                        }
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("Project Audit Timeline")
        .task { items = (try? await apiService.fetchTimeline()) ?? [] }
    }
}

// MARK: - SETTINGS VIEW
public struct SettingsView: View {
    @EnvironmentObject var apiService: APIService

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 16) {
                GlassCard {
                    VStack(alignment: .leading, spacing: 12) {
                        Text("ACTIVE API ENVIRONMENT")
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(AppColors.textMuted)

                        Picker("Environment", selection: $apiService.currentEnvironment) {
                            ForEach(APIEnvironment.allCases) { env in
                                Text(env.rawValue).tag(env)
                            }
                        }
                        .pickerStyle(.segmented)

                        TextField("Custom API URL", text: $apiService.customBaseURL)
                            .autocapitalization(.none)
                            .padding(10)
                            .background(Color.white.opacity(0.08))
                            .cornerRadius(10)
                            .foregroundColor(AppColors.textPrimary)

                        Text("Active Base URL: \(apiService.activeBaseURL)")
                            .font(.caption2)
                            .foregroundColor(AppColors.textMuted)
                    }
                }

                GlassCard {
                    VStack(alignment: .leading, spacing: 10) {
                        Text("NOTIFICATIONS & REMINDERS")
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(AppColors.textMuted)

                        NavigationLink(destination: ReminderSettingsView()) {
                            HStack {
                                Image(systemName: "clock.badge.checkmark")
                                    .foregroundColor(AppColors.primaryRed)
                                Text("Task Reminder Schedule")
                                    .font(.subheadline)
                                    .foregroundColor(AppColors.textPrimary)
                                Spacer()
                                Image(systemName: "chevron.right")
                                    .font(.caption)
                                    .foregroundColor(AppColors.textMuted)
                            }
                        }
                    }
                }

                GlassCard {
                    VStack(alignment: .leading, spacing: 10) {
                        Text("DATABASE & SYSTEM")
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(AppColors.textMuted)

                        HStack {
                            Text("Database").foregroundColor(AppColors.textPrimary)
                            Spacer()
                            GlassBadge("NEON POSTGRESQL", color: AppColors.accentBlue)
                        }

                        HStack {
                            Text("API Version").foregroundColor(AppColors.textPrimary)
                            Spacer()
                            GlassBadge("API V1 ACTIVE", color: AppColors.accentGreen)
                        }
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("App Settings")
    }
}
