'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { LoginUseCase } from '../../application/login.use-case';
import { SupabaseAuthRepository } from '../../infrastructure/supabase/auth.repository';
import { PasswordInput } from './password-input';

export function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (loading) return;

    setError('');
    setLoading(true);

    try {
      const repository = new SupabaseAuthRepository();
      const loginUseCase = new LoginUseCase(repository);

      await loginUseCase.execute(email.trim(), password);

      router.replace('/dashboard');
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <div className="text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-[#101828]">
          Welcome back!
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#667085]">
          Your day, beautifully organized.
          <br />
          Sign in to continue.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        aria-busy={loading}
        className="mt-7 space-y-4"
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

        <PasswordInput
          id="password"
          label="Password"
          value={password}
          onChange={setPassword}
          placeholder="Enter your password"
          autoComplete="current-password"
          disabled={loading}
        />

        <div className="text-right">
          <Link href="/forgot-password" className="auth-link text-sm">Forgot Password?</Link>
        </div>

        {error && (
          <p role="alert" className="auth-error">
            {error}
            {/email.not.confirmed|email.not.verified/i.test(error) && (
              <span className="mt-2 block"><Link href="/verify-email" className="auth-link">Resend verification email</Link></span>
            )}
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

          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-[#667085]">
        New to TaskFlow?{' '}

        <Link href="/register" className="auth-link">
          Create an account
        </Link>
      </p>
    </div>
  );
}
