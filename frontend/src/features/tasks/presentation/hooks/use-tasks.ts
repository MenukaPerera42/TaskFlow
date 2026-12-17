'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import type { Task } from '../../domain/task.entity';

import type {
  CreateTaskInput,
  UpdateTaskInput,
} from '../../domain/task-repository.port';

import { TaskApiRepository } from '../../infrastructure/api/task-api.repository';

import { CreateTaskUseCase } from '../../application/create-task.use-case';
import { GetTasksUseCase } from '../../application/get-tasks.use-case';
import { GetTaskUseCase } from '../../application/get-task.use-case';
import { UpdateTaskUseCase } from '../../application/update-task.use-case';
import { DeleteTaskUseCase } from '../../application/delete-task.use-case';

import { SessionExpiredError } from '@/features/auth/domain/session-expired.error';

import { createClient } from '@/features/auth/infrastructure/supabase/client';

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'Something went wrong. Please try again.';
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [trash, setTrash] = useState<Task[]>([]);

  const [isLoading, setIsLoading] =
    useState(true);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const sessionInvalidRef = useRef(false);

  const useCases = useMemo(() => {
    const repository = new TaskApiRepository();

    return {
      create: new CreateTaskUseCase(repository),
      getAll: new GetTasksUseCase(repository),
      getOne: new GetTaskUseCase(repository),
      update: new UpdateTaskUseCase(repository),
      delete: new DeleteTaskUseCase(repository),
      repository,
    };
  }, []);

  // Handle expired or revoked authentication sessions.
  const handleRequestError = useCallback(
    (error: unknown) => {
      if (sessionInvalidRef.current) {
        return;
      }

      if (error instanceof SessionExpiredError) {
        sessionInvalidRef.current = true;

        setTasks([]);
        setTrash([]);
        setSuccessMessage(null);
        setError(error.message);

        setIsLoading(false);
        setIsSubmitting(false);

        const supabase = createClient();

        void (async () => {
          try {
            await supabase.auth.signOut({
              scope: 'local',
            });
          } finally {
            window.location.replace('/login');
          }
        })().catch(() => {
          // Navigation is handled in the finally block.
        });

        return;
      }

      setError(getErrorMessage(error));
    },
    [],
  );

  // Initial task loading.
  useEffect(() => {
    let active = true;

    void useCases.getAll
      .execute()
      .then(async (result) => {
        const deleted = await useCases.repository.findTrash();
        if (active && !sessionInvalidRef.current) {
          setTasks(result);
          setTrash(deleted);
          setError(null);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          handleRequestError(error);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [useCases, handleRequestError]);

  // Refresh all tasks.
  const fetchTasks = useCallback(async () => {
    if (sessionInvalidRef.current) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const [result, deleted] = await Promise.all([useCases.getAll.execute(), useCases.repository.findTrash()]);

      if (!sessionInvalidRef.current) {
        setTasks(result);
        setTrash(deleted);
      }
    } catch (error) {
      handleRequestError(error);
    } finally {
      setIsLoading(false);
    }
  }, [useCases, handleRequestError]);

  // Create task.
  const createTask = async (
    input: CreateTaskInput,
  ): Promise<boolean> => {
    if (sessionInvalidRef.current) {
      return false;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const task =
        await useCases.create.execute(input);

      if (sessionInvalidRef.current) {
        return false;
      }

      setTasks((previous) => [task, ...previous]);

      setSuccessMessage(
        'Task created successfully.',
      );

      return true;
    } catch (error) {
      handleRequestError(error);

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get individual task.
  const getTask = async (
    id: string,
  ): Promise<Task | null> => {
    if (sessionInvalidRef.current) {
      return null;
    }

    setError(null);

    try {
      const task =
        await useCases.getOne.execute(id);

      return sessionInvalidRef.current
        ? null
        : task;
    } catch (error) {
      handleRequestError(error);

      return null;
    }
  };

  // Update task.
  const updateTask = async (
    id: string,
    input: UpdateTaskInput,
  ): Promise<boolean> => {
    if (sessionInvalidRef.current) {
      return false;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const updatedTask =
        await useCases.update.execute(id, input);

      if (sessionInvalidRef.current) {
        return false;
      }

      setTasks((previous) =>
        previous.map((task) =>
          task.id === id ? updatedTask : task,
        ),
      );

      setSuccessMessage(
        'Task updated successfully.',
      );

      return true;
    } catch (error) {
      handleRequestError(error);

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete task.
  const deleteTask = async (
    id: string,
  ): Promise<boolean> => {
    if (sessionInvalidRef.current) {
      return false;
    }

    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await useCases.delete.execute(id);

      if (sessionInvalidRef.current) {
        return false;
      }

      const deleted = tasks.find((task) => task.id === id);
      setTasks((previous) => previous.filter((task) => task.id !== id));
      if (deleted) setTrash((previous) => [{ ...deleted, deletedAt: new Date().toISOString() }, ...previous]);

      setSuccessMessage(
        'Task moved to Trash.',
      );

      return true;
    } catch (error) {
      handleRequestError(error);

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const restoreTask = async (id: string): Promise<boolean> => {
    setIsSubmitting(true); setError(null); setSuccessMessage(null);
    try {
      await useCases.repository.restore(id);
      const restored = trash.find((task) => task.id === id);
      setTrash((previous) => previous.filter((task) => task.id !== id));
      if (restored) setTasks((previous) => [{ ...restored, deletedAt: null }, ...previous]);
      setSuccessMessage('Task restored successfully.');
      return true;
    } catch (cause) { handleRequestError(cause); return false; }
    finally { setIsSubmitting(false); }
  };

  const permanentlyDeleteTask = async (id: string): Promise<boolean> => {
    setIsSubmitting(true); setError(null); setSuccessMessage(null);
    try {
      await useCases.repository.permanentlyDelete(id);
      setTrash((previous) => previous.filter((task) => task.id !== id));
      setSuccessMessage('Task permanently deleted.');
      return true;
    } catch (cause) { handleRequestError(cause); return false; }
    finally { setIsSubmitting(false); }
  };

  // Clear notifications.
  const clearMessages = () => {
    if (sessionInvalidRef.current) {
      return;
    }

    setError(null);
    setSuccessMessage(null);
  };

  return {
    tasks,
    trash,
    isLoading,
    isSubmitting,
    error,
    successMessage,
    fetchTasks,
    createTask,
    getTask,
    updateTask,
    deleteTask,
    restoreTask,
    permanentlyDeleteTask,
    clearMessages,
  };
}