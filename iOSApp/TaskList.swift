import Foundation

/// One to-do item.
struct TaskItem: Identifiable, Equatable, Sendable {
    let id: Int
    var title: String
    var done: Bool = false
}

/// Plain logic, kept out of the views so it can be unit-tested without a simulator UI.
struct TaskList: Equatable, Sendable {
    private(set) var items: [TaskItem] = []

    var remaining: Int { items.filter { !$0.done }.count }

    /// Adds a trimmed title; blank titles are ignored. Returns whether an item was added.
    @discardableResult
    mutating func add(_ title: String) -> Bool {
        let clean = title.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !clean.isEmpty else { return false }
        let next = (items.map(\.id).max() ?? 0) + 1
        items.append(TaskItem(id: next, title: clean))
        return true
    }

    mutating func toggle(_ id: TaskItem.ID) {
        guard let i = items.firstIndex(where: { $0.id == id }) else { return }
        items[i].done.toggle()
    }

    mutating func remove(_ id: TaskItem.ID) {
        items.removeAll { $0.id == id }
    }
}
