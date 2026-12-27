import type { Metadata } from "next";
import AnchorMark from "@/components/AnchorMark";

export const metadata: Metadata = {
  title: "Nexlevr — every link",
  description:
    "One page with every Nexlevr link: website, WhatsApp channel, Instagram, LinkedIn and GitHub.",
};

function Globe({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function Chat({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function Instagram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedIn({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

function GitHub({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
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

const LINKS = [
  {
    label: "Website",
    sub: "nexlevr.app",
    href: "https://www.nexlevr.app",
    Icon: Globe,
  },
  {
    label: "WhatsApp channel",
    sub: "say hi — “Hi NexLevr”",
    href: "https://wa.me/917603914829?text=Hi%20NexLevr",
    Icon: Chat,
  },
  {
    label: "Instagram",
    sub: "@nexlevr",
    href: "https://www.instagram.com/nexlevr/",
    Icon: Instagram,
  },
  {
    label: "LinkedIn",
    sub: "company page",
    href: "https://www.linkedin.com/company/103313540/",
    Icon: LinkedIn,
  },
  {
    label: "GitHub",
    sub: "github.com/Nexlevr",
    href: "https://github.com/Nexlevr",
    Icon: GitHub,
  },
] as const;

export default function BioPage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#16110d] text-[#f6eee1]">
      {/* backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(246,238,225,0.05) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(110% 80% at 50% 0%, black 50%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(110% 80% at 50% 0%, black 50%, transparent 100%)",
          }}
        />
        <div className="absolute -right-32 -top-32 size-[480px] rounded-full bg-red/15 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 size-[420px] rounded-full bg-red/10 blur-3xl" />
        <AnchorMark className="absolute -bottom-28 -right-20 size-[460px] rotate-12 text-red opacity-[0.05]" />
      </div>

      <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-5 py-14 sm:py-16">
        {/* identity */}
        <header className="text-center">
          <div className="mx-auto grid size-16 rotate-3 place-items-center rounded-2xl border border-white/10 bg-[#211a13] shadow-[0_18px_40px_-20px_rgba(226,52,41,0.45)]">
            <AnchorMark className="size-9 text-red" />
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight">
            Nexlevr
          </h1>
          <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#a1917f]">
            @nexlevr
          </p>

          <p className="mx-auto mt-4 max-w-xs text-[15px] leading-relaxed text-[#f6eee1]/80">
            We turn AI into{" "}
            <span className="font-semibold text-red">business advantage.</span>{" "}
            Strategy, design and engineering under one roof.
          </p>

          <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#211a13]/80 px-4 py-2">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-red" />
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#f6eee1]/90">
              Taking on new projects
            </span>
          </div>
        </header>

        {/* links */}
        <nav aria-label="Nexlevr links" className="mt-9 flex flex-col gap-3">
          {LINKS.map(({ label, sub, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#211a13] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-red/50 hover:bg-[#271e15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#16110d] text-red transition-colors duration-300 group-hover:border-red group-hover:bg-red group-hover:text-[#16110d]">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold leading-tight">
                  {label}
                </span>
                <span className="mt-1 block truncate font-mono text-[10px] uppercase tracking-[0.16em] text-[#a1917f]">
                  {sub}
                </span>
              </span>
              <ArrowUpRight className="size-4 shrink-0 text-[#a1917f] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red" />
            </a>
          ))}
        </nav>

        {/* footer */}
        <footer className="mt-10 text-center">
          <div className="mx-auto h-px w-16 bg-white/10" />
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1917f]">
            © 2026 Nexlevr · Building what&apos;s next
          </p>
        </footer>
      </main>
    </div>
  );
}
