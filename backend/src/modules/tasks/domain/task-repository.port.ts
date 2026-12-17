import type { Task } from './task.entity.js';
import type { TaskStatus } from './task-status.js';
import type { TaskPriority } from './task-priority.js';

export const TASK_REPOSITORY = Symbol('TASK_REPOSITORY');

export interface CreateTaskInput {
  userId: string;
  title: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date | null;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date | null;
}

export interface TaskRepository {
  create(input: CreateTaskInput): Promise<Task>;

  findAllByUserId(userId: string): Promise<Task[]>;
  findDeletedByUserId(userId: string): Promise<Task[]>;

  findById(id: string, userId: string): Promise<Task | null>;

  update(
    id: string,
    userId: string,
    input: UpdateTaskInput,
  ): Promise<Task | null>;

  delete(id: string, userId: string): Promise<boolean>;
  restore(id: string, userId: string): Promise<boolean>;
  permanentlyDelete(id: string, userId: string): Promise<boolean>;
}
