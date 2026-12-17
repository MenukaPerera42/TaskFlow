This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Password recovery and task trash

Add `http://localhost:3000/reset-password` (and the deployed equivalent) to the Supabase Authentication redirect URL allow list. The login page sends recovery emails through Supabase; the link opens the reset page, which requires a valid recovery session and a password of at least eight characters.

Apply the new task migration before running the updated backend:

```bash
cd backend
npx prisma migrate deploy --config prisma7.config.ts
```

Tasks now move to Trash when deleted. Restore and permanent deletion use authenticated, owner scoped API operations. Completed tasks appear under the Completed tab; changing their status moves them back to Active. The dashboard calendar and progress counts include active and completed tasks, but exclude Trash.

## Email verification configuration

In the same Supabase project used by the frontend and backend:

1. Enable **Confirm email** under Authentication → Providers → Email. This setting is required: with it disabled, Supabase confirms new email accounts at sign-up and no ownership check occurs.
2. Set the Authentication Site URL to the application origin. Add `http://localhost:3000/auth/confirm` and the deployed equivalent to the redirect URL allow list. Keep the existing password-reset redirect URLs.
3. Set the **Confirm signup** email template link to `{{ .RedirectTo }}?token_hash={{ .TokenHash }}&type=email`. The server callback verifies the one-use token hash and creates the session. The current default `{{ .ConfirmationURL }}` link verifies on Supabase first and redirects with a PKCE code; TaskFlow also accepts that code, but it may depend on the browser that started signup. For reliable confirmation across browsers, use the token-hash template.
4. Configure a working email sender or SMTP service for delivery. Supabase email sending and resend rate limits still apply. No database migration is needed for email verification.

Supabase's built-in email sender currently limits the entire project to two Auth emails per hour. Signup, resend, and password-reset emails share that allowance. For regular use, configure custom SMTP (or a Send Email hook), then review **Authentication → Rate Limits** in the Supabase dashboard and set the project email limit for that sender. The per-user signup and password-reset cooldown defaults to 60 seconds but may be configured separately. TaskFlow displays a countdown only when Supabase supplies a retry interval; a project email quota error has no promised one-minute retry. Keep **Confirm email** enabled.

Existing users with `email_confirmed_at` remain able to log in. New users must open the email link before the dashboard and task API will admit them. If a link expires, use **Resend verification email** on `/verify-email`. The callback accepts email token hashes and Supabase PKCE codes. It redirects invalid links without a verified session to the resend page. A reused link with an already verified server session reaches the dashboard.

### Diagnosing an unexpected dashboard after signup

The application checks Supabase's trusted `email_confirmed_at` on the root route, dashboard, and backend API. Registration is blocked while a user is already signed in; sign out before creating a different account. A successful signup must return a user with no session and no confirmation timestamp. If Supabase returns a session or an already confirmed user, TaskFlow clears that local session and shows a configuration error instead of a pending-email message. Check **Confirm email** and the confirmation link template in Supabase Authentication settings. Opening another tab shares the same browser cookies, so an older verified session can still identify the older account until it is signed out.
