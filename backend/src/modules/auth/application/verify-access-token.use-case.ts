import type { AuthenticatedUser } from '../domain/authenticated-user.js';
import type { TokenVerifier } from '../domain/token-verifier.port.js';

export class VerifyAccessTokenUseCase {
  constructor(private readonly tokenVerifier: TokenVerifier) {}

  async execute(token: string): Promise<AuthenticatedUser | null> {
    if (!token.trim()) {
      return null;
    }

    return this.tokenVerifier.verify(token);
  }
}