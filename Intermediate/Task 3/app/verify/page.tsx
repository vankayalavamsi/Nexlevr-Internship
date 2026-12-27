import type { Metadata } from "next";
import Nav from "@/components/Nav";
import VerifyPanel from "@/components/VerifyPanel";

export const metadata: Metadata = {
  title: "Certificate verification — Nexlevr",
  description:
    "Every Nexlevr internship certificate carries a unique ID. Enter it to check it against our official registry.",
};

export default function VerifyPage() {
  return (
    <div className="min-h-dvh">
      <Nav />

      <main className="relative mx-auto w-full max-w-6xl flex-1 px-3 pb-20 pt-10 sm:px-6 sm:pt-14">
        {/* section header — centered like the real proof page */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-ink-soft">
            <span aria-hidden="true" className="h-px w-6 bg-red/70" />
            Certificate verification
          </p>

          <div className="mt-7 flex flex-col items-center gap-1">
            <span className="rounded-full border border-line bg-paper px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink-soft">
              Community
            </span>
            <p className="font-display text-[clamp(3rem,7vw,5rem)] font-bold leading-none tracking-tight">
              2500<span className="text-red">+</span>
            </p>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink-soft">
              Builders certified by Nexlevr
            </p>
          </div>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">
            Every Nexlevr internship certificate carries a unique ID. Enter it to
            check it against our official registry.
          </p>
        </div>

        {/* lookup panel */}
        <div className="mx-auto mt-10 max-w-4xl sm:mt-12">
          <VerifyPanel />
        </div>

        <p className="mx-auto mt-6 max-w-4xl px-1 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft/70">
          Demo registry — try NEX2600107 or a made-up ID to see both outcomes
        </p>
      </main>

      <footer className="border-t border-line/70">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-3 py-5 text-xs text-ink-soft sm:px-6">
          <span>© 2026 Nexlevr. Building what&apos;s next.</span>
          <span className="flex items-center gap-4">
            <a
              href="https://www.nexlevr.app"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-ink transition hover:text-red"
            >
              nexlevr.app ↗
            </a>
            <a href="/" className="font-medium text-ink transition hover:text-red">
              Home
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
