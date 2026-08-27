import SwiftUI

public struct DocumentReviewView: View {
    @EnvironmentObject var apiService: APIService
    @Environment(\.dismiss) var dismiss

    public var documentName: String
    public var totalPages: Int
    public var extractedItems: [ExtractedItem]
    public var potentialTasks: [ExtractedTask]

    @State private var itemsList: [ExtractedItem] = []
    @State private var tasksList: [ExtractedTask] = []
    @State private var statusMessage: String? = nil

    public struct ExtractedItem: Identifiable, Codable {
        public var id: String
        public var itemType: String
        public var title: String
        public var description: String
        public var category: String
        public var sourceDocument: String
        public var pageNumber: Int?
        public var confidence: String
        public var verificationStatus: String
    }

    public struct ExtractedTask: Identifiable, Codable {
        public var id: String
        public var title: String
        public var description: String
        public var priority: String
        public var category: String
        public var sourceDocument: String
        public var pageNumber: Int?
    }

    public init(documentName: String, totalPages: Int, extractedItems: [ExtractedItem], potentialTasks: [ExtractedTask]) {
        self.documentName = documentName
        self.totalPages = totalPages
        self.extractedItems = extractedItems
        self.potentialTasks = potentialTasks
    }

    public var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Document Overview Banner
                    VStack(alignment: .leading, spacing: 8) {
                        HStack {
                            Image(systemName: "doc.fill")
                                .foregroundColor(.red)
                            Text(documentName)
                                .font(.headline)
                                .fontWeight(.bold)
                            Spacer()
                            Text("\(totalPages) Pages")
                                .font(.caption)
                                .padding(.horizontal, 8)
                                .padding(.vertical, 4)
                                .background(Color.red.opacity(0.12))
                                .foregroundColor(.red)
                                .cornerRadius(6)
                        }

                        HStack(spacing: 16) {
                            Label("\(itemsList.count) Requirements", systemImage: "text.badge.checkmark")
                                .font(.caption)
                                .foregroundColor(.secondary)
                            Label("\(tasksList.count) Tasks Found", systemImage: "checkmark.square")
                                .font(.caption)
                                .foregroundColor(.secondary)
                        }
                    }
                    .padding()
                    .background(Color(.secondarySystemGroupedBackground))
                    .cornerRadius(16)

                    if let msg = statusMessage {
                        Text(msg)
                            .font(.caption)
                            .foregroundColor(.green)
                            .padding()
                            .background(Color.green.opacity(0.12))
                            .cornerRadius(10)
                    }

                    // Extracted Knowledge Items Section
                    VStack(alignment: .leading, spacing: 12) {
                        Text("EXTRACTED KNOWLEDGE ITEMS")
                            .font(.caption)
                            .fontWeight(.bold)
                            .foregroundColor(.secondary)

                        ForEach(itemsList) { item in
                            VStack(alignment: .leading, spacing: 8) {
                                HStack {
                                    Text(item.itemType)
                                        .font(.system(size: 9, weight: .bold))
                                        .padding(.horizontal, 6)
                                        .padding(.vertical, 3)
                                        .background(Color.blue.opacity(0.12))
                                        .foregroundColor(.blue)
                                        .cornerRadius(4)

                                    Spacer()

                                    Text("Page: \(item.pageNumber != nil ? "\(item.pageNumber!)" : "Not available")")
                                        .font(.caption2)
                                        .foregroundColor(.gray)
                                }

                                Text(item.title)
                                    .font(.subheadline)
                                    .fontWeight(.semibold)

                                Text(item.description)
                                    .font(.caption)
                                    .foregroundColor(.secondary)

                                HStack(spacing: 8) {
                                    Button("✓ Save Memory") {
                                        saveAsMemory(item)
                                    }
                                    .buttonStyle(.borderedProminent)
                                    .tint(.red)
                                    .font(.caption2)

                                    Button("✓ Save Decision") {
                                        saveAsDecision(item)
                                    }
                                    .buttonStyle(.bordered)
                                    .tint(.blue)
                                    .font(.caption2)

                                    Spacer()

                                    Button("✕ Reject") {
                                        rejectItem(item.id)
                                    }
                                    .font(.caption2)
                                    .foregroundColor(.gray)
                                }
                                .padding(.top, 4)
                            }
                            .padding()
                            .background(Color(.secondarySystemGroupedBackground))
                            .cornerRadius(14)
                        }
                    }

                    // Batch Save All Verified Button
                    Button(action: saveAllVerified) {
                        HStack {
                            Image(systemName: "checkmark.circle.fill")
                            Text("SAVE ALL VERIFIED ITEMS TO NEON")
                                .fontWeight(.bold)
                        }
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(14)
                    }
                }
                .padding()
            }
            .navigationTitle("Review Document Knowledge")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { dismiss() }
                }
            }
            .onAppear {
                self.itemsList = extractedItems
                self.tasksList = potentialTasks
            }
        }
    }

    private func saveAsMemory(_ item: ExtractedItem) {
        Task {
            let mem = MemoryItem(
                id: "MEM-\(Date().timeIntervalSince1970)",
                title: item.title,
                category: item.category,
                content: item.description,
                problem: "",
                solution: "",
                source: item.sourceDocument,
                sourceType: "DOCUMENT_PARSER",
                verificationStatus: item.verificationStatus,
                clientConfirmed: item.verificationStatus == "CLIENT_CONFIRMED",
                tags: [item.category],
                relatedModule: "Knowledge",
                pdfPage: item.pageNumber,
                createdDate: ISO8601DateFormatter().string(from: Date())
            )
            _ = try? await apiService.createMemory(mem)
            itemsList.removeAll { $0.id == item.id }
            statusMessage = "Saved '\(item.title)' to Project Memory!"
        }
    }

    private func saveAsDecision(_ item: ExtractedItem) {
        Task {
            let dec = DecisionItem(
                id: "DEC-\(Date().timeIntervalSince1970)",
                date: ISO8601DateFormatter().string(from: Date()),
                decision: item.title,
                reason: item.description,
                impact: "Updated from document",
                approvedBy: "Client",
                relatedModule: item.category,
                pdfPage: item.pageNumber
            )
            _ = try? await apiService.createDecision(dec)
            itemsList.removeAll { $0.id == item.id }
            statusMessage = "Saved '\(item.title)' as Client Decision!"
        }
    }

    private func rejectItem(_ id: String) {
        itemsList.removeAll { $0.id == id }
    }

    private func saveAllVerified() {
        Task {
            for item in itemsList {
                let mem = MemoryItem(
                    id: "MEM-\(Date().timeIntervalSince1970)-\(UUID().uuidString.prefix(3))",
                    title: item.title,
                    category: item.category,
                    content: item.description,
                    problem: "",
                    solution: "",
                    source: item.sourceDocument,
                    sourceType: "DOCUMENT_PARSER",
                    verificationStatus: "INTERNALLY_VERIFIED",
                    clientConfirmed: false,
                    tags: [item.category],
                    relatedModule: "Knowledge",
                    pdfPage: item.pageNumber,
                    createdDate: ISO8601DateFormatter().string(from: Date())
                )
                _ = try? await apiService.createMemory(mem)
            }
            statusMessage = "All items saved to Neon PostgreSQL!"
            DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
                dismiss()
            }
        }
    }
}
