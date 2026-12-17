import type { Task } from '../../domain/task.entity';

import type {
  TaskRepository,
  CreateTaskInput,
  UpdateTaskInput,
} from '../../domain/task-repository.port';

import { isAuthSessionMissingError } from '@supabase/supabase-js';

import { createClient } from '@/features/auth/infrastructure/supabase/client';

import { SessionExpiredError } from '@/features/auth/domain/session-expired.error';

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

    if (error) {
      const invalidSessionCodes = [
        'bad_jwt',
        'session_not_found',
        'session_expired',
        'refresh_token_not_found',
        'refresh_token_already_used',
        'user_not_found',
      ];

      if (
        isAuthSessionMissingError(error) ||
        error.status === 401 ||
        error.status === 403 ||
        invalidSessionCodes.includes(error.code ?? '')
      ) {
        throw new SessionExpiredError();
      }

      throw new Error(
        'Unable to verify your session. Please try again.',
      );
    }

    if (!session) {
      throw new SessionExpiredError();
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

    if (response.status === 401) {
      throw new SessionExpiredError();
    }

    if (response.status >= 500) {
      throw new Error(
        'The server is temporarily unavailable. Please try again.',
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

  async findTrash(): Promise<Task[]> {
    return this.request<Task[]>('/tasks/trash');
  }

  async restore(id: string): Promise<void> {
    await this.request<null>(`/tasks/${encodeURIComponent(id)}/restore`, 'PATCH');
  }

  async permanentlyDelete(id: string): Promise<void> {
    await this.request<null>(`/tasks/${encodeURIComponent(id)}/permanent`, 'DELETE');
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