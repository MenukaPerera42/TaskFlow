import type { AuthRepository } from '../domain/auth-repository.port';

export class RegisterUseCase {
  private readonly authRepository: AuthRepository;

  constructor(authRepository: AuthRepository) {
    this.authRepository = authRepository;
  }

  async execute(fullName: string, email: string, password: string, redirectTo: string): Promise<void> {
    const name = fullName.trim();
    if (!name) throw new Error('Please enter your full name.');
    if (name.length > 60) throw new Error('Full name must contain no more than 60 characters.');
    await this.authRepository.register(name, email, password, redirectTo);
  }
}
