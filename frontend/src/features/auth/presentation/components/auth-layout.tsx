import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({
  children,
}: AuthLayoutProps) {
  return (
    <main className="min-h-dvh bg-white text-[#101828]">
      <div className="mx-auto grid min-h-dvh w-full max-w-[1200px] lg:grid-cols-2">

        {/* Authentication section */}
        <section className="relative flex min-w-0 flex-col px-6 py-6 sm:px-10 lg:px-10">

          <div className="flex flex-1 items-center justify-center">
            <div className="w-full max-w-[400px]">

              {/* Centered TaskFlow branding */}
              <Link
                href="/login"
                className="mx-auto mb-7 flex w-fit items-center justify-center gap-2.5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#155DFB] text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path
                      d="m5 12 4 4L19 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <span className="text-2xl font-bold tracking-tight text-[#102A56]">
                  TaskFlow
                </span>
              </Link>

              {/* Login or registration form */}
              <div className="auth-content">
                {children}
              </div>

            </div>
          </div>

          {/* Footer */}
          <footer className="mt-5 py-2 text-center text-xs text-[#98A2B3]">
            © 2026 TaskFlow
          </footer>

        </section>

        {/* Illustration section */}
        <aside className="relative hidden min-w-0 items-center justify-center px-4 py-6 lg:flex">

          {/* Shorter vertical divider */}
          <div
            aria-hidden="true"
            className="absolute bottom-[18%] left-0 top-[18%] w-px bg-[#E5E7EB]"
          />

          {/* Task management illustration */}
          <div className="relative aspect-square w-full max-w-[530px] max-h-[calc(100dvh-4rem)]">
            <Image
              src="/login_page.jpg"
              alt="Minimal task management illustration"
              fill
              priority
              sizes="(min-width: 1024px) 530px, 100vw"
              className="object-contain"
            />
          </div>

        </aside>

      </div>
    </main>
  );
}