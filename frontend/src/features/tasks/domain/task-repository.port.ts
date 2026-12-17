import type { Task } from './task.entity';
import type { TaskStatus } from './task-status';
import type { TaskPriority } from './task-priority';

export interface CreateTaskInput {
  title: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string | null;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string | null;
}

export interface TaskRepository {
  create(input: CreateTaskInput): Promise<Task>;

  findAll(): Promise<Task[]>;

  findTrash(): Promise<Task[]>;

  findById(id: string): Promise<Task>;

  update(id: string, input: UpdateTaskInput): Promise<Task>;

  delete(id: string): Promise<void>;

  restore(id: string): Promise<void>;

  permanentlyDelete(id: string): Promise<void>;
}