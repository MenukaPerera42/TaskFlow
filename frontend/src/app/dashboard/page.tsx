import { Suspense } from 'react';
import { redirect } from 'next/navigation';

import { createClient } from '@/features/auth/infrastructure/supabase/server';

import { LogoutButton } from '@/features/auth/presentation/components/logout-button';

import { TaskDashboard } from '@/features/tasks/presentation/components/task-dashboard';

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
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              TaskFlow
            </h1>

            <p className="text-xs text-gray-500">
              Personal Task Management
            </p>
          </div>

          <LogoutButton />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div>
          <p className="text-sm font-medium text-blue-600">
            Your workspace
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Dashboard
          </h2>

          <p className="mt-2 break-all text-sm text-gray-500">
            Welcome, {user.email ?? 'User'}
          </p>
        </div>

        <TaskDashboard key={user.id} />
      </section>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-gray-50">
          <p role="status" className="text-sm text-gray-500">
            Loading dashboard...
          </p>
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}