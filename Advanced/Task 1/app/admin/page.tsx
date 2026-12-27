import { Suspense } from "react";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import AdminBoard from "@/components/AdminBoard";
import { prisma } from "@/lib/prisma";
import type { AppRecord } from "@/lib/tracker";

export const metadata: Metadata = {
  title: "Admin — Application tracker · Nexlevr",
  description:
    "The Nexlevr recruiting desk: every internship application in one live view, grouped by domain.",
};

function BoardFallback() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[92px] animate-pulse rounded-2xl border border-line bg-paper/70" />
        ))}
      </div>
      <div className="h-16 animate-pulse rounded-2xl border border-line bg-paper/70" />
      <div className="h-36 animate-pulse rounded-2xl border border-line bg-paper/70" />
      <div className="h-36 animate-pulse rounded-2xl border border-line bg-paper/70" />
      <p className="px-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft/70">
        Loading the desk…
      </p>
    </div>
  );
}

async function TrackerData() {
  const rows = await prisma.application.findMany({
    orderBy: { createdAt: "desc" },
  });

  const initial: AppRecord[] = rows.map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    domain: r.domain,
    link: r.link,
    note: r.note,
    status: r.status,
    createdAt: r.createdAt.toISOString(),
  }));

  return <AdminBoard initial={initial} />;
}

export default function AdminPage() {
  return (
    <div className="min-h-dvh">
      <Nav />

      <main className="relative mx-auto w-full max-w-5xl flex-1 px-3 pb-16 pt-10 sm:px-6 sm:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ink-soft">
              Internal · Recruiting desk
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,3.5rem)] font-bold leading-[1.02] tracking-tight">
              Application <span className="text-red">tracker.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">
              Every internship application in one live view — grouped by domain, newest first.
              Click a status chip to move an application through the desk.
            </p>
          </div>
          <a
            href="/apply"
            className="group inline-flex items-center gap-2.5 rounded-full border border-ink bg-paper py-2 pl-6 pr-2 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
          >
            Application form
            <span className="grid size-8 place-items-center rounded-full bg-red text-paper transition-transform duration-300 group-hover:rotate-45">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
                <path
                  d="M7 17 17 7M9 7h8v8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>

        <div className="mt-8 sm:mt-10">
          <Suspense fallback={<BoardFallback />}>
            <TrackerData />
          </Suspense>
        </div>

        <p className="mt-10 px-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft/70">
          Demo build — desk is open for quest review · data stored in SQLite via Prisma
        </p>
      </main>
    </div>
  );
}
