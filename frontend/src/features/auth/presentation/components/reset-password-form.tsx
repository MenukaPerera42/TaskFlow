'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { createClient } from '../../infrastructure/supabase/client';
import { SupabaseAuthRepository } from '../../infrastructure/supabase/auth.repository';
import { PasswordInput } from './password-input';

export function ResetPasswordForm() {
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const query = new URLSearchParams(window.location.search);
    const authError = hash.get('error_description') || query.get('error_description');
    if (authError) { queueMicrotask(() => setError(authError.replaceAll('+', ' '))); return; }
    if (!query.get('code') && hash.get('type') !== 'recovery') {
      queueMicrotask(() => setError('This reset link is invalid or expired. Request a new one.'));
      return;
    }
    async function validate() {
      let { data: { session } } = await supabase.auth.getSession();
      const code = query.get('code');
      if (!session && code) {
        const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
        if (exchangeError) { setError(exchangeError.message); return; }
        session = data.session;
      }
      if (session) {
        window.history.replaceState({}, '', '/reset-password');
        setReady(true);
      } else setError('This reset link is invalid or expired. Request a new one.');
    }
    void validate();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError('');
    if (password.length < 8) { setError('Password must contain at least 8 characters.'); return; }
    if (password !== confirmation) { setError('Passwords do not match.'); return; }
    setLoading(true);
    try {
      await new SupabaseAuthRepository().updatePassword(password);
      setSuccess(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to reset password. Please try again.');
    } finally { setLoading(false); }
  }

  return <div className="w-full text-center">
    <h1 className="text-4xl font-semibold tracking-tight text-[#101828]">Choose a new password</h1>
    <p className="mt-3 text-sm leading-6 text-[#667085]">Use at least 8 characters.</p>
    {success ? <p role="status" className="mt-7 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700">Your password has been updated. You can now sign in.</p> : ready ?
      <form onSubmit={submit} className="mt-7 space-y-4 text-left" aria-busy={loading}>
        <PasswordInput id="new-password" label="New password" value={password} onChange={setPassword} placeholder="Enter new password" autoComplete="new-password" disabled={loading} minLength={8} />
        <PasswordInput id="confirm-password" label="Confirm password" value={confirmation} onChange={setConfirmation} placeholder="Confirm new password" autoComplete="new-password" disabled={loading} />
        {error && <p role="alert" className="auth-error">{error}</p>}
        <button className="tf-button w-full" disabled={loading}>{loading ? 'Updating...' : 'Update password'}</button>
      </form> : <p role={error ? 'alert' : 'status'} className={error ? 'auth-error mt-7' : 'mt-7 text-sm text-[#667085]'}>{error || 'Checking reset link...'}</p>}
    <p className="mt-7 text-sm"><Link href={error && !ready ? '/forgot-password' : '/login'} className="auth-link">{error && !ready ? 'Request a new link' : 'Back to sign in'}</Link></p>
  </div>;
}
