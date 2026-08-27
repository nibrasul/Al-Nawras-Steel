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
        NavigationStack {
            VStack {
                if let pdfUrl = Bundle.main.url(forResource: "AL_NAWRAS_STEEL_PROJECT_EXECUTION_HANDBOOK", withExtension: "pdf") ??
                    URL(string: "http://172.20.10.9:3100/handbook.pdf") {
                    PDFKitView(documentURL: pdfUrl, pageNumber: pageNumber)
                } else {
                    Text("Handbook PDF document not found.")
                }
            }
            .navigationTitle("Handbook Page \(pageNumber)")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Done") { dismiss() }
                }
            }
        }
    }
}
