import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import Link from "next/link";
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  UserButton
} from "@clerk/nextjs";
import { StarfieldBackground } from "@/components/StarfieldBackground";

export const metadata: Metadata = {
  title: "AI Interview Platform",
  description: "Practice realistic AI-powered interviews with payments."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const clerkPublishableKey =
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? process.env.CLERK_PUBLISHABLE_KEY;
  const clerkEnabled = Boolean(clerkPublishableKey);

  const page = (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <StarfieldBackground />
        <div className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-4 sm:px-6 lg:px-8 lg:py-8">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500 text-lg font-bold">
                AI
              </div>
              <div>
                <div className="text-sm font-semibold tracking-wide text-slate-100">
                  AI Interview
                </div>
                <div className="text-xs text-slate-400">
                  Mock interviews with instant feedback
                </div>
              </div>
            </Link>
            <nav className="flex flex-1 flex-wrap items-center justify-end gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-4 text-slate-300">
                <Link
                  href="/"
                  className="hidden text-xs font-medium hover:text-indigo-300 sm:inline"
                >
                  Home
                </Link>
                <Link
                  href="/pricing"
                  className="text-xs font-medium hover:text-indigo-300"
                >
                  Pricing
                </Link>
                <Link
                  href="/demo"
                  className="hidden text-xs font-medium hover:text-indigo-300 sm:inline"
                >
                  Demo
                </Link>
                <Link
                  href="/live-interview"
                  className="hidden text-xs font-medium hover:text-indigo-300 sm:inline"
                >
                  Live interview
                </Link>
                {clerkEnabled && (
                  <SignedIn>
                    <Link
                      href="/sessions"
                      className="hidden text-xs font-medium hover:text-indigo-300 sm:inline"
                    >
                      Sessions
                    </Link>
                  </SignedIn>
                )}
              </div>
              <div className="flex items-center gap-2">
                {clerkEnabled ? (
                  <>
                    <SignedOut>
                      <Link
                        href="/login"
                        className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800/70 sm:text-sm"
                      >
                        Log in
                      </Link>
                      <Link href="/signup" className="btn-primary text-xs sm:text-sm">
                        Sign up
                      </Link>
                    </SignedOut>
                    <SignedIn>
                      <UserButton afterSignOutUrl="/" />
                    </SignedIn>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800/70 sm:text-sm"
                    >
                      Log in
                    </Link>
                    <Link href="/signup" className="btn-primary text-xs sm:text-sm">
                      Sign up
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </header>
          <main className="flex-1 pb-8 sm:pb-10">{children}</main>
          <footer className="mt-4 border-t border-slate-800 pt-4 text-[11px] text-slate-500 sm:text-xs">
            Built for practice only. Integrate your own AI provider and payment gateway to go
            live.
          </footer>
        </div>
      </body>
    </html>
  );

  if (!clerkEnabled) {
    return page;
  }

  return <ClerkProvider publishableKey={clerkPublishableKey}>{page}</ClerkProvider>;
}
