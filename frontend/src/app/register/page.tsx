import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/features/auth/infrastructure/supabase/server';
import { authDestination } from '@/features/auth/domain/verification-policy';

import { AuthLayout } from '@/features/auth/presentation/components/auth-layout';
import { RegisterForm } from '@/features/auth/presentation/components/register-form';

export const metadata: Metadata = {
  title: 'Create account',
};

export default async function RegisterPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect(authDestination(user));
  return (
    <AuthLayout>
      <RegisterForm />
    </AuthLayout>
  );
}