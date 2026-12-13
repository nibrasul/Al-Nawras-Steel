import SwiftUI

public struct DownloadsView: View {
    @StateObject private var downloadManager = DownloadManager()

    public init() {}

    public var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 16) {
                // Global Pause/Resume Control Glass Card
                GlassCard {
                    VStack(alignment: .leading, spacing: 10) {
                        Text("GLOBAL DOWNLOAD CONTROLS")
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(AppColors.textMuted)

                        HStack(spacing: 12) {
                            GlassButton("Pause All", icon: "pause.fill", isPrimary: false) {
                                downloadManager.pauseAll()
                            }

                            GlassButton("Resume All", icon: "play.fill", isPrimary: true) {
                                downloadManager.resumeAll()
                            }
                        }
                    }
                }

                // Offline Package List Section
                VStack(alignment: .leading, spacing: 12) {
                    Text("OFFLINE PACKAGES & DATA")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(AppColors.textMuted)
                        .padding(.horizontal, 4)

                    ForEach(downloadManager.downloadItems) { item in
                        GlassCard {
                            VStack(alignment: .leading, spacing: 10) {
                                HStack {
                                    Text(item.name)
                                        .font(.system(size: 16, weight: .bold, design: .rounded))
                                        .foregroundColor(AppColors.textPrimary)
                                    Spacer()
                                    GlassBadge(item.status.rawValue, color: statusColor(item.status))
                                }

                                Text(item.itemDescription)
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)

                                ProgressView(value: item.progressPercent, total: 100.0)
                                    .tint(AppColors.primaryRed)

                                HStack {
                                    Text("\(formatBytes(item.downloadedBytes)) / \(formatBytes(item.totalBytes))")
                                        .font(.caption2)
                                        .foregroundColor(AppColors.textMuted)

                                    Spacer()

                                    if item.status == .downloading {
                                        Button("Pause") {
                                            downloadManager.pauseDownload(item.id)
                                        }
                                        .font(.caption2)
                                        .fontWeight(.bold)
                                        .foregroundColor(AppColors.accentOrange)
                                    } else if item.status == .paused || item.status == .notStarted {
                                        Button("Resume") {
                                            downloadManager.resumeDownload(item.id)
                                        }
                                        .font(.caption2)
                                        .fontWeight(.bold)
                                        .foregroundColor(AppColors.primaryRed)
                                    }
                                }
                            }
                        }
                    }
                }
            }
            .padding()
            .padding(.bottom, 80)
        }
        .navigationTitle("Offline Data & Downloads")
    }

    private func statusColor(_ status: DownloadManager.DownloadStatus) -> Color {
        switch status {
        case .completed: return AppColors.accentGreen
        case .downloading: return AppColors.accentBlue
        case .paused: return AppColors.accentOrange
        case .failed: return AppColors.primaryRed
        default: return AppColors.textMuted
        }
    }

    private func formatBytes(_ bytes: Int64) -> String {
        let formatter = ByteCountFormatter()
        formatter.allowedUnits = [.useMB, .useGB]
        formatter.countStyle = .file
        return formatter.string(fromByteCount: bytes)
    }
}
