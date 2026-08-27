import SwiftUI

public struct MemoryView: View {
    @EnvironmentObject var apiService: APIService
    @EnvironmentObject var speechManager: SpeechRecognizerManager
    @EnvironmentObject var offlineManager: OfflineQueueManager
    @EnvironmentObject var networkMonitor: NetworkMonitor

    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int

    @State private var memories: [MemoryItem] = []
    @State private var isLoading: Bool = true
    @State private var searchText: String = ""
    @State private var showCreateSheet: Bool = false
    @State private var showVoiceSheet: Bool = false

    @State private var newTitle: String = ""
    @State private var newContent: String = ""
    @State private var newCategory: String = "General Fact"

    public var filteredMemories: [MemoryItem] {
        if searchText.trimmingCharacters(in: .whitespaces).isEmpty {
            return memories
        }
        return memories.filter { m in
            m.title.localizedCaseInsensitiveContains(searchText) ||
            m.content.localizedCaseInsensitiveContains(searchText)
        }
    }

    public var body: some View {
        NavigationStack {
            List(filteredMemories) { memory in
                VStack(alignment: .leading, spacing: 6) {
                    HStack {
                        Text(memory.title)
                            .font(.headline)
                            .foregroundColor(.green)
                        Spacer()
                        Text(memory.verificationStatus)
                            .font(.caption2)
                            .fontWeight(.bold)
                            .padding(.horizontal, 6)
                            .padding(.vertical, 2)
                            .background(Color.green.opacity(0.15))
                            .foregroundColor(.green)
                            .cornerRadius(4)
                    }

                    Text(memory.content)
                        .font(.subheadline)
                        .foregroundColor(.primary)

                    if let sol = memory.solution, !sol.isEmpty {
                        Text("Protocol: \(sol)")
                            .font(.caption)
                            .foregroundColor(.secondary)
                            .padding(6)
                            .background(Color(.tertiarySystemBackground))
                            .cornerRadius(6)
                    }

                    HStack {
                        Text("Source: \(memory.source ?? "Manual Input")")
                            .font(.caption2)
                            .foregroundColor(.gray)
                        Spacer()
                        if let page = memory.pdfPage {
                            Button("Handbook Page \(page)") {
                                pdfTargetPage = page
                                showPdfModal = true
                            }
                            .font(.caption2)
                            .fontWeight(.bold)
                            .foregroundColor(.orange)
                        }
                    }
                }
                .padding(.vertical, 4)
            }
            .searchable(text: $searchText)
            .navigationTitle("Project Memory")
            .toolbar {
                ToolbarItemGroup(placement: .primaryAction) {
                    Button(action: { showVoiceSheet = true }) {
                        Image(systemName: "mic.fill")
                            .foregroundColor(.purple)
                    }

                    Button(action: { showCreateSheet = true }) {
                        Image(systemName: "plus")
                    }
                }
            }
            .refreshable { await loadMemories() }
            .task { await loadMemories() }
            .sheet(isPresented: $showCreateSheet) {
                NavigationStack {
                    Form {
                        Section("Memory Details") {
                            TextField("Title", text: $newTitle)
                            TextEditor(text: $newContent)
                                .frame(height: 100)
                            TextField("Category", text: $newCategory)
                        }
                    }
                    .navigationTitle("Add Memory")
                    .toolbar {
                        ToolbarItem(placement: .cancellationAction) {
                            Button("Cancel") { showCreateSheet = false }
                        }
                        ToolbarItem(placement: .confirmationAction) {
                            Button("Save") { Task { await saveMemory() } }
                                .disabled(newTitle.isEmpty || newContent.isEmpty)
                        }
                    }
                }
            }
            .sheet(isPresented: $showVoiceSheet) {
                NavigationStack {
                    VStack(spacing: 20) {
                        Text("🎙 Speech-to-Text Dictation")
                            .font(.headline)

                        if speechManager.isRecording {
                            ProgressView("Listening... Speak clearly into microphone")
                                .padding()
                        }

                        TextEditor(text: $speechManager.transcribedText)
                            .border(Color.gray.opacity(0.3))
                            .padding()

                        HStack(spacing: 16) {
                            Button(speechManager.isRecording ? "Stop Recording" : "Start Recording") {
                                if speechManager.isRecording {
                                    speechManager.stopRecording()
                                } else {
                                    speechManager.startRecording()
                                }
                            }
                            .buttonStyle(.borderedProminent)
                            .tint(speechManager.isRecording ? .red : .purple)

                            Button("Save Dictation") {
                                newTitle = "Voice Note (\(Date().formatted(date: .omitted, time: .shortened)))"
                                newContent = speechManager.transcribedText
                                Task { await saveMemory() }
                                showVoiceSheet = false
                            }
                            .buttonStyle(.bordered)
                            .disabled(speechManager.transcribedText.trimmingCharacters(in: .whitespaces).isEmpty)
                        }
                    }
                    .padding()
                    .navigationTitle("Voice Input Review")
                    .toolbar {
                        ToolbarItem(placement: .cancellationAction) {
                            Button("Close") { showVoiceSheet = false }
                        }
                    }
                }
            }
        }
    }

    private func loadMemories() async {
        isLoading = true
        do {
            memories = try await apiService.fetchMemories()
        } catch {
            print("Memories load error:", error)
        }
        isLoading = false
    }

    private func saveMemory() async {
        let mem = MemoryItem(
            id: "MEM-\(Date().timeIntervalSince1970)",
            title: newTitle,
            category: newCategory,
            content: newContent,
            solution: newContent,
            source: "iOS Companion App",
            verificationStatus: "INTERNALLY_VERIFIED"
        )

        if !networkMonitor.isConnected {
            if let data = try? JSONEncoder().encode(mem) {
                offlineManager.enqueue(entityType: "memory", action: "create", payloadData: data)
            }
            showCreateSheet = false
            return
        }

        do {
            _ = try await apiService.createMemory(mem)
            showCreateSheet = false
            newTitle = ""
            newContent = ""
            await loadMemories()
        } catch {
            print("Save memory error:", error)
        }
    }
}
