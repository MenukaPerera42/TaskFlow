import type { Task } from '../../domain/task.entity';

import type {
  TaskRepository,
  CreateTaskInput,
  UpdateTaskInput,
} from '../../domain/task-repository.port';

import { createClient } from '@/features/auth/infrastructure/supabase/client';

interface ApiResponse<T> {
  success?: boolean;
  message?: string | string[];
  data?: T;
  error?: {
    code: string;
    details?: string[];
  };
}

export class TaskApiRepository implements TaskRepository {
  private readonly supabase = createClient();

  private readonly baseUrl =
    process.env.NEXT_PUBLIC_API_URL;

  private async request<T>(
    path: string,
    method: string = 'GET',
    body?: unknown,
  ): Promise<T> {
    if (!this.baseUrl) {
      throw new Error('API URL is not configured.');
    }

    const {
      data: { session },
      error,
    } = await this.supabase.auth.getSession();

    if (error || !session) {
      throw new Error('Please sign in again.');
    }

    let response: Response;

    try {
      response = await fetch(
        `${this.baseUrl.replace(/\/+$/, '')}${path}`,
        {
          method,

          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.access_token}`,
          },

          cache: 'no-store',

          ...(body !== undefined && {
            body: JSON.stringify(body),
          }),
        },
      );
    } catch {
      throw new Error(
        'Unable to connect to the server. Please try again.',
      );
    }

    let result: ApiResponse<T>;

    try {
      result = await response.json();
    } catch {
      throw new Error(
        'The server returned an invalid response.',
      );
    }

    if (!response.ok || result.success !== true) {
      if (response.status === 401) {
        throw new Error(
          'Your session is invalid or expired. Please sign in again.',
        );
      }

      if (response.status >= 500) {
        throw new Error(
          'The server is temporarily unavailable. Please try again.',
        );
      }

      const details = result.error?.details;

      if (details && details.length > 0) {
        throw new Error(details.join(', '));
      }

      const message = Array.isArray(result.message)
        ? result.message.join(', ')
        : result.message;

      throw new Error(
        message || 'Unable to complete the request.',
      );
    }

    if (result.data === undefined) {
      throw new Error('Invalid API response.');
    }

    return result.data;
  }

  async create(input: CreateTaskInput): Promise<Task> {
    return this.request<Task>('/tasks', 'POST', input);
  }

  async findAll(): Promise<Task[]> {
    return this.request<Task[]>('/tasks');
  }

  async findById(id: string): Promise<Task> {
    return this.request<Task>(
      `/tasks/${encodeURIComponent(id)}`,
    );
  }

  async update(
    id: string,
    input: UpdateTaskInput,
  ): Promise<Task> {
    return this.request<Task>(
      `/tasks/${encodeURIComponent(id)}`,
      'PATCH',
      input,
    );
  }

  async delete(id: string): Promise<void> {
    await this.request<null>(
      `/tasks/${encodeURIComponent(id)}`,
      'DELETE',
    );
  }
}