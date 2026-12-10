import type { TaskRepository } from '../domain/task-repository.port';

export class DeleteTaskUseCase {
  constructor(private readonly repository: TaskRepository) {}

  async execute(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}