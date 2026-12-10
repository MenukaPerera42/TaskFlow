'use client';

import {
  useCallback,
  useEffect,
  useMemo,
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

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'Something went wrong. Please try again.';
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const useCases = useMemo(() => {
    const repository = new TaskApiRepository();

    return {
      create: new CreateTaskUseCase(repository),
      getAll: new GetTasksUseCase(repository),
      getOne: new GetTaskUseCase(repository),
      update: new UpdateTaskUseCase(repository),
      delete: new DeleteTaskUseCase(repository),
    };
  }, []);

  useEffect(() => {
    let active = true;

    void useCases.getAll
      .execute()
      .then((result) => {
        if (active) {
          setTasks(result);
          setError(null);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setError(getErrorMessage(error));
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
  }, [useCases]);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await useCases.getAll.execute();

      setTasks(result);
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, [useCases]);

  const createTask = async (
    input: CreateTaskInput,
  ): Promise<boolean> => {
    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const task = await useCases.create.execute(input);

      setTasks((previous) => [task, ...previous]);

      setSuccessMessage('Task created successfully.');

      return true;
    } catch (error) {
      setError(getErrorMessage(error));

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTask = async (
    id: string,
  ): Promise<Task | null> => {
    setError(null);

    try {
      return await useCases.getOne.execute(id);
    } catch (error) {
      setError(getErrorMessage(error));

      return null;
    }
  };

  const updateTask = async (
    id: string,
    input: UpdateTaskInput,
  ): Promise<boolean> => {
    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const updatedTask =
        await useCases.update.execute(id, input);

      setTasks((previous) =>
        previous.map((task) =>
          task.id === id ? updatedTask : task,
        ),
      );

      setSuccessMessage('Task updated successfully.');

      return true;
    } catch (error) {
      setError(getErrorMessage(error));

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteTask = async (
    id: string,
  ): Promise<boolean> => {
    setIsSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await useCases.delete.execute(id);

      setTasks((previous) =>
        previous.filter((task) => task.id !== id),
      );

      setSuccessMessage('Task deleted successfully.');

      return true;
    } catch (error) {
      setError(getErrorMessage(error));

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearMessages = () => {
    setError(null);
    setSuccessMessage(null);
  };

  return {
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
  };
}