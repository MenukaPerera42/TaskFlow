'use client';

import type { Task } from '../../domain/task.entity';
import { TaskStatus } from '../../domain/task-status';
import { TaskPriority } from '../../domain/task-priority';

import { TaskCard } from './task-card';

interface TaskTableProps {
  tasks: Task[];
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
    'bg-blue-50 text-blue-800',

  [TaskStatus.COMPLETED]:
    'bg-green-50 text-green-800',
};

const priorityStyles = {
  [TaskPriority.LOW]:
    'bg-neutral-100 text-neutral-600',

  [TaskPriority.MEDIUM]:
    'bg-amber-50 text-amber-800',

  [TaskPriority.HIGH]:
    'bg-red-50 text-red-700',
};

export function TaskTable({
  tasks,
  disabled = false,
  onView,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskTableProps) {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[700px] table-fixed text-left text-sm">
          <thead className="border-y border-neutral-100 bg-[#F8F9FA] text-xs text-neutral-500">
            <tr>
              <th className="w-[30%] px-5 py-3 font-medium">
                Task name
              </th>

              <th className="w-[20%] px-4 py-3 font-medium">
                Status
              </th>

              <th className="w-[14%] px-4 py-3 font-medium">
                Priority
              </th>

              <th className="w-[16%] px-4 py-3 font-medium">
                Due date
              </th>

              <th className="w-[20%] px-5 py-3 text-right font-medium">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-neutral-100">
            {tasks.map((task) => (
              <tr
                key={task.id}
                className="transition hover:bg-neutral-50/70"
              >
                <td className="px-5 py-4">
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => onView(task)}
                    className="block max-w-full truncate text-left font-medium hover:underline"
                  >
                    {task.title}
                  </button>

                  <p className="mt-1 truncate text-xs text-neutral-500">
                    {task.description ||
                      'No description'}
                  </p>
                </td>

                <td className="px-4 py-4">
                  <select
                    aria-label={`Status of ${task.title}`}
                    value={task.status}
                    disabled={disabled}
                    onChange={(event) =>
                      onStatusChange(
                        task.id,
                        event.target.value as TaskStatus,
                      )
                    }
                    className={`max-w-full rounded-lg border-0 px-2.5 py-2 text-xs font-medium disabled:opacity-50 ${statusStyles[task.status]}`}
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
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${priorityStyles[task.priority]}`}
                  >
                    {task.priority.toLowerCase()}
                  </span>
                </td>

                <td className="px-4 py-4 text-xs text-neutral-600">
                  {task.dueDate?.slice(0, 10) ||
                    'Not set'}
                </td>

                <td className="px-5 py-4">
                  <div className="flex flex-wrap justify-end gap-2">
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onView(task)}
                      className="rounded-lg px-2 py-2 text-xs font-medium text-neutral-600 hover:bg-neutral-100 disabled:opacity-50"
                    >
                      View
                    </button>

                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onEdit(task)}
                      className="rounded-lg px-2 py-2 text-xs font-medium text-[#203C30] hover:bg-[#EAF2E5] disabled:opacity-50"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onDelete(task)}
                      className="rounded-lg px-2 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 p-4 md:hidden">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            disabled={disabled}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </>
  );
}