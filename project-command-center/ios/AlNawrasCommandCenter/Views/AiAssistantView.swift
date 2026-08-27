import SwiftUI

public struct AiChatMessage: Identifiable {
    public var id = UUID()
    public var sender: String
    public var text: String
    public var responseData: AiResponse?
}

public struct AiAssistantView: View {
    @EnvironmentObject var apiService: APIService
    @Binding var showPdfModal: Bool
    @Binding var pdfTargetPage: Int

    @State private var messages: [AiChatMessage] = [
        AiChatMessage(sender: "ai", text: "Hello! I am your Al Nawras Project AI Assistant connected to Neon PostgreSQL. Ask me any question about the project!")
    ]
    @State private var queryInput: String = ""
    @State private var isAsking: Bool = false

    public var body: some View {
        NavigationStack {
            VStack {
                ScrollViewReader { proxy in
                    ScrollView {
                        VStack(spacing: 12) {
                            ForEach(messages) { msg in
                                if msg.sender == "user" {
                                    HStack {
                                        Spacer()
                                        Text(msg.text)
                                            .padding()
                                            .background(Color.blue)
                                            .foregroundColor(.white)
                                            .cornerRadius(16)
                                            .frame(maxWidth: 280, alignment: .trailing)
                                    }
                                } else {
                                    VStack(alignment: .leading, spacing: 8) {
                                        HStack {
                                            Label("AI RESPONSE", systemImage: "sparkles")
                                                .font(.caption2)
                                                .fontWeight(.bold)
                                                .foregroundColor(.blue)
                                            Spacer()
                                            if let res = msg.responseData {
                                                Text(res.projectStatus)
                                                    .font(.caption2)
                                                    .fontWeight(.bold)
                                                    .foregroundColor(.green)
                                            }
                                        }

                                        Text(msg.text)
                                            .font(.subheadline)

                                        if let res = msg.responseData {
                                            VStack(alignment: .leading, spacing: 4) {
                                                Text("RECOMMENDED SOLUTION:")
                                                    .font(.caption2)
                                                    .fontWeight(.bold)
                                                    .foregroundColor(.green)
                                                Text(res.recommendedSolution)
                                                    .font(.caption)
                                                    .foregroundColor(.green)
                                            }
                                            .padding(8)
                                            .background(Color.green.opacity(0.1))
                                            .cornerRadius(8)

                                            HStack {
                                                if let page = res.page {
                                                    Button("Handbook Page \(page)") {
                                                        pdfTargetPage = page
                                                        showPdfModal = true
                                                    }
                                                    .font(.caption2)
                                                    .fontWeight(.bold)
                                                    .foregroundColor(.orange)
                                                }

                                                Spacer()

                                                Button("Save to Memory") {
                                                    Task {
                                                        let mem = MemoryItem(
                                                            id: "MEM-\(Date().timeIntervalSince1970)",
                                                            title: "AI Saved Answer",
                                                            content: res.answer,
                                                            solution: res.recommendedSolution,
                                                            source: "AI Assistant",
                                                            verificationStatus: "INTERNALLY_VERIFIED"
                                                        )
                                                        _ = try? await apiService.createMemory(mem)
                                                    }
                                                }
                                                .font(.caption2)
                                                .buttonStyle(.bordered)
                                            }
                                        }
                                    }
                                    .padding()
                                    .background(Color(.secondarySystemBackground))
                                    .cornerRadius(16)
                                    .frame(maxWidth: 320, alignment: .leading)
                                }
                            }
                        }
                        .padding()
                    }
                    .onChange(of: messages.count) { _ in
                        if let last = messages.last {
                            proxy.scrollTo(last.id, anchor: .bottom)
                        }
                    }
                }

                HStack(spacing: 8) {
                    TextField("Ask project question...", text: $queryInput)
                        .textFieldStyle(.roundedBorder)

                    Button("Ask") {
                        Task { await sendAiQuery() }
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(.blue)
                    .disabled(queryInput.trimmingCharacters(in: .whitespaces).isEmpty || isAsking)
                }
                .padding()
            }
            .navigationTitle("🤖 AI Assistant")
        }
    }

    private func sendAiQuery() async {
        let q = queryInput
        queryInput = ""
        messages.append(AiChatMessage(sender: "user", text: q))
        isAsking = true

        do {
            let response = try await apiService.askAi(question: q)
            messages.append(AiChatMessage(sender: "ai", text: response.answer, responseData: response))
        } catch {
            messages.append(AiChatMessage(sender: "ai", text: "Error connecting to AI service. Ensure Command Center backend server is online."))
        }

        isAsking = false
    }
}
