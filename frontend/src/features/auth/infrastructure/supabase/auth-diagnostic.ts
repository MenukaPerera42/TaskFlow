type AuthFailure = { code?: string; status?: number; message: string };
type Operation = 'signup' | 'resend' | 'password-reset';

export function authFailureCategory(error: AuthFailure): string {
  const message = error.message.toLowerCase();
  if (error.code === 'user_already_exists' || error.code === 'email_exists') return 'existing-account';
  if (error.code === 'over_email_send_rate_limit' || /email rate limit|request this after/i.test(message)) return 'email-rate-limit';
  if (error.code === 'over_request_rate_limit') return 'request-rate-limit';
  if (/redirect.*(?:invalid|not allowed)|invalid.*redirect/i.test(message)) return 'invalid-redirect';
  if (/535|534|badcredentials|authentication failed/i.test(message)) return 'smtp-authentication';
  if (/timed? out|timeout|deadline exceeded/i.test(message)) return 'smtp-timeout';
  if (/sender|smtp.*config|invalid.*smtp/i.test(message)) return 'smtp-configuration';
  if (/rejected|blocked|denied|550|553|554/i.test(message)) return 'provider-rejection';
  if (error.status === 429) return 'rate-limit-unknown-scope';
  if (error.status && error.status >= 500) return 'delivery-or-provider-failure';
  return 'auth-request-failure';
}

export function logAuthFailure(operation: Operation, error: AuthFailure): void {
  if (process.env.NODE_ENV !== 'development') return;
  // Supabase messages can include addresses, links, or provider details. Log only an allowlisted summary.
  console.warn('Supabase Auth request failed', {
    operation,
    status: typeof error.status === 'number' ? error.status : undefined,
    code: /^[a-z_]+$/.test(error.code ?? '') ? error.code : undefined,
    category: authFailureCategory(error),
  });
}
