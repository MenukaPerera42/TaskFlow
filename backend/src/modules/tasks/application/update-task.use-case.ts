import type { Task } from '../domain/task.entity.js';
import type {
  TaskRepository,
  UpdateTaskInput,
} from '../domain/task-repository.port.js';

export class UpdateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(
    id: string,
    userId: string,
    input: UpdateTaskInput,
  ): Promise<Task | null> {
    return this.taskRepository.update(id, userId, input);
  }
}