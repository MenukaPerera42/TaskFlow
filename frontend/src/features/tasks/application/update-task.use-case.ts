import type { Task } from '../domain/task.entity';
import type {
  TaskRepository,
  UpdateTaskInput,
} from '../domain/task-repository.port';

export class UpdateTaskUseCase {
  constructor(private readonly repository: TaskRepository) {}

  async execute(
    id: string,
    input: UpdateTaskInput,
  ): Promise<Task> {
    return this.repository.update(id, input);
  }
}