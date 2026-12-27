import AnchorMark from "@/components/AnchorMark";
import Nav from "@/components/Nav";

const STACK = [
  "Business Transformation",
  "Unfair Advantage",
  "AI-Powered Growth",
  "Intelligent Systems",
  "Competitive Edge",
  "AI Strategy",
  "Business Innovation",
  "Building What's Next",
  "AI Era Creatives",
];

const BADGES = ["Products · Brands · Learning", "Remote-first · Worldwide"];

function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.5 14.2 9.8 22.5 12 14.2 14.2 12 22.5 9.8 14.2 1.5 12 9.8 9.8Z" />
    </svg>
  );
}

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

function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 12h15m0 0-6-6m6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatusPill({ className = "" }: { className?: string }) {
  return (
    <div
      className={
        "flex items-center gap-2.5 rounded-full border border-line bg-paper/90 px-4 py-2.5 " +
        className
      }
    >
      <span className="relative flex size-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-red" />
      </span>
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
        Taking on new projects
      </span>
    </div>
  );
}

function AnchorArt({
  className = "",
  floating = false,
}: {
  className?: string;
  floating?: boolean;
}) {
  return (
    <div className={"relative flex items-center justify-center " + className}>
      <div className="absolute size-[300px] rounded-full border border-dashed border-red/30 sm:size-[380px]" />
      <span className="absolute left-1/2 top-[18px] size-2.5 -translate-x-1/2 rounded-full bg-red" />
      <AnchorMark className="relative size-[210px] animate-floaty text-red drop-shadow-[0_24px_45px_rgba(226,52,41,0.22)] sm:size-[270px]" />
      {floating && (
        <div className="absolute bottom-6 right-2 animate-drift">
          <StatusPill className="rounded-2xl shadow-[0_16px_40px_-24px_rgba(33,26,19,0.4)]" />
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className="relative overflow-hidden">
      {/* backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(33,26,19,0.055) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(120% 90% at 50% 0%, black 55%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(120% 90% at 50% 0%, black 55%, transparent 100%)",
          }}
        />
        <div className="absolute -right-40 -top-48 size-[620px] rounded-full bg-red/10 blur-3xl" />
        <div className="absolute -bottom-56 -left-40 size-[520px] rounded-full bg-cream-deep/70 blur-3xl" />
      </div>

      <Nav />

      <main className="relative">
        <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-16 lg:pb-24 lg:pt-20">
          <span
            aria-hidden="true"
            className="absolute left-4 top-[42%] hidden font-display text-2xl font-medium text-red/40 xl:block"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-28 right-[43%] hidden font-display text-xl font-medium text-red/30 xl:block"
          >
            +
          </span>

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
            {/* copy */}
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ink">
                <Spark className="size-3.5 text-red" />
                Data, Design &amp; Product
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.7rem,7.2vw,5.6rem)] font-bold leading-[0.98] tracking-[-0.03em] text-ink">
                We turn AI into{" "}
                <span className="text-red">business advantage.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                Strategy, design and engineering under one roof. Nexlevr is an
                AI innovation and business growth studio.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="https://nexlevr.app"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-6 pr-1.5 text-sm font-semibold text-paper transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
                >
                  Start a project
                  <span className="grid size-9 place-items-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="size-4" />
                  </span>
                </a>
                <a
                  href="https://nexlevr.app"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/70 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink/40 hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
                >
                  Explore the tracks
                  <ArrowRight className="size-4 text-red transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2">
                {BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft"
                  >
                    <span className="size-1.5 rounded-full bg-red" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* anchor art — desktop */}
            <AnchorArt className="hidden h-[420px] lg:flex" floating />
          </div>

          {/* anchor art — mobile / tablet */}
          <div className="mt-12 flex flex-col items-center gap-7 lg:hidden">
            <AnchorArt />
            <StatusPill />
          </div>
        </section>

        {/* keyword marquee */}
        <div className="relative border-y border-line bg-paper/60">
          <div className="overflow-hidden py-4">
            <div className="marquee-track flex w-max animate-marquee items-center">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex items-center"
                >
                  {STACK.map((item) => (
                    <span
                      key={`${copy}-${item}`}
                      className="flex items-center gap-5 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-ink-soft"
                    >
                      {item}
                      <Spark className="size-3 shrink-0 text-red" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
