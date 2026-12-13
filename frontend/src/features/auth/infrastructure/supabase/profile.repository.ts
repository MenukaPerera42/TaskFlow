import type { ProfileRepository } from '../../domain/profile-repository.port';
import { createClient } from './client';

export class SupabaseProfileRepository
  implements ProfileRepository
{
  private readonly supabase = createClient();

  async updateDisplayName(name: string): Promise<string> {
    const { data, error } =
      await this.supabase.auth.updateUser({
        data: {
          display_name: name,
        },
      });

    if (error) {
      throw new Error(error.message);
    }

    if (!data.user) {
      throw new Error('Unable to update your profile.');
    }

    return name;
  }

  async changePassword(
    currentPassword: string,
    newPassword: string,
  ): Promise<void> {
    const { error } =
      await this.supabase.auth.updateUser({
        current_password: currentPassword,
        password: newPassword,
      });

    if (error) {
      throw new Error(error.message);
    }
  }
}