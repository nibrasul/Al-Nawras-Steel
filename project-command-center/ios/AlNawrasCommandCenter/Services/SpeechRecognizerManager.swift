import Foundation
import Speech
import AVFoundation
import Combine

public enum SpeechPermissionStatus {
    case unknown
    case authorized
    case denied
    case restricted
    case notDetermined
}

@MainActor
public final class SpeechRecognizerManager: ObservableObject {
    @Published public var isListening: Bool = false
    @Published public var isRecording: Bool = false // Alias for compatibility
    @Published public var liveTranscript: String = ""
    @Published public var transcribedText: String = "" // Alias for compatibility
    @Published public var permissionStatus: SpeechPermissionStatus = .unknown
    @Published public var permissionGranted: Bool = false
    @Published public var isAvailable: Bool = true
    @Published public var errorMessage: String? = nil
    @Published public var supportsOnDevice: Bool = false

    private var speechRecognizer: SFSpeechRecognizer?
    private var recognitionRequest: SFSpeechAudioBufferRecognitionRequest?
    private var recognitionTask: SFSpeechRecognitionTask?
    private var audioEngine = AVAudioEngine()
    private var silenceTimer: Timer?
    private var onSilenceDetected: (() -> Void)?

    public init() {
        let recognizer = SFSpeechRecognizer(locale: Locale(identifier: "en-US"))
        self.speechRecognizer = recognizer
        self.supportsOnDevice = recognizer?.supportsOnDeviceRecognition ?? false
        checkCurrentPermissions()
    }

    public func checkCurrentPermissions() {
        let speechAuth = SFSpeechRecognizer.authorizationStatus()
        let micAuth = AVAudioSession.sharedInstance().recordPermission

        switch (speechAuth, micAuth) {
        case (.authorized, .granted):
            self.permissionStatus = .authorized
            self.permissionGranted = true
        case (.denied, _), (_, .denied):
            self.permissionStatus = .denied
            self.permissionGranted = false
        case (.restricted, _), (_, .undetermined):
            self.permissionStatus = .restricted
            self.permissionGranted = false
        default:
            self.permissionStatus = .notDetermined
            self.permissionGranted = false
        }
    }

    @discardableResult
    public func requestPermissions() async -> Bool {
        // 1. Request Speech Recognition Permission
        let speechAuthorized: Bool = await withCheckedContinuation { continuation in
            SFSpeechRecognizer.requestAuthorization { status in
                continuation.resume(returning: status == .authorized)
            }
        }

        // 2. Request Microphone Permission
        let micAuthorized: Bool = await withCheckedContinuation { continuation in
            AVAudioSession.sharedInstance().requestRecordPermission { granted in
                continuation.resume(returning: granted)
            }
        }

        let bothGranted = speechAuthorized && micAuthorized
        self.permissionGranted = bothGranted
        self.permissionStatus = bothGranted ? .authorized : .denied
        return bothGranted
    }

    public func startListening(onSilence: (() -> Void)? = nil) {
        self.onSilenceDetected = onSilence
        self.errorMessage = nil

        // If not already authorized, attempt request
        if !permissionGranted {
            Task {
                let granted = await requestPermissions()
                if granted {
                    self.beginAudioEngineAndRecognition()
                } else {
                    self.errorMessage = "Microphone and speech recognition permissions are required to speak with AI."
                }
            }
        } else {
            beginAudioEngineAndRecognition()
        }
    }

    private func beginAudioEngineAndRecognition() {
        // Reset any existing task or tap safely
        cancelListening()

        self.liveTranscript = ""
        self.transcribedText = ""

        do {
            try AudioSessionManager.shared.configureForRecording()

            let request = SFSpeechAudioBufferRecognitionRequest()
            request.shouldReportPartialResults = true
            if supportsOnDevice {
                request.requiresOnDeviceRecognition = true
            }
            self.recognitionRequest = request

            let inputNode = audioEngine.inputNode
            inputNode.removeTap(onBus: 0)

            let recordingFormat = inputNode.outputFormat(forBus: 0)
            inputNode.installTap(onBus: 0, bufferSize: 1024, format: recordingFormat) { [weak self] buffer, _ in
                self?.recognitionRequest?.append(buffer)
            }

            audioEngine.prepare()
            try audioEngine.start()

            self.isListening = true
            self.isRecording = true

            recognitionTask = speechRecognizer?.recognitionTask(with: request) { [weak self] result, error in
                guard let self = self else { return }

                if let result = result {
                    let text = result.bestTranscription.formattedString
                    Task { @MainActor in
                        self.liveTranscript = text
                        self.transcribedText = text
                        self.resetSilenceTimer()
                    }
                }

                if error != nil || (result?.isFinal ?? false) {
                    Task { @MainActor in
                        self.stopListening()
                    }
                }
            }

        } catch {
            self.errorMessage = "Audio initialization error: \(error.localizedDescription)"
            self.isListening = false
            self.isRecording = false
        }
    }

    private func resetSilenceTimer() {
        silenceTimer?.invalidate()
        silenceTimer = Timer.scheduledTimer(withTimeInterval: 1.5, repeats: false) { [weak self] _ in
            Task { @MainActor in
                guard let self = self, self.isListening, !self.liveTranscript.isEmpty else { return }
                self.stopListening()
                self.onSilenceDetected?()
            }
        }
    }

    public func stopListening() {
        silenceTimer?.invalidate()
        silenceTimer = nil

        if audioEngine.isRunning {
            audioEngine.stop()
            audioEngine.inputNode.removeTap(onBus: 0)
        }

        recognitionRequest?.endAudio()
        recognitionTask?.finish()

        self.recognitionRequest = nil
        self.recognitionTask = nil
        self.isListening = false
        self.isRecording = false

        AudioSessionManager.shared.deactivate()
    }

    public func cancelListening() {
        silenceTimer?.invalidate()
        silenceTimer = nil

        if audioEngine.isRunning {
            audioEngine.stop()
            audioEngine.inputNode.removeTap(onBus: 0)
        }

        recognitionRequest?.endAudio()
        recognitionTask?.cancel()

        self.recognitionRequest = nil
        self.recognitionTask = nil
        self.isListening = false
        self.isRecording = false

        AudioSessionManager.shared.deactivate()
    }
}
