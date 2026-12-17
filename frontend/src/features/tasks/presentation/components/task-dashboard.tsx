'use client';

import { useEffect, useMemo, useState } from 'react';

import type { Task } from '../../domain/task.entity';
import type { CreateTaskInput } from '../../domain/task-repository.port';

import { TaskStatus } from '../../domain/task-status';
import { filterTasks } from '../../application/utils/filter-tasks';

import {
  sortTasks,
  type TaskSort,
} from '../../application/utils/sort-tasks';

import { useTasks } from '../hooks/use-tasks';
import { TaskCalendar, toDateKey } from './task-calendar';
import { TaskModal } from './task-modal';
import { TaskForm } from './task-form';
import { TaskDetails } from './task-details';
import { TaskCard } from './task-card';
import { TaskSortDropdown } from './task-sort';

import {
  TaskFilters,
  type TaskFilterValues,
} from './task-filters';

const defaultFilters: TaskFilterValues = {
  search: '',
  status: 'ALL',
  priority: 'ALL',
  date: '',
};

type ActiveModal =
  | { type: 'create'; dueDate?: string }
  | { type: 'edit'; task: Task }
  | { type: 'view'; task: Task }
  | { type: 'delete'; task: Task }
  | { type: 'permanent'; task: Task }
  | null;

export function TaskDashboard() {
  const {
    tasks,
    trash,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    restoreTask,
    permanentlyDeleteTask,
    clearMessages,
  } = useTasks();

  const [tab, setTab] = useState<'active' | 'completed' | 'trash'>('active');

  const [filters, setFilters] =
    useState<TaskFilterValues>(defaultFilters);

  // Default sorting: earliest due date first.
  const [sortBy, setSortBy] =
    useState<TaskSort>('DUE_DATE_ASC');

  const [selectedDate, setSelectedDate] =
    useState(() => toDateKey(new Date()));

  const [activeModal, setActiveModal] =
    useState<ActiveModal>(null);

  const [dismissedMessage, setDismissedMessage] =
    useState<string | null>(null);

  const busy = isLoading || isSubmitting;

  const notification = error || successMessage;

  const notificationKey = notification
    ? `${error ? 'error' : 'success'}:${notification}`
    : null;

  // Automatically hide task notifications after 10 seconds.
  useEffect(() => {
    if (!notificationKey || activeModal) return;

    const timeout = window.setTimeout(() => {
      setDismissedMessage(notificationKey);
    }, 10000);

    return () => window.clearTimeout(timeout);
  }, [notificationKey, activeModal]);

  const showNotification =
    notification &&
    !activeModal &&
    dismissedMessage !== notificationKey;

  // Apply filters before sorting.
  const tabTasks = useMemo(() =>
    tab === 'trash' ? trash : tasks.filter((task) =>
      tab === 'completed'
        ? task.status === TaskStatus.COMPLETED
        : task.status !== TaskStatus.COMPLETED,
    ), [tab, tasks, trash]);

  const filteredTasks = useMemo(() =>
    sortTasks(filterTasks(tabTasks, filters), sortBy),
    [tabTasks, filters, sortBy]);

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

  const completionRate =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  const today = toDateKey(new Date());

  const scheduledTasks = sortTasks(
    tasks.filter(
      (task) =>
        task.dueDate?.slice(0, 10) === selectedDate,
    ),
    'PRIORITY_DESC',
  );

  const overdueTasks = tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate.slice(0, 10) < today &&
      task.status !== TaskStatus.COMPLETED,
  ).length;

  const selectedDateLabel = new Date(
    `${selectedDate}T00:00:00`,
  ).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  function resetMessages() {
    clearMessages();
    setDismissedMessage(null);
  }

  function closeModal() {
    if (isSubmitting) return;

    setActiveModal(null);
    resetMessages();
  }

  function handleCreate(dueDate?: string) {
    if (busy) return;

    resetMessages();
    setActiveModal({ type: 'create', dueDate });
  }

  function handleEdit(task: Task) {
    if (busy) return;

    resetMessages();
    setActiveModal({ type: 'edit', task });
  }

  function handleView(task: Task) {
    if (busy) return;

    resetMessages();

    // Open instantly using the loaded task data.
    setActiveModal({ type: 'view', task });
  }

  function handleDelete(task: Task) {
    if (busy) return;

    resetMessages();
    setActiveModal({ type: 'delete', task });
  }

  async function handleFormSubmit(
    input: CreateTaskInput,
  ): Promise<boolean> {
    if (busy) return false;

    if (
      activeModal?.type !== 'create' &&
      activeModal?.type !== 'edit'
    ) {
      return false;
    }

    resetMessages();

    const success =
      activeModal.type === 'edit'
        ? await updateTask(activeModal.task.id, input)
        : await createTask(input);

    if (success) {
      if (activeModal.type === 'create') {
        setFilters(defaultFilters);
      }

      setActiveModal(null);
    }

    return success;
  }

  async function handleConfirmDelete() {
    if (
      (activeModal?.type !== 'delete' && activeModal?.type !== 'permanent') ||
      busy
    ) {
      return;
    }

    resetMessages();

    const success = activeModal.type === 'permanent' ? await permanentlyDeleteTask(activeModal.task.id) : await deleteTask(activeModal.task.id);

    if (success) {
      setActiveModal(null);
    }
  }

  async function handleStatusChange(
    id: string,
    status: TaskStatus,
  ) {
    if (busy) return;

    resetMessages();
    await updateTask(id, { status });
  }

  function refreshTasks() {
    resetMessages();
    void fetchTasks();
  }

  const statistics = [
    {
      label: 'All tasks',
      count: totalTasks,
      status: 'ALL' as const,
      dot: 'bg-gray-500',
    },
    {
      label: 'Pending',
      count: pendingTasks,
      status: TaskStatus.PENDING,
      dot: 'bg-amber-500',
    },
    {
      label: 'In progress',
      count: inProgressTasks,
      status: TaskStatus.IN_PROGRESS,
      dot: 'bg-blue-500',
    },
  ];

  return (
    <div className="tf-dashboard-content">

      {/* Workspace heading */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            My workspace
          </h1>

          <p className="mt-0.5 text-xs text-[#667085]">
            A little progress every day.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={refreshTasks}
            className="tf-button-secondary"
          >
            Refresh
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => handleCreate()}
            className="tf-button"
          >
            + New task
          </button>
        </div>
      </div>

      {/* Status navigation */}
      <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-3">
        {statistics.map((item) => (
          <button
            key={item.label}
            type="button"
            disabled={busy}
            aria-pressed={tab === 'active' && filters.status === item.status}
            onClick={() =>
              (setTab('active'), setFilters({
                ...defaultFilters,
                status: item.status,
              }))
            }
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium sm:text-sm ${
              tab === 'active' && filters.status === item.status
                ? 'bg-blue-50 text-blue-700'
                : 'text-[#667085] hover:bg-white'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`}
            />

            {item.label}

            <span className="ml-auto font-semibold tabular-nums">
              {isLoading ? '—' : item.count}
            </span>
          </button>
        ))}
      </div>

      {/* Main workspace */}
      <div className="tf-dashboard-grid">

        {/* Left workspace */}
        <aside className="tf-calendar-column">

          <TaskCalendar
            tasks={tasks}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />

          {/* Combined schedule and progress panel */}
          <section className="tf-panel tf-schedule-panel p-4">

            {/* Schedule heading */}
            <div className="flex shrink-0 items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold">
                  {selectedDate === today
                    ? 'Due today'
                    : 'Scheduled tasks'}
                </h2>

                <p className="mt-1 text-xs text-[#667085]">
                  {selectedDateLabel}
                </p>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={() => handleCreate(selectedDate)}
                className="shrink-0 rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-600 hover:bg-blue-100 disabled:opacity-50"
              >
                + Add task
              </button>
            </div>

            {/* Independently scrollable scheduled tasks */}
            <div className="tf-schedule-scroll mt-3 space-y-1.5 pr-1">
              {isLoading ? (
                <p
                  role="status"
                  className="py-3 text-center text-xs text-[#667085]"
                >
                  Loading tasks...
                </p>
              ) : error && tasks.length === 0 ? (
                <p className="py-3 text-center text-xs text-red-600">
                  Unable to load scheduled tasks.
                </p>
              ) : scheduledTasks.length === 0 ? (
                <div className="rounded-lg bg-[#F8FAFC] p-3 text-center">
                  <p className="text-sm font-medium">
                    Nothing scheduled
                  </p>

                  <p className="mt-1 text-xs text-[#667085]">
                    No tasks are due on this date.
                  </p>
                </div>
              ) : (
                scheduledTasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    disabled={busy}
                    onClick={() => handleView(task)}
                    className="flex w-full items-center gap-2.5 rounded-lg bg-[#F8FAFC] px-3 py-2 text-left hover:bg-blue-50 disabled:opacity-50"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        task.status === TaskStatus.COMPLETED
                          ? 'bg-emerald-500'
                          : task.status === TaskStatus.IN_PROGRESS
                            ? 'bg-blue-500'
                            : 'bg-amber-500'
                      }`}
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {task.title}
                      </p>

                      <p className="mt-0.5 text-xs capitalize text-[#667085]">
                        {task.status
                          .replaceAll('_', ' ')
                          .toLowerCase()}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="text-gray-400"
                    >
                      ›
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Fixed progress section */}
            <div className="mt-3 shrink-0 border-t border-gray-200 pt-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">
                  Overall progress
                </h2>

                <span className="text-sm font-semibold text-blue-600">
                  {isLoading ? '—' : `${completionRate}%`}
                </span>
              </div>

              <div
                role="progressbar"
                aria-label="Task completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={
                  isLoading ? undefined : completionRate
                }
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-blue-50"
              >
                <div
                  className="h-full rounded-full bg-[#155DFB] transition-all"
                  style={{
                    width: `${completionRate}%`,
                  }}
                />
              </div>

              <p className="mt-2 text-xs text-[#667085]">
                {completedTasks} of {totalTasks} tasks completed
              </p>
            </div>
          </section>
        </aside>

        {/* Right task workspace */}
        <section className="tf-panel tf-task-column p-4 sm:p-5">

          {/* Fixed heading, filters and sorting */}
          <div className="shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  {tab === 'active' ? 'My tasks' : tab === 'completed' ? 'Completed tasks' : 'Trash'}
                </h2>

                <p className="mt-1 text-xs text-[#667085]">
                  Focus on what matters.
                </p>
              </div>

              <span className="text-xs text-[#667085]">
                {isLoading
                  ? 'Loading...'
                  : `${filteredTasks.length} of ${tabTasks.length} tasks`}
              </span>
            </div>

            <div className="tf-list-tabs mt-3" role="tablist" aria-label="Task lists">
        {(['active', 'completed', 'trash'] as const).map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={tab === item}
            onClick={() => { setTab(item); setFilters(defaultFilters); }}
            className="tf-list-tab flex items-center justify-between gap-2 text-sm font-medium text-[#667085] hover:bg-blue-50"
          >
            <span className="truncate">{item === 'active' ? 'Active' : item === 'completed' ? 'Completed' : 'Trash'}</span>
            <span className="tabular-nums">{item === 'active' ? totalTasks - completedTasks : item === 'completed' ? completedTasks : trash.length}</span>
          </button>
        ))}
            </div>

            {/* Search, filters and sorting */}
            {!isLoading && tabTasks.length > 0 && (
              <div className="mt-3 flex flex-col gap-2 xl:flex-row xl:items-start">

                {/* Search and filters */}
                <div className="min-w-0 flex-1">
                  <TaskFilters
                    filters={filters}
                    onChange={setFilters}
                    onReset={() =>
                      setFilters(defaultFilters)
                    }
                  />
                </div>

                {/* Sort dropdown */}
                <div className="shrink-0">
                  <TaskSortDropdown
                    value={sortBy}
                    onChange={setSortBy}
                  />
                </div>

              </div>
            )}
          </div>

          {/* Scrollable task content */}
          <div className="tf-task-scroll mt-3 space-y-3">

            {/* Temporary success or error message */}
            {showNotification && (
              <div
                role={error ? 'alert' : 'status'}
                className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs ${
                  error
                    ? 'bg-red-50 text-red-700'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="font-bold"
                  >
                    {error ? '!' : '✓'}
                  </span>

                  <span className="break-words">
                    {notification}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Dismiss notification"
                  onClick={() =>
                    setDismissedMessage(notificationKey)
                  }
                  className="shrink-0 px-1 text-lg leading-none"
                >
                  ×
                </button>
              </div>
            )}

            {/* Persistent overdue reminder */}
            {overdueTasks > 0 && (
              <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                {overdueTasks} overdue{' '}
                {overdueTasks === 1
                  ? 'task needs'
                  : 'tasks need'}{' '}
                your attention.
              </p>
            )}

            {/* Loading state */}
            {isLoading ? (
              <div role="status" className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="animate-pulse rounded-xl border border-gray-100 p-5"
                  >
                    <div className="h-4 w-2/3 rounded bg-gray-100" />

                    <div className="mt-3 h-3 w-1/2 rounded bg-gray-100" />

                    <div className="mt-4 h-3 w-1/4 rounded bg-gray-100" />
                  </div>
                ))}

                <p className="sr-only">
                  Loading tasks...
                </p>
              </div>
            ) : tabTasks.length === 0 ? (

              /* Empty state */
              <div className="rounded-xl border border-dashed border-gray-200 bg-[#F8FAFC] p-8 text-center">
                <h3 className="font-semibold">
                  {error
                    ? 'Unable to load tasks'
                    : tab === 'trash' ? 'Trash is empty' : tab === 'completed' ? 'No completed tasks' : 'No tasks yet'}
                </h3>

                <p className="mt-2 text-sm text-[#667085]">
                  {error
                    ? 'Try refreshing your task list.'
                    : tab === 'trash' ? 'Deleted tasks appear here.' : tab === 'completed' ? 'Completed tasks appear here.' : 'Create your first task to get started.'}
                </p>

                {(tab === 'active' || error) && <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    if (error) {
                      refreshTasks();
                    } else {
                      handleCreate();
                    }
                  }}
                  className="tf-button mt-4"
                >
                  {error ? 'Try again' : '+ New task'}
                </button>}
              </div>
            ) : filteredTasks.length === 0 ? (

              /* No matching tasks */
              <div className="rounded-xl bg-[#F8FAFC] p-8 text-center">
                <h3 className="font-semibold">
                  No matching tasks
                </h3>

                <p className="mt-2 text-sm text-[#667085]">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={() => setFilters(defaultFilters)}
                  className="tf-button-secondary mt-4"
                >
                  Clear filters
                </button>
              </div>
            ) : (

              /* Filtered and sorted task cards */
              filteredTasks.map((task) => tab === 'trash' ? (
                <div key={task.id} className="rounded-xl border border-gray-200 bg-white p-4"><p className="font-semibold">{task.title}</p><p className="mt-1 text-xs text-[#667085]">Deleted {task.deletedAt ? new Date(task.deletedAt).toLocaleDateString() : 'recently'}</p><div className="mt-3 flex gap-2"><button type="button" disabled={busy} onClick={() => void restoreTask(task.id)} className="tf-button-secondary">Restore</button><button type="button" disabled={busy} onClick={() => setActiveModal({ type: 'permanent', task })} className="rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50">Delete permanently</button></div></div>
              ) : (
                <TaskCard
                  key={task.id}
                  task={task}
                  disabled={busy}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onStatusChange={(id, status) =>
                    void handleStatusChange(id, status)
                  }
                />
              ))
            )}
          </div>
        </section>
      </div>

      {/* Create / Edit popup */}
      {(activeModal?.type === 'create' ||
        activeModal?.type === 'edit') && (
        <TaskModal
          key={activeModal.type}
          title={
            activeModal.type === 'edit'
              ? 'Edit task'
              : 'Create a task'
          }
          description={
            activeModal.type === 'edit'
              ? 'Update your task information.'
              : 'Add a new task to your workspace.'
          }
          busy={isSubmitting}
          onClose={closeModal}
        >
          {error && (
            <p role="alert" className="auth-error mb-4">
              {error}
            </p>
          )}

          <TaskForm
            key={
              activeModal.type === 'edit'
                ? activeModal.task.id
                : 'new-task'
            }
            task={
              activeModal.type === 'edit'
                ? activeModal.task
                : undefined
            }
            initialDueDate={
              activeModal.type === 'create'
                ? activeModal.dueDate
                : undefined
            }
            isSubmitting={isSubmitting}
            onSubmit={handleFormSubmit}
            onCancel={closeModal}
          />
        </TaskModal>
      )}

      {/* Instant task details */}
      {activeModal?.type === 'view' && (
        <TaskModal
          key="view-task"
          title="Task details"
          description="View and manage your task."
          onClose={closeModal}
        >
          <TaskDetails
            task={activeModal.task}
            onClose={closeModal}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </TaskModal>
      )}

      {/* Delete confirmation */}
      {(activeModal?.type === 'delete' || activeModal?.type === 'permanent') && (
        <TaskModal
          key="delete-task"
          title="Delete task?"
          description={activeModal.type === 'permanent' ? 'This action cannot be undone.' : 'You can restore this task from Trash.'}
          busy={isSubmitting}
          onClose={closeModal}
        >
          {error && (
            <p role="alert" className="auth-error mb-4">
              {error}
            </p>
          )}

          <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-xl text-red-600">
              !
            </span>

            <div className="min-w-0">
              <p className="break-words text-sm font-semibold text-red-900">
                {activeModal.task.title}
              </p>

              <p className="mt-1 text-xs leading-5 text-red-700">
                {activeModal.type === 'permanent' ? 'This task will be permanently removed from your workspace.' : 'This task will move to Trash.'}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={closeModal}
              className="tf-button-secondary"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => void handleConfirmDelete()}
              className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {isSubmitting
                ? 'Deleting...'
                : activeModal.type === 'permanent' ? 'Delete permanently' : 'Move to Trash'}
            </button>
          </div>
        </TaskModal>
      )}
    </div>
  );
}
