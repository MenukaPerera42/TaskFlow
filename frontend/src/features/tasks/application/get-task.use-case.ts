import type { Task } from '../domain/task.entity';
import type { TaskRepository } from '../domain/task-repository.port';

export class GetTaskUseCase {
  constructor(private readonly repository: TaskRepository) {}

  async execute(id: string): Promise<Task> {
    return this.repository.findById(id);
  }
}