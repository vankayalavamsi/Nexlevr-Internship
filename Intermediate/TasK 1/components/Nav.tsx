"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { label: "Nexus", href: "#top" },
  { label: "Proof", href: "#top" },
  { label: "Tasks", href: "#top" },
  { label: "Internship", href: "/apply" },
] as const;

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

function Phone({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-3 sm:px-6">
      <nav
        aria-label="Main"
        className="relative flex items-center justify-between gap-3 rounded-full border border-line bg-paper/85 py-2 pl-5 pr-2 shadow-[0_18px_45px_-30px_rgba(33,26,19,0.5)] backdrop-blur-md"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
          }}
          className="-skew-x-6 font-display text-[15px] font-bold leading-[0.95] tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
        >
          NEX
          <br />
          LEVR
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                onClick={(e) => {
                  if (href.startsWith("#")) e.preventDefault();
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition hover:bg-cream-deep/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red ${
                  href === "/apply"
                    ? "font-semibold text-ink hover:text-ink"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="hidden size-10 place-items-center rounded-full border border-line text-ink-soft sm:grid"
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-4">
              <path
                d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <a
            href="https://nexlevr.app"
            target="_blank"
            rel="noreferrer"
            className="group hidden items-center gap-2.5 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-sm font-semibold text-paper transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red sm:inline-flex"
          >
            <Phone className="size-3.5" />
            Call
            <span className="grid size-8 place-items-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-3.5" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-line bg-paper text-ink transition hover:bg-cream-deep/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red md:hidden"
          >
            {open ? (
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path
                  d="M6 6l12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="size-4">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-[calc(100%+10px)] rounded-3xl border border-line bg-paper p-2 shadow-[0_30px_60px_-30px_rgba(33,26,19,0.45)] md:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    onClick={(e) => {
                      if (href.startsWith("#")) {
                        e.preventDefault();
                        setOpen(false);
                      }
                    }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] transition hover:bg-cream-deep/50 ${
                      href === "/apply" ? "font-semibold text-ink" : "font-medium text-ink"
                    }`}
                  >
                    {label}
                    <ArrowUpRight className="size-3.5 text-ink-soft" />
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="https://nexlevr.app"
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-paper"
            >
              <Phone className="size-4" />
              Call
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
