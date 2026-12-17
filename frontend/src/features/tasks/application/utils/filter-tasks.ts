import type { Task } from '../../domain/task.entity';
import type { TaskStatus } from '../../domain/task-status';
import type { TaskPriority } from '../../domain/task-priority';

export interface TaskFilterCriteria {
  search: string;
  status: TaskStatus | 'ALL';
  priority: TaskPriority | 'ALL';
  date: string;
}

export function filterTasks(
  tasks: Task[],
  filters: TaskFilterCriteria,
): Task[] {
  const search = filters.search.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesSearch =
      search === '' ||
      task.title.toLowerCase().includes(search) ||
      (task.description ?? '')
        .toLowerCase()
        .includes(search);

    const matchesStatus =
      filters.status === 'ALL' ||
      task.status === filters.status;

    const matchesPriority =
      filters.priority === 'ALL' ||
      task.priority === filters.priority;

    const matchesDate =
      filters.date === '' ||
      task.dueDate?.slice(0, 10) === filters.date;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesDate
    );
  });
}
