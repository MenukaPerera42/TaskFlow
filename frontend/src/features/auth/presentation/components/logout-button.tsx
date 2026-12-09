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
    setLoading(true);
    setError('');

    try {
      const repository = new SupabaseAuthRepository();
      const logoutUseCase = new LogoutUseCase(repository);

      await logoutUseCase.execute();

      router.replace('/login');
      router.refresh();
    } catch {
      setError('Logout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleLogout}
        disabled={loading}
        className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700 disabled:opacity-50"
      >
        {loading ? 'Signing out...' : 'Sign out'}
      </button>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}