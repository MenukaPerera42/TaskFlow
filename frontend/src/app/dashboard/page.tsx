import { Suspense } from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { createClient } from '../../features/auth/infrastructure/supabase/server';

import { LogoutButton } from '../../features/auth/presentation/components/logout-button';

import { ProfileMenu } from '../../features/auth/presentation/components/profile-menu';

import { TaskDashboard } from '../../features/tasks/presentation/components/task-dashboard';

import './dashboard-layout.css';

export const metadata: Metadata = {
  title: 'Dashboard',
};

async function DashboardContent() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  const email = user.email ?? '';

  const fallbackName =
    email.split('@')[0] || 'TaskFlow user';

  const formattedFallbackName =
    fallbackName.charAt(0).toUpperCase() +
    fallbackName.slice(1);

  const savedName =
    user.user_metadata?.display_name;

  const displayName =
    typeof savedName === 'string' && savedName.trim()
      ? savedName.trim()
      : formattedFallbackName;

  return (
    <main className="tf-workspace bg-[#F4F6FA] text-[#101828]">
      <div className="tf-workspace-inner mx-auto w-full max-w-[1600px] px-4 sm:px-8">

        {/* Fixed dashboard header */}
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 py-3">

          {/* TaskFlow branding */}
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155DFB] text-white">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path
                  d="m5 12 4 4L19 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#102A56] sm:text-xl">
                TaskFlow
              </h1>

              <p className="text-[11px] text-[#667085]">
                Personal workspace
              </p>
            </div>
          </div>

          {/* Profile and sign out */}
          <div className="flex items-center gap-1 sm:gap-3">
            <ProfileMenu
              key={user.id}
              displayName={displayName}
              email={email}
            />

            <LogoutButton />
          </div>
        </header>

        {/* Dashboard workspace */}
        <TaskDashboard key={user.id} />

      </div>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-dvh items-center justify-center bg-[#F4F6FA]">
          <div
            role="status"
            className="flex items-center gap-3"
          >
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-100 border-t-blue-600" />

            <span className="text-sm text-[#667085]">
              Loading workspace...
            </span>
          </div>
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}