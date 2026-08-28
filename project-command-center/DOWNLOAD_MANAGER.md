# Resumable Download Manager & Settings Center

The **Download Manager** (`Services/DownloadManager.swift` and `Views/DownloadsView.swift`) manages independent offline packages with full status controls.

---

## 1. Package Control API

Every download package supports individual state transitions:
- `Pause`: Suspends active download stream.
- `Resume`: Resumes download using HTTP range headers.
- `Cancel`: Aborts download.
- `Retry`: Re-attempts failed package download.
- `Delete`: Clears local copy without deleting cloud data.

---

## 2. Global Batch Controls

- `Pause All`: Suspends all active package downloads.
- `Resume All`: Resumes all paused/pending package downloads.
