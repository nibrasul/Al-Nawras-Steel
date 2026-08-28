import SwiftUI
import SwiftData

public struct MeetingsView: View {
    @Environment(\.modelContext) private var modelContext
    @Query(sort: \MeetingEntity.date, order: .reverse) private var meetings: [MeetingEntity]

    @State private var showCreateModal: Bool = false
    @State private var newTitle: String = ""
    @State private var newSummary: String = ""

    public init() {}

    public var body: some View {
        NavigationStack {
            VStack {
                if meetings.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "person.2.fill")
                            .font(.system(size: 40))
                            .foregroundColor(.gray)
                        Text("No Recorded Meetings")
                            .font(.headline)
                        Text("Record meeting summaries, attendee lists, and client decisions.")
                            .font(.caption)
                            .foregroundColor(.secondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal)
                    }
                    .frame(maxHeight: .infinity)
                } else {
                    List {
                        ForEach(meetings) { m in
                            VStack(alignment: .leading, spacing: 6) {
                                HStack {
                                    Text(m.title)
                                        .font(.headline)
                                    Spacer()
                                    Text(m.date)
                                        .font(.caption2)
                                        .foregroundColor(.gray)
                                }

                                Text(m.summary)
                                    .font(.subheadline)
                                    .foregroundColor(.secondary)
                            }
                            .padding(.vertical, 4)
                        }
                    }
                }
            }
            .navigationTitle("Project Meetings")
            .toolbar {
                ToolbarItem(placement: .primaryAction) {
                    Button(action: { showCreateModal = true }) {
                        Image(systemName: "plus.circle.fill")
                            .font(.title3)
                            .foregroundColor(.red)
                    }
                }
            }
            .sheet(isPresented: $showCreateModal) {
                NavigationStack {
                    Form {
                        Section("Meeting Summary") {
                            TextField("Meeting Title", text: $newTitle)
                            TextField("Key Notes & Decisions", text: $newSummary, axis: .vertical)
                                .lineLimit(3...6)
                        }
                    }
                    .navigationTitle("Record Meeting")
                    .navigationBarTitleDisplayMode(.inline)
                    .toolbar {
                        ToolbarItem(placement: .cancellationAction) {
                            Button("Cancel") { showCreateModal = false }
                        }
                        ToolbarItem(placement: .confirmationAction) {
                            Button("Save") {
                                let m = MeetingEntity(id: "MTG-\(Date().timeIntervalSince1970)", title: newTitle, summary: newSummary)
                                modelContext.insert(m)
                                try? modelContext.save()
                                newTitle = ""
                                newSummary = ""
                                showCreateModal = false
                            }
                            .disabled(newTitle.isEmpty)
                        }
                    }
                }
            }
        }
    }
}
