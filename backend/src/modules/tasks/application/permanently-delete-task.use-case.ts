import type { TaskRepository } from '../domain/task-repository.port.js';

export class PermanentlyDeleteTaskUseCase {
  constructor(private readonly repository: TaskRepository) {}
  execute(id: string, userId: string) {
    return this.repository.permanentlyDelete(id, userId);
  }
}
