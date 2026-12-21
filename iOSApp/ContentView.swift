import SwiftUI

struct ContentView: View {
    @State private var list = TaskList()
    @State private var title = ""

    /// The name on the home screen (CFBundleDisplayName, set in the Xcode project).
    private let appName = Bundle.main.object(forInfoDictionaryKey: "CFBundleDisplayName") as? String ?? "Tasks"

    var body: some View {
        NavigationStack {
            List {
                Section {
                    HStack {
                        TextField("Add a task", text: $title)
                            .onSubmit(add)
                            .accessibilityLabel("New task")
                        Button("Add", action: add)
                            .buttonStyle(.borderedProminent)
                            .disabled(title.trimmingCharacters(in: .whitespaces).isEmpty)
                    }
                }
                Section("\(list.remaining) left to do") {
                    if list.items.isEmpty {
                        Text("Nothing here yet.").foregroundStyle(.secondary)
                    }
                    ForEach(list.items) { item in
                        Button {
                            list.toggle(item.id)
                        } label: {
                            Label(item.title, systemImage: item.done ? "checkmark.circle.fill" : "circle")
                                .strikethrough(item.done)
                                .foregroundStyle(item.done ? .secondary : .primary)
                        }
                        .accessibilityAddTraits(item.done ? .isSelected : [])
                        .swipeActions {
                            Button("Delete", role: .destructive) { list.remove(item.id) }
                        }
                    }
                }
            }
            .navigationTitle(appName)
        }
    }

    private func add() {
        if list.add(title) { title = "" }
    }
}

#Preview {
    ContentView()
}
