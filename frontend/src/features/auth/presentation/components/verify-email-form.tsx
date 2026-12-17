'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { SupabaseAuthRepository } from '../../infrastructure/supabase/auth.repository';
import { useAuthRequest } from './use-auth-request';

export function VerifyEmailForm({ invalidLink = false }: { invalidLink?: boolean }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const { loading, remaining, begin, end, applyError } = useAuthRequest();

  async function resend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!begin()) return;
    setError('');
    setMessage('');
    try {
      await new SupabaseAuthRepository().resendVerification(
        email.trim(), `${window.location.origin}/auth/confirm`,
      );
      setMessage('If this account is awaiting verification, a new email is on its way. Check your inbox.');
    } catch (cause) {
      setError(applyError(cause));
    } finally {
      end();
    }
  }

  return <div className="w-full text-center">
    <h1 className="text-4xl font-semibold tracking-tight text-[#101828]">Verify your email</h1>
    <p className="mt-3 text-sm leading-6 text-[#667085]">
      {invalidLink ? 'This verification link is invalid or expired. Request a new one.' : 'Check your inbox and open the verification link before signing in.'}
    </p>
    <form onSubmit={resend} aria-busy={loading} className="mt-7 space-y-4 text-left">
      <div><label htmlFor="verification-email" className="auth-label">Email address</label>
        <input id="verification-email" type="email" autoComplete="email" required disabled={loading} value={email} onChange={(event) => setEmail(event.target.value)} className="tf-input" placeholder="you@example.com" /></div>
      {error && <p role="alert" className="auth-error">{error}</p>}
      {remaining > 0 && <p role="status" className="text-sm text-[#667085]">Try again in {remaining} seconds.</p>}
      {message && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
      <button type="submit" disabled={loading || remaining > 0} className="tf-button w-full">{loading ? 'Sending...' : 'Resend verification email'}</button>
    </form>
    <p className="mt-7 text-sm"><Link href="/login" className="auth-link">Back to sign in</Link></p>
  </div>;
}
