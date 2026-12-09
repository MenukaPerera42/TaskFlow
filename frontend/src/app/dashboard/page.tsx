import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/features/auth/infrastructure/supabase/server';
import { LogoutButton } from '@/features/auth/presentation/components/logout-button';

async function DashboardContent() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <h1 className="text-2xl font-bold text-blue-600">
            TaskFlow
          </h1>

          <LogoutButton />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-3xl font-bold">
          Dashboard
        </h2>

        <p className="mt-2 text-gray-500">
          Welcome, {user.email ?? 'User'}
        </p>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <h3 className="text-lg font-semibold">
            Your tasks
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Task management functionality is coming next.
          </p>
        </div>
      </section>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-gray-50">
          <p className="text-gray-600">Loading dashboard...</p>
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}