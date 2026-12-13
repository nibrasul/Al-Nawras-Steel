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
        ScrollView(showsIndicators: false) {
            VStack(spacing: 16) {
                // Document Overview Glass Banner
                GlassCard {
                    VStack(alignment: .leading, spacing: 8) {
                        HStack {
                            Image(systemName: "doc.fill")
                                .foregroundColor(AppColors.primaryRed)
                            Text(documentName)
                                .font(.headline)
                                .fontWeight(.bold)
                                .foregroundColor(AppColors.textPrimary)
                            Spacer()
                            GlassBadge("\(totalPages) Pages", color: AppColors.primaryRed)
                        }

                        HStack(spacing: 16) {
                            Label("\(itemsList.count) Requirements", systemImage: "text.badge.checkmark")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                            Label("\(tasksList.count) Tasks Found", systemImage: "checkmark.square")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                        }
                    }
                }

                if let msg = statusMessage {
                    GlassCard {
                        Text(msg)
                            .font(.caption)
                            .foregroundColor(AppColors.accentGreen)
                    }
                }

                // Extracted Knowledge Items Section
                VStack(alignment: .leading, spacing: 12) {
                    Text("EXTRACTED KNOWLEDGE ITEMS")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(AppColors.textMuted)

                    ForEach(itemsList) { item in
                        GlassCard {
                            VStack(alignment: .leading, spacing: 8) {
                                HStack {
                                    GlassBadge(item.itemType, color: AppColors.accentBlue)
                                    Spacer()
                                    Text("Page: \(item.pageNumber != nil ? "\(item.pageNumber!)" : "N/A")")
                                        .font(.caption2)
                                        .foregroundColor(AppColors.textMuted)
                                }

                                Text(item.title)
                                    .font(.subheadline)
                                    .fontWeight(.semibold)
                                    .foregroundColor(AppColors.textPrimary)

                                Text(item.description)
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)

                                HStack(spacing: 8) {
                                    GlassButton("Save Memory", icon: "checkmark", isPrimary: true) {
                                        saveAsMemory(item)
                                    }

                                    GlassButton("Save Decision", icon: "gavel.fill", isPrimary: false) {
                                        saveAsDecision(item)
                                    }

                                    Spacer()

                                    Button("Reject") {
                                        rejectItem(item.id)
                                    }
                                    .font(.caption2)
                                    .foregroundColor(AppColors.textMuted)
                                }
                                .padding(.top, 4)
                            }
                        }
                    }
                }

                // Batch Save Button
                GlassButton("SAVE ALL VERIFIED ITEMS TO NEON", icon: "checkmark.circle.fill", isPrimary: true) {
                    saveAllVerified()
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("Review Document Knowledge")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .cancellationAction) {
                Button("Close") { dismiss() }
                    .foregroundColor(AppColors.textSecondary)
            }
        }
        .onAppear {
            self.itemsList = extractedItems
            self.tasksList = potentialTasks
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
