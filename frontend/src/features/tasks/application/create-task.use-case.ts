import type { Task } from '../domain/task.entity';
import type {
  TaskRepository,
  CreateTaskInput,
} from '../domain/task-repository.port';

export class CreateTaskUseCase {
  constructor(private readonly repository: TaskRepository) {}

  async execute(input: CreateTaskInput): Promise<Task> {
    return this.repository.create(input);
  }
}