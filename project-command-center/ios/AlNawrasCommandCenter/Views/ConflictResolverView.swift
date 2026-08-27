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
        NavigationStack {
            VStack {
                if isLoading {
                    ProgressView("Checking Knowledge Conflicts...")
                        .tint(.red)
                } else if conflicts.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "checkmark.seal.fill")
                            .font(.system(size: 44))
                            .foregroundColor(.green)
                        Text("No Knowledge Conflicts")
                            .font(.headline)
                        Text("All project memory items and newly uploaded document extractions are consistent with verified client requirements.")
                            .font(.caption)
                            .foregroundColor(.secondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal)
                    }
                    .padding()
                } else {
                    List {
                        ForEach(conflicts) { c in
                            VStack(alignment: .leading, spacing: 10) {
                                HStack {
                                    Image(systemName: "exclamationmark.triangle.fill")
                                        .foregroundColor(.red)
                                    Text("⚠ POSSIBLE CONTRADICTION")
                                        .font(.caption)
                                        .fontWeight(.bold)
                                        .foregroundColor(.red)
                                    Spacer()
                                    Text(c.sourceDocument)
                                        .font(.caption2)
                                        .foregroundColor(.gray)
                                }

                                VStack(alignment: .leading, spacing: 4) {
                                    Text("EXISTING VERIFIED MEMORY:")
                                        .font(.system(size: 9, weight: .bold))
                                        .foregroundColor(.green)
                                    Text(c.existingTitle)
                                        .font(.subheadline)
                                        .fontWeight(.semibold)
                                }
                                .padding(8)
                                .background(Color.green.opacity(0.08))
                                .cornerRadius(8)

                                VStack(alignment: .leading, spacing: 4) {
                                    Text("NEW DOCUMENT EXTRACTION:")
                                        .font(.system(size: 9, weight: .bold))
                                        .foregroundColor(.orange)
                                    Text(c.newTitle)
                                        .font(.subheadline)
                                        .fontWeight(.semibold)
                                }
                                .padding(8)
                                .background(Color.orange.opacity(0.08))
                                .cornerRadius(8)

                                HStack(spacing: 12) {
                                    Button("Keep Existing") {
                                        resolve(c.id, action: "KEEP_EXISTING")
                                    }
                                    .buttonStyle(.borderedProminent)
                                    .tint(.green)
                                    .font(.caption2)

                                    Button("Update Memory") {
                                        resolve(c.id, action: "UPDATE_MEMORY")
                                    }
                                    .buttonStyle(.bordered)
                                    .tint(.orange)
                                    .font(.caption2)

                                    Spacer()

                                    Button("Dismiss") {
                                        resolve(c.id, action: "DISMISS")
                                    }
                                    .font(.caption2)
                                    .foregroundColor(.gray)
                                }
                                .padding(.top, 4)
                            }
                            .padding(.vertical, 6)
                        }
                    }
                }
            }
            .navigationTitle("Knowledge Conflicts")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { dismiss() }
                }
            }
            .task {
                await loadConflicts()
            }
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
