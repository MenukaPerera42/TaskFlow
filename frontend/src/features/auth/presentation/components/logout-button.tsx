'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { LogoutUseCase } from '../../application/logout.use-case';
import { SupabaseAuthRepository } from '../../infrastructure/supabase/auth.repository';

export function LogoutButton() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogout() {
    if (loading) return;

    setLoading(true);
    setError('');

    try {
      const repository =
        new SupabaseAuthRepository();

      const logoutUseCase =
        new LogoutUseCase(repository);

      await logoutUseCase.execute();

      router.replace('/login');
      router.refresh();
    } catch {
      setError(
        'Logout failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100 disabled:opacity-50"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10 17l5-5-5-5M15 12H3M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
        </svg>

        {loading ? 'Signing out...' : 'Sign out'}
      </button>

      {error && (
        <p
          role="alert"
          className="mt-2 text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}