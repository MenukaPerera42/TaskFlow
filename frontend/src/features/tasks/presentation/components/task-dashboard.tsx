'use client';

import { useState } from 'react';

import type { Task } from '../../domain/task.entity';
import type { CreateTaskInput } from '../../domain/task-repository.port';

import { TaskStatus } from '../../domain/task-status';
import { filterTasks } from '../../application/utils/filter-tasks';

import { useTasks } from '../hooks/use-tasks';

import { TaskForm } from './task-form';
import { TaskCard } from './task-card';
import { TaskDetails } from './task-details';

import {
  TaskFilters,
  type TaskFilterValues,
} from './task-filters';

const defaultFilters: TaskFilterValues = {
  search: '',
  status: 'ALL',
  priority: 'ALL',
};

export function TaskDashboard() {
  const {
    tasks,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    fetchTasks,
    createTask,
    getTask,
    updateTask,
    deleteTask,
    clearMessages,
  } = useTasks();

  const [filters, setFilters] =
    useState<TaskFilterValues>(defaultFilters);

  const [showForm, setShowForm] = useState(false);

  const [editingTask, setEditingTask] =
    useState<Task | null>(null);

  const [selectedTask, setSelectedTask] =
    useState<Task | null>(null);

  const [deletingTask, setDeletingTask] =
    useState<Task | null>(null);

  const [isViewing, setIsViewing] = useState(false);

  const busy = isLoading || isSubmitting || isViewing;

  const filteredTasks = filterTasks(tasks, filters);

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === TaskStatus.PENDING,
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === TaskStatus.IN_PROGRESS,
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === TaskStatus.COMPLETED,
  ).length;

  function closePanels() {
    setShowForm(false);
    setEditingTask(null);
    setSelectedTask(null);
    setDeletingTask(null);
  }

  function handleCreate() {
    clearMessages();
    closePanels();
    setShowForm(true);
  }

  function handleEdit(task: Task) {
    clearMessages();
    closePanels();
    setEditingTask(task);
    setShowForm(true);
  }

  async function handleView(task: Task) {
    clearMessages();
    closePanels();
    setIsViewing(true);

    try {
      const result = await getTask(task.id);

      if (result) {
        setSelectedTask(result);
      }
    } finally {
      setIsViewing(false);
    }
  }

  function handleDelete(task: Task) {
    clearMessages();
    closePanels();
    setDeletingTask(task);
  }

  async function handleFormSubmit(
    input: CreateTaskInput,
  ): Promise<boolean> {
    const success = editingTask
      ? await updateTask(editingTask.id, input)
      : await createTask(input);

    if (success) {
      closePanels();
    }

    return success;
  }

  async function handleConfirmDelete() {
    if (!deletingTask || busy) {
      return;
    }

    const success = await deleteTask(deletingTask.id);

    if (success) {
      closePanels();
    }
  }

  async function handleStatusChange(
    id: string,
    status: TaskStatus,
  ) {
    clearMessages();
    closePanels();

    await updateTask(id, { status });
  }

  const statistics = [
    {
      label: 'Total tasks',
      value: totalTasks,
      color: 'text-gray-900',
    },
    {
      label: 'Pending',
      value: pendingTasks,
      color: 'text-amber-600',
    },
    {
      label: 'In progress',
      value: inProgressTasks,
      color: 'text-blue-600',
    },
    {
      label: 'Completed',
      value: completedTasks,
      color: 'text-green-600',
    },
  ];

  return (
    <div className="mt-8 space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statistics.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">
              {item.label}
            </p>

            <p
              className={`mt-3 text-3xl font-semibold ${item.color}`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Your tasks
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Organize, manage and track your daily work.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              closePanels();
              clearMessages();
              void fetchTasks();
            }}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium hover:bg-gray-100 disabled:opacity-50"
          >
            Refresh
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={handleCreate}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            + New task
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          {successMessage}
        </div>
      )}

      {showForm && (
        <TaskForm
          key={editingTask?.id ?? 'new-task'}
          task={editingTask ?? undefined}
          isSubmitting={isSubmitting}
          onSubmit={handleFormSubmit}
          onCancel={closePanels}
        />
      )}

      {selectedTask && (
        <TaskDetails
          task={selectedTask}
          onClose={closePanels}
        />
      )}

      {deletingTask && (
        <section className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">
            Delete task?
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Are you sure you want to delete
            &quot;{deletingTask.title}&quot;?
            This action cannot be undone.
          </p>

          <div className="mt-5 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={closePanels}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => void handleConfirmDelete()}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Deleting...' : 'Delete task'}
            </button>
          </div>
        </section>
      )}

      {isViewing && (
        <p role="status" className="text-sm text-gray-500">
          Loading task details...
        </p>
      )}

      {!isLoading && tasks.length > 0 && (
        <TaskFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(defaultFilters)}
        />
      )}

      {isLoading ? (
        <div
          role="status"
          className="rounded-2xl border border-gray-200 bg-white p-12 text-center text-sm text-gray-500"
        >
          Loading your tasks...
        </div>
      ) : tasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <h3 className="text-lg font-semibold text-gray-900">
            {error ? 'Unable to display tasks' : 'No tasks yet'}
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            {error
              ? 'Try refreshing your task list.'
              : 'Create your first task to get started.'}
          </p>

          <button
            type="button"
            disabled={busy}
            onClick={
              error
                ? () => void fetchTasks()
                : handleCreate
            }
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {error ? 'Retry' : 'Create a task'}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            Showing {filteredTasks.length} of {totalTasks} tasks
          </p>

          {filteredTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
              <h3 className="text-lg font-semibold text-gray-900">
                No matching tasks
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or filter options.
              </p>

              <button
                type="button"
                onClick={() => setFilters(defaultFilters)}
                className="mt-5 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  disabled={
                    busy || showForm || !!deletingTask
                  }
                  onView={(task) => void handleView(task)}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onStatusChange={(id, status) =>
                    void handleStatusChange(id, status)
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}