import type { Metadata } from 'next';
import { AuthLayout } from '@/features/auth/presentation/components/auth-layout';
import { ForgotPasswordForm } from '@/features/auth/presentation/components/forgot-password-form';
export const metadata: Metadata = { title: 'Forgot password' };
export default function ForgotPasswordPage() { return <AuthLayout><ForgotPasswordForm /></AuthLayout>; }
