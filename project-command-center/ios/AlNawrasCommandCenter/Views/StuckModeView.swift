import SwiftUI

public struct StuckModeView: View {
    @Environment(\.dismiss) var dismiss
    @EnvironmentObject var apiService: APIService

    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int

    @State private var problemInput: String = ""
    @State private var isSearching: Bool = false
    @State private var resultResponse: AiResponse? = nil

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 16) {
                GlassCard {
                    VStack(alignment: .leading, spacing: 8) {
                        Text("🚨 TECHNICAL TROUBLESHOOTING ASSISTANT")
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(AppColors.primaryRed)

                        Text("Describe the technical blocker or problem you are experiencing. The system will search Neon PostgreSQL project memory, solved doubts, and execution handbook pages.")
                            .font(.subheadline)
                            .foregroundColor(AppColors.textSecondary)
                    }
                }

                GlassCard {
                    VStack(alignment: .leading, spacing: 10) {
                        TextEditor(text: $problemInput)
                            .frame(height: 100)
                            .padding(4)
                            .background(Color.white.opacity(0.08))
                            .cornerRadius(10)
                            .foregroundColor(AppColors.textPrimary)

                        GlassButton("Find Solution", icon: "magnifyingglass", isPrimary: true, isLoading: isSearching) {
                            Task { await runStuckSearch() }
                        }
                        .disabled(problemInput.trimmingCharacters(in: .whitespaces).isEmpty || isSearching)
                    }
                }

                if let res = resultResponse, let sb = res.stuckBreakdown {
                    GlassCard {
                        VStack(alignment: .leading, spacing: 12) {
                            Text("TROUBLESHOOTING BREAKDOWN")
                                .font(.system(size: 10, weight: .bold, design: .monospaced))
                                .foregroundColor(AppColors.primaryRed)

                            Group {
                                Text("WHAT WE KNOW:")
                                    .font(.caption2).fontWeight(.bold).foregroundColor(AppColors.textMuted)
                                Text(sb.whatWeKnow ?? res.answer)
                                    .font(.subheadline)
                                    .foregroundColor(AppColors.textPrimary)
                            }

                            Group {
                                Text("WHAT WE DON'T KNOW:")
                                    .font(.caption2).fontWeight(.bold).foregroundColor(AppColors.textMuted)
                                Text(sb.whatWeDontKnow ?? "N/A")
                                    .font(.subheadline).foregroundColor(AppColors.accentOrange)
                            }

                            Group {
                                Text("RECOMMENDED SOLUTION:")
                                    .font(.caption2).fontWeight(.bold).foregroundColor(AppColors.textMuted)
                                Text(sb.recommendedSolution ?? res.recommendedSolution)
                                    .font(.subheadline).foregroundColor(AppColors.accentGreen)
                            }

                            Group {
                                Text("CLIENT ACTION REQUIRED:")
                                    .font(.caption2).fontWeight(.bold).foregroundColor(AppColors.textMuted)
                                Text(sb.clientActionRequired ?? res.actionRequired)
                                    .font(.subheadline).foregroundColor(AppColors.accentBlue)
                            }

                            if let page = sb.page {
                                GlassButton("Open Handbook Page \(page)", icon: "book.fill", isPrimary: true) {
                                    pdfTargetPage = page
                                    dismiss()
                                    showPdfModal = true
                                }
                                .padding(.top, 4)
                            }
                        }
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("🚨 I'm Stuck")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .cancellationAction) {
                Button("Close") { dismiss() }
                    .foregroundColor(AppColors.textSecondary)
            }
        }
    }

    private func runStuckSearch() async {
        isSearching = true
        do {
            resultResponse = try await apiService.askStuck(problem: problemInput)
        } catch {
            print("Stuck error:", error)
        }
        isSearching = false
    }
}
