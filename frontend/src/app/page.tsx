import { redirect } from 'next/navigation';
import { createClient } from '../features/auth/infrastructure/supabase/server';
import { authDestination } from '../features/auth/domain/verification-policy';

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  redirect(authDestination(error ? null : user));
}