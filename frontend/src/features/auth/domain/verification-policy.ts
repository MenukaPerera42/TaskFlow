
export interface VerifiedUser {
  email_confirmed_at?: string | null;
}

export function authDestination(user: VerifiedUser | null): '/login' | '/verify-email' | '/dashboard' {
  if (!user) return '/login';
  return user.email_confirmed_at ? '/dashboard' : '/verify-email';
}

export interface SignupResult {
  user: { id: string; email?: string | null; email_confirmed_at?: string | null } | null;
  session: unknown | null;
}

export function assertPendingSignup(result: SignupResult): void {
  if (!result.user) throw new Error('Registration failed. Please try again.');
  if (result.session || result.user.email_confirmed_at) {
    throw new Error('Email verification is not configured correctly. Contact the application administrator.');
  }
}

export function signupRequest(fullName: string, email: string, password: string, redirectTo: string) {
  return {
    email,
    password,
    options: { emailRedirectTo: redirectTo, data: { display_name: fullName } },
  };
}
