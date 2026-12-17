import type { TaskRepository } from '../domain/task-repository.port.js';

export class RestoreTaskUseCase {
  constructor(private readonly repository: TaskRepository) {}
  execute(id: string, userId: string) {
    return this.repository.restore(id, userId);
  }
}
