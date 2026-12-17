import type { TaskRepository } from '../domain/task-repository.port.js';

export class GetDeletedTasksUseCase {
  constructor(private readonly repository: TaskRepository) {}
  execute(userId: string) {
    return this.repository.findDeletedByUserId(userId);
  }
}
