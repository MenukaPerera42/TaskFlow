import type { AuthRepository } from '../domain/auth-repository.port';
import type { AuthUser } from '../domain/auth-user';

export class RegisterUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(email: string, password: string): Promise<AuthUser> {
    return this.authRepository.register(email, password);
  }
}