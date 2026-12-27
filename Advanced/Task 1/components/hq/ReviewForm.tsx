"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  submissionId: string;
  defaultXp: number;
  onDone?: () => void;
}

/**
 * Inline review widget: approve (award XP, editable) or request changes.
 * Both verdicts require written feedback so interns always get a reason.
 */
export default function ReviewForm({ submissionId, defaultXp, onDone }: Props) {
  const router = useRouter();
  const [feedback, setFeedback] = useState("");
  const [xp, setXp] = useState(String(defaultXp));
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<"approve" | "request_changes" | null>(null);

  async function review(action: "approve" | "request_changes") {
    setError(null);
    setBusy(action);
    try {
      const res = await fetch(`/api/hq/submissions/${submissionId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, feedback, xp: Number(xp) }),
      });
      const json = (await res.json()) as { error?: string; errors?: Record<string, string> };
      if (!res.ok) {
        const detail = json.errors ? Object.values(json.errors)[0] : undefined;
        setError(detail ?? json.error ?? "Review failed. Try again.");
        return;
      }
      setFeedback("");
      router.refresh();
      onDone?.();
    } catch {
      setError("Network error — try again.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="mt-3 rounded-2xl border border-line bg-cream/50 p-3.5">
      <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
        Feedback for the intern
      </label>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        rows={2}
        placeholder="What works, what to fix before the next round…"
        className="w-full resize-y rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/50 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10"
      />

      <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1.5 rounded-full border border-line bg-paper py-1 pl-3.5 pr-1">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">
            XP
          </span>
          <input
            type="number"
            min={0}
            max={400}
            value={xp}
            onChange={(e) => setXp(e.target.value)}
            aria-label="XP to award"
            className="w-14 bg-transparent text-sm font-semibold text-ink focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => review("approve")}
          disabled={busy !== null}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1d7a4a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#16603a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d7a4a] disabled:opacity-60"
        >
          {busy === "approve" ? "Approving…" : "Approve"}
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
            <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => review("request_changes")}
          disabled={busy !== null}
          className="inline-flex items-center gap-1.5 rounded-full border border-red/40 bg-paper px-4 py-2 text-sm font-semibold text-red transition hover:bg-red/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:opacity-60"
        >
          {busy === "request_changes" ? "Sending…" : "Request changes"}
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-2.5 rounded-xl border border-red/30 bg-red/10 px-3 py-2 text-[13px] font-medium text-red">
          {error}
        </p>
      )}
    </div>
  );
}
