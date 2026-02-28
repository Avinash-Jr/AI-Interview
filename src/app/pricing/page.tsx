import Link from "next/link";

const SESSION_PRICE_DISPLAY = "$9";

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 animate-fade-in-up">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-50">
          Simple pricing for focused practice
        </h1>
        <p className="max-w-xl text-sm text-slate-300">
          Pay per mock interview session. Each session includes a tailored question set,
          live AI follow‑ups, and structured feedback you can export.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card flex flex-col justify-between animate-fade-in-up">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-slate-50">Single session</h2>
            <p className="flex items-baseline gap-1">
              <span className="text-3xl font-semibold text-slate-50">
                {SESSION_PRICE_DISPLAY}
              </span>
              <span className="text-xs text-slate-400">per interview</span>
            </p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>~30 minutes of AI-led questions</li>
              <li>Role and level selection (e.g. frontend, backend, system design)</li>
              <li>Instant written feedback and improvement suggestions</li>
            </ul>
          </div>
          <div className="mt-6 space-y-2">
            <Link href="/interview" className="btn-primary w-full text-center">
              Start interview (no online payment)
            </Link>
            <p className="text-[11px] text-slate-500">
              This starter does not ship with a built-in gateway. In India, you can plug
              in a provider like Razorpay, Cashfree, or PhonePe by replacing this button
              with their Checkout widget and calling your own backend route to mark the
              session as paid.
            </p>
          </div>
        </div>

        <div className="card flex flex-col justify-between border-indigo-500/60 bg-slate-900/80 animate-fade-in-up-delayed">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-50">Practice pack</h2>
              <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[11px] text-indigo-200">
                Coming soon
              </span>
            </div>
            <p className="text-sm text-slate-300">
              Multiple sessions for a discounted price. Ideal if you are preparing for
              several interviews over a few weeks.
            </p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Credit-based access to multiple interviews</li>
              <li>Track progress over time</li>
              <li>Mix of behavioral and technical rounds</li>
            </ul>
          </div>
          <button className="mt-6 w-full cursor-not-allowed rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-400">
            Not available yet
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        To go live with payments in India, integrate a local provider (for example
        Razorpay in test mode) and, on successful payment, create or update an interview
        session in the database using the existing `/api/sessions` endpoint.
      </p>

      <Link
        href="/"
        className="inline-flex text-xs font-medium text-slate-300 hover:text-indigo-300"
      >
        ← Back to home
      </Link>
    </div>
  );
}

