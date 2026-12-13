import SwiftUI

public struct TasksView: View {
    @EnvironmentObject var localDb: LocalDatabase

    @State private var selectedFilter: String = "ALL"
    @State private var showCreateModal: Bool = false
    @State private var newTitle: String = ""
    @State private var newCategory: String = "General"
    @State private var newPriority: String = "MEDIUM"
    @State private var newDueDateText: String = "Tomorrow"
    @State private var newReminderEnabled: Bool = true
    @State private var newReminderTime: Date = Calendar.current.date(bySettingHour: 9, minute: 0, second: 0, of: Date()) ?? Date()

    public init() {}

    public var filteredTasks: [TaskEntity] {
        switch selectedFilter {
        case "TODO": return localDb.tasks.filter { $0.status == "TODO" }
        case "IN_PROGRESS": return localDb.tasks.filter { $0.status == "IN_PROGRESS" }
        case "BLOCKED": return localDb.tasks.filter { $0.isBlocked }
        case "DONE": return localDb.tasks.filter { $0.status == "DONE" || $0.status == "COMPLETED" }
        default: return localDb.tasks
        }
    }

    public var body: some View {
        VStack(spacing: 0) {
            // Glass Header & Actions Bar
            GlassNavigationBar(
                title: "Project Tasks",
                subtitle: "\(filteredTasks.count) ITEMS VISIBLE",
                statusText: "TASK ENGINE",
                statusColor: AppColors.accentBlue
            )
            .padding(.horizontal)
            .padding(.top, 4)

            // Segmented Filter Bar
            Picker("Filter Tasks", selection: $selectedFilter) {
                Text("All (\(localDb.tasks.count))").tag("ALL")
                Text("To Do").tag("TODO")
                Text("In Progress").tag("IN_PROGRESS")
                Text("Blocked (\(localDb.tasks.filter { $0.isBlocked }.count))").tag("BLOCKED")
                Text("Done").tag("DONE")
            }
            .pickerStyle(.segmented)
            .padding()

            ScrollView(showsIndicators: false) {
                VStack(spacing: 12) {
                    // Create Task Quick Button Bar
                    HStack {
                        NavigationLink(destination: ReminderCenterView()) {
                            HStack(spacing: 4) {
                                Image(systemName: "bell.badge.fill")
                                Text("Reminder Center")
                            }
                            .font(.caption)
                            .fontWeight(.bold)
                            .foregroundColor(AppColors.primaryRed)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 6)
                            .background(AppColors.primaryRed.opacity(0.12))
                            .clipShape(Capsule())
                        }

                        Spacer()

                        GlassButton("+ Create Task", icon: "plus.circle.fill", isPrimary: true) {
                            showCreateModal = true
                        }
                    }

                    if filteredTasks.isEmpty {
                        GlassCard {
                            VStack(spacing: 12) {
                                Image(systemName: "checkmark.circle")
                                    .font(.system(size: 44))
                                    .foregroundColor(AppColors.textMuted)
                                Text("No Tasks Found")
                                    .font(.headline)
                                    .foregroundColor(AppColors.textPrimary)
                                Text("Create a task manually, via Voice AI, or extract tasks from uploaded PDF documents.")
                                    .font(.caption)
                                    .foregroundColor(AppColors.textSecondary)
                                    .multilineTextAlignment(.center)
                            }
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 24)
                        }
                    } else {
                        ForEach(filteredTasks) { task in
                            GlassCard(padding: 12) {
                                VStack(alignment: .leading, spacing: 8) {
                                    HStack {
                                        Button(action: { toggleTaskStatus(task) }) {
                                            Image(systemName: (task.status == "DONE" || task.status == "COMPLETED") ? "checkmark.circle.fill" : "circle")
                                                .foregroundColor((task.status == "DONE" || task.status == "COMPLETED") ? AppColors.accentGreen : AppColors.textMuted)
                                                .font(.title3)
                                        }

                                        VStack(alignment: .leading, spacing: 2) {
                                            Text(task.title)
                                                .font(.system(size: 16, weight: .bold, design: .rounded))
                                                .foregroundColor(AppColors.textPrimary)
                                                .strikethrough(task.status == "DONE" || task.status == "COMPLETED")

                                            HStack(spacing: 6) {
                                                Text("\(task.category) • Due: \(task.dueDate.isEmpty ? "Soon" : task.dueDate)")
                                                    .font(.caption)
                                                    .foregroundColor(AppColors.textSecondary)

                                                if task.reminderEnabled {
                                                    HStack(spacing: 2) {
                                                        Image(systemName: "bell.fill")
                                                            .font(.system(size: 9))
                                                        Text(task.reminderTime ?? "9:00 AM")
                                                            .font(.system(size: 9, weight: .bold))
                                                    }
                                                    .foregroundColor(AppColors.primaryRed)
                                                    .padding(.horizontal, 5)
                                                    .padding(.vertical, 1)
                                                    .background(AppColors.primaryRed.opacity(0.12))
                                                    .cornerRadius(4)
                                                }
                                            }
                                        }

                                        Spacer()

                                        if task.isBlocked {
                                            GlassBadge("BLOCKED", color: AppColors.primaryRed)
                                        } else {
                                            GlassBadge(task.priority, color: task.priority == "CRITICAL" ? AppColors.primaryRed : AppColors.accentBlue)
                                        }
                                    }

                                    if let doc = task.sourceDocument {
                                        HStack(spacing: 4) {
                                            Image(systemName: "doc.text.fill")
                                                .font(.system(size: 10))
                                                .foregroundColor(AppColors.accentBlue)
                                            Text("Source: \(doc) \(task.pdfPage != nil ? "• Page \(task.pdfPage!)" : "")")
                                                .font(.system(size: 9))
                                                .foregroundColor(AppColors.textSecondary)
                                        }
                                        .padding(6)
                                        .background(AppColors.accentBlue.opacity(0.1))
                                        .cornerRadius(6)
                                    }
                                }
                            }
                        }
                    }
                }
                .padding(.horizontal)
                .padding(.bottom, 80)
            }
        }
        .navigationTitle("Tasks")
        .navigationBarTitleDisplayMode(.inline)
        .sheet(isPresented: $showCreateModal) {
            NavigationStack {
                ZStack {
                    LiquidBackgroundView()
                        .ignoresSafeArea()

                    VStack(spacing: 16) {
                        GlassCard {
                            VStack(alignment: .leading, spacing: 12) {
                                Text("TASK DETAILS")
                                    .font(.system(size: 10, weight: .bold, design: .monospaced))
                                    .foregroundColor(AppColors.textMuted)

                                TextField("Task Title", text: $newTitle)
                                    .padding(10)
                                    .background(Color.white.opacity(0.08))
                                    .cornerRadius(10)
                                    .foregroundColor(AppColors.textPrimary)

                                Picker("Category", selection: $newCategory) {
                                    Text("General").tag("General")
                                    Text("Core App").tag("Core App")
                                    Text("CRM Integration").tag("CRM Integration")
                                    Text("SEO / Content").tag("SEO / Content")
                                }
                                .pickerStyle(.segmented)

                                Picker("Priority", selection: $newPriority) {
                                    Text("Low").tag("LOW")
                                    Text("Medium").tag("MEDIUM")
                                    Text("High").tag("HIGH")
                                    Text("Critical").tag("CRITICAL")
                                }
                                .pickerStyle(.segmented)

                                Divider().background(Color.white.opacity(0.1))

                                Toggle("Schedule Local Reminder", isOn: $newReminderEnabled)
                                    .tint(AppColors.primaryRed)
                                    .font(.subheadline)
                                    .foregroundColor(AppColors.textPrimary)

                                if newReminderEnabled {
                                    DatePicker("Reminder Time", selection: $newReminderTime, displayedComponents: [.hourAndMinute])
                                        .datePickerStyle(.compact)
                                        .font(.subheadline)
                                        .foregroundColor(AppColors.textSecondary)
                                }
                            }
                        }
                        Spacer()
                    }
                    .padding()
                }
                .navigationTitle("New Project Task")
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .cancellationAction) {
                        Button("Cancel") { showCreateModal = false }
                            .foregroundColor(AppColors.textSecondary)
                    }
                    ToolbarItem(placement: .confirmationAction) {
                        Button("Save Task") {
                            saveNewTask()
                            showCreateModal = false
                        }
                        .disabled(newTitle.trimmingCharacters(in: .whitespaces).isEmpty)
                        .foregroundColor(AppColors.primaryRed)
                    }
                }
            }
        }
    }

    private func toggleTaskStatus(_ task: TaskEntity) {
        var updated = task
        if updated.status == "DONE" || updated.status == "COMPLETED" {
            updated.status = "TODO"
            updated.reminderStatus = task.reminderEnabled ? "SCHEDULED" : "NONE"
            localDb.updateTask(updated)
        } else {
            localDb.completeTask(taskId: task.id)
        }
    }

    private func saveNewTask() {
        let formatter = DateFormatter()
        formatter.dateFormat = "h:mm a"
        let reminderTimeStr = formatter.string(from: newReminderTime)

        let calendar = Calendar.current
        let targetReminderDate = calendar.date(
            bySettingHour: calendar.component(.hour, from: newReminderTime),
            minute: calendar.component(.minute, from: newReminderTime),
            second: 0,
            of: calendar.date(byAdding: .day, value: 1, to: Date()) ?? Date()
        ) ?? Date()

        let newTask = TaskEntity(
            id: "TSK-\(Int(Date().timeIntervalSince1970))",
            title: newTitle,
            priority: newPriority,
            status: "TODO",
            category: newCategory,
            dueDate: newDueDateText,
            reminderEnabled: newReminderEnabled,
            reminderDate: newReminderEnabled ? targetReminderDate : nil,
            reminderTime: newReminderEnabled ? reminderTimeStr : nil,
            reminderOffset: "BEFORE_OFFICE",
            reminderStatus: newReminderEnabled ? "SCHEDULED" : "NONE",
            syncStatus: "PENDING_UPLOAD"
        )
        localDb.insertTask(newTask)
        newTitle = ""
    }
}
