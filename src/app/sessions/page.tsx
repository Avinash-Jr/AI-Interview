"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";

type PublicSession = {
  id: string;
  role: string;
  level: string;
  createdAt: string;
};

type LoadState = "loading" | "ready" | "unauthenticated" | "error";

type SessionsResponse = {
  sessions?: PublicSession[];
  error?: string;
};

function formatSessionDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

export default function SessionsPage() {
  const { getToken, isLoaded, isSignedIn } = useAuth();
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [sessions, setSessions] = useState<PublicSession[]>([]);
  const [message, setMessage] = useState("");

  const loadSessions = useCallback(async (signal?: AbortSignal) => {
    setLoadState("loading");
    setMessage("");

    try {
      if (!isLoaded) {
        return;
      }

      if (!isSignedIn) {
        setSessions([]);
        setLoadState("unauthenticated");
        setMessage("Log in to view your interview sessions.");
        return;
      }

      const token = await getToken();
      if (!token) {
        throw new Error("Unable to read your sign-in token.");
      }

      const res = await fetch("/api/sessions?limit=50", {
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`
        },
        signal
      });

      const data = (await res.json().catch(() => ({}))) as SessionsResponse;

      if (res.status === 401) {
        setSessions([]);
        setLoadState("unauthenticated");
        setMessage(data.error ?? "Log in to view your interview sessions.");
        return;
      }

      if (!res.ok) {
        throw new Error(data.error ?? "Unable to load interview sessions.");
      }

      setSessions(Array.isArray(data.sessions) ? data.sessions : []);
      setLoadState("ready");
    } catch (err) {
      const isAbort =
        err instanceof DOMException && err.name === "AbortError";
      setSessions([]);
      setLoadState("error");
      setMessage(
        isAbort
          ? "Session history is taking too long to respond. Please try again."
          : err instanceof Error
          ? err.message
          : "Unable to load interview sessions."
      );
    }
  }, [getToken, isLoaded, isSignedIn]);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);

    void loadSessions(controller.signal).finally(() => {
      window.clearTimeout(timeout);
    });

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [loadSessions]);

  function renderContent() {
    if (loadState === "loading") {
      return (
        <div className="space-y-3 px-6 py-8 text-center">
          <p className="text-sm text-slate-200">Loading sessions...</p>
          <div className="mx-auto h-1.5 w-36 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-indigo-400" />
          </div>
        </div>
      );
    }

    if (loadState === "unauthenticated") {
      return (
        <div className="space-y-4 px-6 py-8 text-center">
          <div className="space-y-2">
            <p className="text-sm text-slate-200">Log in to view sessions.</p>
            <p className="text-xs text-slate-400">{message}</p>
          </div>
          <Link href="/login" className="btn-primary">
            Log in
          </Link>
        </div>
      );
    }

    if (loadState === "error") {
      return (
        <div className="space-y-4 px-6 py-8 text-center">
          <div className="space-y-2">
            <p className="text-sm text-slate-200">Could not load sessions.</p>
            <p className="text-xs text-amber-300">{message}</p>
          </div>
          <button type="button" onClick={() => void loadSessions()} className="btn-primary">
            Try again
          </button>
        </div>
      );
    }

    if (sessions.length === 0) {
      return (
        <div className="space-y-2 px-6 py-8 text-center">
          <p className="text-sm text-slate-200">No sessions yet.</p>
          <p className="text-xs text-slate-400">
            Your completed and in-progress interviews will show up here.
          </p>
        </div>
      );
    }

    return (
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
              <p className="text-xs text-slate-300">
                {formatSessionDate(session.createdAt)}
              </p>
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
    );
  }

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
        {renderContent()}
      </div>
    </div>
  );
}
