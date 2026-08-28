import SwiftUI

public struct OnboardingWizardView: View {
    @Environment(\.dismiss) var dismiss
    @State private var currentStep: Int = 1
    @State private var downloadProgress: Double = 0.0
    @State private var isDownloading: Bool = false
    @State private var isFinished: Bool = false

    public init() {}

    public var body: some View {
        VStack(spacing: 24) {
            if currentStep == 1 {
                // Welcome Screen
                Spacer()

                ZStack {
                    Circle()
                        .fill(Color.red.opacity(0.12))
                        .frame(width: 100, height: 100)
                    Image(systemName: "arrow.down.circle.fill")
                        .font(.system(size: 54))
                        .foregroundColor(.red)
                }

                VStack(spacing: 8) {
                    Text("Welcome to Al Nawras Command Center")
                        .font(.title2)
                        .fontWeight(.bold)
                        .multilineTextAlignment(.center)

                    Text("Download your complete project workspace to this device. Once downloaded, you can continue working even without internet.")
                        .font(.subheadline)
                        .foregroundColor(.secondary)
                        .multilineTextAlignment(.center)
                        .padding(.horizontal)
                }

                Spacer()

                Button(action: { currentStep = 2 }) {
                    Text("Prepare Offline Workspace")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(14)
                }
                .padding(.horizontal)
            } else if currentStep == 2 {
                // Progress Dashboard Screen
                VStack(alignment: .leading, spacing: 16) {
                    Text("Preparing your offline workspace")
                        .font(.headline)
                        .fontWeight(.bold)

                    VStack(spacing: 12) {
                        PackageProgressRow(title: "Project Data", status: downloadProgress >= 0.2 ? "✓ Downloaded" : "⟳ Downloading...")
                        PackageProgressRow(title: "Execution Handbook PDF", status: downloadProgress >= 0.4 ? "✓ Downloaded" : (downloadProgress >= 0.2 ? "⟳ Downloading..." : "○ Waiting"))
                        PackageProgressRow(title: "Knowledge RAG Chunks", status: downloadProgress >= 0.6 ? "✓ Downloaded" : (downloadProgress >= 0.4 ? "⟳ Downloading..." : "○ Waiting"))
                        PackageProgressRow(title: "Project Documents", status: downloadProgress >= 0.8 ? "✓ Downloaded" : (downloadProgress >= 0.6 ? "⟳ Downloading..." : "○ Waiting"))
                        PackageProgressRow(title: "Offline AI Personal Model", status: downloadProgress >= 1.0 ? "✓ Downloaded" : (downloadProgress >= 0.8 ? "⟳ Downloading..." : "○ Waiting"))
                    }
                    .padding()
                    .background(Color(.secondarySystemGroupedBackground))
                    .cornerRadius(16)

                    ProgressView(value: downloadProgress, total: 1.0)
                        .tint(.red)

                    Text("Total Storage: 1.8 GB • Progress: \(Int(downloadProgress * 100))%")
                        .font(.caption)
                        .foregroundColor(.secondary)
                }
                .padding()

                Spacer()

                if isFinished {
                    Button(action: { dismiss() }) {
                        Text("Enter Command Center")
                            .fontWeight(.bold)
                            .frame(maxWidth: .infinity)
                            .padding()
                            .background(Color.green)
                            .foregroundColor(.white)
                            .cornerRadius(14)
                    }
                    .padding(.horizontal)
                } else {
                    Button(action: startDownloadSimulation) {
                        Text(isDownloading ? "Downloading Workspace..." : "Start Download")
                            .fontWeight(.bold)
                            .frame(maxWidth: .infinity)
                            .padding()
                            .background(isDownloading ? Color.gray : Color.red)
                            .foregroundColor(.white)
                            .cornerRadius(14)
                    }
                    .disabled(isDownloading)
                    .padding(.horizontal)
                }
            }
        }
        .padding(.vertical)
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
            Spacer()
            Text(status)
                .font(.caption)
                .foregroundColor(status.contains("✓") ? .green : (status.contains("⟳") ? .blue : .gray))
        }
    }
}
