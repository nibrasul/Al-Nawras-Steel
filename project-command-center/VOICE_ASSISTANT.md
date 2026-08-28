# Voice Personal Assistant System ("🎙️ Talk to Project AI")

The **Voice Personal Assistant** (`Views/VoiceAiView.swift`) combines speech recognition, local RAG retrieval, and speech synthesis into a hands-free conversational interface.

---

## 1. Interaction Pipeline

```text
USER SPEAKS -> SFSpeechRecognizer -> Local RAG Query -> Local AI Response -> AVSpeechSynthesizer -> USER HEARS
```

---

## 2. Animated Status Orb Indicators

- `⚪ Idle`: Standby mode.
- `🔴 Listening`: Recording audio.
- `🟡 Thinking`: Searching local SwiftData project RAG.
- `🔵 Speaking`: Reciting audio response back to user.
