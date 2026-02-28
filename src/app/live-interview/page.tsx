"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type ChatTurn = {
  from: "user" | "ai";
  content: string;
};

const SPEAKING_CHECKLIST = [
  "Lead with context in one sentence.",
  "Explain your decision and one rejected option.",
  "Quantify impact in at least one metric.",
  "Close with what you learned."
];

const QUICK_PROMPTS = [
  "Can you challenge me with a deeper follow-up?",
  "Please give me feedback on clarity.",
  "Ask a system design version of this question."
];

function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function LiveInterviewPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [streamError, setStreamError] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [chat, setChat] = useState<ChatTurn[]>([
    {
      from: "ai",
      content:
        "Welcome to your live interview room. When you are ready, turn on your camera and briefly introduce yourself."
    }
  ]);

  useEffect(() => {
    const videoEl = videoRef.current;
    return () => {
      if (videoEl && videoEl.srcObject instanceof MediaStream) {
        videoEl.srcObject.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  useEffect(() => {
    if (!cameraOn) {
      return;
    }

    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [cameraOn]);

  async function handleToggleCamera() {
    if (cameraOn && videoRef.current && videoRef.current.srcObject instanceof MediaStream) {
      videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
      setCameraOn(false);
      return;
    }

    try {
      setStreamError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraOn(true);
    } catch (err) {
      console.error(err);
      setStreamError("Unable to access camera. Please check browser permissions and try again.");
    }
  }

  function addChatTurn(turn: ChatTurn) {
    setChat((prev) => [...prev, turn]);
  }

  function generateAiReply(message: string): string {
    if (message.length < 40) {
      return "Tell me a bit more about that. What was your role and what impact did this have on your team or company?";
    }
    return "Thanks for the detailed response. What do you think you could improve if you were in the same situation again?";
  }

  function handleSendChat(e: React.FormEvent) {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const content = chatInput.trim();
    setChatInput("");
    addChatTurn({ from: "user", content });

    const reply = generateAiReply(content);
    setTimeout(() => {
      addChatTurn({ from: "ai", content: reply });
    }, 400);
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 animate-fade-in-up">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-50 sm:text-2xl">Live video interview</h1>
          <p className="text-xs text-slate-400 sm:text-sm">
            Practice answering out loud while you chat with the AI interviewer in real time.
          </p>
        </div>
        <Link href="/sessions" className="text-xs font-medium text-slate-300 hover:text-indigo-300">
          View session history
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[3fr,2fr]">
        <div className="card flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Video preview
            </span>
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <span
                className={`rounded-full px-2 py-1 ${
                  cameraOn ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-300"
                }`}
              >
                {cameraOn ? "Live" : "Idle"}
              </span>
              <span className="rounded-full border border-slate-700 px-2 py-1">
                Session {formatDuration(elapsedSeconds)}
              </span>
            </div>
          </div>
          <div className="relative mt-1 aspect-video overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-full w-full object-cover"
            />
            {!cameraOn && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-slate-400 sm:text-sm">
                <span className="rounded-full bg-slate-900/70 px-3 py-1">
                  Camera is off. Turn it on when you are ready.
                </span>
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleCamera}
              className="btn-primary px-3 py-1.5 text-xs sm:text-sm"
            >
              {cameraOn ? "Turn camera off" : "Turn camera on"}
            </button>
            <button
              type="button"
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-slate-500"
              onClick={() => setElapsedSeconds(0)}
            >
              Reset timer
            </button>
          </div>
          {streamError && <p className="text-xs text-amber-300">{streamError}</p>}
        </div>

        <div className="space-y-4">
          <div className="card flex min-h-[320px] flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Interview chat
              </span>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto rounded-xl bg-slate-950/40 p-3 text-sm">
              {chat.map((t, idx) => (
                <div key={idx} className={`flex ${t.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl border px-3 py-2 text-xs sm:text-sm transition-transform duration-150 ${
                      t.from === "user"
                        ? "border-indigo-600 bg-indigo-600/20 text-indigo-50 hover:-translate-y-0.5"
                        : "border-slate-700 bg-slate-900/80 text-slate-50 hover:-translate-y-0.5"
                    }`}
                  >
                    {t.content}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendChat} className="flex gap-2 pt-1">
              <input
                className="flex-1 rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-50 outline-none ring-indigo-500/40 focus:ring"
                placeholder="Type your answer summary or follow-up question..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button
                type="submit"
                className="btn-primary self-end px-3 py-2 text-xs sm:text-sm"
                disabled={!chatInput.trim()}
              >
                Send
              </button>
            </form>
          </div>

          <div className="card space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">Live speaking panel</h2>
            <div className="space-y-2">
              {SPEAKING_CHECKLIST.map((item) => (
                <p key={item} className="rounded-xl border border-slate-800 bg-slate-950/40 px-3 py-2 text-xs text-slate-300 sm:text-sm">
                  {item}
                </p>
              ))}
            </div>
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-wide text-slate-400">Quick prompts</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-[11px] text-slate-300 transition-colors hover:border-indigo-400 hover:text-indigo-200"
                    onClick={() => setChatInput(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 sm:text-xs">
        This page uses your local camera preview only and simulates an AI chat. For a real
        multi-user room, connect a provider like LiveKit, Daily, or your own WebRTC signaling layer.
      </p>
    </div>
  );
}
