import type { Metadata } from 'next';
import { AuthLayout } from '@/features/auth/presentation/components/auth-layout';
import { ResetPasswordForm } from '@/features/auth/presentation/components/reset-password-form';
export const metadata: Metadata = { title: 'Reset password' };
export default function ResetPasswordPage() { return <AuthLayout><ResetPasswordForm /></AuthLayout>; }
