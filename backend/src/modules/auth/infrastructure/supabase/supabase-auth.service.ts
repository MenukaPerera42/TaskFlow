import {
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import type { AuthenticatedUser } from '../../domain/authenticated-user.js';
import type { TokenVerifier } from '../../domain/token-verifier.port.js';

@Injectable()
export class SupabaseAuthService implements TokenVerifier {
  private readonly supabase: SupabaseClient;

  constructor(configService: ConfigService) {
    this.supabase = createClient(
      configService.getOrThrow<string>('SUPABASE_URL'),
      configService.getOrThrow<string>('SUPABASE_PUBLISHABLE_KEY'),
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false,
        },
      },
    );
  }

  async verify(token: string): Promise<AuthenticatedUser | null> {
    const { data, error } = await this.supabase.auth.getUser(token);

    if (error) {
      if (error.status === 401 || error.status === 403) {
        return null;
      }

      throw new ServiceUnavailableException(
        'Authentication service unavailable',
      );
    }

    if (!data.user) {
      return null;
    }

    return {
      id: data.user.id,
      email: data.user.email ?? null,
    };
  }
}