"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ReviewForm from "@/components/hq/ReviewForm";
import {
  SUB_STATUS_LABEL,
  SUB_STATUS_STYLE,
  type SubmissionRecord,
} from "@/lib/hq";
import { QUESTS, TRACK_ORDER, questById, type Track } from "@/lib/quests";

interface Props {
  internId: string;
  submissions: SubmissionRecord[];
}

function StatusChip({ status }: { status: SubmissionRecord["status"] }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${SUB_STATUS_STYLE[status]}`}
    >
      {SUB_STATUS_LABEL[status]}
    </span>
  );
}

function SubmittedWhen({ iso }: { iso: string }) {
  const d = new Date(iso);
  return (
    <time dateTime={iso} className="font-mono text-[11px] text-ink-soft/80">
      {d.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
    </time>
  );
}

/** Per-quest board: submit, resubmit, and review — the full round-trip. */
export default function QuestBoard({ internId, submissions }: Props) {
  const router = useRouter();
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const [questId, setQuestId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const byQuest = new Map(submissions.map((s) => [s.questId, s]));

  async function recordSubmission() {
    if (!questId) return;
    setBusy(true);
    setFormError(null);
    try {
      const res = await fetch("/api/hq/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ internId, questId, link, note }),
      });
      const json = (await res.json()) as { error?: string; errors?: Record<string, string> };
      if (!res.ok) {
        const detail = json.errors ? Object.values(json.errors)[0] : undefined;
        setFormError(detail ?? json.error ?? "Could not record the submission.");
        return;
      }
      setOpenPanel(null);
      setLink("");
      setNote("");
      setQuestId(null);
      router.refresh();
    } catch {
      setFormError("Network error — try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {TRACK_ORDER.map((track) => {
        const quests = QUESTS.filter((q) => q.track === track);
        return (
          <section key={track} aria-label={`${track} track quests`}>
            <div className="mb-2.5 flex items-center gap-3">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                {track} track
              </h3>
              <span className="h-px flex-1 bg-line" />
            </div>

            <ul className="flex flex-col gap-2.5">
              {quests.map((quest) => {
                const sub = byQuest.get(quest.id);
                const panelKey = sub
                  ? `review-${sub.id}`
                  : `submit-${quest.id}`;
                const open = openPanel === panelKey;

                return (
                  <li
                    key={quest.id}
                    className="rounded-3xl border border-line bg-paper p-4 transition hover:border-ink/25 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h4 className="text-[15px] font-semibold text-ink">{quest.title}</h4>
                          <span className="rounded-full border border-line bg-cream px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                            +{quest.xp} XP
                          </span>
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">{quest.brief}</p>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        {sub ? <StatusChip status={sub.status} /> : (
                          <span className="inline-flex items-center rounded-full border border-line bg-cream/60 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft/70">
                            Not submitted
                          </span>
                        )}
                        {sub && <SubmittedWhen iso={sub.createdAt} />}
                      </div>
                    </div>

                    {sub && (
                      <div className="mt-3 flex flex-col gap-1.5 rounded-2xl bg-cream/50 px-4 py-3">
                        {sub.link && (
                          <a
                            href={sub.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-red underline decoration-red/30 underline-offset-4 transition hover:decoration-red"
                          >
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
                              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Submitted work
                          </a>
                        )}
                        {sub.note && (
                          <p className="text-[13px] leading-relaxed text-ink-soft">{sub.note}</p>
                        )}
                        {!sub.link && !sub.note && (
                          <p className="text-[13px] text-ink-soft/70">No link or note attached.</p>
                        )}
                      </div>
                    )}

                    {sub?.status === "approved" && sub.review && (
                      <p className="mt-2.5 text-[13px] leading-relaxed text-ink-soft">
                        <span className="font-semibold text-[#1d7a4a]">+{sub.xpAwarded} XP</span>{" "}
                        awarded by {sub.review.reviewer} — “{sub.review.feedback}”
                      </p>
                    )}

                    {sub?.status === "changes_requested" && sub.review && (
                      <p className="mt-2.5 text-[13px] leading-relaxed text-red">
                        {sub.review.reviewer}: “{sub.review.feedback}”
                      </p>
                    )}

                    <div className="mt-3">
                      {sub && sub.status === "pending" ? (
                        open ? (
                          <ReviewForm
                            submissionId={sub.id}
                            defaultXp={quest.xp}
                            onDone={() => setOpenPanel(null)}
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => setOpenPanel(panelKey)}
                            className="inline-flex items-center gap-2 rounded-full border border-ink bg-paper px-4 py-2 text-[13px] font-semibold text-ink transition hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
                          >
                            Review submission
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3">
                              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                          </button>
                        )
                      ) : open ? (
                        <div className="rounded-2xl border border-line bg-cream/50 p-3.5">
                          <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                            {sub?.status === "changes_requested"
                              ? "Log the next round"
                              : "Record submission (logged on behalf of the intern)"}
                          </p>
                          <input
                            type="url"
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                            placeholder="https:// link to the shipped work"
                            className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/50 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10"
                          />
                          <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            rows={2}
                            placeholder="Context for the reviewer (optional)"
                            className="mt-2 w-full resize-y rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/50 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10"
                          />
                          {formError && (
                            <p role="alert" className="mt-2 rounded-xl border border-red/30 bg-red/10 px-3 py-2 text-[13px] font-medium text-red">
                              {formError}
                            </p>
                          )}
                          <div className="mt-2.5 flex gap-2">
                            <button
                              type="button"
                              onClick={recordSubmission}
                              disabled={busy}
                              className="inline-flex items-center gap-1.5 rounded-full bg-red px-4 py-2 text-[13px] font-semibold text-paper transition hover:bg-red-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:opacity-60"
                            >
                              {busy ? "Saving…" : "Save submission"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setOpenPanel(null)}
                              className="rounded-full border border-line bg-paper px-4 py-2 text-[13px] font-semibold text-ink-soft transition hover:text-ink"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setQuestId(quest.id);
                            setFormError(null);
                            setOpenPanel(panelKey);
                          }}
                          className="inline-flex items-center gap-2 rounded-full border border-line bg-cream/50 px-4 py-2 text-[13px] font-semibold text-ink-soft transition hover:border-ink/40 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
                        >
                          {sub?.status === "changes_requested" ? "Log next round" : "Record submission"}
                          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3">
                            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
