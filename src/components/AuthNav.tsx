"use client";

import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export function SessionsNavLink({ clerkEnabled }: { clerkEnabled: boolean }) {
  if (!clerkEnabled) {
    return null;
  }

  return (
    <SignedIn>
      <Link
        href="/sessions"
        className="hidden text-xs font-medium hover:text-indigo-300 sm:inline"
      >
        Sessions
      </Link>
    </SignedIn>
  );
}

export function AuthNav({ clerkEnabled }: { clerkEnabled: boolean }) {
  if (!clerkEnabled) {
    return (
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
    );
  }

  return (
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
  );
}
