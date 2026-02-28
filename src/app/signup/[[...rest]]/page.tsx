"use client";

import { SignUp } from "@clerk/nextjs";
import { authBoxAppearance } from "@/lib/ui/authBoxAppearance";

export default function SignupPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 animate-fade-in-up">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          Create an account
        </h1>
        <p className="text-sm text-slate-300">
          Set up your profile to save interview sessions and feedback.
        </p>
      </div>

      <div className="card flex justify-center border-indigo-400/45 bg-slate-900/90 ring-1 ring-indigo-400/20 shadow-[0_24px_70px_-38px_rgba(99,102,241,0.95)]">
        <SignUp appearance={authBoxAppearance} />
      </div>
    </div>
  );
}
