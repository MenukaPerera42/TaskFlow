import type { AuthRepository } from '../../domain/auth-repository.port';
import type { AuthUser } from '../../domain/auth-user';
import { createClient } from './client';
import { assertPendingSignup, signupRequest } from '../../domain/verification-policy';
import { classifyAuthRequestError } from '../../domain/auth-request';
import { logAuthFailure } from './auth-diagnostic';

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

  async register(fullName: string, email: string, password: string, redirectTo: string): Promise<void> {
    const { data: { user: currentUser } } = await this.supabase.auth.getUser();
    if (currentUser) {
      throw new Error('You are already signed in. Sign out before creating another account.');
    }

    const { data, error } = await this.supabase.auth.signUp(
      signupRequest(fullName, email, password, redirectTo),
    );

    if (error) {
      logAuthFailure('signup', error);
      if (error.code === 'user_already_exists' || error.code === 'email_exists') return;
      throw classifyAuthRequestError(error);
    }

    if (data.session || data.user?.email_confirmed_at) {
      await this.supabase.auth.signOut({ scope: 'local' });
    }

    assertPendingSignup(data);
  }

  async resendVerification(email: string, redirectTo: string): Promise<void> {
    const { error } = await this.supabase.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo: redirectTo },
    });
    if (error) {
      logAuthFailure('resend', error);
      if (error.status === 429) throw classifyAuthRequestError(error);
      if (error.status === 400 || error.status === 404 || error.code === 'user_not_found') return;
      throw classifyAuthRequestError(error);
    }
  }

  async requestPasswordReset(email: string, redirectTo: string): Promise<void> {
    const { error } = await this.supabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) {
      logAuthFailure('password-reset', error);
      if (error.status === 400 || error.status === 404 || error.code === 'user_not_found') return;
      throw classifyAuthRequestError(error);
    }
  }

  async updatePassword(password: string): Promise<void> {
    const { error } = await this.supabase.auth.updateUser({ password });
    if (error) throw new Error(error.message);
  }

  async logout(): Promise<void> {
    const { error } = await this.supabase.auth.signOut();

    if (error) {
      throw new Error(error.message);
    }
  }
}
