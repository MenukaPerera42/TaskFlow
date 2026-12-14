import type { Metadata } from 'next';

import { AuthLayout } from '@/features/auth/presentation/components/auth-layout';
import { RegisterForm } from '@/features/auth/presentation/components/register-form';

export const metadata: Metadata = {
  title: 'Create account',
};

export default function RegisterPage() {
  return (
    <AuthLayout>
      <RegisterForm />
    </AuthLayout>
  );
}