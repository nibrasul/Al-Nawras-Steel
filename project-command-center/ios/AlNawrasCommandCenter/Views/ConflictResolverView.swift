import SwiftUI

public struct ConflictResolverView: View {
    @EnvironmentObject var apiService: APIService
    @Environment(\.dismiss) var dismiss

    @State private var conflicts: [KnowledgeConflict] = []
    @State private var isLoading: Bool = true
    @State private var statusMessage: String? = nil

    public struct KnowledgeConflict: Identifiable, Codable {
        public var id: String
        public var existingTitle: String
        public var existingContent: String
        public var newTitle: String
        public var newContent: String
        public var sourceDocument: String
        public var sourcePage: Int?
        public var conflictDescription: String
        public var status: String
    }

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 16) {
                if isLoading {
                    ProgressView("Checking Knowledge Conflicts...")
                        .tint(AppColors.primaryRed)
                        .padding()
                } else if conflicts.isEmpty {
                    GlassCard {
                        VStack(spacing: 12) {
                            Image(systemName: "checkmark.seal.fill")
                                .font(.system(size: 44))
                                .foregroundColor(AppColors.accentGreen)
                            Text("No Knowledge Conflicts")
                                .font(.headline)
                                .foregroundColor(AppColors.textPrimary)
                            Text("All project memory items and newly uploaded document extractions are consistent with verified client requirements.")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                                .multilineTextAlignment(.center)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 24)
                    }
                } else {
                    ForEach(conflicts) { c in
                        GlassCard {
                            VStack(alignment: .leading, spacing: 10) {
                                HStack {
                                    Image(systemName: "exclamationmark.triangle.fill")
                                        .foregroundColor(AppColors.primaryRed)
                                    Text("⚠ POSSIBLE CONTRADICTION")
                                        .font(.caption)
                                        .fontWeight(.bold)
                                        .foregroundColor(AppColors.primaryRed)
                                    Spacer()
                                    Text(c.sourceDocument)
                                        .font(.caption2)
                                        .foregroundColor(AppColors.textMuted)
                                }

                                VStack(alignment: .leading, spacing: 4) {
                                    Text("EXISTING VERIFIED MEMORY:")
                                        .font(.system(size: 8, weight: .bold, design: .monospaced))
                                        .foregroundColor(AppColors.accentGreen)
                                    Text(c.existingTitle)
                                        .font(.subheadline)
                                        .fontWeight(.semibold)
                                        .foregroundColor(AppColors.textPrimary)
                                }
                                .padding(8)
                                .background(AppColors.accentGreen.opacity(0.12))
                                .cornerRadius(8)

                                VStack(alignment: .leading, spacing: 4) {
                                    Text("NEW DOCUMENT EXTRACTION:")
                                        .font(.system(size: 8, weight: .bold, design: .monospaced))
                                        .foregroundColor(AppColors.accentOrange)
                                    Text(c.newTitle)
                                        .font(.subheadline)
                                        .fontWeight(.semibold)
                                        .foregroundColor(AppColors.textPrimary)
                                }
                                .padding(8)
                                .background(AppColors.accentOrange.opacity(0.12))
                                .cornerRadius(8)

                                HStack(spacing: 12) {
                                    GlassButton("Keep Existing", icon: "checkmark", isPrimary: true) {
                                        resolve(c.id, action: "KEEP_EXISTING")
                                    }

                                    GlassButton("Update Memory", icon: "arrow.triangle.2.circlepath", isPrimary: false) {
                                        resolve(c.id, action: "UPDATE_MEMORY")
                                    }

                                    Spacer()

                                    Button("Dismiss") {
                                        resolve(c.id, action: "DISMISS")
                                    }
                                    .font(.caption2)
                                    .foregroundColor(AppColors.textMuted)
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
        .navigationTitle("Knowledge Conflicts")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .cancellationAction) {
                Button("Close") { dismiss() }
                    .foregroundColor(AppColors.textSecondary)
            }
        }
        .task {
            await loadConflicts()
        }
    }

    private func loadConflicts() async {
        isLoading = true
        do {
            let url = URL(string: "\(apiService.activeBaseURL)/knowledge/conflicts")!
            let (data, _) = try await URLSession.shared.data(from: url)
            let all = try JSONDecoder().decode([KnowledgeConflict].self, from: data)
            conflicts = all.filter { $0.status == "OPEN" }
            isLoading = false
        } catch {
            isLoading = false
        }
    }

    private func resolve(_ id: String, action: String) {
        Task {
            let url = URL(string: "\(apiService.activeBaseURL)/knowledge/conflicts/\(id)/resolve")!
            var req = URLRequest(url: url)
            req.httpMethod = "POST"
            req.setValue("application/json", forHTTPHeaderField: "Content-Type")
            req.httpBody = try JSONSerialization.data(withJSONObject: ["resolution": action])
            _ = try await URLSession.shared.data(for: req)
            conflicts.removeAll { $0.id == id }
        }
    }
}
