import faq from "@/data/faq.json";

/**
 * The short FAQ the AI helper answers from — rendered from the same JSON
 * the assistant retrieves over, so the page always shows the true source.
 */
export default function FaqPanel() {
  return (
    <aside className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink-soft">
          The FAQ it answers from
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/60">
          {faq.entries.length} entries · updated {faq.updated}
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {faq.entries.map((entry, i) => (
          <details
            key={entry.id}
            className="group rounded-2xl border border-line bg-paper px-5 py-3.5 transition open:border-ink/25 open:shadow-[0_18px_40px_-38px_rgba(33,26,19,0.55)]"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <span className="flex items-start gap-3">
                <span className="mt-0.5 font-mono text-xs font-bold text-red">
                  Q{i + 1}
                </span>
                <span className="font-display text-[15px] font-bold tracking-tight">
                  {entry.q}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-line text-ink-soft transition-transform duration-300 group-open:rotate-45 group-open:border-red group-open:bg-red group-open:text-paper"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-3">
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </summary>
            <p className="mt-3 pl-8 text-sm leading-relaxed text-ink-soft">{entry.a}</p>
          </details>
        ))}
      </div>

      <p className="rounded-2xl border border-dashed border-line bg-cream/60 px-5 py-4 text-xs leading-relaxed text-ink-soft">
        The helper can only answer from this list — nothing else. For anything it
        doesn&apos;t cover, ping the{" "}
        <a
          href="https://wa.me/917603914829?text=Hi%20NexLevr"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-ink underline decoration-red/50 underline-offset-2 hover:text-red"
        >
          WhatsApp channel
        </a>{" "}
        and a human will take it.
      </p>
    </aside>
  );
}
