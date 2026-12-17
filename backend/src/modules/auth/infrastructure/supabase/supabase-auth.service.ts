import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import {
  createClient,
  isAuthSessionMissingError,
  type SupabaseClient,
} from '@supabase/supabase-js';

import type { AuthenticatedUser } from '../../domain/authenticated-user.js';
import type { TokenVerifier } from '../../domain/token-verifier.port.js';

@Injectable()
export class SupabaseAuthService implements TokenVerifier {
  private readonly supabase: SupabaseClient;

  private readonly logger = new Logger(
    SupabaseAuthService.name,
  );

  constructor(configService: ConfigService) {
    this.supabase = createClient(
      configService.getOrThrow<string>('SUPABASE_URL'),
      configService.getOrThrow<string>(
        'SUPABASE_PUBLISHABLE_KEY',
      ),
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false,
        },
      },
    );
  }

  async verify(
    token: string,
  ): Promise<AuthenticatedUser | null> {
    if (!token.trim()) {
      return null;
    }

    const { data, error } =
      await this.supabase.auth.getUser(token);

    if (error) {
      this.logger.warn(
        `Authentication verification failed: name=${error.name}, status=${error.status ?? 'unknown'}, code=${error.code ?? 'unknown'}`,
      );

      const invalidTokenCodes = [
        'bad_jwt',
        'session_not_found',
        'session_expired',
        'user_not_found',
      ];

      if (
        isAuthSessionMissingError(error) ||
        error.status === 401 ||
        error.status === 403 ||
        invalidTokenCodes.includes(error.code ?? '')
      ) {
        return null;
      }

      throw new ServiceUnavailableException(
        'Authentication service unavailable',
      );
    }

    if (!data.user?.email_confirmed_at) {
      return null;
    }

    return {
      id: data.user.id,
      email: data.user.email ?? null,
    };
  }
}
