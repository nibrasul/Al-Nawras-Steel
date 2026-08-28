import SwiftUI
import SwiftData

public struct MemoryView: View {
    @Environment(\.modelContext) private var modelContext
    @Query(sort: \MemoryEntity.createdAt, order: .reverse) private var memories: [MemoryEntity]

    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int

    @State private var searchQuery: String = ""
    @State private var selectedCategory: String = "ALL"
    @State private var showCreateModal: Bool = false
    @State private var newTitle: String = ""
    @State private var newContent: String = ""
    @State private var newCategory: String = "Requirements"
    @State private var isClientConfirmed: Bool = false

    public init(showPdfModal: Binding<Bool>, pdfTargetPage: Binding<Int>) {
        self._showPdfModal = showPdfModal
        self._pdfTargetPage = pdfTargetPage
    }

    public var filteredMemories: [MemoryEntity] {
        memories.filter { mem in
            let matchesCategory = selectedCategory == "ALL" || mem.category == selectedCategory
            let matchesSearch = searchQuery.isEmpty || mem.title.localizedCaseInsensitiveContains(searchQuery) || mem.content.localizedCaseInsensitiveContains(searchQuery)
            return matchesCategory && matchesSearch
        }
    }

    public var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                // Search Bar
                HStack {
                    Image(systemName: "magnifyingglass")
                        .foregroundColor(.gray)
                    TextField("Search Project Knowledge...", text: $searchQuery)
                }
                .padding(10)
                .background(Color(.secondarySystemGroupedBackground))
                .cornerRadius(10)
                .padding(.horizontal)
                .padding(.top, 8)

                // Category Filter Pills
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        CategoryPill(title: "All (\(memories.count))", isSelected: selectedCategory == "ALL") { selectedCategory = "ALL" }
                        CategoryPill(title: "Requirements", isSelected: selectedCategory == "Requirements") { selectedCategory = "Requirements" }
                        CategoryPill(title: "Architecture", isSelected: selectedCategory == "Architecture") { selectedCategory = "Architecture" }
                        CategoryPill(title: "CRM", isSelected: selectedCategory == "CRM") { selectedCategory = "CRM" }
                        CategoryPill(title: "LinkedIn", isSelected: selectedCategory == "LinkedIn") { selectedCategory = "LinkedIn" }
                    }
                    .padding(.horizontal)
                    .padding(.vertical, 8)
                }

                if filteredMemories.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "brain.head.profile")
                            .font(.system(size: 40))
                            .foregroundColor(.gray)
                        Text("No Knowledge Items Found")
                            .font(.headline)
                        Text("Add verified project requirements or upload documents to ingest knowledge.")
                            .font(.caption)
                            .foregroundColor(.secondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal)
                    }
                    .frame(maxHeight: .infinity)
                } else {
                    List {
                        ForEach(filteredMemories) { mem in
                            VStack(alignment: .leading, spacing: 8) {
                                HStack {
                                    Text(mem.verificationStatus)
                                        .font(.system(size: 8, weight: .black))
                                        .padding(.horizontal, 6)
                                        .padding(.vertical, 3)
                                        .background(mem.clientConfirmed ? Color.green.opacity(0.15) : Color.orange.opacity(0.15))
                                        .foregroundColor(mem.clientConfirmed ? .green : .orange)
                                        .cornerRadius(4)

                                    Spacer()

                                    Text(mem.category)
                                        .font(.caption2)
                                        .foregroundColor(.secondary)
                                }

                                Text(mem.title)
                                    .font(.headline)

                                Text(mem.content)
                                    .font(.subheadline)
                                    .foregroundColor(.secondary)

                                HStack(spacing: 8) {
                                    Text("Source: \(mem.source)")
                                        .font(.caption2)
                                        .foregroundColor(.gray)

                                    if let page = mem.pdfPage {
                                        Button(action: {
                                            pdfTargetPage = page
                                            showPdfModal = true
                                        }) {
                                            Text("Page \(page)")
                                                .font(.caption2)
                                                .fontWeight(.bold)
                                                .foregroundColor(.blue)
                                        }
                                    }
                                }
                            }
                            .padding(.vertical, 4)
                        }
                    }
                }
            }
            .navigationTitle("Project Knowledge")
            .toolbar {
                ToolbarItem(placement: .primaryAction) {
                    Button(action: { showCreateModal = true }) {
                        Image(systemName: "plus.circle.fill")
                            .font(.title3)
                            .foregroundColor(.red)
                    }
                }
            }
            .sheet(isPresented: $showCreateModal) {
                NavigationStack {
                    Form {
                        Section("Knowledge Details") {
                            TextField("Requirement Title", text: $newTitle)
                            TextField("Content Description", text: $newContent, axis: .vertical)
                                .lineLimit(4...8)
                            Picker("Category", selection: $newCategory) {
                                Text("Requirements").tag("Requirements")
                                Text("Architecture").tag("Architecture")
                                Text("CRM").tag("CRM")
                                Text("LinkedIn").tag("LinkedIn")
                            }
                            Toggle("Client Confirmed Fact", isOn: $isClientConfirmed)
                        }
                    }
                    .navigationTitle("Add Project Knowledge")
                    .navigationBarTitleDisplayMode(.inline)
                    .toolbar {
                        ToolbarItem(placement: .cancellationAction) {
                            Button("Cancel") { showCreateModal = false }
                        }
                        ToolbarItem(placement: .confirmationAction) {
                            Button("Save Memory") {
                                saveNewMemory()
                                showCreateModal = false
                            }
                            .disabled(newTitle.isEmpty || newContent.isEmpty)
                        }
                    }
                }
            }
        }
    }

    private func saveNewMemory() {
        let mem = MemoryEntity(
            id: "MEM-\(Date().timeIntervalSince1970)",
            title: newTitle,
            category: newCategory,
            content: newContent,
            source: "Manual Entry",
            sourceType: "MANUAL_INPUT",
            verificationStatus: isClientConfirmed ? "CLIENT_CONFIRMED" : "INTERNALLY_VERIFIED",
            clientConfirmed: isClientConfirmed,
            syncStatus: "PENDING_UPLOAD"
        )
        modelContext.insert(mem)
        try? modelContext.save()
        newTitle = ""
        newContent = ""
    }
}

public struct CategoryPill: View {
    public var title: String
    public var isSelected: Bool
    public var action: () -> Void

    public var body: some View {
        Button(action: action) {
            Text(title)
                .font(.caption)
                .fontWeight(isSelected ? .bold : .medium)
                .padding(.horizontal, 12)
                .padding(.vertical, 6)
                .background(isSelected ? Color.red : Color(.secondarySystemGroupedBackground))
                .foregroundColor(isSelected ? .white : .primary)
                .cornerRadius(12)
        }
    }
}
