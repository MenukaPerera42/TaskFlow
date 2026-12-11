'use client';

import { TaskStatus } from '../../domain/task-status';
import { TaskPriority } from '../../domain/task-priority';

export interface TaskFilterValues {
  search: string;
  status: TaskStatus | 'ALL';
  priority: TaskPriority | 'ALL';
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
  const inputClass =
    'mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="task-search"
            className="text-sm font-medium text-gray-700"
          >
            Search tasks
          </label>

          <input
            id="task-search"
            type="search"
            value={filters.search}
            placeholder="Search by title or description"
            onChange={(event) =>
              onChange({
                ...filters,
                search: event.target.value,
              })
            }
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="filter-status"
            className="text-sm font-medium text-gray-700"
          >
            Status
          </label>

          <select
            id="filter-status"
            value={filters.status}
            onChange={(event) =>
              onChange({
                ...filters,
                status: event.target.value as
                  | TaskStatus
                  | 'ALL',
              })
            }
            className={inputClass}
          >
            <option value="ALL">All statuses</option>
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

        <div>
          <label
            htmlFor="filter-priority"
            className="text-sm font-medium text-gray-700"
          >
            Priority
          </label>

          <select
            id="filter-priority"
            value={filters.priority}
            onChange={(event) =>
              onChange({
                ...filters,
                priority: event.target.value as
                  | TaskPriority
                  | 'ALL',
              })
            }
            className={inputClass}
          >
            <option value="ALL">All priorities</option>
            <option value={TaskPriority.LOW}>Low</option>
            <option value={TaskPriority.MEDIUM}>
              Medium
            </option>
            <option value={TaskPriority.HIGH}>High</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="button"
            onClick={onReset}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Clear filters
          </button>
        </div>
      </div>
    </section>
  );
}