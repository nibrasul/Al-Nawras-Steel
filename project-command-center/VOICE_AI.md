# Conversational Voice AI System ("🎙️ Talk to Project AI")

The **Voice AI System** provides continuous hands-free voice dialogue with real-time state badges, Speech-to-Text, Text-to-Speech, and Knowledge Provenance tagging.

---

## 1. Engine Stack

| Platform | Speech Recognition | Voice Synthesis | API Endpoint |
| :--- | :--- | :--- | :--- |
| **iOS App** | Apple `Speech` (`SFSpeechRecognizer`) | Apple `AVFoundation` (`AVSpeechSynthesizer`) | `POST /api/v1/ai/voice` |
| **Web PWA** | Web `SpeechRecognition` | Web `SpeechSynthesis` API | `POST /api/v1/ai/voice` |

---

## 2. State Badge Indicators

- `🔴 Listening`: Active microphone recording
- `🟡 Thinking`: Query being processed against Neon RAG
- `🔵 Speaking`: AI reciting audio response
- `⚪ Idle`: Standby

---

## 3. Provenance Metadata Included in Voice Responses
Every spoken response displays provenance credentials:
- **Source**: Source document or meeting title
- **Page Number**: Exact page number or `Page: Not available`
- **Verification Status**: `CLIENT_CONFIRMED` | `INTERNALLY_VERIFIED` | `AI_EXTRACTED`
