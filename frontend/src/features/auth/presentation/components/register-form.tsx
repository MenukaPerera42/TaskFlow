'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { RegisterUseCase } from '../../application/register.use-case';
import { SupabaseAuthRepository } from '../../infrastructure/supabase/auth.repository';
import { PasswordInput } from './password-input';

export function RegisterForm() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] =
    useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (loading) return;

    setError('');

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

    setLoading(true);

    try {
      const repository = new SupabaseAuthRepository();

      const registerUseCase =
        new RegisterUseCase(repository);

      await registerUseCase.execute(
        email.trim(),
        password,
      );

      router.replace('/dashboard');
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Registration failed. Please try again.',
      );
    } finally {
      setLoading(false);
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

      <form
        onSubmit={handleSubmit}
        aria-busy={loading}
        className="mt-6 space-y-4"
      >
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

        <button
          type="submit"
          disabled={loading}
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
      </form>

      <p className="mt-6 text-center text-sm text-[#667085]">
        Already have an account?{' '}

        <Link href="/login" className="auth-link">
          Sign in
        </Link>
      </p>
    </div>
  );
}