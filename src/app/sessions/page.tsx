import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { listSessions } from "@/lib/db/sessions";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function formatSessionDate(value: Date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(value);
}

export default async function SessionsPage() {
  const { userId } = auth();
  if (!userId) {
    redirect("/login");
  }

  const sessions = await listSessions(userId, 50);

  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-in-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            Session history
          </h1>
          <p className="text-sm text-slate-300">
            Review your previous interview sessions and resume practice quickly.
          </p>
        </div>
        <Link href="/interview" className="btn-primary">
          Start new session
        </Link>
      </div>

      <div className="card overflow-hidden p-0">
        {sessions.length === 0 ? (
          <div className="space-y-2 px-6 py-8 text-center">
            <p className="text-sm text-slate-200">No sessions yet.</p>
            <p className="text-xs text-slate-400">
              Your completed and in-progress interviews will show up here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6"
              >
                <div className="space-y-1">
                  <p className="text-sm font-medium text-slate-100">
                    {session.role} ({session.level})
                  </p>
                  <p className="text-xs font-mono text-slate-500">{session.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-300">{formatSessionDate(session.createdAt)}</p>
                  <Link
                    href={`/interview?role=${encodeURIComponent(
                      session.role
                    )}&level=${encodeURIComponent(session.level)}`}
                    className="text-xs font-medium text-indigo-300 hover:text-indigo-200"
                  >
                    Reuse setup
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
