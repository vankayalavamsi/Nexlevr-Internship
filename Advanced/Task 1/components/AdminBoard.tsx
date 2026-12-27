"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  DOMAINS,
  STATUS_LABEL,
  STATUS_STYLE,
  nextStatus,
  refFor,
  type AppRecord,
  type Domain,
  type Status,
} from "@/lib/tracker";

/** Deterministic pre-hydration date (avoids SSR/client mismatch). */
function utcDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function relativeTime(iso: string): string {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const s = Math.floor(diff / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return utcDate(iso);
}

function hostOf(url: string): string {
  return url.replace(/^https?:\/\//, "").split("/")[0];
}

function statusOf(value: string): Status {
  return (["new", "reviewing", "shortlisted", "rejected"] as Status[]).includes(value as Status)
    ? (value as Status)
    : "new";
}

function RefreshIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AdminBoard({ initial }: { initial: AppRecord[] }) {
  const [apps, setApps] = useState<AppRecord[]>(initial);
  const [filter, setFilter] = useState<"All" | Domain>("All");
  const [mounted, setMounted] = useState(false);
  const [live, setLive] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => setMounted(true), []);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/applications", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { applications: AppRecord[] };
        if (Array.isArray(data.applications)) setApps(data.applications);
      }
    } catch {
      /* keep showing the last known list */
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (!live) return;
    const timer = setInterval(refresh, 6000);
    return () => clearInterval(timer);
  }, [live, refresh]);

  async function cycleStatus(app: AppRecord) {
    const target = nextStatus(app.status);
    const previous = app.status;
    setBusyId(app.id);
    setActionError("");
    setApps((prev) => prev.map((a) => (a.id === app.id ? { ...a, status: target } : a)));
    try {
      const res = await fetch(`/api/applications/${app.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: target }),
      });
      if (!res.ok) throw new Error("patch failed");
      const data = (await res.json()) as { application: AppRecord };
      setApps((prev) => prev.map((a) => (a.id === app.id ? data.application : a)));
    } catch {
      setApps((prev) => prev.map((a) => (a.id === app.id ? { ...a, status: previous } : a)));
      setActionError("Couldn't save the new status — check your connection and try again.");
    } finally {
      setBusyId(null);
    }
  }

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: apps.length };
    for (const d of DOMAINS) c[d] = 0;
    for (const a of apps) c[a.domain] = (c[a.domain] ?? 0) + 1;
    return c;
  }, [apps]);

  const newCount = apps.filter((a) => a.status === "new").length;
  const activeDomains = DOMAINS.filter((d) => counts[d] > 0).length;

  const sections: Domain[] = filter === "All" ? [...DOMAINS] : [filter];

  return (
    <div className="flex flex-col gap-6">
      {/* stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {[
          { label: "Total", value: String(apps.length), tone: "text-ink" },
          { label: "New", value: String(newCount), tone: "text-red" },
          { label: "Domains in use", value: String(activeDomains), tone: "text-ink" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-line bg-paper px-4 py-4 shadow-[0_18px_40px_-35px_rgba(33,26,19,0.5)] sm:px-6"
          >
            <p className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${s.tone}`}>
              {s.value}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft sm:text-[11px]">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* filters + live controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-paper/70 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["All", ...DOMAINS] as const).map((d) => {
            const active = filter === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setFilter(d)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red ${
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-paper text-ink-soft hover:border-ink/30 hover:text-ink"
                }`}
              >
                {d}
                <span className={`ml-1.5 font-mono text-[11px] ${active ? "text-paper/60" : "text-ink-soft/60"}`}>
                  {counts[d] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <button
            type="button"
            onClick={() => setLive((v) => !v)}
            aria-pressed={live}
            title="Toggle 6s auto-refresh"
            className="flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
          >
            <span className="relative flex size-2">
              {live && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
              )}
              <span
                className={`relative inline-flex size-2 rounded-full ${live ? "bg-red" : "bg-ink-soft/40"}`}
              />
            </span>
            {live ? "Live · 6s" : "Paused"}
          </button>
          <button
            type="button"
            onClick={refresh}
            className="grid size-9 place-items-center rounded-full border border-line text-ink-soft transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
            aria-label="Refresh applications"
          >
            <RefreshIcon className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {actionError && (
        <p role="alert" className="rounded-xl border border-red/30 bg-red/10 px-4 py-3 text-sm font-medium text-red">
          {actionError}
        </p>
      )}

      {/* domain sections */}
      {sections.map((domain) => {
        const items = apps.filter((a) => a.domain === domain);
        return (
          <section key={domain} aria-label={`${domain} applications`}>
            <div className="mb-3 flex items-baseline gap-3 border-b border-line pb-2">
              <h2 className="font-display text-xl font-bold tracking-tight">{domain}</h2>
              <span className="rounded-full bg-cream-deep px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink-soft">
                {items.length}
              </span>
            </div>

            {items.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-line bg-paper/50 px-5 py-6 text-sm text-ink-soft">
                No applications in {domain} yet — the desk is waiting.
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {items.map((app) => {
                  const status = statusOf(app.status);
                  return (
                    <li
                      key={app.id}
                      className="rounded-2xl border border-line bg-paper p-4 shadow-[0_18px_40px_-38px_rgba(33,26,19,0.55)] transition hover:border-ink/25 sm:p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-display text-[17px] font-bold tracking-tight">
                            {app.name}
                          </h3>
                          <p className="mt-0.5 truncate font-mono text-xs text-ink-soft">
                            {app.email}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => cycleStatus(app)}
                          disabled={busyId === app.id}
                          title="Click to advance the status"
                          className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:opacity-50 ${
                            STATUS_STYLE[status]
                          }`}
                        >
                          {STATUS_LABEL[status]}
                        </button>
                      </div>

                      {app.note && (
                        <p className="mt-3 text-sm leading-relaxed text-ink-soft">“{app.note}”</p>
                      )}

                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line/70 pt-3">
                        {app.link && (
                          <a
                            href={app.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1 text-xs font-semibold text-ink transition hover:border-red/50 hover:text-red"
                          >
                            <LinkIcon className="size-3" />
                            {hostOf(app.link)}
                          </a>
                        )}
                        <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft">
                          {app.domain}
                        </span>
                        <span className="ml-auto font-mono text-[11px] text-ink-soft/70">
                          {mounted ? relativeTime(app.createdAt) : utcDate(app.createdAt)} ·{" "}
                          {refFor(app.id)}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
