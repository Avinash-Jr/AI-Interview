import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid gap-8 md:grid-cols-[3fr,2fr] md:items-center">
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
            Level up with{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-sky-400 bg-clip-text text-transparent">
              AI-powered mock interviews
            </span>
          </h1>
          <p className="max-w-xl text-sm text-slate-300 sm:text-base">
            Practice real interview questions, get structured feedback, and track your
            progress. Pay per session to unlock a focused interview tailored to your role.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/pricing" className="btn-primary">
              View plans & start
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center text-sm font-medium text-slate-200 hover:text-indigo-300"
            >
              Try a free demo question
            </Link>
          </div>
          <ul className="mt-4 grid max-w-md gap-2 text-xs text-slate-300 sm:text-sm">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              AI interviewer that adapts follow‑ups to your answers.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Structured feedback on clarity, depth, and communication.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Pay only for the sessions you need via Stripe.
            </li>
          </ul>
        </div>
        <div className="card space-y-4 text-xs text-slate-200 animate-fade-in-up-delayed">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
              Live AI interview
            </div>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] text-emerald-300">
              Demo
            </span>
          </div>
          <div className="space-y-3 rounded-xl bg-slate-950/40 p-4">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">
              Question
            </p>
            <p className="text-sm text-slate-100">
              Tell me about a time you had to quickly learn a new technology to deliver a
              project. How did you approach it and what was the outcome?
            </p>
          </div>
          <div className="space-y-3 rounded-xl bg-slate-950/40 p-4">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">
              Feedback (sample)
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="font-semibold text-emerald-300">Strength</span>: Clear
                STAR structure and outcome.
              </li>
              <li>
                <span className="font-semibold text-amber-300">Improve</span>: Add more
                technical detail and metrics.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

