import type { AuthUser } from './auth-user';

export interface AuthRepository {
  login(
    email: string,
    password: string,
  ): Promise<AuthUser>;

  register(
    email: string,
    password: string,
  ): Promise<AuthUser>;

  logout(): Promise<void>;
}