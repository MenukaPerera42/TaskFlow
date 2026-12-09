import { RegisterForm } from '@/features/auth/presentation/components/register-form';

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-12">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-blue-600">
          TaskFlow
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Organize your work. Stay productive.
        </p>
      </div>

      <RegisterForm />
    </main>
  );
}