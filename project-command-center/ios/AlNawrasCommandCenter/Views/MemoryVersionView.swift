import SwiftUI

public struct MemoryVersionView: View {
    @EnvironmentObject var apiService: APIService
    @Environment(\.dismiss) var dismiss

    public var memoryId: String
    public var memoryTitle: String

    @State private var versions: [MemoryVersion] = []
    @State private var isLoading: Bool = true
    @State private var statusMessage: String? = nil

    public struct MemoryVersion: Identifiable, Codable {
        public var id: String
        public var versionNumber: Int
        public var previousTitle: String
        public var previousContent: String
        public var previousStatus: String
        public var previousCategory: String
        public var changedAt: String
        public var changeReason: String?
    }

    public init(memoryId: String, memoryTitle: String) {
        self.memoryId = memoryId
        self.memoryTitle = memoryTitle
    }

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 16) {
                if isLoading {
                    ProgressView("Loading Memory Version History...")
                        .tint(AppColors.primaryRed)
                        .padding()
                } else if versions.isEmpty {
                    GlassCard {
                        VStack(spacing: 12) {
                            Image(systemName: "clock.arrow.circlepath")
                                .font(.system(size: 44))
                                .foregroundColor(AppColors.textMuted)
                            Text("No Previous Versions")
                                .font(.headline)
                                .foregroundColor(AppColors.textPrimary)
                            Text("This memory item is currently at Version 1 (Initial Revision). Previous versions will appear here whenever changes are saved.")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                                .multilineTextAlignment(.center)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 24)
                    }
                } else {
                    ForEach(versions) { ver in
                        GlassCard {
                            VStack(alignment: .leading, spacing: 8) {
                                HStack {
                                    GlassBadge("Version \(ver.versionNumber)", color: AppColors.accentBlue)

                                    Spacer()

                                    Text(ver.changedAt)
                                        .font(.caption2)
                                        .foregroundColor(AppColors.textMuted)
                                }

                                Text(ver.previousTitle)
                                    .font(.subheadline)
                                    .fontWeight(.bold)
                                    .foregroundColor(AppColors.textPrimary)

                                Text(ver.previousContent)
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)

                                if let reason = ver.changeReason {
                                    Text("Reason: \(reason)")
                                        .font(.caption2)
                                        .italic()
                                        .foregroundColor(AppColors.textMuted)
                                }

                                GlassButton("Restore This Version", icon: "arrow.uturn.backward", isPrimary: true) {
                                    restoreVersion(ver.id)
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
        .navigationTitle("Memory Version History")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .cancellationAction) {
                Button("Close") { dismiss() }
                    .foregroundColor(AppColors.textSecondary)
            }
        }
        .task {
            await loadHistory()
        }
    }

    private func loadHistory() async {
        isLoading = true
        do {
            let url = URL(string: "\(apiService.activeBaseURL)/memories/\(memoryId)/history")!
            let (data, _) = try await URLSession.shared.data(from: url)
            versions = try JSONDecoder().decode([MemoryVersion].self, from: data)
            isLoading = false
        } catch {
            isLoading = false
        }
    }

    private func restoreVersion(_ versionId: String) {
        Task {
            let url = URL(string: "\(apiService.activeBaseURL)/memories/\(memoryId)/restore")!
            var req = URLRequest(url: url)
            req.httpMethod = "POST"
            req.setValue("application/json", forHTTPHeaderField: "Content-Type")
            req.httpBody = try JSONSerialization.data(withJSONObject: ["versionId": versionId])
            _ = try await URLSession.shared.data(for: req)
            await loadHistory()
            statusMessage = "Version restored successfully!"
        }
    }
}
