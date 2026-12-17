import { describe, expect, it, vi } from 'vitest';
import { ConfigService } from '@nestjs/config';
import { UnauthorizedException, type ExecutionContext } from '@nestjs/common';
import { SupabaseAuthService } from './supabase-auth.service.js';
import { AuthGuard } from '../../presentation/guards/auth.guard.js';
import { VerifyAccessTokenUseCase } from '../../application/verify-access-token.use-case.js';

function setup(user: { id: string; email: string; email_confirmed_at: string | null } | null) {
  const config = { getOrThrow: (key: string) => key === 'SUPABASE_URL' ? 'https://example.supabase.co' : 'publishable-key' };
  const service = new SupabaseAuthService(config as ConfigService);
  const getUser = vi.fn().mockResolvedValue({ data: { user }, error: null });
  Reflect.set(service, 'supabase', { auth: { getUser } });
  return { service, getUser };
}

describe('verified access', () => {
  it('rejects an unverified Supabase user even with a valid token', async () => {
    const { service } = setup({ id: 'user-1', email: 'person@example.com', email_confirmed_at: null });
    expect(await service.verify('valid-token')).toBeNull();
  });

  it('preserves access for existing verified users', async () => {
    const { service } = setup({ id: 'user-1', email: 'person@example.com', email_confirmed_at: '2026-12-17T00:00:00Z' });
    expect(await service.verify('valid-token')).toEqual({ id: 'user-1', email: 'person@example.com' });
  });

  it('blocks protected routes for unverified users', async () => {
    const { service } = setup({ id: 'user-1', email: 'person@example.com', email_confirmed_at: null });
    const guard = new AuthGuard(new VerifyAccessTokenUseCase(service));
    const context = { switchToHttp: () => ({ getRequest: () => ({ headers: { authorization: 'Bearer valid-token' } }) }) } as ExecutionContext;
    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
