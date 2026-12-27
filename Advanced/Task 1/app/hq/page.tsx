import { Suspense } from "react";
import type { Metadata } from "next";
import HqTopBar from "@/components/hq/HqTopBar";
import InternTable from "@/components/hq/InternTable";
import OnboardForm from "@/components/hq/OnboardForm";
import { requireUser } from "@/lib/auth";
import { internXp, ROLE_LABEL, type InternSummary } from "@/lib/hq";
import { levelFor, questById } from "@/lib/quests";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Nexlevr HQ — internal tool",
  description:
    "The internal desk for the Nexlevr internship: interns, quest submissions, reviews and XP — with staff sign-in on a real database.",
};

export default function HqDashboardPage() {
  return (
    <div className="min-h-dvh">
      <HqTopBar active="dashboard" />

      <main className="relative mx-auto w-full max-w-6xl flex-1 px-3 pb-16 pt-12 sm:px-6 sm:pt-16">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ink-soft">
            Nexlevr HQ · Internal tool
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.5rem)] font-bold leading-[1.02] tracking-tight">
            Intern <span className="text-red">mission control.</span>
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft sm:text-base">
            Every intern, every quest submission, every review — one desk. Sign in
            as staff to log submissions, award XP and push interns up the levels.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <Suspense fallback={<DashboardFallback />}>
            <DashboardData />
          </Suspense>
        </div>

        <p className="mt-10 px-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft/70">
          Nexlevr Advanced track — Quest 1 · sign-in + SQLite database + deployed · tagged @nexlevr
        </p>
      </main>
    </div>
  );
}

async function DashboardData() {
  const user = await requireUser();

  const interns = await prisma.intern.findMany({
    orderBy: { startedAt: "asc" },
    include: { submissions: { orderBy: { createdAt: "asc" } } },
  });

  const summaries: InternSummary[] = interns.map((intern) => {
    const xp = internXp(intern.submissions);
    return {
      id: intern.id,
      code: intern.code,
      name: intern.name,
      email: intern.email,
      domain: intern.domain,
      startedAt: intern.startedAt.toISOString(),
      xp,
      level: levelFor(xp),
      pending: intern.submissions.filter((s) => s.status === "pending").length,
      approved: intern.submissions.filter((s) => s.status === "approved").length,
    };
  });

  const allSubmissions = interns.flatMap((i) =>
    i.submissions.map((s) => ({ ...s, intern: { id: i.id, name: i.name, code: i.code, domain: i.domain } })),
  );
  const pendingTotal = allSubmissions.filter((s) => s.status === "pending").length;
  const approvedTotal = allSubmissions.filter((s) => s.status === "approved").length;
  const xpAwarded = allSubmissions.reduce((sum, s) => sum + s.xpAwarded, 0);
  const queuePreview = [...allSubmissions]
    .filter((s) => s.status === "pending")
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-soft">
          Signed in as{" "}
          <span className="font-semibold text-ink">{user.name}</span>
          <span className="ml-2 rounded-full border border-ink/20 bg-cream px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
            {ROLE_LABEL[user.role] ?? user.role}
          </span>
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft/70">
          {summaries.length} interns on roster
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="Interns onboarded" value={summaries.length} />
        <StatCard label="Awaiting review" value={pendingTotal} accent href="/hq/reviews" />
        <StatCard label="Quests approved" value={approvedTotal} />
        <StatCard label="XP awarded" value={xpAwarded} accent />
      </div>

      <section aria-label="Intern roster">
        <div className="mb-3 flex items-center gap-3">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            Intern roster
          </h2>
          <span className="h-px flex-1 bg-line" />
        </div>
        <InternTable interns={summaries} />
      </section>

      <OnboardForm />

      {queuePreview.length > 0 && (
        <section aria-label="Review queue preview" className="rounded-3xl border border-line bg-paper p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight text-ink">
                Waiting on you
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                Newest submissions first — approve to award XP, or send back with feedback.
              </p>
            </div>
            <a
              href="/hq/reviews"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:bg-black"
            >
              Open review queue
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          <ul className="mt-4 flex flex-col divide-y divide-line/70">
            {queuePreview.map((s) => {
              const quest = questById(s.questId);
              return (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-ink">{quest?.title ?? s.questId}</p>
                    <p className="font-mono text-[11px] text-ink-soft">
                      {s.intern.code} · {s.intern.name} · {quest?.track}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-ink-soft/80">
                    {new Date(s.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  accent = false,
  href,
}: {
  label: string;
  value: number;
  accent?: boolean;
  href?: string;
}) {
  const body = (
    <>
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
        {label}
      </p>
      <p className={`mt-2 font-display text-4xl font-bold tracking-tight ${accent ? "text-red" : "text-ink"}`}>
        {value}
      </p>
    </>
  );
  const cls =
    "block rounded-3xl border border-line bg-paper p-5 transition " +
    (href ? "hover:border-ink/30 hover:bg-cream/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red" : "");
  return href ? (
    <a href={href} className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function DashboardFallback() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 sm:gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[104px] animate-pulse rounded-3xl border border-line bg-paper/70" />
        ))}
      </div>
      <div className="h-64 animate-pulse rounded-3xl border border-line bg-paper/70" />
      <div className="h-28 animate-pulse rounded-3xl border border-line bg-paper/70" />
      <p className="px-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft/70">
        Verifying your session…
      </p>
    </div>
  );
}
