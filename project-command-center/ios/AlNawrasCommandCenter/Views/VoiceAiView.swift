import SwiftUI
import AVFoundation
import SwiftData

public struct VoiceAiView: View {
    @Environment(\.modelContext) private var modelContext
    @EnvironmentObject var apiService: APIService
    @EnvironmentObject var networkMonitor: NetworkMonitor
    @EnvironmentObject var speechManager: SpeechRecognizerManager

    @State private var voiceState: VoiceState = .idle
    @State private var conversationMessages: [VoiceMessage] = [
        VoiceMessage(sender: "AI", text: "Hello! I am your Project Personal Assistant. Tap the microphone or speak your question to ask about requirements, tasks, or client decisions.", provenance: nil)
    ]
    @State private var speechSynthesizer = AVSpeechSynthesizer()
    @State private var isHandsFreeMode: Bool = false

    public enum VoiceState {
        case idle, listening, thinking, speaking
    }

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
        VStack(spacing: 0) {
            // Header Bar & Status Indicator
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text("🎙️ Talk to Project AI")
                        .font(.headline)
                        .fontWeight(.bold)
                    Text("ON-DEVICE PERSONAL ASSISTANT")
                        .font(.system(size: 9, weight: .bold, design: .monospaced))
                        .foregroundColor(.red)
                }

                Spacer()

                // State Badge Indicator
                HStack(spacing: 6) {
                    Circle()
                        .fill(stateColor)
                        .frame(width: 8, height: 8)
                    Text(stateText)
                        .font(.caption2)
                        .fontWeight(.bold)
                        .foregroundColor(stateColor)
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 5)
                .background(stateColor.opacity(0.12))
                .cornerRadius(12)
            }
            .padding()
            .background(Color(.secondarySystemGroupedBackground))

            // Conversation Chat Transcript List
            ScrollViewReader { proxy in
                ScrollView {
                    VStack(spacing: 14) {
                        ForEach(conversationMessages) { msg in
                            HStack {
                                if msg.sender == "USER" { Spacer() }

                                VStack(alignment: msg.sender == "USER" ? .trailing : .leading, spacing: 6) {
                                    Text(msg.text)
                                        .font(.subheadline)
                                        .foregroundColor(msg.sender == "USER" ? .white : .primary)

                                    // Provenance Metadata Card
                                    if let prov = msg.provenance {
                                        VStack(alignment: .leading, spacing: 3) {
                                            HStack(spacing: 4) {
                                                Image(systemName: "checkmark.seal.fill")
                                                    .font(.system(size: 10))
                                                    .foregroundColor(.green)
                                                Text("PROVENANCE METADATA")
                                                    .font(.system(size: 8, weight: .black))
                                                    .foregroundColor(.gray)
                                            }
                                            Text("Source: \(prov.source) • Page: \(prov.pageNumber)")
                                                .font(.system(size: 9))
                                                .foregroundColor(.secondary)
                                            Text("Verification: \(prov.verificationStatus)")
                                                .font(.system(size: 9, weight: .bold))
                                                .foregroundColor(prov.verificationStatus == "CLIENT_CONFIRMED" ? .green : .orange)
                                        }
                                        .padding(8)
                                        .background(Color.black.opacity(0.05))
                                        .cornerRadius(8)
                                    }
                                }
                                .padding(12)
                                .background(msg.sender == "USER" ? Color.red : Color(.secondarySystemGroupedBackground))
                                .cornerRadius(16)

                                if msg.sender != "USER" { Spacer() }
                            }
                            .id(msg.id)
                        }
                    }
                    .padding()
                }
                .onChange(of: conversationMessages.count) { _ in
                    if let last = conversationMessages.last {
                        proxy.scrollTo(last.id, anchor: .bottom)
                    }
                }
            }

            // Voice Control Panel
            VStack(spacing: 16) {
                if speechManager.isRecording {
                    Text(speechManager.transcribedText.isEmpty ? "Listening..." : speechManager.transcribedText)
                        .font(.caption)
                        .foregroundColor(.red)
                        .lineLimit(2)
                        .padding(.horizontal)
                }

                HStack(spacing: 24) {
                    // Hands Free Toggle
                    Button(action: { isHandsFreeMode.toggle() }) {
                        VStack(spacing: 4) {
                            Image(systemName: isHandsFreeMode ? "sparkles.tv.fill" : "sparkles.tv")
                                .font(.title3)
                                .foregroundColor(isHandsFreeMode ? .red : .gray)
                            Text(isHandsFreeMode ? "Auto Loop" : "Manual")
                                .font(.system(size: 9, weight: .bold))
                                .foregroundColor(.gray)
                        }
                    }

                    // Main Microphone Orb Button
                    Button(action: toggleVoiceRecording) {
                        ZStack {
                            Circle()
                                .fill(voiceState == .listening ? Color.red : Color.red.opacity(0.15))
                                .frame(width: 72, height: 72)
                            Image(systemName: voiceState == .listening ? "stop.fill" : "mic.fill")
                                .font(.title)
                                .foregroundColor(voiceState == .listening ? .white : .red)
                        }
                    }

                    // Stop Audio Button
                    Button(action: stopSpeaking) {
                        VStack(spacing: 4) {
                            Image(systemName: "speaker.slash.fill")
                                .font(.title3)
                                .foregroundColor(.gray)
                            Text("Stop AI")
                                .font(.system(size: 9, weight: .bold))
                                .foregroundColor(.gray)
                        }
                    }
                }
                .padding(.bottom, 8)
            }
            .padding(.top, 12)
            .background(Color(.secondarySystemGroupedBackground))
        }
    }

    private var stateColor: Color {
        switch voiceState {
        case .idle: return .gray
        case .listening: return .red
        case .thinking: return .orange
        case .speaking: return .blue
        }
    }

    private var stateText: String {
        switch voiceState {
        case .idle: return "⚪ Idle"
        case .listening: return "🔴 Listening"
        case .thinking: return "🟡 Thinking"
        case .speaking: return "🔵 Speaking"
        }
    }

    private func toggleVoiceRecording() {
        if speechManager.isRecording {
            speechManager.stopRecording()
            let query = speechManager.transcribedText
            if !query.isEmpty {
                processVoiceQuery(query)
            } else {
                voiceState = .idle
            }
        } else {
            speechSynthesizer.stopSpeaking(at: .immediate)
            voiceState = .listening
            speechManager.startRecording()
        }
    }

    private func processVoiceQuery(_ query: String) {
        conversationMessages.append(VoiceMessage(sender: "USER", text: query, provenance: nil))
        voiceState = .thinking

        Task {
            // Process query locally via SwiftData RAG
            let res = await LocalAIProvider.shared.processQuery(query, context: modelContext, isOnline: networkMonitor.isConnected)
            let prov = ProvenanceInfo(
                source: res.source,
                pageNumber: res.pageNumber != nil ? "\(res.pageNumber!)" : "Not available",
                verificationStatus: res.verificationStatus
            )
            let aiMsg = VoiceMessage(sender: "AI", text: res.answer, provenance: prov)
            conversationMessages.append(aiMsg)

            // Text-to-Speech Output
            speakText(res.answer)
        }
    }

    private func speakText(_ text: String) {
        voiceState = .speaking
        let utterance = AVSpeechUtterance(string: text)
        utterance.rate = AVSpeechUtteranceDefaultSpeechRate
        utterance.voice = AVSpeechSynthesisVoice(language: "en-US")

        speechSynthesizer.speak(utterance)

        DispatchQueue.main.asyncAfter(deadline: .now() + Double(text.count) * 0.05 + 1.0) {
            voiceState = .idle
            if isHandsFreeMode {
                toggleVoiceRecording()
            }
        }
    }

    private func stopSpeaking() {
        speechSynthesizer.stopSpeaking(at: .immediate)
        voiceState = .idle
    }
}
