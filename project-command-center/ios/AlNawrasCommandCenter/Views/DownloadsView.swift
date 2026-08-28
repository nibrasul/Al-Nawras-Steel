import SwiftUI

public struct DownloadsView: View {
    @StateObject private var downloadManager = DownloadManager()

    public init() {}

    public var body: some View {
        NavigationStack {
            List {
                Section {
                    HStack(spacing: 12) {
                        Button("Pause All") {
                            downloadManager.pauseAll()
                        }
                        .buttonStyle(.bordered)
                        .font(.caption)

                        Button("Resume All") {
                            downloadManager.resumeAll()
                        }
                        .buttonStyle(.borderedProminent)
                        .tint(.red)
                        .font(.caption)
                    }
                    .padding(.vertical, 4)
                } header: {
                    Text("GLOBAL CONTROLS")
                }

                Section {
                    ForEach(downloadManager.downloadItems) { item in
                        VStack(alignment: .leading, spacing: 8) {
                            HStack {
                                Text(item.name)
                                    .font(.headline)
                                Spacer()
                                Text(item.status.rawValue)
                                    .font(.system(size: 9, weight: .black))
                                    .padding(.horizontal, 6)
                                    .padding(.vertical, 3)
                                    .background(statusColor(item.status).opacity(0.15))
                                    .foregroundColor(statusColor(item.status))
                                    .cornerRadius(4)
                            }

                            Text(item.itemDescription)
                                .font(.caption)
                                .foregroundColor(.secondary)

                            ProgressView(value: item.progressPercent, total: 100.0)
                                .tint(.red)

                            HStack {
                                Text("\(formatBytes(item.downloadedBytes)) / \(formatBytes(item.totalBytes))")
                                    .font(.caption2)
                                    .foregroundColor(.gray)

                                Spacer()

                                if item.status == .downloading {
                                    Button("Pause") {
                                        downloadManager.pauseDownload(item.id)
                                    }
                                    .font(.caption2)
                                    .foregroundColor(.orange)
                                } else if item.status == .paused || item.status == .notStarted {
                                    Button("Resume") {
                                        downloadManager.resumeDownload(item.id)
                                    }
                                    .font(.caption2)
                                    .fontWeight(.bold)
                                    .foregroundColor(.red)
                                }
                            }
                        }
                        .padding(.vertical, 6)
                    }
                } header: {
                    Text("OFFLINE PACKAGES")
                }
            }
            .navigationTitle("Offline Data & Downloads")
        }
    }

    private func statusColor(_ status: DownloadManager.DownloadStatus) -> Color {
        switch status {
        case .completed: return .green
        case .downloading: return .blue
        case .paused: return .orange
        case .failed: return .red
        default: return .gray
        }
    }

    private func formatBytes(_ bytes: Int64) -> String {
        let formatter = ByteCountFormatter()
        formatter.allowedUnits = [.useMB, .useGB]
        formatter.countStyle = .file
        return formatter.string(fromByteCount: bytes)
    }
}
