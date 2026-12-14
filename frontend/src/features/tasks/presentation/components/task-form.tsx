'use client';

import { useState, type FormEvent } from 'react';

import type { Task } from '../../domain/task.entity';
import type { CreateTaskInput } from '../../domain/task-repository.port';

import { TaskStatus } from '../../domain/task-status';
import { TaskPriority } from '../../domain/task-priority';

interface TaskFormProps {
  task?: Task;
  initialDueDate?: string;
  isSubmitting: boolean;
  onSubmit: (input: CreateTaskInput) => Promise<boolean>;
  onCancel: () => void;
}

function DropdownIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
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
  );
}

export function TaskForm({
  task,
  initialDueDate,
  isSubmitting,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const [title, setTitle] =
    useState(task?.title ?? '');

  const [description, setDescription] =
    useState(task?.description ?? '');

  const [status, setStatus] =
    useState(task?.status ?? TaskStatus.PENDING);

  const [priority, setPriority] =
    useState(task?.priority ?? TaskPriority.MEDIUM);

  const [dueDate, setDueDate] = useState(
    task?.dueDate?.slice(0, 10) ??
      initialDueDate ??
      '',
  );

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!title.trim() || isSubmitting) return;

    await onSubmit({
      title: title.trim(),
      description: description.trim() || null,
      status,
      priority,
      dueDate: dueDate || null,
    });
  }

  const labelClass =
    'mb-2 block text-sm font-medium text-[#344054]';

  const selectClass =
    'h-11 w-full min-w-0 cursor-pointer appearance-none rounded-xl border border-[#E5E7EB] bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#101828] outline-none transition hover:border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-50';

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <fieldset
        disabled={isSubmitting}
        className="space-y-5"
      >

        {/* Task title */}
        <div>
          <label
            htmlFor="task-title"
            className={labelClass}
          >
            Task title *
          </label>

          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
            placeholder="Enter task title"
            maxLength={150}
            required
            className="tf-input h-11"
          />

          <p className="mt-1.5 text-right text-xs text-[#98A2B3]">
            {title.length}/150
          </p>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="task-description"
            className={labelClass}
          >
            Description
          </label>

          <textarea
            id="task-description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            placeholder="Add more details..."
            maxLength={2000}
            rows={3}
            className="tf-input min-h-20 resize-y"
          />
        </div>

        {/* Status and priority */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* Status */}
          <div className="min-w-0">
            <label
              htmlFor="task-status"
              className={labelClass}
            >
              Status
            </label>

            <div className="relative">
              <select
                id="task-status"
                value={status}
                onChange={(event) =>
                  setStatus(
                    event.target.value as TaskStatus,
                  )
                }
                className={selectClass}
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

              <DropdownIcon />
            </div>
          </div>

          {/* Priority */}
          <div className="min-w-0">
            <label
              htmlFor="task-priority"
              className={labelClass}
            >
              Priority
            </label>

            <div className="relative">
              <select
                id="task-priority"
                value={priority}
                onChange={(event) =>
                  setPriority(
                    event.target.value as TaskPriority,
                  )
                }
                className={selectClass}
              >
                <option value={TaskPriority.LOW}>
                  Low
                </option>

                <option value={TaskPriority.MEDIUM}>
                  Medium
                </option>

                <option value={TaskPriority.HIGH}>
                  High
                </option>
              </select>

              <DropdownIcon />
            </div>
          </div>
        </div>

        {/* Due date */}
        <div>
          <label
            htmlFor="task-due-date"
            className={labelClass}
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
            className="tf-input h-11"
          />

          <p className="mt-2 text-xs text-[#667085]">
            Optional. Set a deadline for this task.
          </p>
        </div>
      </fieldset>

      {/* Form actions */}
      <div className="flex flex-wrap justify-end gap-2 border-t border-[#E5E7EB] pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="tf-button-secondary"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting || !title.trim()}
          className="tf-button"
        >
          {isSubmitting
            ? 'Saving...'
            : task
              ? 'Save changes'
              : 'Create task'}
        </button>
      </div>
    </form>
  );
}