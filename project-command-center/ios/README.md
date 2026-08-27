# Al Nawras Steel Project Command Center — Native iOS Companion Application

A native SwiftUI companion application (target iOS 17+) for the **Al Nawras Steel Project Command Center**.

```text
                  ┌───────────────────────┐
                  │    NEON POSTGRESQL    │
                  │  SINGLE SOURCE OF     │
                  │        TRUTH          │
                  └───────────▲───────────┘
                              │
                     Express REST API
                        (/api/v1/*)
                              │
               ┌──────────────┴──────────────┐
               │                             │
        ┌──────▼──────┐              ┌──────▼──────┐
        │ Web Command │              │ Native iOS  │
        │   Center    │              │ SwiftUI App │
        └─────────────┘              └─────────────┘
```

---

## Native Features

1. **SwiftUI Navigation**: Native 5-tab structure (`Home`, `Tasks`, `Knowledge`, `AI`, `More`).
2. **Neon PostgreSQL Sync**: Live project synchronization via `/api/v1/*`.
3. **Emergency "I'm Stuck" Mode**: Structured breakdown (`WHAT WE KNOW`, `WHAT WE DON'T KNOW`, `RECOMMENDED SOLUTION`, `ACTION REQUIRED`).
4. **Native PDFKit Viewer**: Renders `AL_NAWRAS_STEEL_PROJECT_EXECUTION_HANDBOOK.pdf` with jump-to-page (Page 8, 12, 22).
5. **Speech Dictation**: Apple `Speech` + `AVFoundation` voice-to-text dictation with transcription review sheet.
6. **User Notifications**: Local alerts for overdue tasks and blockers.
7. **Offline Queue Sync**: Local operation queue synced via `/api/v1/sync/batch`.
