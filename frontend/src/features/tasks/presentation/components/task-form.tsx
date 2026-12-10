'use client';

import { useState, type FormEvent } from 'react';

import type { Task } from '../../domain/task.entity';
import type { CreateTaskInput } from '../../domain/task-repository.port';

import { TaskStatus } from '../../domain/task-status';
import { TaskPriority } from '../../domain/task-priority';

interface TaskFormProps {
  task?: Task;
  isSubmitting: boolean;
  onSubmit: (input: CreateTaskInput) => Promise<boolean>;
  onCancel: () => void;
}

export function TaskForm({
  task,
  isSubmitting,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(
    task?.description ?? '',
  );

  const [status, setStatus] = useState(
    task?.status ?? TaskStatus.PENDING,
  );

  const [priority, setPriority] = useState(
    task?.priority ?? TaskPriority.MEDIUM,
  );

  const [dueDate, setDueDate] = useState(
    task?.dueDate?.slice(0, 10) ?? '',
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || isSubmitting) {
      return;
    }

    await onSubmit({
      title: title.trim(),
      description: description.trim() || null,
      status,
      priority,
      dueDate: dueDate || null,
    });
  }

  const inputClass =
    'mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900">
        {task ? 'Edit task' : 'Create task'}
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        {task
          ? 'Update your task information.'
          : 'Add a new task to your workspace.'}
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-5"
      >
        <fieldset
          disabled={isSubmitting}
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="task-title"
              className="text-sm font-medium"
            >
              Title *
            </label>

            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={150}
              required
              placeholder="Enter task title"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="task-description"
              className="text-sm font-medium"
            >
              Description
            </label>

            <textarea
              id="task-description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              maxLength={2000}
              rows={4}
              placeholder="Add task details"
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="task-status"
                className="text-sm font-medium"
              >
                Status
              </label>

              <select
                id="task-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as TaskStatus)
                }
                className={inputClass}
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

            <div>
              <label
                htmlFor="task-priority"
                className="text-sm font-medium"
              >
                Priority
              </label>

              <select
                id="task-priority"
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value as TaskPriority)
                }
                className={inputClass}
              >
                <option value={TaskPriority.LOW}>Low</option>

                <option value={TaskPriority.MEDIUM}>
                  Medium
                </option>

                <option value={TaskPriority.HIGH}>High</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="task-due-date"
              className="text-sm font-medium"
            >
              Due date
            </label>

            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              onChange={(event) =>
                setDueDate(event.target.value)
              }
              className={inputClass}
            />
          </div>
        </fieldset>

        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting || !title.trim()}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isSubmitting
              ? 'Saving...'
              : task
                ? 'Save changes'
                : 'Create task'}
          </button>
        </div>
      </form>
    </section>
  );
}