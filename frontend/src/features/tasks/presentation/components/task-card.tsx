'use client';

import type { Task } from '../../domain/task.entity';
import { TaskStatus } from '../../domain/task-status';
import { TaskPriority } from '../../domain/task-priority';

interface TaskCardProps {
  task: Task;
  disabled?: boolean;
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
    'bg-amber-50 text-amber-800',

  [TaskStatus.IN_PROGRESS]:
    'bg-blue-50 text-blue-700',

  [TaskStatus.COMPLETED]:
    'bg-emerald-50 text-emerald-700',
};

const priorityStyles = {
  [TaskPriority.LOW]:
    'bg-[#F3F4F6] text-[#4B5563]',

  [TaskPriority.MEDIUM]:
    'bg-[#FEF3C7] text-[#92400E]',

  [TaskPriority.HIGH]:
    'bg-[#FEE2E2] text-[#B91C1C]',
};

export function TaskCard({
  task,
  disabled = false,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskCardProps) {
  const dueDate = task.dueDate
    ? new Date(
        `${task.dueDate.slice(0, 10)}T00:00:00`,
      )
    : null;

  return (
    <article
      onClick={() => {
        if (!disabled) onView(task);
      }}
      className={`relative flex min-h-[112px] items-stretch gap-3.5 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 transition ${
        disabled
          ? 'opacity-70'
          : 'cursor-pointer hover:border-blue-200'
      }`}
    >
      {/* Due date */}
      <div className="flex w-12 shrink-0 flex-col items-center justify-center border-r border-[#E5E7EB] pr-3 sm:w-14">
        <span className="text-[11px] font-medium uppercase leading-4 text-[#667085]">
          {dueDate
            ? dueDate.toLocaleDateString('en-US', {
                month: 'short',
              })
            : 'Due'}
        </span>

        <span className="my-0.5 text-[26px] font-semibold leading-8 tracking-tight tabular-nums text-[#344054]">
          {dueDate
            ? String(dueDate.getDate()).padStart(2, '0')
            : '—'}
        </span>

        <span className="text-[11px] leading-4 text-[#667085]">
          {dueDate
            ? dueDate.toLocaleDateString('en-US', {
                weekday: 'short',
              })
            : 'Not set'}
        </span>
      </div>

      {/* Task information */}
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="min-w-0">

          {/* Title and priority */}
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              disabled={disabled}
              onClick={(event) => {
                event.stopPropagation();
                onView(task);
              }}
              className="min-w-0 flex-1 break-words text-left text-base font-semibold leading-5 tracking-tight text-[#101828] hover:text-blue-600"
            >
              {task.title}
            </button>

            <span
              className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold capitalize ${priorityStyles[task.priority]}`}
            >
              {task.priority.toLowerCase()}
            </span>
          </div>

          {/* Description - maximum two lines */}
          {task.description && (
            <p className="mt-1.5 line-clamp-2 whitespace-normal break-words text-sm leading-5 text-[#667085]">
              {task.description}
            </p>
          )}
        </div>

        {/* Status and actions */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">

          {/* Status dropdown */}
          <div
            className="relative"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <select
              aria-label={`Change status of ${task.title}`}
              value={task.status}
              disabled={disabled}
              onChange={(event) =>
                onStatusChange(
                  task.id,
                  event.target.value as TaskStatus,
                )
              }
              className={`h-8 cursor-pointer appearance-none rounded-md border border-transparent pl-3 pr-8 text-sm font-medium outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed ${statusStyles[task.status]}`}
            >
              <option value={TaskStatus.PENDING}>
                Pending
              </option>

              <option value={TaskStatus.IN_PROGRESS}>
                In progress
              </option>

              <option value={TaskStatus.COMPLETED}>
                Completed
              </option>
            </select>

            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                d="m6 9 6 6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Edit and delete actions */}
          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              disabled={disabled}
              onClick={(event) => {
                event.stopPropagation();
                onEdit(task);
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-[#475467] transition hover:bg-blue-50 hover:text-blue-600 disabled:opacity-50"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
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

              Edit
            </button>

            <button
              type="button"
              disabled={disabled}
              onClick={(event) => {
                event.stopPropagation();
                onDelete(task);
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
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
          </div>
        </div>
      </div>
    </article>
  );
}