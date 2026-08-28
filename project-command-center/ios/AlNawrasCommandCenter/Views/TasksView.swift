import SwiftUI
import SwiftData

public struct TasksView: View {
    @Environment(\.modelContext) private var modelContext
    @Query(sort: \TaskEntity.createdAt, order: .reverse) private var tasks: [TaskEntity]

    @State private var selectedFilter: String = "ALL"
    @State private var showCreateModal: Bool = false
    @State private var newTitle: String = ""
    @State private var newCategory: String = "General"
    @State private var newPriority: String = "MEDIUM"

    public init() {}

    public var filteredTasks: [TaskEntity] {
        switch selectedFilter {
        case "TODO": return tasks.filter { $0.status == "TODO" }
        case "IN_PROGRESS": return tasks.filter { $0.status == "IN_PROGRESS" }
        case "BLOCKED": return tasks.filter { $0.isBlocked }
        case "DONE": return tasks.filter { $0.status == "DONE" }
        default: return tasks
        }
    }

    public var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                // Filter Segment Bar
                Picker("Filter Tasks", selection: $selectedFilter) {
                    Text("All (\(tasks.count))").tag("ALL")
                    Text("To Do").tag("TODO")
                    Text("In Progress").tag("IN_PROGRESS")
                    Text("Blocked (\(tasks.filter { $0.isBlocked }.count))").tag("BLOCKED")
                    Text("Done").tag("DONE")
                }
                .pickerStyle(.segmented)
                .padding()

                if filteredTasks.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "checkmark.circle")
                            .font(.system(size: 40))
                            .foregroundColor(.gray)
                        Text("No Tasks Found")
                            .font(.headline)
                        Text("Create a task manually, via Voice AI, or extract tasks from uploaded PDF documents.")
                            .font(.caption)
                            .foregroundColor(.secondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal)
                    }
                    .frame(maxHeight: .infinity)
                } else {
                    List {
                        ForEach(filteredTasks) { task in
                            VStack(alignment: .leading, spacing: 6) {
                                HStack {
                                    Button(action: { toggleTaskStatus(task) }) {
                                        Image(systemName: task.status == "DONE" ? "checkmark.circle.fill" : "circle")
                                            .foregroundColor(task.status == "DONE" ? .green : .gray)
                                            .font(.title3)
                                    }

                                    VStack(alignment: .leading, spacing: 2) {
                                        Text(task.title)
                                            .font(.headline)
                                            .strikethrough(task.status == "DONE")

                                        Text("\(task.category) • Priority: \(task.priority)")
                                            .font(.caption)
                                            .foregroundColor(.secondary)
                                    }

                                    Spacer()

                                    if task.isBlocked {
                                        Text("BLOCKED")
                                            .font(.system(size: 8, weight: .black))
                                            .padding(.horizontal, 6)
                                            .padding(.vertical, 3)
                                            .background(Color.red.opacity(0.15))
                                            .foregroundColor(.red)
                                            .cornerRadius(4)
                                    }
                                }

                                if let doc = task.sourceDocument {
                                    HStack(spacing: 4) {
                                        Image(systemName: "doc.text.fill")
                                            .font(.system(size: 10))
                                            .foregroundColor(.blue)
                                        Text("Source: \(doc) \(task.pdfPage != nil ? "• Page \(task.pdfPage!)" : "")")
                                            .font(.system(size: 9))
                                            .foregroundColor(.secondary)
                                    }
                                    .padding(4)
                                    .background(Color.blue.opacity(0.06))
                                    .cornerRadius(6)
                                }
                            }
                            .padding(.vertical, 4)
                        }
                        .onDelete(perform: deleteTask)
                    }
                }
            }
            .navigationTitle("Project Tasks")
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
                        Section("Task Details") {
                            TextField("Task Title", text: $newTitle)
                            Picker("Category", selection: $newCategory) {
                                Text("General").tag("General")
                                Text("Core App").tag("Core App")
                                Text("CRM Integration").tag("CRM Integration")
                                Text("SEO / Content").tag("SEO / Content")
                            }
                            Picker("Priority", selection: $newPriority) {
                                Text("Low").tag("LOW")
                                Text("Medium").tag("MEDIUM")
                                Text("High").tag("HIGH")
                                Text("Critical").tag("CRITICAL")
                            }
                        }
                    }
                    .navigationTitle("New Project Task")
                    .navigationBarTitleDisplayMode(.inline)
                    .toolbar {
                        ToolbarItem(placement: .cancellationAction) {
                            Button("Cancel") { showCreateModal = false }
                        }
                        ToolbarItem(placement: .confirmationAction) {
                            Button("Save Task") {
                                saveNewTask()
                                showCreateModal = false
                            }
                            .disabled(newTitle.trimmingCharacters(in: .whitespaces).isEmpty)
                        }
                    }
                }
            }
        }
    }

    private func toggleTaskStatus(_ task: TaskEntity) {
        if task.status == "DONE" {
            task.status = "TODO"
        } else {
            task.status = "DONE"
        }
        task.updatedAt = ISO8601DateFormatter().string(from: Date())
        task.syncStatus = "PENDING_UPDATE"
        try? modelContext.save()
    }

    private func saveNewTask() {
        let newTask = TaskEntity(
            id: "TSK-\(Date().timeIntervalSince1970)",
            title: newTitle,
            priority: newPriority,
            status: "TODO",
            category: newCategory,
            syncStatus: "PENDING_UPLOAD"
        )
        modelContext.insert(newTask)
        try? modelContext.save()
        newTitle = ""
    }

    private func deleteTask(at offsets: IndexSet) {
        for index in offsets {
            let task = filteredTasks[index]
            modelContext.delete(task)
        }
        try? modelContext.save()
    }
}
