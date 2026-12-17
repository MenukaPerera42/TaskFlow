import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../../shared/infrastructure/database/prisma.service.js';

import type { Task } from '../../domain/task.entity.js';
import { TaskStatus } from '../../domain/task-status.js';
import { TaskPriority } from '../../domain/task-priority.js';

import type {
  TaskRepository,
  CreateTaskInput,
  UpdateTaskInput,
} from '../../domain/task-repository.port.js';

import type { Task as PrismaTask } from '../../../../generated/prisma/client.js';

@Injectable()
export class PrismaTaskRepository implements TaskRepository {
  constructor(private readonly prisma: PrismaService) {}

  private toDomain(task: PrismaTask): Task {
    return {
      id: task.id,
      userId: task.userId,
      title: task.title,
      description: task.description,
      status: TaskStatus[task.status],
      priority: TaskPriority[task.priority],
      dueDate: task.dueDate,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      deletedAt: task.deletedAt,
    };
  }

  async create(input: CreateTaskInput): Promise<Task> {
    const task = await this.prisma.task.create({
      data: {
        userId: input.userId,
        title: input.title,
        description: input.description ?? null,
        status: input.status ?? TaskStatus.PENDING,
        priority: input.priority ?? TaskPriority.MEDIUM,
        dueDate: input.dueDate ?? null,
      },
    });

    return this.toDomain(task);
  }

  async findAllByUserId(userId: string): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany({
      where: {
        userId,
        deletedAt: null,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return tasks.map((task) => this.toDomain(task));
  }

  async findDeletedByUserId(userId: string): Promise<Task[]> {
    const tasks = await this.prisma.task.findMany({
      where: { userId, deletedAt: { not: null } },
      orderBy: { deletedAt: 'desc' },
    });
    return tasks.map((task) => this.toDomain(task));
  }

  async findById(
    id: string,
    userId: string,
  ): Promise<Task | null> {
    const task = await this.prisma.task.findFirst({
      where: {
        id,
        userId,
        deletedAt: null,
      },
    });

    return task ? this.toDomain(task) : null;
  }

  async update(
    id: string,
    userId: string,
    input: UpdateTaskInput,
  ): Promise<Task | null> {
    const tasks = await this.prisma.task.updateManyAndReturn({
      where: {
        id,
        userId,
        deletedAt: null,
      },
      data: {
        ...(input.title !== undefined && {
          title: input.title,
        }),
        ...(input.description !== undefined && {
          description: input.description,
        }),
        ...(input.status !== undefined && {
          status: input.status,
        }),
        ...(input.priority !== undefined && {
          priority: input.priority,
        }),
        ...(input.dueDate !== undefined && {
          dueDate: input.dueDate,
        }),
      },
    });

    return tasks[0] ? this.toDomain(tasks[0]) : null;
  }

  async delete(id: string, userId: string): Promise<boolean> {
    const result = await this.prisma.task.updateMany({
      where: { id, userId, deletedAt: null },
      data: { deletedAt: new Date() },
    });
    return result.count > 0;
  }

  async restore(id: string, userId: string): Promise<boolean> {
    const result = await this.prisma.task.updateMany({
      where: { id, userId, deletedAt: { not: null } },
      data: { deletedAt: null },
    });
    return result.count > 0;
  }

  async permanentlyDelete(id: string, userId: string): Promise<boolean> {
    const result = await this.prisma.task.deleteMany({
      where: { id, userId, deletedAt: { not: null } },
    });
    return result.count > 0;
  }
}