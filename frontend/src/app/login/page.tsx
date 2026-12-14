import type { Metadata } from 'next';

import { AuthLayout } from '@/features/auth/presentation/components/auth-layout';
import { LoginForm } from '@/features/auth/presentation/components/login-form';

export const metadata: Metadata = {
  title: 'Sign in',
};

export default function LoginPage() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}