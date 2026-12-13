'use client';

import { useState } from 'react';
import type { Task } from '../../domain/task.entity';
import { TaskStatus } from '../../domain/task-status';

interface TaskCalendarProps {
  tasks: Task[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export function toDateKey(date: Date): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

const weekDays = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

export function TaskCalendar({
  tasks,
  selectedDate,
  onSelectDate,
}: TaskCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(
    () => {
      const now = new Date();

      return new Date(
        now.getFullYear(),
        now.getMonth(),
        1,
      );
    },
  );

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const today = toDateKey(new Date());

  const startingOffset =
    (new Date(year, month, 1).getDay() + 6) % 7;

  const daysInMonth = new Date(
    year,
    month + 1,
    0,
  ).getDate();

  const totalCells =
    Math.ceil(
      (startingOffset + daysInMonth) / 7,
    ) * 7;

  const cells = Array.from(
    { length: totalCells },
    (_, index) => {
      const day = index - startingOffset + 1;

      return day >= 1 && day <= daysInMonth
        ? day
        : null;
    },
  );

  const monthLabel =
    currentMonth.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });

  function changeMonth(amount: number) {
    setCurrentMonth(
      (previous) =>
        new Date(
          previous.getFullYear(),
          previous.getMonth() + amount,
          1,
        ),
    );
  }

  function goToToday() {
    const now = new Date();

    setCurrentMonth(
      new Date(
        now.getFullYear(),
        now.getMonth(),
        1,
      ),
    );

    onSelectDate(toDateKey(now));
  }

  return (
    <section className="tf-panel p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold tracking-tight">
          {monthLabel}
        </h2>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={goToToday}
            className="rounded-md px-2.5 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
          >
            Today
          </button>

          <button
            type="button"
            aria-label="Previous month"
            onClick={() => changeMonth(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-xl text-[#667085] hover:bg-gray-100"
          >
            ‹
          </button>

          <button
            type="button"
            aria-label="Next month"
            onClick={() => changeMonth(1)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-xl text-[#667085] hover:bg-gray-100"
          >
            ›
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-y-0.5">
        {weekDays.map((day) => (
          <div
            key={day}
            className="pb-2 text-center text-xs font-medium text-[#667085]"
          >
            {day}
          </div>
        ))}

        {cells.map((day, index) => {
          if (day === null) {
            return (
              <div
                key={`empty-${index}`}
                className="h-8"
              />
            );
          }

          const date = toDateKey(
            new Date(year, month, day),
          );

          const dayTasks = tasks.filter(
            (task) =>
              task.dueDate?.slice(0, 10) === date,
          );

          const isSelected = selectedDate === date;
          const isToday = today === date;

          const hasUnfinishedTasks = dayTasks.some(
            (task) =>
              task.status !== TaskStatus.COMPLETED,
          );

          return (
            <div
              key={date}
              className="flex justify-center"
            >
              <button
                type="button"
                aria-pressed={isSelected}
                aria-current={
                  isToday ? 'date' : undefined
                }
                aria-label={`${date}, ${dayTasks.length} tasks due`}
                onClick={() => onSelectDate(date)}
                className={`relative flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition ${
                  isSelected
                    ? 'bg-[#155DFB] text-white'
                    : isToday
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-[#344054] hover:bg-gray-100'
                }`}
              >
                {day}

                {dayTasks.length > 0 && (
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${
                      isSelected
                        ? 'bg-white'
                        : hasUnfinishedTasks
                          ? 'bg-blue-500'
                          : 'bg-emerald-500'
                    }`}
                  />
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-gray-100 pt-3 text-xs text-[#667085]">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
          Unfinished
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Completed
        </span>
      </div>
    </section>
  );
}