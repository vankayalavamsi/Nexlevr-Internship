import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HqTopBar from "@/components/hq/HqTopBar";
import QuestBoard from "@/components/hq/QuestBoard";
import { requireUser } from "@/lib/auth";
import { internXp, toSubmissionRecord } from "@/lib/hq";
import { levelFor } from "@/lib/quests";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Intern — Nexlevr HQ",
  description:
    "One intern, end to end: quest submissions, review verdicts, XP and level progress.",
};

export default function InternDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="min-h-dvh">
      <HqTopBar active="dashboard" />

      <main className="relative mx-auto w-full max-w-6xl flex-1 px-3 pb-16 pt-12 sm:px-6 sm:pt-16">
        <Suspense fallback={<DetailFallback />}>
          <InternData params={params} />
        </Suspense>

        <p className="mt-10 px-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft/70">
          Nexlevr HQ · tracked end to end — submissions, reviews, XP · tagged @nexlevr
        </p>
      </main>
    </div>
  );
}

async function InternData({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireUser();

  const intern = await prisma.intern.findUnique({
    where: { id },
    include: {
      submissions: {
        orderBy: { createdAt: "asc" },
        include: { reviews: { include: { reviewer: true }, orderBy: { createdAt: "asc" } } },
      },
    },
  });

  if (!intern) notFound();

  const submissions = intern.submissions.map(toSubmissionRecord);
  const xp = internXp(intern.submissions);
  const level = levelFor(xp);
  const pending = submissions.filter((s) => s.status === "pending").length;
  const approved = submissions.filter((s) => s.status === "approved").length;
  const pctToNext = level.next
    ? Math.min(100, Math.round(((xp - level.min) / (level.next.at - level.min)) * 100))
    : 100;

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-3xl border border-line bg-paper p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft">
              Intern dossier · {intern.code}
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.8rem,4.5vw,2.6rem)] font-bold leading-[1.05] tracking-tight">
              {intern.name}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
              <span className="rounded-full border border-line bg-cream px-3 py-1 font-medium text-ink">
                {intern.domain}
              </span>
              <span>{intern.email}</span>
            </p>
          </div>

          <div className="text-right">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
              XP earned
            </p>
            <p className="font-display text-5xl font-bold tracking-tight text-red">{xp}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              Lv {level.index} · {level.name}
              {level.next ? ` · ${level.next.remaining} to ${level.next.name}` : " · top level"}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
            <span>
              {level.next
                ? `${level.name} → ${level.next.name}`
                : "Every quest cleared — certificate territory"}
            </span>
            <span>
              {xp} / {level.next ? level.next.at : xp} XP
            </span>
          </div>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-cream-deep">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-deep via-red to-[#ff6a4d]"
              style={{ width: `${Math.max(pctToNext, 3)}%` }}
            />
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5">
          {[
            { label: "Quests approved", value: approved },
            { label: "Awaiting review", value: pending },
            {
              label: "Started",
              value: new Date(intern.startedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }),
            },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {stat.label}
              </dt>
              <dd className="mt-1 text-lg font-semibold text-ink">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <QuestBoard internId={intern.id} submissions={submissions} />
    </div>
  );
}

function DetailFallback() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <div className="h-56 animate-pulse rounded-3xl border border-line bg-paper/70" />
      <div className="h-24 animate-pulse rounded-3xl border border-line bg-paper/70" />
      <div className="h-24 animate-pulse rounded-3xl border border-line bg-paper/70" />
      <p className="px-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft/70">
        Pulling the dossier…
      </p>
    </div>
  );
}
