"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const DEMO = { email: "aarav@nexlevr.app", password: "nexlevr123" };

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/hq/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(json.error ?? "Sign-in failed. Try again.");
        return;
      }
      router.replace("/hq");
      router.refresh();
    } catch {
      setError("Network error — check the connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div>
        <label
          htmlFor="hq-email"
          className="mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-soft"
        >
          Staff email
        </label>
        <input
          id="hq-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@nexlevr.app"
          className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10"
        />
      </div>

      <div>
        <label
          htmlFor="hq-password"
          className="mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-soft"
        >
          Password
        </label>
        <input
          id="hq-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-2xl border border-red/30 bg-red/10 px-4 py-3 text-sm font-medium text-red">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="group mt-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-red py-3.5 text-[15px] font-semibold text-paper transition hover:bg-red-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:opacity-70"
      >
        {busy ? "Checking credentials…" : "Sign in to HQ"}
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1">
          <path d="M4 12h16m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="rounded-2xl border border-dashed border-line bg-cream/60 px-4 py-3.5">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
          Reviewer demo credentials
        </p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
          {DEMO.email} · {DEMO.password}
        </p>
        <button
          type="button"
          onClick={() => {
            setEmail(DEMO.email);
            setPassword(DEMO.password);
            setError(null);
          }}
          className="mt-2 text-[13px] font-semibold text-red underline decoration-red/40 underline-offset-4 transition hover:decoration-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          Fill demo credentials
        </button>
      </div>
    </form>
  );
}
