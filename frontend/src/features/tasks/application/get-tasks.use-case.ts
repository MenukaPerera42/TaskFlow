import type { Task } from '../domain/task.entity';
import type { TaskRepository } from '../domain/task-repository.port';

export class GetTasksUseCase {
  constructor(private readonly repository: TaskRepository) {}

  async execute(): Promise<Task[]> {
    return this.repository.findAll();
  }
}