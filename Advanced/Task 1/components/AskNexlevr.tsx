"use client";

import { useEffect, useRef, useState } from "react";

interface ChatMessage {
  role: "user" | "helper";
  text: string;
  source?: { q: string; index: number } | null;
  mode?: "ai" | "faq" | "none";
}

interface Props {
  suggestions: string[];
}

function AnchorGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="5" r="2.6" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 7.6v11M8.2 10.4h7.6M6.5 13.5c0 3.2 2.5 5.4 5.5 5.4s5.5-2.2 5.5-5.4M4 13.8l2.5-.3M20 13.8l-2.5-.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SendIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 12h13m0 0-5.5-5.5M18 12l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MODE_BADGE: Record<ChatMessage["mode"] & string, { label: string; cls: string }> = {
  ai: { label: "AI · grounded in FAQ", cls: "text-red border-red/30 bg-red/10" },
  faq: { label: "Direct FAQ match", cls: "text-[#1d7a4a] border-[#1d7a4a]/30 bg-[#1d7a4a]/10" },
  none: { label: "Not in FAQ", cls: "text-ink-soft border-line bg-cream" },
};

export default function AskNexlevr({ suggestions }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "helper",
      text: "Hi! I answer questions about the Nexlevr internship — strictly from the FAQ on the right. Ask me anything about applying, timelines or certificates.",
      mode: "none",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || thinking) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setThinking(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        res.ok
          ? { role: "helper", text: data.answer, source: data.source, mode: data.mode }
          : { role: "helper", text: data.error ?? "Something went wrong — try again in a moment." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "helper", text: "Network hiccup — check your connection and try again." },
      ]);
    } finally {
      setThinking(false);
    }
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-[28px] border border-ink bg-paper shadow-[0_30px_70px_-45px_rgba(33,26,19,0.5)]">
      {/* header */}
      <div className="flex items-center justify-between gap-3 border-b border-line bg-cream px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-paper">
            <AnchorGlyph className="size-5" />
          </span>
          <div>
            <p className="font-display text-[15px] font-bold tracking-tight">
              Internship helper
            </p>
            <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-red" />
              </span>
              Grounded in the FAQ
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            setMessages([
              {
                role: "helper",
                text: "Fresh start — ask me about applying, timelines, cost or certificates.",
                mode: "none",
              },
            ])
          }
          className="rounded-full border border-line bg-paper px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          Reset
        </button>
      </div>

      {/* messages */}
      <div
        ref={scroller}
        className="flex h-[320px] flex-col gap-3 overflow-y-auto px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-sm leading-relaxed text-paper">
                {m.text}
              </p>
            </div>
          ) : (
            <div key={i} className="flex flex-col items-start gap-1.5">
              <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-line bg-cream px-4 py-2.5 text-sm leading-relaxed text-ink">
                {m.text}
              </div>
              {m.mode && m.mode !== "none" && (
                <div className="flex flex-wrap items-center gap-1.5 pl-1">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${MODE_BADGE[m.mode].cls}`}
                  >
                    {MODE_BADGE[m.mode].label}
                  </span>
                  {m.source && (
                    <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink-soft">
                      From FAQ {m.source.index} — “{m.source.q}”
                    </span>
                  )}
                </div>
              )}
            </div>
          ),
        )}

        {thinking && (
          <div className="flex items-center gap-1.5 pl-1" aria-hidden="true">
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="size-1.5 animate-bounce rounded-full bg-ink-soft/60"
                style={{ animationDelay: `${d * 150}ms` }}
              />
            ))}
            <span className="ml-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/70">
              Reading the FAQ…
            </span>
          </div>
        )}
      </div>

      {/* suggestions */}
      <div className="flex flex-wrap gap-2 border-t border-line px-4 pt-3 sm:px-5">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => ask(s)}
            disabled={thinking}
            className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink-soft transition hover:border-ink/30 hover:text-ink disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
          >
            {s}
          </button>
        ))}
      </div>

      {/* input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-center gap-2 p-3 sm:p-4"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about the internship…"
          aria-label="Ask the internship helper"
          maxLength={300}
          className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 transition focus:border-red focus:outline-none focus:ring-2 focus:ring-red/50"
        />
        <button
          type="submit"
          disabled={thinking || !input.trim()}
          aria-label="Send question"
          className="group grid size-11 shrink-0 place-items-center rounded-full bg-ink text-paper transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          <SendIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </form>
    </div>
  );
}
