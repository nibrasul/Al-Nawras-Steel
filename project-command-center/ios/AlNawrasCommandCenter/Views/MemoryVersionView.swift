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
        NavigationStack {
            VStack {
                if isLoading {
                    ProgressView("Loading Memory Version History...")
                        .tint(.red)
                        .padding()
                } else if versions.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "clock.arrow.circlepath")
                            .font(.system(size: 40))
                            .foregroundColor(.gray)
                        Text("No Previous Versions")
                            .font(.headline)
                        Text("This memory item is currently at Version 1 (Initial Revision). Previous versions will appear here whenever changes are saved.")
                            .font(.caption)
                            .foregroundColor(.secondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal)
                    }
                    .padding()
                } else {
                    List {
                        ForEach(versions) { ver in
                            VStack(alignment: .leading, spacing: 8) {
                                HStack {
                                    Text("Version \(ver.versionNumber)")
                                        .font(.caption)
                                        .fontWeight(.bold)
                                        .padding(.horizontal, 8)
                                        .padding(.vertical, 4)
                                        .background(Color.blue.opacity(0.12))
                                        .foregroundColor(.blue)
                                        .cornerRadius(6)

                                    Spacer()

                                    Text(ver.changedAt)
                                        .font(.caption2)
                                        .foregroundColor(.gray)
                                }

                                Text(ver.previousTitle)
                                    .font(.subheadline)
                                    .fontWeight(.bold)

                                Text(ver.previousContent)
                                    .font(.caption)
                                    .foregroundColor(.secondary)

                                if let reason = ver.changeReason {
                                    Text("Reason: \(reason)")
                                        .font(.caption2)
                                        .italic()
                                        .foregroundColor(.gray)
                                }

                                Button("Restore This Version") {
                                    restoreVersion(ver.id)
                                }
                                .font(.caption)
                                .fontWeight(.bold)
                                .foregroundColor(.red)
                                .padding(.top, 4)
                            }
                            .padding(.vertical, 4)
                        }
                    }
                }
            }
            .navigationTitle("Memory Version History")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { dismiss() }
                }
            }
            .task {
                await loadHistory()
            }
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
