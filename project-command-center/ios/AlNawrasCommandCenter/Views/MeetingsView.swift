import SwiftUI

public struct MeetingsView: View {
    @EnvironmentObject var localDb: LocalDatabase

    @State private var showCreateModal: Bool = false
    @State private var newTitle: String = ""
    @State private var newSummary: String = ""

    public init() {}

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 14) {
                // Top Action Header Card
                GlassCard {
                    HStack {
                        VStack(alignment: .leading, spacing: 4) {
                            Text("Project Meetings (3x / Wk)")
                                .font(.headline)
                                .foregroundColor(AppColors.textPrimary)
                            Text("Record summaries, attendee lists & client decisions")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                        }
                        Spacer()
                        GlassButton("Record", icon: "plus.circle.fill", isPrimary: true) {
                            showCreateModal = true
                        }
                    }
                }

                if localDb.meetings.isEmpty {
                    GlassCard {
                        VStack(spacing: 12) {
                            Image(systemName: "person.2.fill")
                                .font(.system(size: 40))
                                .foregroundColor(AppColors.textMuted)
                            Text("No Recorded Meetings")
                                .font(.headline)
                                .foregroundColor(AppColors.textPrimary)
                            Text("Record meeting summaries, attendee lists, and client decisions directly to local project memory.")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                                .multilineTextAlignment(.center)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 24)
                    }
                } else {
                    ForEach(localDb.meetings) { m in
                        GlassCard {
                            VStack(alignment: .leading, spacing: 8) {
                                HStack {
                                    Text(m.title)
                                        .font(.system(size: 16, weight: .bold, design: .rounded))
                                        .foregroundColor(AppColors.textPrimary)
                                    Spacer()
                                    GlassBadge(m.date, color: AppColors.accentPurple)
                                }

                                Text(m.summary)
                                    .font(.subheadline)
                                    .foregroundColor(AppColors.textSecondary)
                            }
                        }
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("Project Meetings")
        .sheet(isPresented: $showCreateModal) {
            NavigationStack {
                ZStack {
                    LiquidBackgroundView()
                        .ignoresSafeArea()

                    VStack(spacing: 16) {
                        GlassCard {
                            VStack(alignment: .leading, spacing: 12) {
                                Text("MEETING SUMMARY")
                                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                                    .foregroundColor(AppColors.textMuted)

                                TextField("Meeting Title", text: $newTitle)
                                    .padding(10)
                                    .background(Color.white.opacity(0.08))
                                    .cornerRadius(10)
                                    .foregroundColor(AppColors.textPrimary)

                                TextEditor(text: $newSummary)
                                    .frame(height: 120)
                                    .padding(4)
                                    .background(Color.white.opacity(0.08))
                                    .cornerRadius(10)
                                    .foregroundColor(AppColors.textPrimary)
                            }
                        }
                        Spacer()
                    }
                    .padding()
                }
                .navigationTitle("Record Meeting")
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .cancellationAction) {
                        Button("Cancel") { showCreateModal = false }
                            .foregroundColor(AppColors.textSecondary)
                    }
                    ToolbarItem(placement: .confirmationAction) {
                        Button("Save") {
                            let m = MeetingEntity(id: "MTG-\(Date().timeIntervalSince1970)", title: newTitle, summary: newSummary)
                            localDb.insertMeeting(m)
                            newTitle = ""
                            newSummary = ""
                            showCreateModal = false
                        }
                        .disabled(newTitle.trimmingCharacters(in: .whitespaces).isEmpty)
                        .foregroundColor(AppColors.primaryRed)
                    }
                }
            }
        }
    }
}
