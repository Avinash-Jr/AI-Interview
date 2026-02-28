import Link from "next/link";

const PLATFORM_STATS = [
  { label: "Interview templates", value: "40+" },
  { label: "Skill areas", value: "12" },
  { label: "Avg session length", value: "28 min" },
  { label: "Feedback dimensions", value: "6" }
];

const HOW_IT_WORKS = [
  {
    title: "Choose role and level",
    description:
      "Pick the role focus and target level so the interviewer adjusts difficulty immediately."
  },
  {
    title: "Run your interview",
    description:
      "Answer in chat or live mode while the AI asks follow-ups based on your previous response."
  },
  {
    title: "Review and iterate",
    description:
      "Use session history to compare progress, then launch the next focused round with one click."
  }
];

const INTERVIEW_TRACKS = [
  {
    name: "Frontend engineering",
    focus: "React architecture, performance trade-offs, debugging communication"
  },
  {
    name: "Backend engineering",
    focus: "API design, reliability, data modeling, observability decisions"
  },
  {
    name: "System design",
    focus: "Scalability planning, bottleneck analysis, consistency reasoning"
  },
  {
    name: "Behavioral leadership",
    focus: "Ownership, conflict resolution, stakeholder alignment under pressure"
  }
];

export default function HomePage() {
  return (
    <div className="space-y-12">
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
              AI interviewer that adapts follow-ups to your answers.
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
          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-400">
            <span className="rounded-full border border-slate-700 px-2 py-1">Role-aware prompts</span>
            <span className="rounded-full border border-slate-700 px-2 py-1">Session tracking</span>
            <span className="rounded-full border border-slate-700 px-2 py-1">Fast feedback loop</span>
          </div>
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
            <p className="text-[11px] uppercase tracking-wide text-slate-400">Question</p>
            <p className="text-sm text-slate-100">
              Tell me about a time you had to quickly learn a new technology to deliver a
              project. How did you approach it and what was the outcome?
            </p>
          </div>
          <div className="space-y-3 rounded-xl bg-slate-950/40 p-4">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">Feedback (sample)</p>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="font-semibold text-emerald-300">Strength</span>: Clear STAR
                structure and outcome.
              </li>
              <li>
                <span className="font-semibold text-amber-300">Improve</span>: Add more technical
                detail and metrics.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PLATFORM_STATS.map((stat) => (
          <div key={stat.label} className="card p-4">
            <p className="text-2xl font-semibold text-slate-50">{stat.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[3fr,2fr]">
        <div className="card space-y-5">
          <h2 className="text-lg font-semibold text-slate-50">How the practice loop works</h2>
          <ol className="space-y-4">
            {HOW_IT_WORKS.map((item, idx) => (
              <li key={item.title} className="flex gap-3">
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-200">
                  {idx + 1}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-100">{item.title}</p>
                  <p className="text-xs text-slate-400 sm:text-sm">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold text-slate-50">Popular interview tracks</h2>
          <div className="space-y-3">
            {INTERVIEW_TRACKS.map((track) => (
              <div key={track.name} className="rounded-xl border border-slate-800 bg-slate-950/40 p-3">
                <p className="text-sm font-medium text-slate-100">{track.name}</p>
                <p className="mt-1 text-xs text-slate-400">{track.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-slate-50">Build interview momentum every week</h2>
            <p className="max-w-2xl text-sm text-slate-300">
              Run one focused round per role, review your weak spots, and reuse sessions to
              practice tighter answers with clearer impact.
            </p>
          </div>
          <Link href="/interview" className="btn-primary">
            Start a new interview
          </Link>
        </div>
      </section>
    </div>
  );
}
