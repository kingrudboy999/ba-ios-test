import { addTask, remaining, removeTask, toggleTask } from '../tasks';

describe('tasks', () => {
  it('adds trimmed tasks with increasing ids and ignores blank titles', () => {
    let list = addTask([], '  Buy milk ');
    list = addTask(list, '   ');
    list = addTask(list, 'Call mum');
    expect(list.map((t) => [t.id, t.title])).toEqual([[1, 'Buy milk'], [2, 'Call mum']]);
  });

  it('toggles, removes and counts what is left', () => {
    let list = addTask(addTask([], 'a'), 'b');
    list = toggleTask(list, 1);
    expect(remaining(list)).toBe(1);
    list = removeTask(list, 2);
    expect(list).toEqual([{ id: 1, title: 'a', done: true }]);
  });
});
