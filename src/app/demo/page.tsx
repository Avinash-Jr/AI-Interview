"use client";

import { useState } from "react";
import Link from "next/link";

const DEMO_QUESTION =
  "Tell me about a time you had to resolve a conflict within your team while under a tight deadline.";

const STAR_GUIDE = [
  { label: "Situation", hint: "What context were you in and why did this matter?" },
  { label: "Task", hint: "What responsibility or constraint did you own?" },
  { label: "Action", hint: "What exactly did you do, and what options did you reject?" },
  { label: "Result", hint: "What measurable outcome happened after your actions?" }
];

const STRONG_ANSWER_SIGNALS = [
  "Shows a clear decision process, not just the final result.",
  "Explains trade-offs and stakeholder communication.",
  "Includes at least one concrete metric or time impact.",
  "Ends with a lesson applied to future work."
];

export default function DemoPage() {
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;
  const speakingMinutes = (wordCount / 140).toFixed(1);

  async function handleGenerateFeedback(e: React.FormEvent) {
    e.preventDefault();
    if (!answer.trim()) return;

    setLoading(true);
    setFeedback(null);
    try {
      // In a real app this would call your AI provider.
      // For now we simulate deterministic feedback on the client.
      const base = [
        "You provided a clear description of the situation and your role.",
        "You covered the actions you took, but you could add more detail about trade-offs and options you considered.",
        "Try to quantify the impact with numbers (e.g. time saved, issues prevented, revenue protected).",
        "Highlight what you learned and how you applied it later to show growth."
      ];
      setFeedback(base.join(" "));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-in-up">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">Free demo question</h1>
        <p className="text-sm text-slate-300">
          Try one behavioral question and see an example of the kind of feedback you might
          receive in a paid session.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[3fr,2fr]">
        <div className="card space-y-4">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-slate-400">Question</p>
            <p className="mt-1 text-sm text-slate-100">{DEMO_QUESTION}</p>
          </div>

          <form onSubmit={handleGenerateFeedback} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-300">
                Your answer (2-4 minutes of talking)
              </label>
              <textarea
                className="min-h-[160px] w-full rounded-xl border border-slate-700 bg-slate-950/60 p-3 text-sm text-slate-50 outline-none ring-indigo-500/40 focus:ring"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Write your answer here as if you were speaking to an interviewer..."
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
              <span className="rounded-full border border-slate-700 px-2 py-1">Word count: {wordCount}</span>
              <span className="rounded-full border border-slate-700 px-2 py-1">
                Est. speaking time: {speakingMinutes} min
              </span>
            </div>
            <button type="submit" className="btn-primary" disabled={!answer.trim() || loading}>
              {loading ? "Analyzing..." : "Generate sample feedback"}
            </button>
          </form>

          {feedback && (
            <div className="mt-4 rounded-xl bg-slate-950/60 p-4 text-sm text-slate-200">
              <p className="mb-2 text-[11px] uppercase tracking-wide text-slate-400">Example feedback</p>
              <p>{feedback}</p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="card space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">STAR answer guide</h2>
            <div className="space-y-2">
              {STAR_GUIDE.map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-800 bg-slate-950/40 p-3">
                  <p className="text-xs font-semibold text-slate-100">{item.label}</p>
                  <p className="mt-1 text-xs text-slate-400">{item.hint}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
              Strong answer signals
            </h2>
            <ul className="space-y-2 text-xs text-slate-300 sm:text-sm">
              {STRONG_ANSWER_SIGNALS.map((signal) => (
                <li key={signal} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Link
        href="/pricing"
        className="inline-flex text-xs font-medium text-slate-300 hover:text-indigo-300"
      >
        Upgrade to a full paid interview
      </Link>
    </div>
  );
}
