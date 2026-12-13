import SwiftUI

public struct MemoryView: View {
    @EnvironmentObject var localDb: LocalDatabase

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
        localDb.memories.filter { mem in
            let matchesCategory = selectedCategory == "ALL" || mem.category == selectedCategory
            let matchesSearch = searchQuery.isEmpty || mem.title.localizedCaseInsensitiveContains(searchQuery) || mem.content.localizedCaseInsensitiveContains(searchQuery)
            return matchesCategory && matchesSearch
        }
    }

    public var body: some View {
        VStack(spacing: 0) {
            // Glass Navigation Header
            GlassNavigationBar(
                title: "Project Knowledge",
                subtitle: "\(localDb.memories.count) VERIFIED MEMORIES",
                statusText: "RAG READY",
                statusColor: AppColors.accentPurple
            )
            .padding(.horizontal)
            .padding(.top, 4)

            // Search Bar & Filter Controls
            VStack(spacing: 8) {
                GlassSearchBar(text: $searchQuery, placeholder: "Search project knowledge...")

                // Category Filter Pills
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        CategoryPill(title: "All (\(localDb.memories.count))", isSelected: selectedCategory == "ALL") { selectedCategory = "ALL" }
                        CategoryPill(title: "Requirements", isSelected: selectedCategory == "Requirements") { selectedCategory = "Requirements" }
                        CategoryPill(title: "Architecture", isSelected: selectedCategory == "Architecture") { selectedCategory = "Architecture" }
                        CategoryPill(title: "CRM", isSelected: selectedCategory == "CRM") { selectedCategory = "CRM" }
                        CategoryPill(title: "LinkedIn", isSelected: selectedCategory == "LinkedIn") { selectedCategory = "LinkedIn" }
                    }
                }
            }
            .padding()

            ScrollView(showsIndicators: false) {
                VStack(spacing: 12) {
                    // Create Memory Action Button
                    HStack {
                        Spacer()
                        GlassButton("+ Add Memory", icon: "plus.circle.fill", isPrimary: true) {
                            showCreateModal = true
                        }
                    }

                    if filteredMemories.isEmpty {
                        GlassCard {
                            VStack(spacing: 12) {
                                Image(systemName: "brain.head.profile")
                                    .font(.system(size: 44))
                                    .foregroundColor(AppColors.textMuted)
                                Text("No Knowledge Items Found")
                                    .font(.headline)
                                    .foregroundColor(AppColors.textPrimary)
                                Text("Add verified project requirements or upload documents to ingest knowledge.")
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)
                                    .multilineTextAlignment(.center)
                            }
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 24)
                        }
                    } else {
                        ForEach(filteredMemories) { mem in
                            GlassCard(padding: 14) {
                                VStack(alignment: .leading, spacing: 8) {
                                    HStack {
                                        GlassBadge(
                                            mem.verificationStatus,
                                            color: mem.clientConfirmed ? AppColors.accentGreen : AppColors.accentOrange
                                        )

                                        Spacer()

                                        Text(mem.category)
                                            .font(.caption2)
                                            .foregroundColor(AppColors.textMuted)
                                    }

                                    Text(mem.title)
                                        .font(.system(size: 16, weight: .bold, design: .rounded))
                                        .foregroundColor(AppColors.textPrimary)

                                    Text(mem.content)
                                        .font(.subheadline)
                                        .foregroundColor(AppColors.textSecondary)

                                    HStack(spacing: 8) {
                                        Text("Source: \(mem.source)")
                                            .font(.caption2)
                                            .foregroundColor(AppColors.textMuted)

                                        if let page = mem.pdfPage {
                                            Button(action: {
                                                pdfTargetPage = page
                                                showPdfModal = true
                                            }) {
                                                HStack(spacing: 2) {
                                                    Image(systemName: "book.fill")
                                                    Text("Page \(page)")
                                                }
                                                .font(.caption2)
                                                .fontWeight(.bold)
                                                .foregroundColor(AppColors.accentBlue)
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                .padding(.horizontal)
                .padding(.bottom, 80)
            }
        }
        .navigationTitle("Knowledge")
        .navigationBarTitleDisplayMode(.inline)
        .sheet(isPresented: $showCreateModal) {
            NavigationStack {
                ZStack {
                    LiquidBackgroundView()
                        .ignoresSafeArea()

                    VStack(spacing: 16) {
                        GlassCard {
                            VStack(alignment: .leading, spacing: 12) {
                                Text("KNOWLEDGE MEMORY DETAILS")
                                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                                    .foregroundColor(AppColors.textMuted)

                                TextField("Requirement Title", text: $newTitle)
                                    .padding(10)
                                    .background(Color.white.opacity(0.08))
                                    .cornerRadius(10)
                                    .foregroundColor(AppColors.textPrimary)

                                TextEditor(text: $newContent)
                                    .frame(height: 100)
                                    .padding(4)
                                    .background(Color.white.opacity(0.08))
                                    .cornerRadius(10)
                                    .foregroundColor(AppColors.textPrimary)

                                Picker("Category", selection: $newCategory) {
                                    Text("Requirements").tag("Requirements")
                                    Text("Architecture").tag("Architecture")
                                    Text("CRM").tag("CRM")
                                    Text("LinkedIn").tag("LinkedIn")
                                }
                                .pickerStyle(.segmented)

                                Toggle("Client Confirmed Fact", isOn: $isClientConfirmed)
                                    .foregroundColor(AppColors.textPrimary)
                            }
                        }
                        Spacer()
                    }
                    .padding()
                }
                .navigationTitle("Add Knowledge Memory")
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .cancellationAction) {
                        Button("Cancel") { showCreateModal = false }
                            .foregroundColor(AppColors.textSecondary)
                    }
                    ToolbarItem(placement: .confirmationAction) {
                        Button("Save Memory") {
                            saveNewMemory()
                            showCreateModal = false
                        }
                        .disabled(newTitle.isEmpty || newContent.isEmpty)
                        .foregroundColor(AppColors.primaryRed)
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
        localDb.insertMemory(mem)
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
                .background(isSelected ? AppColors.primaryRed : Color.white.opacity(0.08))
                .foregroundColor(isSelected ? .white : AppColors.textSecondary)
                .cornerRadius(12)
                .overlay(
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .stroke(isSelected ? AppColors.primaryRed : Color.white.opacity(0.12), lineWidth: 1)
                )
        }
    }
}
