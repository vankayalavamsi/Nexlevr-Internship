import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ApplyForm from "@/components/ApplyForm";
import AskNexlevr from "@/components/AskNexlevr";
import FaqPanel from "@/components/FaqPanel";
import { suggestedQuestions } from "@/lib/assistant";

export const metadata: Metadata = {
  title: "Apply — Nexlevr Internship",
  description:
    "Apply for a Nexlevr internship. Pick your domain — AI engineering, frontend, backend, design, data or product — and get on the recruiting desk. An AI helper answers questions from the internship FAQ.",
};

const STEPS = [
  {
    n: "01",
    title: "We review weekly",
    body: "Every application lands on the recruiting desk. The desk reads new entries every Monday.",
  },
  {
    n: "02",
    title: "Shortlist by domain",
    body: "Applications are grouped by domain, so the right reviewer sees your work first.",
  },
  {
    n: "03",
    title: "Build a real task",
    body: "Shortlisted applicants get a small paid task — a real slice of Nexlevr work, not a quiz.",
  },
];

export default function ApplyPage() {
  return (
    <div className="min-h-dvh">
      <Nav />

      <main id="top" className="relative mx-auto w-full max-w-6xl flex-1 px-3 pb-16 pt-10 sm:px-6 sm:pt-14">
        {/* header */}
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ink-soft">
            Internships · AI-native full stack
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4rem)] font-bold leading-[1.02] tracking-tight">
            Join the <span className="text-red">internship.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">
            One short form, six domains. Your application goes straight into the tracker the
            Nexlevr recruiting desk works from — no portals, no black holes.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          <ApplyForm />

          {/* side rail */}
          <aside className="flex flex-col gap-5">
            <div className="rounded-[28px] border border-line bg-paper p-6 sm:p-7">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-red">
                What happens next
              </p>
              <ol className="mt-5 flex flex-col gap-5">
                {STEPS.map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="font-mono text-sm font-semibold text-red">{s.n}</span>
                    <span>
                      <span className="block font-display text-[15px] font-bold tracking-tight">
                        {s.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                        {s.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-[28px] border border-ink bg-ink p-6 text-paper sm:p-7">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-paper/60">
                Recruiting desk
              </p>
              <p className="mt-3 font-display text-xl font-bold leading-snug tracking-tight">
                Curious what the desk sees?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper/70">
                Applications land in a live tracker grouped by domain — new entries appear the
                moment you hit submit.
              </p>
              <a
                href="/admin"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-paper/25 px-5 py-2.5 text-sm font-semibold text-paper transition hover:border-red hover:bg-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
              >
                Open the admin view
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
                  <path
                    d="M7 17 17 7M9 7h8v8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            <p className="px-2 text-xs leading-relaxed text-ink-soft">
              Prefer to say hi first? Ping the{" "}
              <a
                href="https://wa.me/917603914829?text=Hi%20NexLevr"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-ink underline decoration-red/50 underline-offset-2 hover:text-red"
              >
                WhatsApp channel
              </a>{" "}
              with “Hi NexLevr” and we will point you at the right domain.
            </p>
          </aside>
        </div>

        {/* AI helper + the FAQ it answers from */}
        <section aria-label="Internship AI helper and FAQ" className="mt-14 sm:mt-16">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ink-soft">
              AI helper · Internship FAQ
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.8rem,4.5vw,2.6rem)] font-bold leading-[1.05] tracking-tight">
              Ask before you <span className="text-red">apply.</span>
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              A small helper trained on nothing but our internship FAQ — the list
              beside it. Ask it about applying, timelines, cost or certificates; it
              cites the entry it answers from and says so when something isn&apos;t
              covered.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
            <AskNexlevr suggestions={suggestedQuestions()} />
            <FaqPanel />
          </div>
        </section>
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
