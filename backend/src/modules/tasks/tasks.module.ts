import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module.js';
import { DatabaseModule } from '../../shared/infrastructure/database/database.module.js';

import {
  TASK_REPOSITORY,
  type TaskRepository,
} from './domain/task-repository.port.js';

import { PrismaTaskRepository } from './infrastructure/persistence/prisma-task.repository.js';

import { CreateTaskUseCase } from './application/create-task.use-case.js';
import { GetTasksUseCase } from './application/get-tasks.use-case.js';
import { GetTaskUseCase } from './application/get-task.use-case.js';
import { UpdateTaskUseCase } from './application/update-task.use-case.js';
import { DeleteTaskUseCase } from './application/delete-task.use-case.js';

import { GetDeletedTasksUseCase } from './application/get-deleted-tasks.use-case.js';
import { RestoreTaskUseCase } from './application/restore-task.use-case.js';
import { PermanentlyDeleteTaskUseCase } from './application/permanently-delete-task.use-case.js';

import { TasksController } from './presentation/tasks.controller.js';

@Module({
  imports: [AuthModule, DatabaseModule],

  controllers: [TasksController],

  providers: [
    PrismaTaskRepository,
    ...[GetDeletedTasksUseCase, RestoreTaskUseCase, PermanentlyDeleteTaskUseCase].map((useCase) => ({
      provide: useCase,
      useFactory: (repository: TaskRepository) => new useCase(repository),
      inject: [TASK_REPOSITORY],
    })),

    {
      provide: TASK_REPOSITORY,
      useExisting: PrismaTaskRepository,
    },

    {
      provide: CreateTaskUseCase,
      useFactory: (repository: TaskRepository) =>
        new CreateTaskUseCase(repository),
      inject: [TASK_REPOSITORY],
    },

    {
      provide: GetTasksUseCase,
      useFactory: (repository: TaskRepository) =>
        new GetTasksUseCase(repository),
      inject: [TASK_REPOSITORY],
    },

    {
      provide: GetTaskUseCase,
      useFactory: (repository: TaskRepository) =>
        new GetTaskUseCase(repository),
      inject: [TASK_REPOSITORY],
    },

    {
      provide: UpdateTaskUseCase,
      useFactory: (repository: TaskRepository) =>
        new UpdateTaskUseCase(repository),
      inject: [TASK_REPOSITORY],
    },

    {
      provide: DeleteTaskUseCase,
      useFactory: (repository: TaskRepository) =>
        new DeleteTaskUseCase(repository),
      inject: [TASK_REPOSITORY],
    },
  ],
})
export class TasksModule {}