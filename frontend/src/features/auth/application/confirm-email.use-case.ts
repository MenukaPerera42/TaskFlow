export interface ConfirmationAuth {
  verifyOtp(input: { token_hash: string; type: 'email' }): Promise<{ error: unknown }>;
  exchangeCodeForSession(code: string): Promise<{ error: unknown }>;
  getUser(): Promise<{
    data: { user: { email_confirmed_at?: string | null } | null };
    error: unknown;
  }>;
}

export interface ConfirmationInput {
  tokenHash?: string | null;
  code?: string | null;
}

export class ConfirmEmailUseCase {
  private readonly auth: ConfirmationAuth;

  constructor(auth: ConfirmationAuth) {
    this.auth = auth;
  }

  async execute({ tokenHash, code }: ConfirmationInput): Promise<boolean> {
    try {
      if (tokenHash) {
        await this.auth.verifyOtp({ token_hash: tokenHash, type: 'email' });
      } else if (code) {
        await this.auth.exchangeCodeForSession(code);
      }
    } catch {
      // A verified browser session may already exist when a one-use link
      // is opened again.
    }
    // A used link can still be valid when this browser already has a
    // server-verified session for a confirmed account.
    try {
      const { data: { user }, error } = await this.auth.getUser();
      return !error && Boolean(user?.email_confirmed_at);
    } catch {
      return false;
    }
  }
}
