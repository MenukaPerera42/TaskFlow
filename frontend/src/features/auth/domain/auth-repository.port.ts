import type { AuthUser } from './auth-user';

export interface AuthRepository {
  login(
    email: string,
    password: string,
  ): Promise<AuthUser>;

  register(
    fullName: string,
    email: string,
    password: string,
    redirectTo: string,
  ): Promise<void>;

  resendVerification(email: string, redirectTo: string): Promise<void>;

  requestPasswordReset(email: string, redirectTo: string): Promise<void>;

  updatePassword(password: string): Promise<void>;

  logout(): Promise<void>;
}
