import type { AuthRepository } from '../domain/auth-repository.port';
import type { AuthUser } from '../domain/auth-user';

export class LoginUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(email: string, password: string): Promise<AuthUser> {
    return this.authRepository.login(email, password);
  }
}