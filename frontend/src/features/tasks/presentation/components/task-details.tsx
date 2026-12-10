'use client';

import type { Task } from '../../domain/task.entity';

interface TaskDetailsProps {
  task: Task;
  onClose: () => void;
}

export function TaskDetails({
  task,
  onClose,
}: TaskDetailsProps) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold">
          Task details
        </h2>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
        >
          Close
        </button>
      </div>

      <h3 className="mt-6 break-words text-2xl font-semibold">
        {task.title}
      </h3>

      <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">
        {task.description || 'No description provided.'}
      </p>

      <dl className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium uppercase text-gray-500">
            Status
          </dt>

          <dd className="mt-1 text-sm font-medium">
            {task.status.replaceAll('_', ' ')}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase text-gray-500">
            Priority
          </dt>

          <dd className="mt-1 text-sm font-medium">
            {task.priority}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase text-gray-500">
            Due date
          </dt>

          <dd className="mt-1 text-sm font-medium">
            {task.dueDate?.slice(0, 10) || 'Not set'}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase text-gray-500">
            Created at
          </dt>

          <dd className="mt-1 text-sm font-medium">
            {new Date(task.createdAt).toLocaleString()}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase text-gray-500">
            Last updated
          </dt>

          <dd className="mt-1 text-sm font-medium">
            {new Date(task.updatedAt).toLocaleString()}
          </dd>
        </div>
      </dl>
    </section>
  );
}