import SwiftUI
import AVFoundation

public enum VoiceAssistantState {
    case idle
    case listening
    case thinking
    case speaking
}

public struct VoiceAiView: View {
    @EnvironmentObject var apiService: APIService
    @EnvironmentObject var networkMonitor: NetworkMonitor
    @EnvironmentObject var speechManager: SpeechRecognizerManager
    @EnvironmentObject var localDb: LocalDatabase

    @StateObject private var speechSynthesis = SpeechSynthesisManager()
    @StateObject private var conversationEngine = LocalConversationEngine.shared

    @State private var voiceState: VoiceAssistantState = .idle
    @State private var conversationMessages: [VoiceMessage] = [
        VoiceMessage(
            sender: "AI",
            text: "Hello! I am your Al Nawras Project Assistant. Tap the microphone or type below to ask about requirements, tasks, doubts, or client decisions.",
            provenance: nil
        )
    ]

    @State private var isHandsFreeMode: Bool = false
    @State private var typedInputText: String = ""
    @State private var showPermissionAlert: Bool = false
    @State private var pendingActionItem: ConversationContext.PendingAction? = nil

    private let quickSuggestions = [
        "Hey can you hear me",
        "What are the pending tasks?",
        "What did client say about CRM?",
        "LinkedIn integration decisions",
        "Explain SEO requirements",
        "Help with project doubts"
    ]

    public struct VoiceMessage: Identifiable {
        public let id = UUID()
        public let sender: String
        public let text: String
        public let provenance: ProvenanceInfo?
    }

    public struct ProvenanceInfo {
        public let source: String
        public let pageNumber: String
        public let verificationStatus: String
    }

    public init() {}

    public var body: some View {
        ZStack {
            LiquidBackgroundView()
                .ignoresSafeArea()

            VStack(spacing: 0) {
                // Sleek Compact Top Bar
                HStack(spacing: 12) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Talk to Project AI")
                            .font(.system(size: 18, weight: .bold, design: .rounded))
                            .foregroundColor(AppColors.textPrimary)
                        Text("ON-DEVICE PERSONAL ASSISTANT")
                            .font(.system(size: 8, weight: .black, design: .monospaced))
                            .foregroundColor(AppColors.primaryRed)
                    }

                    Spacer()

                    // Live Status Capsule
                    HStack(spacing: 6) {
                        Circle()
                            .fill(stateBadgeColor)
                            .frame(width: 8, height: 8)
                        Text(stateBadgeText)
                            .font(.system(size: 10, weight: .black, design: .monospaced))
                            .foregroundColor(stateBadgeColor)
                    }
                    .padding(.horizontal, 10)
                    .padding(.vertical, 5)
                    .background(Color.black.opacity(0.4))
                    .clipShape(Capsule())
                    .overlay(Capsule().stroke(stateBadgeColor.opacity(0.4), lineWidth: 1))
                }
                .padding(.horizontal)
                .padding(.top, 8)
                .padding(.bottom, 6)

                // Permission Warning Banner if Denied
                if speechManager.permissionStatus == .denied || showPermissionAlert {
                    GlassCard(padding: 10) {
                        HStack(spacing: 10) {
                            Image(systemName: "mic.slash.fill")
                                .foregroundColor(AppColors.primaryRed)
                            VStack(alignment: .leading, spacing: 2) {
                                Text("Microphone Access Required")
                                    .font(.system(size: 12, weight: .bold))
                                    .foregroundColor(AppColors.textPrimary)
                                Text("Enable in iOS Settings to speak to AI.")
                                    .font(.caption2)
                                    .foregroundColor(AppColors.textSecondary)
                            }
                            Spacer()
                            Button("Settings") {
                                if let url = URL(string: UIApplication.openSettingsURLString) {
                                    UIApplication.shared.open(url)
                                }
                            }
                            .font(.caption2)
                            .fontWeight(.bold)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 5)
                            .background(AppColors.primaryRed)
                            .foregroundColor(.white)
                            .cornerRadius(8)
                        }
                    }
                    .padding(.horizontal)
                    .padding(.bottom, 6)
                }

                // AI Orb Section (Prominent, not squished)
                VStack(spacing: 6) {
                    AIOrbView(state: orbState)
                        .frame(height: 110)

                    Text(stateHintText)
                        .font(.system(size: 10, weight: .bold, design: .rounded))
                        .foregroundColor(AppColors.textSecondary)
                }
                .padding(.vertical, 2)

                // Quick Suggestion Chips Carousel
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 8) {
                        ForEach(quickSuggestions, id: \.self) { suggestion in
                            Button(action: {
                                submitMessage(suggestion, isVoice: false)
                            }) {
                                HStack(spacing: 4) {
                                    Image(systemName: "sparkle")
                                        .font(.system(size: 9))
                                        .foregroundColor(AppColors.primaryRed)
                                    Text(suggestion)
                                        .font(.system(size: 11, weight: .medium))
                                        .foregroundColor(AppColors.textPrimary)
                                }
                                .padding(.horizontal, 10)
                                .padding(.vertical, 6)
                                .background(Color.white.opacity(0.08))
                                .clipShape(Capsule())
                                .overlay(Capsule().stroke(Color.white.opacity(0.14), lineWidth: 0.8))
                            }
                        }
                    }
                    .padding(.horizontal)
                }
                .padding(.vertical, 6)

                // Scrollable Chat Conversation
                ScrollViewReader { proxy in
                    ScrollView(showsIndicators: false) {
                        VStack(spacing: 14) {
                            // Live Transcribing Bubble when Listening
                            if voiceState == .listening && !speechManager.liveTranscript.isEmpty {
                                HStack {
                                    Spacer()
                                    VStack(alignment: .trailing, spacing: 4) {
                                        HStack(spacing: 4) {
                                            Circle().fill(Color.white).frame(width: 6, height: 6)
                                            Text("LISTENING...")
                                                .font(.system(size: 8, weight: .black, design: .monospaced))
                                                .foregroundColor(.white)
                                        }
                                        Text(speechManager.liveTranscript)
                                            .font(.subheadline)
                                            .foregroundColor(.white)
                                    }
                                    .padding(12)
                                    .background(AppColors.primaryRed)
                                    .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
                                    .frame(maxWidth: 280, alignment: .trailing)
                                }
                            }

                            // Message History
                            ForEach(conversationMessages) { msg in
                                HStack(alignment: .top, spacing: 8) {
                                    if msg.sender == "USER" {
                                        Spacer(minLength: 40)
                                    } else {
                                        // AI Avatar Icon
                                        ZStack {
                                            Circle()
                                                .fill(AppColors.primaryRed.opacity(0.2))
                                                .frame(width: 28, height: 28)
                                            Image(systemName: "sparkles")
                                                .font(.system(size: 13))
                                                .foregroundColor(AppColors.primaryRed)
                                        }
                                    }

                                    VStack(alignment: msg.sender == "USER" ? .trailing : .leading, spacing: 6) {
                                        Text(msg.text)
                                            .font(.system(size: 14, weight: .regular))
                                            .foregroundColor(msg.sender == "USER" ? .white : AppColors.textPrimary)
                                            .lineSpacing(3)

                                        // Provenance Badge (if grounded in real records)
                                        if let prov = msg.provenance, prov.verificationStatus != "AI_READY" {
                                            HStack(spacing: 6) {
                                                Image(systemName: "checkmark.seal.fill")
                                                    .font(.system(size: 9))
                                                    .foregroundColor(AppColors.accentGreen)
                                                Text("\(prov.verificationStatus) • \(prov.source) \(prov.pageNumber != "None" ? "• Page \(prov.pageNumber)" : "")")
                                                    .font(.system(size: 9, weight: .semibold))
                                                    .foregroundColor(AppColors.textMuted)
                                            }
                                            .padding(.horizontal, 8)
                                            .padding(.vertical, 4)
                                            .background(Color.black.opacity(0.3))
                                            .cornerRadius(6)
                                        }
                                    }
                                    .padding(.horizontal, 14)
                                    .padding(.vertical, 10)
                                    .background(
                                        msg.sender == "USER" ?
                                        AnyView(
                                            LinearGradient(
                                                colors: [AppColors.primaryRed, AppColors.primaryRed.opacity(0.85)],
                                                startPoint: .topLeading,
                                                endPoint: .bottomTrailing
                                            )
                                        ) :
                                        AnyView(Color.white.opacity(0.08))
                                    )
                                    .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
                                    .overlay(
                                        RoundedRectangle(cornerRadius: 16, style: .continuous)
                                            .stroke(Color.white.opacity(msg.sender == "USER" ? 0.2 : 0.1), lineWidth: 1)
                                    )

                                    if msg.sender == "USER" {
                                        // User Avatar Icon
                                        ZStack {
                                            Circle()
                                                .fill(Color.white.opacity(0.15))
                                                .frame(width: 28, height: 28)
                                            Image(systemName: "person.fill")
                                                .font(.system(size: 13))
                                                .foregroundColor(.white)
                                        }
                                    } else {
                                        Spacer(minLength: 40)
                                    }
                                }
                                .id(msg.id)
                            }

                            // Action Confirmation Card
                            if let action = pendingActionItem {
                                GlassCard {
                                    VStack(alignment: .leading, spacing: 8) {
                                        HStack {
                                            Image(systemName: "bolt.badge.clock.fill")
                                                .foregroundColor(AppColors.accentOrange)
                                            Text("ACTION CONFIRMATION")
                                                .font(.system(size: 10, weight: .bold, design: .monospaced))
                                                .foregroundColor(AppColors.accentOrange)
                                        }
                                        Text(action.title)
                                            .font(.headline)
                                            .foregroundColor(AppColors.textPrimary)
                                        Text(action.details)
                                            .font(.caption)
                                            .foregroundColor(AppColors.textSecondary)

                                        HStack(spacing: 12) {
                                            GlassButton("Confirm & Save", icon: "checkmark", isPrimary: true) {
                                                submitMessage("yes")
                                            }
                                            GlassButton("Cancel", isPrimary: false) {
                                                pendingActionItem = nil
                                                ConversationContext.shared.clearPendingAction()
                                            }
                                        }
                                        .padding(.top, 4)
                                    }
                                }
                                .padding(.horizontal, 4)
                            }
                        }
                        .padding(.horizontal)
                        .padding(.top, 4)
                        .padding(.bottom, 120)
                    }
                    .onChange(of: conversationMessages.count) { _ in
                        if let last = conversationMessages.last {
                            withAnimation(.spring()) {
                                proxy.scrollTo(last.id, anchor: .bottom)
                            }
                        }
                    }
                }

                // Sleek Unified Glass Input & Voice Control Bar
                VStack(spacing: 0) {
                    GlassCard(padding: 10) {
                        HStack(spacing: 10) {
                            // Auto-Loop Toggle
                            Button(action: {
                                isHandsFreeMode.toggle()
                            }) {
                                VStack(spacing: 2) {
                                    Image(systemName: isHandsFreeMode ? "sparkles" : "waveform.circle")
                                        .font(.system(size: 16))
                                        .foregroundColor(isHandsFreeMode ? AppColors.primaryRed : AppColors.textMuted)
                                    Text(isHandsFreeMode ? "Auto" : "Manual")
                                        .font(.system(size: 8, weight: .bold))
                                        .foregroundColor(isHandsFreeMode ? AppColors.primaryRed : AppColors.textMuted)
                                }
                                .frame(width: 38)
                            }

                            // Inline Text Field
                            HStack {
                                TextField("Ask Project AI...", text: $typedInputText)
                                    .font(.system(size: 13))
                                    .foregroundColor(AppColors.textPrimary)
                                    .submitLabel(.send)
                                    .onSubmit {
                                        submitTypedQuery()
                                    }

                                if !typedInputText.trimmingCharacters(in: .whitespaces).isEmpty {
                                    Button(action: submitTypedQuery) {
                                        Image(systemName: "arrow.up.circle.fill")
                                            .font(.system(size: 24))
                                            .foregroundColor(AppColors.primaryRed)
                                    }
                                }
                            }
                            .padding(.horizontal, 10)
                            .padding(.vertical, 8)
                            .background(Color.white.opacity(0.08))
                            .cornerRadius(20)

                            // Central Glowing Microphone Button
                            Button(action: handleMicrophoneTap) {
                                ZStack {
                                    Circle()
                                        .fill(voiceState == .listening ? AppColors.primaryRed : AppColors.primaryRed.opacity(0.2))
                                        .frame(width: 48, height: 48)

                                    if voiceState == .listening {
                                        Circle()
                                            .stroke(AppColors.primaryRed.opacity(0.6), lineWidth: 2)
                                            .scaleEffect(1.2)
                                    }

                                    Image(systemName: micButtonIcon)
                                        .font(.system(size: 20))
                                        .foregroundColor(voiceState == .listening ? .white : AppColors.primaryRed)
                                }
                            }

                            // Interrupt / Stop Speaking Button
                            if voiceState == .speaking {
                                Button(action: stopEverything) {
                                    Image(systemName: "stop.circle.fill")
                                        .font(.system(size: 24))
                                        .foregroundColor(AppColors.accentBlue)
                                }
                            }
                        }
                    }
                    .padding(.horizontal)
                    .padding(.bottom, 80)
                }
            }
        }
        .navigationTitle("Talk to AI")
        .navigationBarTitleDisplayMode(.inline)
    }

    private var micButtonIcon: String {
        switch voiceState {
        case .idle: return "mic.fill"
        case .listening: return "stop.fill"
        case .thinking: return "ellipsis"
        case .speaking: return "speaker.wave.2.fill"
        }
    }

    private var orbState: AIOrbState {
        switch voiceState {
        case .idle: return .idle
        case .listening: return .listening
        case .thinking: return .thinking
        case .speaking: return .speaking
        }
    }

    private var stateBadgeColor: Color {
        switch voiceState {
        case .idle: return AppColors.textMuted
        case .listening: return AppColors.primaryRed
        case .thinking: return AppColors.accentOrange
        case .speaking: return AppColors.accentBlue
        }
    }

    private var stateBadgeText: String {
        switch voiceState {
        case .idle: return "IDLE"
        case .listening: return "LISTENING"
        case .thinking: return "THINKING"
        case .speaking: return "SPEAKING"
        }
    }

    private var stateHintText: String {
        switch voiceState {
        case .idle: return "TAP MICROPHONE OR TYPE TO ASK"
        case .listening: return "LISTENING... SPEAK YOUR QUESTION"
        case .thinking: return "THINKING & RETRIEVING CONTEXT..."
        case .speaking: return "SPEAKING ANSWER ALOUD..."
        }
    }

    private func handleMicrophoneTap() {
        switch voiceState {
        case .idle:
            startListeningFlow()
        case .listening:
            stopListeningAndProcess()
        case .speaking:
            speechSynthesis.stop()
            startListeningFlow()
        case .thinking:
            break
        }
    }

    private func startListeningFlow() {
        speechSynthesis.stop()
        voiceState = .listening

        speechManager.startListening {
            self.stopListeningAndProcess()
        }
    }

    private func stopListeningAndProcess() {
        speechManager.stopListening()
        let query = speechManager.liveTranscript.trimmingCharacters(in: .whitespacesAndNewlines)
        if !query.isEmpty {
            submitMessage(query, isVoice: true)
        } else {
            voiceState = .idle
        }
    }

    private func submitTypedQuery() {
        let q = typedInputText.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !q.isEmpty else { return }
        typedInputText = ""
        submitMessage(q, isVoice: false)
    }

    private func submitMessage(_ text: String, isVoice: Bool = true) {
        conversationMessages.append(VoiceMessage(sender: "USER", text: text, provenance: nil))
        voiceState = .thinking

        Task {
            let response = await conversationEngine.process(
                message: text,
                source: isVoice ? .voice : .keyboard,
                localDb: localDb
            )

            let provInfo = ProvenanceInfo(
                source: response.sourceTitle,
                pageNumber: response.pageNumber != nil ? "\(response.pageNumber!)" : "None",
                verificationStatus: response.verificationStatus
            )

            let aiMsg = VoiceMessage(sender: "AI", text: response.text, provenance: provInfo)
            conversationMessages.append(aiMsg)
            self.pendingActionItem = response.pendingAction

            // Speak Response
            voiceState = .speaking
            speechSynthesis.speak(
                response.text,
                onStart: {
                    self.voiceState = .speaking
                },
                onFinish: {
                    self.voiceState = .idle
                    if self.isHandsFreeMode {
                        DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) {
                            self.startListeningFlow()
                        }
                    }
                }
            )
        }
    }

    private func stopEverything() {
        speechManager.stopListening()
        speechSynthesis.stop()
        voiceState = .idle
    }
}
