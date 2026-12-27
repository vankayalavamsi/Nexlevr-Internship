"use client";

import { useState } from "react";
import { DOMAINS, refFor, type Domain } from "@/lib/tracker";

type Errors = Partial<Record<"name" | "email" | "domain" | "link" | "note", string>>;

interface Created {
  id: string;
  name: string;
  email: string;
  domain: string;
}

const inputClass =
  "w-full rounded-xl border border-line bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/50 transition focus:border-red focus:outline-none focus:ring-2 focus:ring-red/50";

const labelClass =
  "mb-1.5 flex items-center justify-between font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-soft";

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

export default function ApplyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [domain, setDomain] = useState<Domain | "">("");
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<Created | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    setFormError("");

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, domain, link, note }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 201 && data?.application) {
        setCreated(data.application as Created);
        return;
      }

      if (res.status === 400 && data?.errors) {
        setErrors(data.errors as Errors);
        setFormError("Fix the highlighted fields and try again.");
        return;
      }

      setFormError(data?.error ?? "Something went wrong — please try again.");
    } catch {
      setFormError("Network hiccup — check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setName("");
    setEmail("");
    setDomain("");
    setLink("");
    setNote("");
    setErrors({});
    setFormError("");
    setCreated(null);
  }

  if (created) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 rounded-[28px] border border-line bg-paper px-6 py-14 text-center shadow-[0_30px_70px_-45px_rgba(33,26,19,0.45)] sm:px-10">
        <span className="grid size-14 place-items-center rounded-full bg-red text-paper">
          <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
            <path
              d="m5 13 4 4L19 7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Application received.
        </h2>
        <p className="max-w-md text-[15px] leading-relaxed text-ink-soft">
          Thanks, {created.name.split(" ")[0]} — your entry is on the recruiting desk under{" "}
          <span className="font-semibold text-ink">{created.domain}</span>. We review
          applications weekly and reply by email.
        </p>
        <span className="rounded-full border border-line bg-cream px-4 py-1.5 font-mono text-xs tracking-[0.14em] text-ink-soft">
          REF {refFor(created.id)}
        </span>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/admin"
            className="group inline-flex items-center gap-2.5 rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-semibold text-paper transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
          >
            Open the admin list
            <span className="grid size-8 place-items-center rounded-full bg-red text-paper transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-3.5" />
            </span>
          </a>
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition hover:bg-cream-deep/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
          >
            Submit another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-[28px] border border-line bg-paper p-6 shadow-[0_30px_70px_-45px_rgba(33,26,19,0.45)] sm:p-8"
    >
      <div className="mb-7 flex items-center justify-between border-b border-line pb-5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft">
          Application — Internship
        </span>
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-red">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          Open
        </span>
      </div>

      {formError && (
        <p
          role="alert"
          className="mb-6 rounded-xl border border-red/30 bg-red/10 px-4 py-3 text-sm font-medium text-red"
        >
          {formError}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name <span className="text-red">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ada Lovelace"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
          />
          {errors.name && <p className="mt-1.5 text-xs font-medium text-red">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-red">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
          />
          {errors.email && <p className="mt-1.5 text-xs font-medium text-red">{errors.email}</p>}
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={labelClass}>
          Domain <span className="text-red">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {DOMAINS.map((d) => {
            const active = domain === d;
            return (
              <button
                key={d}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setDomain(d);
                  setErrors((prev) => ({ ...prev, domain: undefined }));
                }}
                className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red ${
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-paper text-ink-soft hover:border-ink/30 hover:text-ink"
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>
        {errors.domain && <p className="mt-1.5 text-xs font-medium text-red">{errors.domain}</p>}
      </fieldset>

      <div className="mt-6">
        <label htmlFor="link" className={labelClass}>
          Portfolio / GitHub / LinkedIn <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <input
          id="link"
          name="link"
          type="url"
          inputMode="url"
          placeholder="https://github.com/you"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          aria-invalid={Boolean(errors.link)}
          className={inputClass}
        />
        {errors.link && <p className="mt-1.5 text-xs font-medium text-red">{errors.link}</p>}
      </div>

      <div className="mt-6">
        <label htmlFor="note" className={labelClass}>
          Why Nexlevr? <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <textarea
          id="note"
          name="note"
          rows={4}
          placeholder="Tell us what you would build, break or automate in your first month."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          aria-invalid={Boolean(errors.note)}
          className={`${inputClass} resize-none`}
        />
        <p className="mt-1.5 text-right font-mono text-[11px] text-ink-soft/70">
          {note.length}/600
        </p>
        {errors.note && <p className="-mt-1 text-xs font-medium text-red">{errors.note}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink py-2.5 pl-7 pr-2.5 text-[15px] font-semibold text-paper transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
      >
        {submitting ? "Submitting…" : "Submit application"}
        <span className="grid size-9 place-items-center rounded-full bg-red text-paper transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="size-4" />
        </span>
      </button>
      <p className="mt-3 text-center text-xs text-ink-soft">
        One application per person — the recruiting desk reviews weekly.
      </p>
    </form>
  );
}
