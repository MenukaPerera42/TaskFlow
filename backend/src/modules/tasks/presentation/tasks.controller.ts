import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
  ParseUUIDPipe,
  NotFoundException,
  BadRequestException,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { AuthGuard } from '../../auth/presentation/guards/auth.guard.js';
import type { AuthenticatedUser } from '../../auth/domain/authenticated-user.js';

import { CreateTaskUseCase } from '../application/create-task.use-case.js';
import { GetTasksUseCase } from '../application/get-tasks.use-case.js';
import { GetTaskUseCase } from '../application/get-task.use-case.js';
import { UpdateTaskUseCase } from '../application/update-task.use-case.js';
import { DeleteTaskUseCase } from '../application/delete-task.use-case.js';

import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

interface AuthenticatedRequest {
  user: AuthenticatedUser;
}

@Controller('tasks')
@UseGuards(AuthGuard)
export class TasksController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly getTasksUseCase: GetTasksUseCase,
    private readonly getTaskUseCase: GetTaskUseCase,
    private readonly updateTaskUseCase: UpdateTaskUseCase,
    private readonly deleteTaskUseCase: DeleteTaskUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Req() request: AuthenticatedRequest,
    @Body() dto: CreateTaskDto,
  ) {
    const task = await this.createTaskUseCase.execute({
      userId: request.user.id,
      title: dto.title,
      description: dto.description,
      status: dto.status,
      priority: dto.priority,
      dueDate: dto.dueDate
        ? new Date(`${dto.dueDate}T00:00:00.000Z`)
        : null,
    });

    return {
      success: true,
      message: 'Task created successfully',
      data: task,
    };
  }

  @Get()
  async findAll(@Req() request: AuthenticatedRequest) {
    const tasks = await this.getTasksUseCase.execute(
      request.user.id,
    );

    return {
      success: true,
      message: 'Tasks retrieved successfully',
      data: tasks,
    };
  }

  @Get(':id')
  async findOne(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Req() request: AuthenticatedRequest,
  ) {
    const task = await this.getTaskUseCase.execute(
      id,
      request.user.id,
    );

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return {
      success: true,
      message: 'Task retrieved successfully',
      data: task,
    };
  }

  @Patch(':id')
  async update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Req() request: AuthenticatedRequest,
    @Body() dto: UpdateTaskDto,
  ) {
    const hasUpdates = Object.values(dto).some(
      (value) => value !== undefined,
    );

    if (!hasUpdates) {
      throw new BadRequestException(
        'At least one field must be provided',
      );
    }

    const task = await this.updateTaskUseCase.execute(
      id,
      request.user.id,
      {
        title: dto.title,
        description: dto.description,
        status: dto.status,
        priority: dto.priority,
        dueDate:
          dto.dueDate === undefined
            ? undefined
            : dto.dueDate === null
              ? null
              : new Date(`${dto.dueDate}T00:00:00.000Z`),
      },
    );

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return {
      success: true,
      message: 'Task updated successfully',
      data: task,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Req() request: AuthenticatedRequest,
  ) {
    const deleted = await this.deleteTaskUseCase.execute(
      id,
      request.user.id,
    );

    if (!deleted) {
      throw new NotFoundException('Task not found');
    }

    return {
      success: true,
      message: 'Task deleted successfully',
      data: null,
    };
  }
}
