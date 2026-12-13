import SwiftUI

public struct OnboardingWizardView: View {
    @Environment(\.dismiss) var dismiss
    @State private var currentStep: Int = 1
    @State private var downloadProgress: Double = 0.0
    @State private var isDownloading: Bool = false
    @State private var isFinished: Bool = false

    public init() {}

    public var body: some View {
        ZStack {
            LiquidBackgroundView()
                .ignoresSafeArea()

            VStack(spacing: 24) {
                if currentStep == 1 {
                    Spacer()

                    ZStack {
                        Circle()
                            .fill(AppColors.primaryRed.opacity(0.18))
                            .frame(width: 100, height: 100)
                        Image(systemName: "arrow.down.circle.fill")
                            .font(.system(size: 54))
                            .foregroundColor(AppColors.primaryRed)
                    }

                    VStack(spacing: 8) {
                        Text("Welcome to Al Nawras Command Center")
                            .font(.title2)
                            .fontWeight(.bold)
                            .foregroundColor(AppColors.textPrimary)
                            .multilineTextAlignment(.center)

                        Text("Download your complete project workspace to this device. Once downloaded, you can continue working even without internet.")
                            .font(.subheadline)
                            .foregroundColor(AppColors.textSecondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal)
                    }

                    Spacer()

                    GlassButton("Prepare Offline Workspace", icon: "arrow.down.circle.fill", isPrimary: true) {
                        currentStep = 2
                    }
                    .padding(.horizontal)
                } else if currentStep == 2 {
                    GlassCard {
                        VStack(alignment: .leading, spacing: 16) {
                            Text("Preparing your offline workspace")
                                .font(.headline)
                                .fontWeight(.bold)
                                .foregroundColor(AppColors.textPrimary)

                            VStack(spacing: 12) {
                                PackageProgressRow(title: "Project Data", status: downloadProgress >= 0.2 ? "✓ Downloaded" : "⟳ Downloading...")
                                PackageProgressRow(title: "Execution Handbook PDF", status: downloadProgress >= 0.4 ? "✓ Downloaded" : (downloadProgress >= 0.2 ? "⟳ Downloading..." : "○ Waiting"))
                                PackageProgressRow(title: "Knowledge RAG Chunks", status: downloadProgress >= 0.6 ? "✓ Downloaded" : (downloadProgress >= 0.4 ? "⟳ Downloading..." : "○ Waiting"))
                                PackageProgressRow(title: "Project Documents", status: downloadProgress >= 0.8 ? "✓ Downloaded" : (downloadProgress >= 0.6 ? "⟳ Downloading..." : "○ Waiting"))
                                PackageProgressRow(title: "Offline AI Personal Model", status: downloadProgress >= 1.0 ? "✓ Downloaded" : (downloadProgress >= 0.8 ? "⟳ Downloading..." : "○ Waiting"))
                            }

                            ProgressView(value: downloadProgress, total: 1.0)
                                .tint(AppColors.primaryRed)

                            Text("Total Storage: 1.8 GB • Progress: \(Int(downloadProgress * 100))%")
                                .font(.caption)
                                .foregroundColor(AppColors.textSecondary)
                        }
                    }
                    .padding()

                    Spacer()

                    if isFinished {
                        GlassButton("Enter Command Center", icon: "checkmark.seal.fill", isPrimary: true) {
                            dismiss()
                        }
                        .padding(.horizontal)
                    } else {
                        GlassButton(isDownloading ? "Downloading Workspace..." : "Start Download", icon: "arrow.down", isPrimary: true, isLoading: isDownloading) {
                            startDownloadSimulation()
                        }
                        .disabled(isDownloading)
                        .padding(.horizontal)
                    }
                }
            }
            .padding(.vertical)
        }
    }

    private func startDownloadSimulation() {
        isDownloading = true
        Timer.scheduledTimer(withTimeInterval: 0.4, repeats: true) { timer in
            if downloadProgress < 1.0 {
                downloadProgress += 0.2
            } else {
                timer.invalidate()
                isDownloading = false
                isFinished = true
            }
        }
    }
}

public struct PackageProgressRow: View {
    public var title: String
    public var status: String

    public var body: some View {
        HStack {
            Text(title)
                .font(.subheadline)
                .fontWeight(.medium)
                .foregroundColor(AppColors.textPrimary)
            Spacer()
            Text(status)
                .font(.caption)
                .foregroundColor(status.contains("✓") ? AppColors.accentGreen : (status.contains("⟳") ? AppColors.accentBlue : AppColors.textMuted))
        }
    }
}
