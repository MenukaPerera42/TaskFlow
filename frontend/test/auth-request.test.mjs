import test from 'node:test';
import assert from 'node:assert/strict';
import { AuthRequestGate, classifyAuthRequestError } from '../src/features/auth/domain/auth-request.ts';

test('a pending signup blocks duplicate submissions synchronously', () => {
  const gate = new AuthRequestGate();
  assert.equal(gate.begin(), true);
  assert.equal(gate.begin(), false);
  gate.end();
  assert.equal(gate.begin(), true);
});

test('per-user email cooldown uses Supabase retry interval', () => {
  const error = classifyAuthRequestError({ status: 429, code: 'over_email_send_rate_limit', message: 'For security purposes, you can only request this after 42 seconds' });
  assert.equal(error.kind, 'cooldown');
  assert.equal(error.retryAfterSeconds, 42);
  const gate = new AuthRequestGate();
  gate.delay(42, 1000);
  assert.equal(gate.remaining(1000), 42);
  assert.equal(gate.begin(2000), false);
  assert.equal(gate.begin(43000), true);
});

test('project email quota has no invented retry countdown', () => {
  const error = classifyAuthRequestError({ status: 429, code: 'over_email_send_rate_limit', message: 'email rate limit exceeded' });
  assert.equal(error.kind, 'project-limit');
  assert.equal(error.retryAfterSeconds, undefined);
  assert.match(error.message, /project/);
});

test('IP request limit is distinct from email limits', () => {
  assert.equal(classifyAuthRequestError({ status: 429, code: 'over_request_rate_limit', message: 'too many requests' }).kind, 'request-limit');
});

test('successful registration response remains pending confirmation', async () => {
  const { assertPendingSignup } = await import('../src/features/auth/domain/verification-policy.ts');
  assert.doesNotThrow(() => assertPendingSignup({ user: { id: 'new', email_confirmed_at: null }, session: null }));
});
