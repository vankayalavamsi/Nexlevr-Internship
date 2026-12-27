import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginForm from "@/components/hq/LoginForm";
import { getSessionUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Sign in — Nexlevr HQ",
  description:
    "Internal staff sign-in for the Nexlevr internship tool: task submissions, reviews and progress per intern.",
};

export default function HqLoginPage() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-3 py-12 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] size-[420px] rounded-full bg-red/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-12%] left-[-6%] size-[360px] rounded-full bg-cream-deep blur-3xl"
      />

      <div className="relative w-full max-w-md">
        <div className="flex items-center gap-3">
          <span className="-skew-x-6 font-display text-[17px] font-bold leading-[0.95] tracking-tight">
            NEX
            <br />
            LEVR
          </span>
          <span className="rounded-full border border-red/30 bg-red/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-red">
            HQ · Internal tool
          </span>
        </div>

        <h1 className="mt-6 font-display text-[clamp(2rem,6vw,2.6rem)] font-bold leading-[1.02] tracking-tight">
          Staff <span className="text-red">sign-in.</span>
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          Task submissions, reviews and progress per intern — the desk behind the
          Nexlevr internship tracks.
        </p>

        <div className="mt-7 rounded-3xl border border-line bg-paper p-5 shadow-[0_30px_60px_-40px_rgba(33,26,19,0.4)] sm:p-6">
          <Suspense fallback={<LoginFormSkeleton />}>
            <LoginGate />
          </Suspense>
        </div>

        <p className="mt-6 px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft/70">
          Built for the Nexlevr Advanced track · tagged @nexlevr
        </p>
      </div>
    </main>
  );
}

async function LoginGate() {
  const user = await getSessionUser();
  if (user) redirect("/hq");
  return <LoginForm />;
}

function LoginFormSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <div className="h-16 animate-pulse rounded-2xl border border-line bg-cream/60" />
      <div className="h-16 animate-pulse rounded-2xl border border-line bg-cream/60" />
      <div className="h-12 animate-pulse rounded-full bg-cream-deep" />
      <div className="h-24 animate-pulse rounded-2xl border border-dashed border-line bg-cream/40" />
    </div>
  );
}
