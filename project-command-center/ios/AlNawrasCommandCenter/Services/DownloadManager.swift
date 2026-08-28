import Foundation
import Combine
import SwiftData

@MainActor
public final class DownloadManager: ObservableObject {
    @Published public var downloadItems: [DownloadItem] = [
        DownloadItem(id: "PKG-DATA", name: "Project Data", itemDescription: "Tasks, memories, doubts, decisions, and meeting records.", category: "Core Data", totalBytes: 15_400_000, downloadedBytes: 15_400_000, progressPercent: 100.0, status: .completed),
        DownloadItem(id: "PKG-HANDBOOK", name: "Execution Handbook PDF", itemDescription: "Al Nawras Steel technical handbook (18 pages).", category: "Documents", totalBytes: 8_200_000, downloadedBytes: 8_200_000, progressPercent: 100.0, status: .completed),
        DownloadItem(id: "PKG-KNOWLEDGE", name: "Knowledge RAG Chunks", itemDescription: "Indexed chunks for offline AI search.", category: "AI Knowledge", totalBytes: 4_500_000, downloadedBytes: 4_500_000, progressPercent: 100.0, status: .completed),
        DownloadItem(id: "PKG-DOCS", name: "Project Documents", itemDescription: "Uploaded client specs, drawings, and requirements.", category: "Documents", totalBytes: 420_000_000, downloadedBytes: 420_000_000, progressPercent: 100.0, status: .completed),
        DownloadItem(id: "PKG-MODEL", name: "Offline AI Personal Model", itemDescription: "On-device AI model for offline assistant conversations.", category: "AI Engine", totalBytes: 1_200_000_000, downloadedBytes: 1_200_000_000, progressPercent: 100.0, status: .completed)
    ]

    public struct DownloadItem: Identifiable {
        public let id: String
        public var name: String
        public var itemDescription: String
        public var category: String
        public var totalBytes: Int64
        public var downloadedBytes: Int64
        public var progressPercent: Double
        public var status: DownloadStatus
    }

    public enum DownloadStatus: String {
        case notStarted = "NOT_STARTED"
        case downloading = "DOWNLOADING"
        case paused = "PAUSED"
        case completed = "COMPLETED"
        case cancelled = "CANCELLED"
        case failed = "FAILED"
    }

    public init() {}

    public func pauseDownload(_ id: String) {
        if let idx = downloadItems.firstIndex(where: { $0.id == id }) {
            downloadItems[idx].status = .paused
        }
    }

    public func resumeDownload(_ id: String) {
        if let idx = downloadItems.firstIndex(where: { $0.id == id }) {
            downloadItems[idx].status = .downloading
            // Simulate completion
            DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
                self.downloadItems[idx].status = .completed
                self.downloadItems[idx].progressPercent = 100.0
                self.downloadItems[idx].downloadedBytes = self.downloadItems[idx].totalBytes
            }
        }
    }

    public func pauseAll() {
        for idx in downloadItems.indices {
            if downloadItems[idx].status == .downloading {
                downloadItems[idx].status = .paused
            }
        }
    }

    public func resumeAll() {
        for idx in downloadItems.indices {
            if downloadItems[idx].status == .paused || downloadItems[idx].status == .notStarted {
                downloadItems[idx].status = .downloading
                downloadItems[idx].progressPercent = 100.0
                downloadItems[idx].downloadedBytes = downloadItems[idx].totalBytes
                downloadItems[idx].status = .completed
            }
        }
    }
}
