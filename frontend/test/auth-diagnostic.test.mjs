import test from 'node:test';
import assert from 'node:assert/strict';
import { authFailureCategory } from '../src/features/auth/infrastructure/supabase/auth-diagnostic.ts';

test('diagnostics separate SMTP, rate limit, redirect and account failures', () => {
  const cases = [
    [{ status: 500, code: 'unexpected_failure', message: '535 5.7.8 Username and Password not accepted' }, 'smtp-authentication'],
    [{ status: 500, message: 'SMTP connection timed out' }, 'smtp-timeout'],
    [{ status: 500, message: '550 message rejected' }, 'provider-rejection'],
    [{ status: 429, code: 'over_email_send_rate_limit', message: 'email rate limit exceeded' }, 'email-rate-limit'],
    [{ status: 400, code: 'user_already_exists', message: 'User already exists' }, 'existing-account'],
    [{ status: 400, message: 'Redirect URL is not allowed' }, 'invalid-redirect'],
  ];
  for (const [error, expected] of cases) assert.equal(authFailureCategory(error), expected);
});
