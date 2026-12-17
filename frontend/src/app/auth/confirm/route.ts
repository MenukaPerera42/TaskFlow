import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/features/auth/infrastructure/supabase/server';
import { ConfirmEmailUseCase } from '@/features/auth/application/confirm-email.use-case';

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const tokenHash = request.nextUrl.searchParams.get('token_hash');
  const type = request.nextUrl.searchParams.get('type');
  const code = request.nextUrl.searchParams.get('code');

  const confirmed = await new ConfirmEmailUseCase(supabase.auth).execute({
    tokenHash: type === 'email' ? tokenHash : null,
    code: type === 'email' ? null : code,
  });

  return NextResponse.redirect(new URL(
    confirmed ? '/dashboard' : '/verify-email?error=invalid',
    request.url,
  ));
}
