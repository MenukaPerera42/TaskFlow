import type { Task } from '../../domain/task.entity';
import { TaskPriority } from '../../domain/task-priority';

export type TaskSort =
  | 'DUE_DATE_ASC'
  | 'DUE_DATE_DESC'
  | 'CREATED_DESC'
  | 'CREATED_ASC'
  | 'PRIORITY_DESC'
  | 'TITLE_ASC';

const priorityRank: Record<TaskPriority, number> = {
  [TaskPriority.HIGH]: 3,
  [TaskPriority.MEDIUM]: 2,
  [TaskPriority.LOW]: 1,
};

function compareDueDates(
  first: Task,
  second: Task,
  ascending: boolean,
): number {
  if (!first.dueDate && !second.dueDate) return 0;

  if (!first.dueDate) return 1;
  if (!second.dueDate) return -1;

  const firstDate = first.dueDate.slice(0, 10);
  const secondDate = second.dueDate.slice(0, 10);

  return ascending
    ? firstDate.localeCompare(secondDate)
    : secondDate.localeCompare(firstDate);
}

export function sortTasks(
  tasks: Task[],
  sortBy: TaskSort = 'DUE_DATE_ASC',
): Task[] {
  return [...tasks].sort((first, second) => {
    switch (sortBy) {
      case 'DUE_DATE_ASC':
        return compareDueDates(first, second, true);

      case 'DUE_DATE_DESC':
        return compareDueDates(first, second, false);

      case 'CREATED_DESC':
        return (
          new Date(second.createdAt).getTime() -
          new Date(first.createdAt).getTime()
        );

      case 'CREATED_ASC':
        return (
          new Date(first.createdAt).getTime() -
          new Date(second.createdAt).getTime()
        );

      case 'PRIORITY_DESC':
        return (
          priorityRank[second.priority] -
          priorityRank[first.priority]
        );

      case 'TITLE_ASC':
        return first.title.localeCompare(
          second.title,
          undefined,
          { sensitivity: 'base' },
        );

      default:
        return 0;
    }
  });
}