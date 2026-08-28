# On-Device AI Architecture & Local RAG Retrieval

The **On-Device Personal AI System** provides instant, offline intelligent responses without invoking cloud APIs (OpenAI, Gemini, Anthropic) or backend network calls.

---

## 1. Local RAG Retrieval (`AI/LocalRAGEngine.swift`)

When a user asks a question (text or voice), `LocalRAGEngine` searches the local SwiftData store with strict provenance ranking:

```text
1. CLIENT_CONFIRMED Decisions
2. VERIFIED Project Memories
3. SOLVED Doubts & Solutions
4. MEETING Summaries & Action Items
5. Execution Handbook PDF (18 Pages)
6. Uploaded Project Documents (PDF, DOCX, TXT, MD, CSV)
```

---

## 2. On-Device AI Provider (`AI/LocalAIProvider.swift`)

- Mode Switcher: `On-Device AI` | `Cloud AI` | `Auto (Hybrid)`
- System Prompt Priority: Ensures verified client decisions (`CLIENT_CONFIRMED`) are treated as ground truth while unverified extractions are labeled `UNVERIFIED`.
- Citation Output: Returns exact source name and PDF page numbers (`Handbook Page 8`).
