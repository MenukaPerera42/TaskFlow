'use client';

import type { Task } from '../../domain/task.entity';
import { TaskStatus } from '../../domain/task-status';
import { TaskPriority } from '../../domain/task-priority';

interface TaskDetailsProps {
  task: Task;
  onClose: () => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}

const statusStyles = {
  [TaskStatus.PENDING]: 'bg-amber-50 text-amber-800',
  [TaskStatus.IN_PROGRESS]: 'bg-blue-50 text-blue-700',
  [TaskStatus.COMPLETED]: 'bg-emerald-50 text-emerald-700',
};

const priorityStyles = {
  [TaskPriority.LOW]: 'bg-gray-100 text-gray-600',
  [TaskPriority.MEDIUM]: 'bg-orange-50 text-orange-700',
  [TaskPriority.HIGH]: 'bg-red-50 text-red-700',
};

function formatDate(value: string) {
  return new Date(value).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function TaskDetails({
  task,
  onClose,
  onEdit,
  onDelete,
}: TaskDetailsProps) {
  const dueDate = task.dueDate
    ? new Date(`${task.dueDate.slice(0, 10)}T00:00:00`)
    : null;

  return (
    <div className="space-y-5">

      {/* Task heading */}
      <div className="flex items-start gap-4">
        <div className="flex h-[76px] w-[68px] shrink-0 flex-col items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <span className="text-xs font-medium uppercase">
            {dueDate
              ? dueDate.toLocaleDateString('en-US', {
                  month: 'short',
                })
              : 'Due'}
          </span>

          <span className="text-3xl font-semibold leading-9">
            {dueDate ? dueDate.getDate() : '—'}
          </span>

          <span className="text-[11px]">
            {dueDate
              ? dueDate.toLocaleDateString('en-US', {
                  weekday: 'short',
                })
              : 'Not set'}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="break-words text-xl font-semibold tracking-tight text-[#101828]">
            {task.title}
          </h3>

          <div className="mt-2 flex flex-wrap gap-2">
            <span
              className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[task.status]}`}
            >
              {task.status
                .replaceAll('_', ' ')
                .toLowerCase()}
            </span>

            <span
              className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize ${priorityStyles[task.priority]}`}
            >
              {task.priority.toLowerCase()} priority
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <section className="rounded-xl border border-[#E5E7EB] p-4">
        <h4 className="text-xs font-semibold text-[#667085]">
          Description
        </h4>

        <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#344054]">
          {task.description || 'No description provided.'}
        </p>
      </section>

      {/* Task metadata */}
      <dl className="grid grid-cols-1 gap-3 rounded-xl bg-[#F8FAFC] p-4 sm:grid-cols-2">

        <div className="sm:col-span-2">
          <dt className="text-xs font-medium text-[#667085]">
            Due date
          </dt>

          <dd className="mt-1 text-sm font-semibold">
            {dueDate
              ? dueDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })
              : 'No due date'}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-[#667085]">
            Created
          </dt>

          <dd className="mt-1 text-sm font-medium">
            {formatDate(task.createdAt)}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-[#667085]">
            Last updated
          </dt>

          <dd className="mt-1 text-sm font-medium">
            {formatDate(task.updatedAt)}
          </dd>
        </div>
      </dl>

      {/* Task actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4">
        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(task)}
            className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-100"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
            </svg>

            Delete
          </button>
        )}

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="tf-button-secondary"
          >
            Close
          </button>

          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(task)}
              className="tf-button"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m16 3 5 5L8 21H3v-5L16 3Z" />
                <path d="m13 6 5 5" />
              </svg>

              Edit task
            </button>
          )}
        </div>
      </div>
    </div>
  );
}