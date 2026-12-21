import XCTest
@testable import iOSApp

final class TaskListTests: XCTestCase {
    func testAddsTrimmedTitlesWithIncreasingIdsAndIgnoresBlankOnes() {
        var list = TaskList()
        XCTAssertTrue(list.add("  Buy milk "))
        XCTAssertFalse(list.add("   "))
        list.add("Call mum")
        XCTAssertEqual(list.items.map(\.id), [1, 2])
        XCTAssertEqual(list.items.map(\.title), ["Buy milk", "Call mum"])
    }

    func testTogglesRemovesAndCountsWhatIsLeft() {
        var list = TaskList()
        list.add("a")
        list.add("b")
        list.toggle(1)
        XCTAssertEqual(list.remaining, 1)
        list.remove(2)
        XCTAssertEqual(list.items, [TaskItem(id: 1, title: "a", done: true)])
    }
}
