import type { Task } from '../domain/task.entity.js';
import type { TaskRepository } from '../domain/task-repository.port.js';

export class GetTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(
    id: string,
    userId: string,
  ): Promise<Task | null> {
    return this.taskRepository.findById(id, userId);
  }
}