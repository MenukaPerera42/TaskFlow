'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { SupabaseAuthRepository } from '../../infrastructure/supabase/auth.repository';
import { useAuthRequest } from './use-auth-request';

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const { loading, remaining, begin, end, applyError } = useAuthRequest();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!begin()) return;
    setError('');
    try {
      await new SupabaseAuthRepository().requestPasswordReset(
        email.trim(), `${window.location.origin}/reset-password`,
      );
      setSent(true);
    } catch (cause) {
      setError(applyError(cause));
    } finally {
      end();
    }
  }

  return <div className="w-full text-center">
    <h1 className="text-4xl font-semibold tracking-tight text-[#101828]">Reset your password</h1>
    <p className="mt-3 text-sm leading-6 text-[#667085]">Enter your email address and we’ll send you a reset link.</p>
    {sent ? <p role="status" className="mt-7 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700">If an account exists for this email, a reset link is on its way. Check your inbox.</p> :
      <form onSubmit={submit} className="mt-7 space-y-4 text-left" aria-busy={loading}>
        <div><label htmlFor="email" className="auth-label">Email address</label><input id="email" type="email" autoComplete="email" required disabled={loading} value={email} onChange={(event) => setEmail(event.target.value)} className="tf-input" placeholder="you@example.com" /></div>
        {error && <p role="alert" className="auth-error">{error}</p>}
        {remaining > 0 && <p role="status" className="text-sm text-[#667085]">Try again in {remaining} seconds.</p>}
        <button className="tf-button w-full" disabled={loading || remaining > 0}>{loading ? 'Sending...' : 'Send reset link'}</button>
      </form>}
    <p className="mt-7 text-sm"><Link href="/login" className="auth-link">Back to sign in</Link></p>
  </div>;
}
