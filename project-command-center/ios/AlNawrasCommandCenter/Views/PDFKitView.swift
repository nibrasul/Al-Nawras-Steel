import SwiftUI
import PDFKit

public struct PDFKitView: UIViewRepresentable {
    public var documentURL: URL
    public var pageNumber: Int

    public init(documentURL: URL, pageNumber: Int = 1) {
        self.documentURL = documentURL
        self.pageNumber = pageNumber
    }

    public func makeUIView(context: Context) -> PDFView {
        let pdfView = PDFView()
        pdfView.autoScales = true
        pdfView.displayDirection = .vertical
        pdfView.displayMode = .singlePageContinuous
        pdfView.backgroundColor = UIColor.clear
        if let pdfDoc = PDFDocument(url: documentURL) {
            pdfView.document = pdfDoc
            if pageNumber <= pdfDoc.pageCount, let page = pdfDoc.page(at: pageNumber - 1) {
                pdfView.go(to: page)
            }
        }
        return pdfView
    }

    public func updateUIView(_ pdfView: PDFView, context: Context) {
        if let pdfDoc = pdfView.document, pageNumber <= pdfDoc.pageCount, let page = pdfDoc.page(at: pageNumber - 1) {
            pdfView.go(to: page)
        }
    }
}

public struct PDFKitContainerView: View {
    @Environment(\.dismiss) var dismiss
    @Binding var pageNumber: Int

    public var body: some View {
        ZStack {
            LiquidBackgroundView()
                .ignoresSafeArea()

            VStack(spacing: 0) {
                // Floating Top Glass Toolbar
                GlassCard(padding: 10) {
                    HStack {
                        VStack(alignment: .leading, spacing: 2) {
                            Text("Execution Handbook PDF")
                                .font(.system(size: 15, weight: .bold, design: .rounded))
                                .foregroundColor(AppColors.textPrimary)
                            Text("PAGE \(pageNumber)")
                                .font(.system(size: 9, weight: .bold, design: .monospaced))
                                .foregroundColor(AppColors.accentOrange)
                        }

                        Spacer()

                        GlassButton("Done", icon: "xmark", isPrimary: true) {
                            dismiss()
                        }
                    }
                }
                .padding(.horizontal)
                .padding(.top, 8)

                if let pdfUrl = Bundle.main.url(forResource: "AL_NAWRAS_STEEL_PROJECT_EXECUTION_HANDBOOK", withExtension: "pdf") ??
                    URL(string: "http://172.20.10.9:3100/handbook.pdf") {
                    PDFKitView(documentURL: pdfUrl, pageNumber: pageNumber)
                        .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
                        .padding()
                } else {
                    GlassCard {
                        VStack(spacing: 12) {
                            Image(systemName: "exclamationmark.triangle.fill")
                                .font(.largeTitle)
                                .foregroundColor(AppColors.accentOrange)
                            Text("Handbook PDF document not found in bundle.")
                                .foregroundColor(AppColors.textPrimary)
                        }
                        .padding()
                    }
                    .padding()
                }

                // Floating Bottom Glass Control Bar
                GlassCard(padding: 8) {
                    HStack(spacing: 16) {
                        Button(action: { if pageNumber > 1 { pageNumber -= 1 } }) {
                            Image(systemName: "chevron.left.circle.fill")
                                .font(.title2)
                                .foregroundColor(pageNumber > 1 ? AppColors.primaryRed : AppColors.textMuted)
                        }
                        .disabled(pageNumber <= 1)

                        Text("Page \(pageNumber)")
                            .font(.system(size: 14, weight: .bold, design: .rounded))
                            .foregroundColor(AppColors.textPrimary)

                        Button(action: { pageNumber += 1 }) {
                            Image(systemName: "chevron.right.circle.fill")
                                .font(.title2)
                                .foregroundColor(AppColors.primaryRed)
                        }

                        Spacer()

                        GlassBadge("SEARCH ACTIVE", icon: "magnifyingglass", color: AppColors.accentBlue)
                    }
                }
                .padding(.horizontal)
                .padding(.bottom, 16)
            }
        }
    }
}
