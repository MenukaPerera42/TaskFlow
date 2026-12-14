import type { Task } from '../domain/task.entity.js';
import type {
  TaskRepository,
  CreateTaskInput,
} from '../domain/task-repository.port.js';

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: CreateTaskInput): Promise<Task> {
    return this.taskRepository.create(input);
  }
}