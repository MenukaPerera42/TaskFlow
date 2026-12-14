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

              {/* TaskFlow logo */}
              <Link
                href="/login"
                className="mx-auto mb-5 block w-fit"
              >
                <Image
                  src="/taskflow_logo.png"
                  alt="TaskFlow"
                  width={2172}
                  height={724}
                  priority
                  className="h-auto w-[230px] object-contain sm:w-[260px]"
                />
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

          {/* Vertical divider */}
          <div
            aria-hidden="true"
            className="absolute bottom-[18%] left-0 top-[18%] w-px bg-[#E5E7EB]"
          />

          {/* Illustration */}
          <div className="relative aspect-square w-full max-w-[470px] max-h-[calc(100dvh-4rem)]">
            <Image
              src="/login_page.jpg"
              alt="Task management illustration"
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