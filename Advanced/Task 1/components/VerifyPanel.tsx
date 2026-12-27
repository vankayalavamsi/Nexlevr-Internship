"use client";

import { useState } from "react";

type Stage =
  | { kind: "form" }
  | { kind: "success"; name: string; id: string; track: string; issued: string }
  | { kind: "missing"; id: string }
  | { kind: "error" };

const SERVICE_ERROR =
  "The verification service is unavailable right now. Please try again shortly.";

function ArrowUpRight({ className = "" }: { className?: string }) {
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

function Chip({
  tone,
  children,
}: {
  tone: "ok" | "neutral" | "bad";
  children: React.ReactNode;
}) {
  const tones = {
    ok: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/30",
    neutral: "bg-white/[0.06] text-white/70 ring-white/15",
    bad: "bg-red-400/10 text-red-300 ring-red-400/30",
  } as const;
  const dot = { ok: "bg-emerald-300", neutral: "bg-white/70", bad: "bg-red-300" } as const;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] ring-1 ${tones[tone]}`}
    >
      <span className={`size-1.5 rounded-full ${dot[tone]}`} />
      {children}
    </span>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">
      {children}
    </p>
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function VerifyPanel() {
  const [value, setValue] = useState("");
  const [stage, setStage] = useState<Stage>({ kind: "form" });
  const [checking, setChecking] = useState(false);

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    const input = value.trim();
    if (!input || checking) return;

    setChecking(true);
    try {
      const [res] = await Promise.all([
        fetch(`/api/verify?id=${encodeURIComponent(input)}`, { cache: "no-store" }),
        new Promise((r) => setTimeout(r, 600)), // same deliberate pause as the real desk
      ]);

      if (res.status >= 500) {
        setStage({ kind: "error" });
        return;
      }

      const data = await res.json();
      if (data?.found && data?.name) {
        setStage({
          kind: "success",
          name: data.name,
          id: data.id ?? input.toUpperCase(),
          track: data.track ?? "Nexlevr Internship",
          issued: data.issued ?? "",
        });
      } else {
        setStage({ kind: "missing", id: input.toUpperCase() });
      }
    } catch {
      setStage({ kind: "error" });
    } finally {
      setChecking(false);
    }
  }

  function reset() {
    setStage({ kind: "form" });
    setValue("");
  }

  const showResult = stage.kind !== "form";

  return (
    <div className="overflow-hidden rounded-[28px] bg-[radial-gradient(60%_80%_at_0%_100%,rgba(210,52,52,0.28),transparent_70%),radial-gradient(50%_60%_at_100%_0%,rgba(210,52,52,0.12),transparent_70%),linear-gradient(160deg,#121212,#0a0a0a)] p-6 text-white shadow-[0_40px_90px_-50px_rgba(33,26,19,0.6)] sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10">
        {/* active stage */}
        <div aria-live="polite">
          {stage.kind === "form" && (
            <div>
              <Label>Check a certificate</Label>
              <h2 className="mt-4 font-display text-[clamp(26px,3vw,36px)] font-bold leading-[1.1] tracking-[-0.03em]">
                Enter the certificate ID
              </h2>
              <p className="mt-3 max-w-[440px] text-[15px] leading-[1.6] font-medium text-white/50">
                It&apos;s printed on the certificate. The full code or the numbers
                alone both work.
              </p>

              <form onSubmit={verify} className="mt-7">
                <label
                  htmlFor="cert-id"
                  className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/40"
                >
                  Certificate ID
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="cert-id"
                    name="cert-id"
                    type="text"
                    inputMode="text"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="e.g. NEX2600001"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    aria-describedby="cert-id-hint"
                    className="min-w-0 flex-1 rounded-full bg-white/[0.06] px-6 py-4 font-mono text-[15px] font-bold uppercase tracking-[0.08em] text-white ring-1 ring-white/15 transition placeholder:font-medium placeholder:normal-case placeholder:tracking-normal placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/40"
                  />
                  <button
                    type="submit"
                    disabled={checking || !value.trim()}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-white py-2 pl-7 pr-2 font-display text-[15px] font-bold text-[#0a0a0a] transition-colors hover:bg-[#e8e4dc] disabled:cursor-wait disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {checking ? "Checking…" : "Verify"}
                    <span className="grid size-10 place-items-center rounded-full bg-[#0a0a0a] text-white transition-colors duration-500 group-hover:bg-[#b22234]">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </button>
                </div>
                <p
                  id="cert-id-hint"
                  className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white/30"
                >
                  Tip — “2600107” works the same as “NEX2600107”.
                </p>
              </form>
            </div>
          )}

          {stage.kind === "success" && (
            <div>
              <Label>Official result</Label>
              <div className="mt-4">
                <Chip tone="ok">Verified &amp; valid</Chip>
              </div>
              <div className="mt-7 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#b22234]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
                  Awarded to
                </span>
              </div>
              <h3 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] font-bold leading-[1.1] tracking-[-0.03em]">
                {stage.name}
              </h3>
              <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-white/[0.08] ring-1 ring-white/10">
                <div className="border-l-2 border-[#b22234] bg-[#080808] px-5 py-4">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Certificate ID
                  </dt>
                  <dd className="mt-1.5 font-mono text-[15px] font-bold text-white">
                    {stage.id}
                  </dd>
                </div>
                <div className="bg-[#080808] px-5 py-4">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Status
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-bold text-emerald-300">
                    Verified &amp; valid
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-semibold text-white/70 ring-1 ring-white/10">
                  {stage.track}
                </span>
                {stage.issued && (
                  <span className="rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-semibold text-white/70 ring-1 ring-white/10">
                    Issued {formatDate(stage.issued)}
                  </span>
                )}
              </div>
            </div>
          )}

          {stage.kind === "missing" && (
            <div>
              <Label>Official result</Label>
              <div className="mt-4">
                <Chip tone="neutral">Not found</Chip>
              </div>
              <h3 className="mt-5 font-display text-[clamp(26px,2.8vw,36px)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
                We couldn&apos;t verify this ID
              </h3>
              <p className="mt-3 max-w-[440px] text-[15px] leading-[1.6] font-medium text-white/55">
                No record matches{" "}
                <span className="font-mono font-bold text-white">{stage.id}</span>.
                Check the code and try again, or email us for a manual check.
              </p>
            </div>
          )}

          {stage.kind === "error" && (
            <div>
              <Label>Official result</Label>
              <div className="mt-4">
                <Chip tone="bad">Service error</Chip>
              </div>
              <h3 className="mt-5 font-display text-[clamp(26px,2.8vw,36px)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
                Something went wrong
              </h3>
              <p className="mt-3 max-w-[440px] text-[15px] leading-[1.6] font-medium text-white/55">
                {SERVICE_ERROR}
              </p>
            </div>
          )}
        </div>

        {/* right rail */}
        <div className="flex flex-row items-start justify-between gap-6 border-t border-white/10 pt-6 lg:flex-col lg:items-end lg:justify-between lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white/70 ring-1 ring-white/15">
            <span className="size-1.5 rounded-full bg-white/70" />
            Nexlevr registry
          </span>

          {showResult && (
            <button
              type="button"
              onClick={reset}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] py-1.5 pl-1.5 pr-4 text-[14px] font-bold text-white/80 ring-1 ring-white/15 transition hover:bg-white/[0.12] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white/[0.08] ring-1 ring-white/10 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="size-3.5" />
              </span>
              Check another ID
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
