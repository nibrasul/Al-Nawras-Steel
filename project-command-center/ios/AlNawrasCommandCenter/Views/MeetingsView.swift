import SwiftUI

public struct MeetingsView: View {
    @EnvironmentObject var apiService: APIService
    @State private var meetings: [MeetingItem] = []
    @State private var isLoading: Bool = true

    public var body: some View {
        NavigationStack {
            List(meetings) { mtg in
                VStack(alignment: .leading, spacing: 10) {
                    HStack {
                        Text(mtg.title)
                            .font(.headline)
                        Spacer()
                        Text(mtg.status)
                            .font(.caption2)
                            .fontWeight(.bold)
                            .padding(.horizontal, 6)
                            .padding(.vertical, 2)
                            .background(Color.purple.opacity(0.2))
                            .foregroundColor(.purple)
                            .cornerRadius(4)
                    }

                    if let agenda = mtg.agenda, !agenda.isEmpty {
                        Text("Agenda: \(agenda)")
                            .font(.subheadline)
                            .foregroundColor(.secondary)
                    }

                    if let items = mtg.actionItems, !items.isEmpty {
                        VStack(alignment: .leading, spacing: 6) {
                            Text("ACTION ITEM: \(items)")
                                .font(.caption)
                                .fontWeight(.bold)

                            Button("+ Create Linked Task") {
                                Task {
                                    let task = TaskItem(
                                        id: "TSK-\(Date().timeIntervalSince1970)",
                                        title: "Linked Task: \(items)",
                                        description: "Action item from \(mtg.title)",
                                        priority: "HIGH",
                                        category: "Meeting Action Item"
                                    )
                                    _ = try? await apiService.createTask(task)
                                }
                            }
                            .font(.caption2)
                            .buttonStyle(.borderedProminent)
                            .tint(.blue)
                        }
                        .padding(8)
                        .background(Color(.tertiarySystemBackground))
                        .cornerRadius(8)
                    }
                }
                .padding(.vertical, 4)
            }
            .navigationTitle("Meetings (3x/Wk)")
            .refreshable { await loadMeetings() }
            .task { await loadMeetings() }
        }
    }

    private func loadMeetings() async {
        isLoading = true
        do {
            meetings = try await apiService.fetchMeetings()
        } catch {
            print("Meetings load error:", error)
        }
        isLoading = false
    }
}
