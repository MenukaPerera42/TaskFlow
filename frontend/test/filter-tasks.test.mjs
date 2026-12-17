import test from 'node:test';
import assert from 'node:assert/strict';
import { filterTasks } from '../src/features/tasks/application/utils/filter-tasks.ts';

const tasks = [
  { id: 'a', title: 'Alpha', description: '', status: 'PENDING', priority: 'HIGH', dueDate: '2026-12-20' },
  { id: 'b', title: 'Beta', description: '', status: 'COMPLETED', priority: 'LOW', dueDate: '2026-12-21' },
  { id: 'c', title: 'Gamma', description: '', status: 'IN_PROGRESS', priority: 'MEDIUM', dueDate: null },
];
const clear = { search: '', status: 'ALL', priority: 'ALL', date: '' };

for (const [name, source] of [
  ['Active', tasks.filter((task) => task.status !== 'COMPLETED')],
  ['Completed', tasks.filter((task) => task.status === 'COMPLETED')],
  ['Trash', tasks],
]) {
  test(`${name}: clearing filters immediately restores the source list`, () => {
    const narrowed = filterTasks(source, { search: 'Alpha', status: 'PENDING', priority: 'HIGH', date: '2026-12-20' });
    assert.ok(narrowed.length <= source.length);
    assert.deepEqual(filterTasks(source, clear), source);
    assert.equal(source.length, name === 'Completed' ? 1 : name === 'Active' ? 2 : 3);
  });
}

test('combined filters and clearing search update results without mutating the source', () => {
  assert.deepEqual(filterTasks(tasks, { search: 'Alpha', status: 'PENDING', priority: 'HIGH', date: '2026-12-20' }).map((task) => task.id), ['a']);
  assert.deepEqual(filterTasks(tasks, { ...clear, search: 'beta' }).map((task) => task.id), ['b']);
  assert.deepEqual(filterTasks(tasks, clear), tasks);
  assert.equal(tasks.length, 3);
});

test('default due-date sort and selected order survive filter clearing', async () => {
  const { sortTasks } = await import('../src/features/tasks/application/utils/sort-tasks.ts');
  assert.deepEqual(sortTasks(filterTasks(tasks, clear)).map((task) => task.id), ['a', 'b', 'c']);
  const chosenSort = 'TITLE_ASC';
  assert.deepEqual(sortTasks(filterTasks(tasks, { ...clear, search: 'Beta' }), chosenSort).map((task) => task.id), ['b']);
  assert.deepEqual(sortTasks(filterTasks(tasks, clear), chosenSort).map((task) => task.id), ['a', 'b', 'c']);
});
