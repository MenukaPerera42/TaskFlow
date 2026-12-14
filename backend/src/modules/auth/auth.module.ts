import { Module } from '@nestjs/common';

import { TOKEN_VERIFIER } from './domain/token-verifier.port.js';
import type { TokenVerifier } from './domain/token-verifier.port.js';
import { VerifyAccessTokenUseCase } from './application/verify-access-token.use-case.js';
import { SupabaseAuthService } from './infrastructure/supabase/supabase-auth.service.js';
import { AuthGuard } from './presentation/guards/auth.guard.js';

@Module({
  providers: [
    SupabaseAuthService,
    {
      provide: TOKEN_VERIFIER,
      useExisting: SupabaseAuthService,
    },
    {
      provide: VerifyAccessTokenUseCase,
      useFactory: (tokenVerifier: TokenVerifier) =>
        new VerifyAccessTokenUseCase(tokenVerifier),
      inject: [TOKEN_VERIFIER],
    },
    AuthGuard,
  ],
  exports: [AuthGuard, VerifyAccessTokenUseCase],
})
export class AuthModule {}