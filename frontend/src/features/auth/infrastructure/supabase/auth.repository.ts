import type { AuthRepository } from '../../domain/auth-repository.port';
import type { AuthUser } from '../../domain/auth-user';
import { createClient } from './client';

export class SupabaseAuthRepository implements AuthRepository {
  private readonly supabase = createClient();

  async login(email: string, password: string): Promise<AuthUser> {
    const { data, error } =
      await this.supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      throw new Error(error.message);
    }

    if (!data.user) {
      throw new Error('Login failed');
    }

    return {
      id: data.user.id,
      email: data.user.email ?? null,
    };
  }

  async register(email: string, password: string): Promise<AuthUser> {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    if (!data.user) {
      throw new Error('Registration failed');
    }

    return {
      id: data.user.id,
      email: data.user.email ?? null,
    };
  }

  async logout(): Promise<void> {
    const { error } = await this.supabase.auth.signOut();

    if (error) {
      throw new Error(error.message);
    }
  }
}