import { Suspense } from "react";
import type { Metadata } from "next";
import HqTopBar from "@/components/hq/HqTopBar";
import ReviewQueue, { type QueueItem } from "@/components/hq/ReviewQueue";
import { requireUser } from "@/lib/auth";
import { toSubmissionRecord } from "@/lib/hq";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Review queue — Nexlevr HQ",
  description:
    "Every intern submission awaiting a verdict: approve to award XP or send back with feedback.",
};

export default function ReviewQueuePage() {
  return (
    <div className="min-h-dvh">
      <HqTopBar active="reviews" />

      <main className="relative mx-auto w-full max-w-4xl flex-1 px-3 pb-16 pt-12 sm:px-6 sm:pt-16">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ink-soft">
            Nexlevr HQ · Internal tool
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.5rem)] font-bold leading-[1.02] tracking-tight">
            Review <span className="text-red">queue.</span>
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft sm:text-base">
            Every submission waiting on a verdict, newest first. Open a card,
            write feedback, then approve to award XP or send it back.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <Suspense fallback={<QueueFallback />}>
            <QueueData />
          </Suspense>
        </div>

        <p className="mt-10 px-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft/70">
          Nexlevr Advanced track — Quest 1 · tagged @nexlevr
        </p>
      </main>
    </div>
  );
}

async function QueueData() {
  const user = await requireUser();

  const rows = await prisma.submission.findMany({
    where: { status: "pending" },
    orderBy: { createdAt: "desc" },
    include: {
      intern: true,
      reviews: { include: { reviewer: true }, orderBy: { createdAt: "asc" } },
    },
  });

  const items: QueueItem[] = rows.map((row) => ({
    submission: toSubmissionRecord(row),
    intern: {
      id: row.intern.id,
      name: row.intern.name,
      code: row.intern.code,
      domain: row.intern.domain,
    },
  }));

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-ink-soft">
        <span className="font-semibold text-ink">{items.length}</span> submission
        {items.length === 1 ? "" : "s"} pending · signed in as {user.name}
      </p>
      <ReviewQueue items={items} />
    </div>
  );
}

function QueueFallback() {
  return (
    <div className="flex flex-col gap-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-36 animate-pulse rounded-3xl border border-line bg-paper/70" />
      ))}
      <p className="px-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft/70">
        Verifying your session…
      </p>
    </div>
  );
}
