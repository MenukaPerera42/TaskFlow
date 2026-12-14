import type { AuthenticatedUser } from './authenticated-user.js';

export const TOKEN_VERIFIER = Symbol('TOKEN_VERIFIER');

export interface TokenVerifier {
  verify(token: string): Promise<AuthenticatedUser | null>;
}