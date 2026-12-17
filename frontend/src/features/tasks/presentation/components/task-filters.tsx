'use client';

import { TaskStatus } from '../../domain/task-status';
import { TaskPriority } from '../../domain/task-priority';

export interface TaskFilterValues {
  search: string;
  status: TaskStatus | 'ALL';
  priority: TaskPriority | 'ALL';
  date: string;
}

interface TaskFiltersProps {
  filters: TaskFilterValues;
  onChange: (filters: TaskFilterValues) => void;
  onReset: () => void;
}

export function TaskFilters({
  filters,
  onChange,
  onReset,
}: TaskFiltersProps) {
  const hasFilters =
    filters.search !== '' ||
    filters.status !== 'ALL' ||
    filters.priority !== 'ALL' ||
    filters.date !== '';

  const selectClass =
    'h-10 min-w-0 cursor-pointer rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm font-medium text-[#344054] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="relative min-w-[160px] flex-[2]">
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="6" />
          <path d="m15 15 6 6" />
        </svg>

        <input
          type="search"
          aria-label="Search tasks"
          value={filters.search}
          placeholder="Search tasks..."
          onChange={(event) =>
            onChange({
              ...filters,
              search: event.target.value,
            })
          }
          className="h-10 w-full rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="relative min-w-[150px]">
        {!filters.date && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-[#667085]">All dates</span>}
        <input
        type="date"
        aria-label="Filter by due date"
        value={filters.date}
        onChange={(event) => onChange({ ...filters, date: event.target.value })}
        className={`${selectClass} w-full ${!filters.date ? 'text-transparent' : ''}`}
      />
      </div>

      <select
        aria-label="Filter by status"
        value={filters.status}
        onChange={(event) =>
          onChange({
            ...filters,
            status: event.target.value as
              | TaskStatus
              | 'ALL',
          })
        }
        className={selectClass}
      >
        <option value="ALL">Status: All</option>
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

      <select
        aria-label="Filter by priority"
        value={filters.priority}
        onChange={(event) =>
          onChange({
            ...filters,
            priority: event.target.value as
              | TaskPriority
              | 'ALL',
          })
        }
        className={selectClass}
      >
        <option value="ALL">Priority: All</option>
        <option value={TaskPriority.LOW}>Low</option>
        <option value={TaskPriority.MEDIUM}>
          Medium
        </option>
        <option value={TaskPriority.HIGH}>High</option>
      </select>

      {hasFilters && (
        <button
          type="button"
          onClick={onReset}
          className="h-10 rounded-lg px-3 text-sm font-medium text-blue-600 hover:bg-blue-50"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
