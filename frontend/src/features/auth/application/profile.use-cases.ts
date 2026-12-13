import type { ProfileRepository } from '../domain/profile-repository.port';

export class UpdateDisplayNameUseCase {
  constructor(
    private readonly repository: ProfileRepository,
  ) {}

  async execute(name: string): Promise<string> {
    const trimmedName = name.trim();

    if (!trimmedName) {
      throw new Error('Please enter your name.');
    }

    if (trimmedName.length > 60) {
      throw new Error(
        'Name must contain no more than 60 characters.',
      );
    }

    return this.repository.updateDisplayName(trimmedName);
  }
}

export class ChangePasswordUseCase {
  constructor(
    private readonly repository: ProfileRepository,
  ) {}

  async execute(
    currentPassword: string,
    newPassword: string,
    confirmPassword: string,
  ): Promise<void> {
    if (!currentPassword) {
      throw new Error('Enter your current password.');
    }

    if (newPassword.length < 8) {
      throw new Error(
        'New password must contain at least 8 characters.',
      );
    }

    if (newPassword !== confirmPassword) {
      throw new Error('Passwords do not match.');
    }

    if (currentPassword === newPassword) {
      throw new Error(
        'New password must be different from your current password.',
      );
    }

    await this.repository.changePassword(
      currentPassword,
      newPassword,
    );
  }
}