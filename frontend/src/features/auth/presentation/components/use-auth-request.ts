'use client';

import { useEffect, useRef, useState } from 'react';
import { AuthRequestError, AuthRequestGate } from '../../domain/auth-request';

export function useAuthRequest() {
  const gate = useRef(new AuthRequestGate());
  const [loading, setLoading] = useState(false);
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    if (remaining === 0) return;
    const timer = window.setInterval(() => setRemaining(gate.current.remaining()), 250);
    return () => window.clearInterval(timer);
  }, [remaining]);

  function begin(): boolean {
    if (!gate.current.begin()) return false;
    setLoading(true);
    return true;
  }

  function end(): void {
    gate.current.end();
    setLoading(false);
  }

  function applyError(cause: unknown): string {
    if (cause instanceof AuthRequestError && cause.retryAfterSeconds) {
      gate.current.delay(cause.retryAfterSeconds);
      setRemaining(gate.current.remaining());
    }
    return cause instanceof Error ? cause.message : 'Request failed. Please try again.';
  }

  return { loading, remaining, begin, end, applyError };
}
