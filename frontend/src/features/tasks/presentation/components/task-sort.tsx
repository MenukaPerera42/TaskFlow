'use client';

import type { TaskSort } from '../../application/utils/sort-tasks';

interface TaskSortProps {
  value: TaskSort;
  onChange: (value: TaskSort) => void;
}

export function TaskSortDropdown({
  value,
  onChange,
}: TaskSortProps) {
  return (
    <div className="relative min-w-0">
      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4" />
      </svg>

      <select
        aria-label="Sort tasks"
        value={value}
        onChange={(event) =>
          onChange(event.target.value as TaskSort)
        }
        className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-[#E5E7EB] bg-white pl-9 pr-9 text-sm text-[#344054] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-auto"
      >
        <option value="DUE_DATE_ASC">
          Due date: Earliest
        </option>

        <option value="DUE_DATE_DESC">
          Due date: Latest
        </option>

        <option value="CREATED_DESC">
          Recently created
        </option>

        <option value="CREATED_ASC">
          Oldest created
        </option>

        <option value="PRIORITY_DESC">
          Highest priority
        </option>

        <option value="TITLE_ASC">
          Title: A–Z
        </option>
      </select>

      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}