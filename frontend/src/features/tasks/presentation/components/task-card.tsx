'use client';

import type { Task } from '../../domain/task.entity';
import { TaskStatus } from '../../domain/task-status';
import { TaskPriority } from '../../domain/task-priority';

interface TaskCardProps {
  task: Task;
  disabled: boolean;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (
    id: string,
    status: TaskStatus,
  ) => void;
}

const statusStyles = {
  [TaskStatus.PENDING]:
    'bg-gray-100 text-gray-700',

  [TaskStatus.IN_PROGRESS]:
    'bg-blue-100 text-blue-700',

  [TaskStatus.COMPLETED]:
    'bg-green-100 text-green-700',
};

const priorityStyles = {
  [TaskPriority.LOW]:
    'bg-gray-100 text-gray-600',

  [TaskPriority.MEDIUM]:
    'bg-amber-100 text-amber-700',

  [TaskPriority.HIGH]:
    'bg-red-100 text-red-700',
};

export function TaskCard({
  task,
  disabled,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskCardProps) {
  return (
    <article className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[task.status]}`}
        >
          {task.status.replaceAll('_', ' ')}
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <h3 className="mt-4 break-words text-lg font-semibold text-gray-900">
        {task.title}
      </h3>

      <p className="mt-2 line-clamp-3 break-words text-sm leading-6 text-gray-500">
        {task.description || 'No description provided.'}
      </p>

      <div className="mt-4 text-sm text-gray-500">
        Due date:{' '}

        <span className="font-medium text-gray-700">
          {task.dueDate?.slice(0, 10) || 'Not set'}
        </span>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`status-${task.id}`}
          className="text-xs font-medium text-gray-500"
        >
          Change status
        </label>

        <select
          id={`status-${task.id}`}
          value={task.status}
          disabled={disabled}
          onChange={(event) =>
            onStatusChange(
              task.id,
              event.target.value as TaskStatus,
            )
          }
          className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:opacity-50"
        >
          <option value={TaskStatus.PENDING}>
            Pending
          </option>

          <option value={TaskStatus.IN_PROGRESS}>
            In Progress
          </option>

          <option value={TaskStatus.COMPLETED}>
            Completed
          </option>
        </select>
      </div>

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-4">
          <button
            type="button"
            disabled={disabled}
            onClick={() => onView(task)}
            className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium hover:bg-gray-200 disabled:opacity-50"
          >
            View
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => onEdit(task)}
            className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 disabled:opacity-50"
          >
            Edit
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => onDelete(task)}
            className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100 disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}