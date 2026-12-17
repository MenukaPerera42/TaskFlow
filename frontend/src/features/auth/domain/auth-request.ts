export type AuthRequestKind = 'cooldown' | 'project-limit' | 'request-limit' | 'delivery' | 'unknown';

export class AuthRequestError extends Error {
  readonly kind: AuthRequestKind;
  readonly retryAfterSeconds?: number;

  constructor(message: string, kind: AuthRequestKind, retryAfterSeconds?: number) {
    super(message);
    this.name = 'AuthRequestError';
    this.kind = kind;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

type SupabaseError = { status?: number; code?: string; message: string; retry_after?: number | string };

function retrySeconds(error: SupabaseError): number | undefined {
  const explicit = Number(error.retry_after);
  if (Number.isFinite(explicit) && explicit > 0) return Math.ceil(explicit);
  const match = error.message.match(/(?:after|in|wait)\s+(\d+)\s*(seconds?|minutes?)/i);
  if (!match) return undefined;
  return Number(match[1]) * (match[2].toLowerCase().startsWith('minute') ? 60 : 1);
}

export function classifyAuthRequestError(error: SupabaseError): AuthRequestError {
  const code = error.code?.toLowerCase();
  const message = error.message.toLowerCase();
  const retry = retrySeconds(error);
  if (/email rate limit exceeded|email quota|email send rate limit/i.test(message)) {
    return new AuthRequestError('Email sending is temporarily unavailable for this project. Please try again later or contact support.', 'project-limit');
  }
  if (code === 'over_request_rate_limit') {
    return new AuthRequestError('Too many requests were made from this connection. Please try again later.', 'request-limit', retry);
  }
  if (code === 'over_email_send_rate_limit' || error.status === 429 || /rate limit|too many|security purposes.*wait/i.test(message)) {
    return new AuthRequestError('Please wait before requesting another email.', 'cooldown', retry);
  }
  if ((error.status && error.status >= 500) || /smtp|mail.*send|email.*send/i.test(message)) {
    return new AuthRequestError('Email delivery is unavailable. Please try again later.', 'delivery');
  }
  return new AuthRequestError('Unable to send email. Please try again.', 'unknown');
}

export class AuthRequestGate {
  private busy = false;
  private retryAt = 0;

  begin(now = Date.now()): boolean {
    if (this.busy || now < this.retryAt) return false;
    this.busy = true;
    return true;
  }

  end(): void { this.busy = false; }

  delay(seconds: number, now = Date.now()): void {
    this.retryAt = now + seconds * 1000;
  }

  remaining(now = Date.now()): number {
    return Math.max(0, Math.ceil((this.retryAt - now) / 1000));
  }
}
