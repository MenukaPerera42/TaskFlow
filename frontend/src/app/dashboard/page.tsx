import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Image from 'next/image';

import { createClient } from '../../features/auth/infrastructure/supabase/server';
import { authDestination } from '../../features/auth/domain/verification-policy';
import { profileDisplayName } from '../../features/auth/domain/profile-display-name';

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

  const destination = authDestination(error ? null : user);
  if (destination !== '/dashboard') redirect(destination);
  if (!user) redirect('/login');

  const email = user.email ?? '';

  const displayName = profileDisplayName(email, user.user_metadata?.display_name);

  return (
    <main className="tf-workspace bg-[#F4F6FA] text-[#101828]">
      <div className="tf-workspace-inner mx-auto w-full max-w-[1600px] px-4 sm:px-8">

        {/* Dashboard header */}
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 py-3">

          {/* TaskFlow logo */}
          <div className="flex items-center">
            <Image
              src="/taskflow_logo.png"
              alt="TaskFlow"
              width={2172}
              height={724}
              priority
              className="h-auto w-[150px] object-contain mix-blend-multiply sm:w-[180px]"
            />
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

export default async function DashboardPage() {
  return DashboardContent();
}
