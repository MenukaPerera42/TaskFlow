import type { Task } from '../domain/task.entity.js';
import type { TaskRepository } from '../domain/task-repository.port.js';

export class GetTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(userId: string): Promise<Task[]> {
    return this.taskRepository.findAllByUserId(userId);
  }
}