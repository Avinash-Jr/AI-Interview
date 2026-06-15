"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";

type Turn = {
  from: "system" | "user" | "ai";
  content: string;
};

const INITIAL_QUESTION =
  "Welcome! Let’s start with a classic: Tell me about a challenging engineering problem you solved recently. How did you approach it and what was the impact?";

function normalizeQueryValue(value: string | null, fallback: string) {
  if (!value) {
    return fallback;
  }
  const normalized = value.trim().toLowerCase();
  return normalized || fallback;
}

export default function InterviewPage() {
  const { getToken, isLoaded, isSignedIn } = useAuth();
  const [turns, setTurns] = useState<Turn[]>([
    { from: "system", content: "Session started. This is a sample flow." },
    { from: "ai", content: INITIAL_QUESTION }
  ]);
  const [input, setInput] = useState("");
  const [followupCount, setFollowupCount] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [context, setContext] = useState({ role: "software-engineer", level: "mid" });

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    let cancelled = false;

    async function createInterviewSession() {
      try {
        if (!isSignedIn) {
          throw new Error("Sign in required to save sessions.");
        }

        const token = await getToken();
        if (!token) {
          throw new Error("Unable to read your sign-in token.");
        }

        const params =
          typeof window !== "undefined"
            ? new URLSearchParams(window.location.search)
            : null;
        const stripeSessionId = params?.get("session_id") ?? null;
        const role = normalizeQueryValue(params?.get("role") ?? null, "software-engineer");
        const level = normalizeQueryValue(params?.get("level") ?? null, "mid");

        if (!cancelled) {
          setContext({ role, level });
        }

        const res = await fetch("/api/sessions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            role,
            level,
            stripeSessionId
          })
        });
        if (!res.ok) {
          throw new Error(`Failed with status ${res.status}`);
        }
        const data = (await res.json()) as { id: string };
        if (!cancelled) {
          setSessionId(data.id);
        }
      } catch (err) {
        console.error("Unable to create interview session", err);
        if (!cancelled) {
          setSessionError(
            "Unable to persist this interview session. The chat will still work, but nothing will be saved to a database yet."
          );
        }
      }
    }

    createInterviewSession();

    return () => {
      cancelled = true;
    };
  }, [getToken, isLoaded, isSignedIn]);

  function addTurn(newTurn: Turn) {
    setTurns((t) => [...t, newTurn]);
  }

  function generateFollowup(answer: string): string {
    const n = followupCount;
    const baseFollowups = [
      "What trade‑offs did you consider when choosing your approach?",
      "How did you validate that your solution actually solved the problem?",
      "If you had another week, what would you improve or change?",
      "How did you communicate progress and risks to stakeholders?"
    ];
    const idx = n % baseFollowups.length;
    const prefix =
      answer.length > 400
        ? "Thanks for the detailed answer. "
        : "Thanks, that helps. ";
    return prefix + baseFollowups[idx];
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setInput("");
    addTurn({ from: "user", content: userText });

    const followup = generateFollowup(userText);
    setTimeout(() => {
      addTurn({ from: "ai", content: followup });
      setFollowupCount((c) => c + 1);
    }, 300);
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 animate-fade-in-up">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-slate-50">
            Mock interview session
          </h1>
          <p className="text-xs text-slate-400">
            This page represents a simple AI‑driven back‑and‑forth. Wire it to your actual
            AI backend to go fully live.
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Role: <span className="text-slate-300">{context.role}</span> | Level:{" "}
            <span className="text-slate-300">{context.level}</span>
          </p>
          {sessionId && (
            <p className="mt-1 text-[11px] text-slate-500">
              Session ID: <span className="font-mono text-slate-300">{sessionId}</span>
            </p>
          )}
          {sessionError && (
            <p className="mt-1 text-[11px] text-amber-400">{sessionError}</p>
          )}
        </div>
        <Link
          href="/pricing"
          className="text-[11px] font-medium text-slate-300 hover:text-indigo-300"
        >
          Billing & sessions
        </Link>
      </div>

      <div className="card flex min-h-[360px] flex-col gap-4">
        <div className="flex-1 space-y-3 overflow-y-auto rounded-xl bg-slate-950/40 p-4 text-sm">
          {turns.map((t, idx) => (
            <div
              key={idx}
              className={`flex ${t.from === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl border px-3 py-2 transition-transform duration-150 ${
                  t.from === "user"
                    ? "border-indigo-600 bg-indigo-600/20 text-indigo-50 hover:-translate-y-0.5"
                    : t.from === "ai"
                    ? "border-slate-700 bg-slate-900/80 text-slate-50 hover:-translate-y-0.5"
                    : "border-emerald-700 bg-emerald-900/30 text-emerald-100 text-xs hover:-translate-y-0.5"
                }`}
              >
                {t.content}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="flex gap-2 pt-1">
          <textarea
            className="max-h-32 min-h-[60px] flex-1 resize-none rounded-xl border border-slate-700 bg-slate-950/70 p-2 text-sm text-slate-50 outline-none ring-indigo-500/40 focus:ring"
            placeholder="Type your answer here as if speaking to the interviewer..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn-primary self-end" disabled={!input.trim()}>
            Send
          </button>
        </form>
      </div>

      <p className="text-[11px] text-slate-500">
        In production, gate this page behind a successful Stripe Checkout session (e.g.
        verify session or subscription status in middleware or per‑request checks).
      </p>
    </div>
  );
}

