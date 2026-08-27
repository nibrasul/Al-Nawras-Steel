import SwiftUI

public struct TasksView: View {
    @EnvironmentObject var apiService: APIService
    @EnvironmentObject var offlineManager: OfflineQueueManager
    @EnvironmentObject var networkMonitor: NetworkMonitor

    @State private var tasks: [TaskItem] = []
    @State private var isLoading: Bool = true
    @State private var showCreateSheet: Bool = false
    @State private var newTitle: String = ""
    @State private var newDesc: String = ""
    @State private var newCategory: String = "General"
    @State private var newPriority: String = "MEDIUM"

    public var body: some View {
        NavigationStack {
            List {
                ForEach(tasks) { task in
                    VStack(alignment: .leading, spacing: 6) {
                        HStack {
                            Text("\(task.id) • \(task.category ?? "General")")
                                .font(.caption2)
                                .fontWeight(.bold)
                                .foregroundColor(.gray)
                            Spacer()
                            Text(task.status)
                                .font(.caption2)
                                .fontWeight(.bold)
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2)
                                .background(task.status == "COMPLETED" ? Color.green.opacity(0.2) : Color.orange.opacity(0.2))
                                .foregroundColor(task.status == "COMPLETED" ? .green : .orange)
                                .cornerRadius(4)
                        }

                        Text(task.title)
                            .font(.headline)

                        if let desc = task.description, !desc.isEmpty {
                            Text(desc)
                                .font(.subheadline)
                                .foregroundColor(.secondary)
                        }

                        HStack {
                            Label("Due \(task.dueDate ?? "TBD")", systemImage: "calendar")
                                .font(.caption2)
                                .foregroundColor(.gray)
                            Spacer()
                            Text("Priority: \(task.priority)")
                                .font(.caption2)
                                .fontWeight(.bold)
                                .foregroundColor(task.priority == "CRITICAL" || task.priority == "HIGH" ? .red : .blue)
                        }
                    }
                    .padding(.vertical, 4)
                    .swipeActions(edge: .trailing, allowsFullSwipe: true) {
                        Button(role: .destructive) {
                            Task { await deleteTask(task.id) }
                        } label: {
                            Label("Delete", systemImage: "trash")
                        }

                        if task.status != "COMPLETED" {
                            Button {
                                Task { await toggleComplete(task) }
                            } label: {
                                Label("Complete", systemImage: "checkmark.circle")
                            }
                            .tint(.green)
                        } else {
                            Button {
                                Task { await toggleComplete(task) }
                            } label: {
                                Label("Reopen", systemImage: "arrow.uturn.backward")
                            }
                            .tint(.orange)
                        }
                    }
                }
            }
            .navigationTitle("Tasks")
            .toolbar {
                Button(action: { showCreateSheet = true }) {
                    Image(systemName: "plus")
                }
            }
            .refreshable {
                await loadTasks()
            }
            .task {
                await loadTasks()
            }
            .sheet(isPresented: $showCreateSheet) {
                NavigationStack {
                    Form {
                        Section("Task Info") {
                            TextField("Task Title", text: $newTitle)
                            TextField("Description", text: $newDesc)
                            Picker("Category", selection: $newCategory) {
                                Text("General").tag("General")
                                Text("Discovery").tag("Discovery")
                                Text("Integration").tag("Integration")
                                Text("Frontend").tag("Frontend")
                            }
                            Picker("Priority", selection: $newPriority) {
                                Text("MEDIUM").tag("MEDIUM")
                                Text("HIGH").tag("HIGH")
                                Text("CRITICAL").tag("CRITICAL")
                            }
                        }
                    }
                    .navigationTitle("Create Task")
                    .toolbar {
                        ToolbarItem(placement: .cancellationAction) {
                            Button("Cancel") { showCreateSheet = false }
                        }
                        ToolbarItem(placement: .confirmationAction) {
                            Button("Save") {
                                Task { await createNewTask() }
                            }
                            .disabled(newTitle.trimmingCharacters(in: .whitespaces).isEmpty)
                        }
                    }
                }
            }
        }
    }

    private func loadTasks() async {
        isLoading = true
        do {
            tasks = try await apiService.fetchTasks()
        } catch {
            print("Tasks load error:", error)
        }
        isLoading = false
    }

    private func createNewTask() async {
        let newTask = TaskItem(
            id: "TSK-\(Date().timeIntervalSince1970)",
            title: newTitle,
            description: newDesc,
            priority: newPriority,
            status: "TODO",
            dueDate: ISO8601DateFormatter().string(from: Date().addingTimeInterval(86400 * 7)).prefix(10).description,
            category: newCategory
        )

        if !networkMonitor.isConnected {
            if let data = try? JSONEncoder().encode(newTask) {
                offlineManager.enqueue(entityType: "task", action: "create", payloadData: data)
            }
            showCreateSheet = false
            return
        }

        do {
            _ = try await apiService.createTask(newTask)
            showCreateSheet = false
            newTitle = ""
            newDesc = ""
            await loadTasks()
        } catch {
            print("Create task error:", error)
        }
    }

    private func toggleComplete(_ task: TaskItem) async {
        let nextStatus = (task.status == "COMPLETED") ? "TODO" : "COMPLETED"
        do {
            _ = try await apiService.updateTaskStatus(id: task.id, status: nextStatus)
            await loadTasks()
        } catch {
            print("Update task error:", error)
        }
    }

    private func deleteTask(_ id: String) async {
        do {
            try await apiService.deleteTask(id: id)
            await loadTasks()
        } catch {
            print("Delete task error:", error)
        }
    }
}
