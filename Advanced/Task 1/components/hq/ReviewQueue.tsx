"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ReviewForm from "@/components/hq/ReviewForm";
import type { SubmissionRecord } from "@/lib/hq";
import { questById } from "@/lib/quests";

export interface QueueItem {
  submission: SubmissionRecord;
  intern: { id: string; name: string; code: string; domain: string };
}

/** Cross-intern queue of everything awaiting a first review. */
export default function ReviewQueue({ items }: { items: QueueItem[] }) {
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-paper px-6 py-14 text-center">
        <p className="font-display text-xl font-bold tracking-tight text-ink">
          Queue clear.
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          Every submission has a verdict — new ones land here the moment staff log them.
        </p>
        <Link
          href="/hq"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper"
        >
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {items.map(({ submission, intern }) => {
        const quest = questById(submission.questId);
        const open = openId === submission.id;
        return (
          <li key={submission.id} className="rounded-3xl border border-line bg-paper p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-soft">
                  <Link
                    href={`/hq/interns/${intern.id}`}
                    className="text-red underline decoration-red/30 underline-offset-4 transition hover:decoration-red"
                  >
                    {intern.code}
                  </Link>
                  <span className="mx-2 text-line">·</span>
                  {quest ? `${quest.track} · ${quest.title}` : submission.questId}
                </p>
                <p className="mt-1.5 text-[15px] font-semibold text-ink">
                  {intern.name}
                  <span className="ml-2 text-[13px] font-normal text-ink-soft">{intern.domain}</span>
                </p>
              </div>
              <time
                dateTime={submission.createdAt}
                className="font-mono text-[11px] text-ink-soft/80"
              >
                {new Date(submission.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                })}
              </time>
            </div>

            {(submission.link || submission.note) && (
              <div className="mt-3 flex flex-col gap-1.5 rounded-2xl bg-cream/50 px-4 py-3">
                {submission.link && (
                  <a
                    href={submission.link}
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
                {submission.note && (
                  <p className="text-[13px] leading-relaxed text-ink-soft">{submission.note}</p>
                )}
              </div>
            )}

            <div className="mt-3">
              {open ? (
                <ReviewForm
                  submissionId={submission.id}
                  defaultXp={quest?.xp ?? 0}
                  onDone={() => {
                    setOpenId(null);
                    router.refresh();
                  }}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setOpenId(submission.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-ink bg-paper px-4 py-2 text-[13px] font-semibold text-ink transition hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
                >
                  Review this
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
  );
}
