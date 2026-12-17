import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/features/auth/infrastructure/supabase/server';
import { AuthLayout } from '@/features/auth/presentation/components/auth-layout';
import { VerifyEmailForm } from '@/features/auth/presentation/components/verify-email-form';

export const metadata: Metadata = { title: 'Verify email' };

export default async function VerifyEmailPage({ searchParams }: PageProps<'/verify-email'>) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user?.email_confirmed_at && params.error !== 'invalid') redirect('/dashboard');
  return <AuthLayout><VerifyEmailForm invalidLink={params.error === 'invalid'} /></AuthLayout>;
}
