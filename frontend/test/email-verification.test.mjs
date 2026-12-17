import test from 'node:test';
import assert from 'node:assert/strict';
import { authDestination, assertPendingSignup, signupRequest } from '../src/features/auth/domain/verification-policy.ts';
import { ConfirmEmailUseCase } from '../src/features/auth/application/confirm-email.use-case.ts';
import { RegisterUseCase } from '../src/features/auth/application/register.use-case.ts';
import { profileDisplayName } from '../src/features/auth/domain/profile-display-name.ts';
import { nameInitials } from '../src/features/auth/domain/name-initials.ts';

const pending = { email_confirmed_at: null };
const verified = { email_confirmed_at: '2026-12-17T00:00:00Z' };

test('registration without verification has no session and cannot enter dashboard', () => {
  assert.doesNotThrow(() => assertPendingSignup({ user: { id: 'new', email: 'new@example.com', email_confirmed_at: null }, session: null }));
  assert.equal(authDestination(pending), '/verify-email');
});

test('signup with a session diagnoses disabled confirmation instead of claiming email was sent', () => {
  assert.throws(() => assertPendingSignup({ user: { id: 'new', email_confirmed_at: 'now' }, session: {} }), /not configured correctly/);
});

test('direct root and dashboard access remain blocked in another tab for an unverified session', () => {
  assert.equal(authDestination(pending), '/verify-email');
  assert.equal(authDestination(pending), '/verify-email');
  assert.equal(authDestination(null), '/login');
});

test('token-hash confirmation verifies once and reaches dashboard', async () => {
  let calls = 0;
  const auth = {
    verifyOtp: async ({ token_hash, type }) => { calls++; assert.equal(token_hash, 'valid-hash'); assert.equal(type, 'email'); return { error: null }; },
    exchangeCodeForSession: async () => { throw new Error('unexpected code exchange'); },
    getUser: async () => ({ data: { user: verified }, error: null }),
  };
  assert.equal(await new ConfirmEmailUseCase(auth).execute({ tokenHash: 'valid-hash' }), true);
  assert.equal(calls, 1);
  assert.equal(authDestination(verified), '/dashboard');
});

test('default Supabase email redirect exchanges its code and reaches dashboard', async () => {
  let calls = 0;
  const auth = {
    verifyOtp: async () => { throw new Error('token already consumed by Supabase'); },
    exchangeCodeForSession: async (code) => { calls++; assert.equal(code, 'valid-code'); return { error: null }; },
    getUser: async () => ({ data: { user: verified }, error: null }),
  };
  assert.equal(await new ConfirmEmailUseCase(auth).execute({ code: 'valid-code' }), true);
  assert.equal(calls, 1);
});

test('used link with an existing verified session allows dashboard', async () => {
  const auth = {
    verifyOtp: async () => ({ error: new Error('already used') }),
    exchangeCodeForSession: async () => ({ error: new Error('already used') }),
    getUser: async () => ({ data: { user: verified }, error: null }),
  };
  assert.equal(await new ConfirmEmailUseCase(auth).execute({ tokenHash: 'used-hash' }), true);
  assert.equal(await new ConfirmEmailUseCase(auth).execute({ code: 'used-code' }), true);
});

test('invalid or expired link without a verified session fails', async () => {
  const auth = {
    verifyOtp: async () => ({ error: new Error('expired') }),
    exchangeCodeForSession: async () => ({ error: new Error('invalid') }),
    getUser: async () => ({ data: { user: null }, error: null }),
  };
  assert.equal(await new ConfirmEmailUseCase(auth).execute({ tokenHash: 'bad-hash' }), false);
  assert.equal(await new ConfirmEmailUseCase(auth).execute({ code: 'bad-code' }), false);
  assert.equal(await new ConfirmEmailUseCase(auth).execute({}), false);
});

test('registration validates and trims international full names', async () => {
  const values = [];
  const useCase = new RegisterUseCase({ register: async (...args) => { values.push(args); } });
  await assert.rejects(useCase.execute('   ', 'person@example.com', 'password123', 'http://localhost:3000/auth/confirm'), /full name/i);
  await useCase.execute('  නිමා පෙරේරා  ', 'person@example.com', 'password123', 'http://localhost:3000/auth/confirm');
  assert.equal(values.length, 1);
  assert.equal(values[0][0], 'නිමා පෙරේරා');
});

test('registered name uses profile metadata and yields avatar initials', () => {
  const payload = signupRequest('Ada Lovelace', 'ada@example.com', 'password123', 'http://localhost:3000/auth/confirm');
  assert.equal(payload.options.data.display_name, 'Ada Lovelace');
  assert.equal(profileDisplayName('ada@example.com', payload.options.data.display_name), 'Ada Lovelace');
  assert.equal(nameInitials('Ada Lovelace'), 'AL');
  assert.equal(profileDisplayName('old@example.com', undefined), 'Old');
});
