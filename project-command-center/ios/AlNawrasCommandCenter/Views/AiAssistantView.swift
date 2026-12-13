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
        AiChatMessage(sender: "ai", text: "Hello! I am your Al Nawras Project AI Assistant connected to Neon PostgreSQL and local project memory. Ask me any technical or project question!")
    ]
    @State private var queryInput: String = ""
    @State private var isAsking: Bool = false

    public init(showPdfModal: Binding<Bool>, pdfTargetPage: Binding<Int>) {
        self._showPdfModal = showPdfModal
        self._pdfTargetPage = pdfTargetPage
    }

    public var body: some View {
        VStack(spacing: 0) {
            // Glass Top Header Bar
            GlassNavigationBar(
                title: "🤖 AI Assistant Chat",
                subtitle: "NEON POSTGRESQL + LOCAL RAG",
                statusText: "READY",
                statusColor: AppColors.accentBlue
            )
            .padding(.horizontal)
            .padding(.top, 4)

            ScrollViewReader { proxy in
                ScrollView(showsIndicators: false) {
                    VStack(spacing: 14) {
                        ForEach(messages) { msg in
                            if msg.sender == "user" {
                                HStack {
                                    Spacer()
                                    Text(msg.text)
                                        .font(.subheadline)
                                        .foregroundColor(AppColors.textContrastOnRed)
                                        .padding(14)
                                        .background(AppColors.primaryRed)
                                        .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
                                        .frame(maxWidth: 280, alignment: .trailing)
                                }
                            } else {
                                GlassCard {
                                    VStack(alignment: .leading, spacing: 8) {
                                        HStack {
                                            Label("AI RESPONSE", systemImage: "sparkles")
                                                .font(.caption2)
                                                .fontWeight(.bold)
                                                .foregroundColor(AppColors.accentBlue)
                                            Spacer()
                                            if let res = msg.responseData {
                                                GlassBadge(res.projectStatus, color: AppColors.accentGreen)
                                            }
                                        }

                                        Text(msg.text)
                                            .font(.subheadline)
                                            .foregroundColor(AppColors.textPrimary)

                                        if let res = msg.responseData {
                                            VStack(alignment: .leading, spacing: 4) {
                                                Text("RECOMMENDED SOLUTION:")
                                                    .font(.system(size: 8, weight: .bold, design: .monospaced))
                                                    .foregroundColor(AppColors.accentGreen)
                                                Text(res.recommendedSolution)
                                                    .font(.caption)
                                                    .foregroundColor(AppColors.textPrimary)
                                            }
                                            .padding(10)
                                            .background(AppColors.accentGreen.opacity(0.12))
                                            .cornerRadius(10)

                                            HStack {
                                                if let page = res.page {
                                                    Button(action: {
                                                        pdfTargetPage = page
                                                        showPdfModal = true
                                                    }) {
                                                        HStack(spacing: 4) {
                                                            Image(systemName: "book.fill")
                                                            Text("Handbook Page \(page)")
                                                        }
                                                        .font(.caption2)
                                                        .fontWeight(.bold)
                                                        .foregroundColor(AppColors.accentOrange)
                                                    }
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
                                                .fontWeight(.bold)
                                                .foregroundColor(AppColors.accentBlue)
                                            }
                                        }
                                    }
                                }
                                .frame(maxWidth: 320, alignment: .leading)
                            }
                        }
                    }
                    .padding()
                    .padding(.bottom, 90)
                }
                .onChange(of: messages.count) { _ in
                    if let last = messages.last {
                        proxy.scrollTo(last.id, anchor: .bottom)
                    }
                }
            }

            // Glass Query Input Field Bar
            GlassCard(padding: 10) {
                HStack(spacing: 8) {
                    TextField("Ask project question...", text: $queryInput)
                        .padding(10)
                        .background(Color.white.opacity(0.08))
                        .cornerRadius(12)
                        .foregroundColor(AppColors.textPrimary)

                    GlassButton("Ask", icon: "paperplane.fill", isPrimary: true, isLoading: isAsking) {
                        Task { await sendAiQuery() }
                    }
                    .disabled(queryInput.trimmingCharacters(in: .whitespaces).isEmpty || isAsking)
                }
            }
            .padding(.horizontal)
            .padding(.bottom, 80)
        }
        .navigationTitle("AI Assistant")
        .navigationBarTitleDisplayMode(.inline)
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
            messages.append(AiChatMessage(sender: "ai", text: "Error connecting to AI service. Ensure Command Center backend server is online or switch to Voice AI for local RAG."))
        }

        isAsking = false
    }
}
