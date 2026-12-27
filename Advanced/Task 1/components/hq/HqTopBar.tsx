"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { label: "Dashboard", href: "/hq", key: "dashboard" },
  { label: "Review queue", href: "/hq/reviews", key: "reviews" },
] as const;

/**
 * The active section is passed in as a prop (server-side knows the route);
 * usePathname() would block prerendering under cacheComponents.
 */
export default function HqTopBar({ active = "dashboard" }: { active?: "dashboard" | "reviews" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    try {
      await fetch("/api/hq/logout", { method: "POST" });
      router.replace("/hq/login");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-3 sm:px-6">
      <nav
        aria-label="Nexlevr HQ"
        className="relative flex items-center justify-between gap-3 rounded-full border border-line bg-paper/85 py-2 pl-5 pr-2 shadow-[0_18px_45px_-30px_rgba(33,26,19,0.5)] backdrop-blur-md"
      >
        <Link
          href="/hq"
          className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          <span className="-skew-x-6 font-display text-[15px] font-bold leading-[0.95] tracking-tight">
            NEX
            <br />
            LEVR
          </span>
          <span className="rounded-full border border-red/30 bg-red/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-red">
            HQ · Internal
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ label, href, key }) => {
            const isActive = active === key;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`rounded-full px-4 py-2 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red ${
                    isActive
                      ? "bg-ink font-semibold text-paper"
                      : "font-medium text-ink-soft hover:bg-cream-deep/50 hover:text-ink"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={signOut}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink transition hover:bg-cream-deep/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
              <path
                d="M15 12H4m0 0 3.5-3.5M4 12l3.5 3.5M10 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {busy ? "Signing out…" : "Sign out"}
          </button>
        </div>

        <div className="absolute inset-x-0 top-[calc(100%+8px)] flex justify-center gap-1 md:hidden">
          <div className="flex gap-1 rounded-full border border-line bg-paper p-1 shadow-md">
            {LINKS.map(({ label, href, key }) => {
              const isActive = active === key;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
                    isActive ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
