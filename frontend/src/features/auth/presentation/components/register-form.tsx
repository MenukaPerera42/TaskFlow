'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

import { RegisterUseCase } from '../../application/register.use-case';
import { SupabaseAuthRepository } from '../../infrastructure/supabase/auth.repository';
import { PasswordInput } from './password-input';
import { useAuthRequest } from './use-auth-request';

export function RegisterForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] =
    useState('');
  const [error, setError] = useState('');
  const { loading, remaining, begin, end, applyError } = useAuthRequest();
  const [sent, setSent] = useState(false);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (loading || remaining) return;

    setError('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setError(
        'Password must contain at least 8 characters.',
      );
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!begin()) return;

    try {
      const repository = new SupabaseAuthRepository();

      const registerUseCase =
        new RegisterUseCase(repository);

      await registerUseCase.execute(
        fullName,
        email.trim(),
        password,
        `${window.location.origin}/auth/confirm`,
      );
      setSent(true);
    } catch (error) {
      setError(applyError(error));
    } finally {
      end();
    }
  }

  return (
    <div className="w-full">
      <div className="text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-[#101828]">
          Create account
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#667085]">
          A simpler way to manage your day.
          <br />
          Get started with TaskFlow.
        </p>
      </div>

      {sent ? (
        <div role="status" className="mt-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
          If this address is eligible for registration, check its inbox for a verification link before signing in.
          <p className="mt-3"><Link href="/verify-email" className="auth-link">Resend verification email</Link></p>
        </div>
      ) : <form
        onSubmit={handleSubmit}
        aria-busy={loading}
        className="mt-6 space-y-4"
      >
        <div>
          <label htmlFor="fullName" className="auth-label">Full name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            autoComplete="name"
            maxLength={60}
            placeholder="Your full name"
            required
            disabled={loading}
            className="tf-input"
          />
        </div>
        <div>
          <label htmlFor="email" className="auth-label">
            Email address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            autoComplete="email"
            placeholder="you@example.com"
            required
            disabled={loading}
            className="tf-input"
          />
        </div>

        <div>
          <PasswordInput
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
            placeholder="Create a password"
            autoComplete="new-password"
            minLength={8}
            disabled={loading}
          />

          <p className="mt-1.5 text-xs text-[#667085]">
            Use at least 8 characters.
          </p>
        </div>

        <PasswordInput
          id="confirmPassword"
          label="Confirm password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder="Confirm your password"
          autoComplete="new-password"
          minLength={8}
          disabled={loading}
        />

        {error && (
          <p role="alert" className="auth-error">
            {error}
          </p>
        )}
        {remaining > 0 && <p role="status" className="text-sm text-[#667085]">Try again in {remaining} seconds, or check your inbox if you already registered.</p>}
        {error && <Link href="/verify-email" className="auth-link text-sm">Already requested an account? Go to Verify Email</Link>}

        <button
          type="submit"
          disabled={loading || remaining > 0}
          className="tf-button w-full"
        >
          {loading && (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
            />
          )}

          {loading
            ? 'Creating account...'
            : 'Create account'}
        </button>
      </form>}

      <p className="mt-6 text-center text-sm text-[#667085]">
        Already have an account?{' '}

        <Link href="/login" className="auth-link">
          Sign in
        </Link>
      </p>
    </div>
  );
}
