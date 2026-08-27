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
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    Text("Describe the technical blocker or problem you are experiencing. The system will search Neon PostgreSQL project memory, solved doubts, and execution handbook pages.")
                        .font(.subheadline)
                        .foregroundColor(.secondary)

                    TextEditor(text: $problemInput)
                        .frame(height: 100)
                        .overlay(RoundedRectangle(cornerRadius: 8).stroke(Color.red.opacity(0.5), lineWidth: 1))

                    Button(action: { Task { await runStuckSearch() } }) {
                        HStack {
                            if isSearching {
                                ProgressView()
                                    .tint(.white)
                            } else {
                                Image(systemName: "magnifyingglass")
                                Text("Find Solution")
                                    .fontWeight(.bold)
                            }
                        }
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                    }
                    .disabled(problemInput.trimmingCharacters(in: .whitespaces).isEmpty || isSearching)

                    if let res = resultResponse, let sb = res.stuckBreakdown {
                        VStack(alignment: .leading, spacing: 12) {
                            Text("TROUBLESHOOTING BREAKDOWN")
                                .font(.caption)
                                .fontWeight(.black)
                                .foregroundColor(.red)

                            Group {
                                Text("WHAT WE KNOW:")
                                    .font(.caption2).fontWeight(.bold).foregroundColor(.gray)
                                Text(sb.whatWeKnow ?? res.answer)
                                    .font(.subheadline)
                            }

                            Group {
                                Text("WHAT WE DON'T KNOW:")
                                    .font(.caption2).fontWeight(.bold).foregroundColor(.gray)
                                Text(sb.whatWeDontKnow ?? "N/A")
                                    .font(.subheadline).foregroundColor(.orange)
                            }

                            Group {
                                Text("RECOMMENDED SOLUTION:")
                                    .font(.caption2).fontWeight(.bold).foregroundColor(.gray)
                                Text(sb.recommendedSolution ?? res.recommendedSolution)
                                    .font(.subheadline).foregroundColor(.green)
                            }

                            Group {
                                Text("CLIENT ACTION REQUIRED:")
                                    .font(.caption2).fontWeight(.bold).foregroundColor(.gray)
                                Text(sb.clientActionRequired ?? res.actionRequired)
                                    .font(.subheadline).foregroundColor(.blue)
                            }

                            if let page = sb.page {
                                Button("Open Handbook Page \(page)") {
                                    pdfTargetPage = page
                                    dismiss()
                                    showPdfModal = true
                                }
                                .font(.subheadline)
                                .fontWeight(.bold)
                                .foregroundColor(.orange)
                                .padding(.top, 4)
                            }
                        }
                        .padding()
                        .background(Color(.secondarySystemBackground))
                        .cornerRadius(16)
                    }
                }
                .padding()
            }
            .navigationTitle("🚨 I'm Stuck")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { dismiss() }
                }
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
