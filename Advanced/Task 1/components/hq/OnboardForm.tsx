"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const DOMAINS = [
  "AI Engineering",
  "Frontend",
  "Backend",
  "Design",
  "Data",
  "Product",
] as const;

export default function OnboardForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [domain, setDomain] = useState<string>("Frontend");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setErrors({});
    setBusy(true);
    try {
      const res = await fetch("/api/hq/interns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, domain }),
      });
      const json = (await res.json()) as {
        error?: string;
        errors?: Record<string, string>;
        intern?: { code: string; name: string };
      };
      if (!res.ok) {
        setErrors(json.errors ?? {});
        setError(json.error ?? "Onboarding failed. Try again.");
        return;
      }
      setDone(`${json.intern?.name} onboarded as ${json.intern?.code}`);
      setName("");
      setEmail("");
      setOpen(false);
      router.refresh();
    } catch {
      setError("Network error — try again.");
    } finally {
      setBusy(false);
    }
  }

  const inputCls =
    "w-full rounded-2xl border border-line bg-paper px-4 py-2.5 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";

  return (
    <div className="rounded-3xl border border-line bg-paper p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight text-ink">
            Onboard an intern
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Adds them to the roster with the next NLR-INT code.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex items-center gap-2 rounded-full border border-ink bg-paper px-4 py-2 text-sm font-semibold text-ink transition hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          {open ? "Close" : "New intern"}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className={`size-3.5 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
          >
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {done && !open && (
        <p className="mt-3 rounded-2xl border border-[#1d7a4a]/30 bg-[#1d7a4a]/10 px-4 py-3 text-sm font-medium text-[#1d7a4a]">
          {done}
        </p>
      )}

      {open && (
        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3.5" noValidate>
          <div className="grid gap-3.5 sm:grid-cols-3">
            <div>
              <label htmlFor="ob-name" className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                Full name
              </label>
              <input id="ob-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Diya Sharma" className={inputCls} />
              {errors.name && <p className="mt-1 text-[12px] font-medium text-red">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="ob-email" className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                Email
              </label>
              <input id="ob-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="diya@example.com" className={inputCls} />
              {errors.email && <p className="mt-1 text-[12px] font-medium text-red">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="ob-domain" className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                Domain
              </label>
              <select id="ob-domain" value={domain} onChange={(e) => setDomain(e.target.value)} className={inputCls}>
                {DOMAINS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {errors.domain && <p className="mt-1 text-[12px] font-medium text-red">{errors.domain}</p>}
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-2xl border border-red/30 bg-red/10 px-4 py-3 text-sm font-medium text-red">
              {error}
            </p>
          )}

          <div>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-full bg-red px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-red-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:opacity-70"
            >
              {busy ? "Adding…" : "Add to roster"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
