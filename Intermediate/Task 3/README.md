# Nexlevr Quests — Hero Rebuild + Link-in-Bio + Tracker + Certificate Lookup

Nexlevr platform quests, built in **Next.js 16 + Tailwind CSS v4 + Prisma (SQLite)**.

**Beginner track**
- **Quest 1 (+100 XP):** Rebuild a Nexlevr section → the homepage hero at `/`
- **Quest 2 (+100 XP):** Link-in-bio page → dark-mode bio page at `/bio`
- **Quest 3:** One-page prompt log → `docs/prompt-log.html`

**Intermediate track (Level 2 — Builder)**
- **Quest 1 (+200 XP):** Internship application tracker → form at `/apply`, admin desk at `/admin`
- **Quest 2 (+200 XP):** Certificate lookup → `/verify`
- **Quest 3 (+200 XP):** AI helper for the internship → chat on `/apply`, FAQ at `data/faq.json` + `docs/internship-faq.md`

---

## Intermediate Quest 3 — AI helper for the internship

> **Mission:** Add an AI helper to a Nexlevr page that answers questions about the internship from a short FAQ, you write.
> **Win condition:** A working helper and the FAQ it answers from.

- **The FAQ (the document):** eight hand-written Q&As grounded in real Nexlevr facts — what the internship is, who can apply, cost (free), how to apply (six domains), what happens after applying (weekly Monday reviews, paid task for shortlisted applicants), reply time, verifiable certificates, self-paced structure. Lives in `data/faq.json` (source of truth for the helper), rendered live on `/apply`, and written up in `docs/internship-faq.md`.
- **The helper ("Ask before you apply" on `/apply`):** a chat panel — anchor-chip header with a pinging "Grounded in the FAQ" status, suggested-question chips, typing indicator, `aria-live` transcript, reset control.
- **Grounding, not vibes** (`lib/assistant.ts`):
  1. every question is scored against the FAQ (keyword overlap weighted toward entry *questions* + trigram fuzzy matching for typos);
  2. the top matches plus a strict system prompt go to the LLM (GLM via `z-ai-web-dev-sdk`, server-side only): *answer only from the FAQ, cite the entry as "(FAQ n)", say when something isn't covered*;
  3. the helper trusts the model's own citation to label the answer chip "From FAQ 4 — 'How do I apply?'";
  4. if the AI service is unreachable, it falls back to answering with the best-matching FAQ entry directly — and if nothing matches, it says so instead of inventing.
- **API:** `POST /api/assistant` → `{ answer, source, mode: "ai" | "faq" | "none" }`.
- **Verified live:** "How do I apply?" → FAQ 4 citation; "Do I get a certificate?" → FAQ 7; typed question "how long until I hear back?" → FAQ 6; an off-FAQ question ("refund policy for pineapple pizza") politely declined; typo-ridden "wht happens after i aply?" still matches FAQ 5 through fuzzy retrieval.

---

## Intermediate Quest 2 — Certificate lookup

> **Mission:** Build a certificate lookup page that checks an ID against a JSON list through an API route, the way nexlevr.app/verify works.
> **Win condition:** A live page that finds a valid ID and rejects a wrong one.

- **Page (`/verify`):** mirrors the official proof page — centered "Certificate verification" header with the `2500+ builders certified` community stat, then a dark lookup panel with the real red radial glows (`radial-gradient(60% 80% at 0% 100%, rgba(210,52,52,.28)…)` over `linear-gradient(160deg,#121212,#0a0a0a)`).
- **Same interaction as nexlevr.app/verify:** mono uppercase input (placeholder `e.g. NEX2600001`), white **Verify** pill with the dark arrow chip, a deliberate ~600 ms "Checking…" pause, and `aria-live` results.
- **Three result states, faithful to the original copy:**
  - **Found** — "Verified & valid" emerald chip, "Awarded to" + name, `CERTIFICATE ID`/`STATUS` registry grid (red left border), plus track + issue-date chips;
  - **Rejected** — "Not found" chip, "We couldn't verify this ID", "No record matches `NEX0000000`. Check the code and try again, or email us for a manual check.";
  - **Service error** — the official "verification service is unavailable" message.
- **API route (`GET /api/verify?id=…`):** checks the ID against `data/certificates.json` (six demo certificates, `NEX` + 7 digits). A digits-only ID gets the `NEX` prefix added — "the full code or the numbers alone both work" — and lowercase/dashes/spaces are tolerated. Returns `{ found, name, id, track, issued }` or `{ found: false }`.
- **Try it:** `NEX2600107` (valid — Aarav Mehta) · `2600107` (digits alone) · `NEX0000000` (rejected).
- **Discovery:** the nav's **Proof** link points at `/verify`, like the real site where verification lives under Proof of Work.

---

## Intermediate Quest 1 — Internship application tracker

> **Mission:** Build a Nexlevr internship application tracker: a form, a database and an admin view that lists applications by domain.
> **Win condition:** A deployed app where a new application shows up in the admin list.

- **Form (`/apply`):** full name, email, six-domain pill picker (AI Engineering · Frontend · Backend · Design · Data · Product), portfolio link, "why Nexlevr" note with live character count. Inline validation errors from the API, success panel with a public reference (`NLR-XXXXXX`), and a straight link into the admin list.
- **Database:** SQLite via Prisma — `Application` model (name, email, domain, link, note, status, timestamp), indexed by domain and creation date.
- **API:** `GET/POST /api/applications` (server-side validation: name length, email shape, domain allow-list, URL check, note cap) and `PATCH /api/applications/[id]` for status changes.
- **Admin view (`/admin`):** the recruiting desk —
  - stat cards (total / new / domains in use),
  - domain filter pills with live counts,
  - applications **grouped by domain**, newest first, each card with email, note, link chip, `NLR` ref and relative time,
  - **status pipeline** — click a status chip to cycle `new → reviewing → shortlisted → rejected` (optimistic update, persisted via PATCH),
  - **live mode** — re-fetches every 6 s (toggle + manual refresh), so a new submission appears without touching the page.
- Streams the DB read through a `Suspense` boundary (Next 16 `cacheComponents` pattern): the shell prerenders, the desk data loads dynamically, zero hydration issues.

### Run it

```bash
npm install
npx prisma db push        # create the SQLite database
node prisma/seed.mjs      # optional: six demo applications
npm run dev               # / = hero · /bio = bio · /apply = form + AI helper · /admin = desk · /verify = lookup
```

---

## Beginner Quest 1 — hero rebuild (`/`)

> A deployed link and a GitHub repo with the section.

- **Section chosen:** the homepage hero (with its floating pill navigation)
- **Stack:** Next.js 16 (App Router, Turbopack) · Tailwind CSS v4 · TypeScript · React 19
- **Responsive:** desktop / tablet / phone (375px) — the layout restacks, the nav collapses to a hamburger menu with a dropdown panel, and the anchor art moves below the copy on small screens

| Piece | Details |
| --- | --- |
| Floating pill nav | Stacked NEX/LEVR wordmark, Nexus · Proof · Tasks · **Internship → `/apply`** links, moon chip, dark **Call** pill with rotating arrow chip |
| Hero eyebrow | `DATA, DESIGN & PRODUCT` mono badge with red spark |
| Headline | "We turn AI into **business advantage.**" (red accent span) — Space Grotesk, fluid `clamp()` sizing |
| Sub copy | "Strategy, design and engineering under one roof. Nexlevr is an AI innovation and business growth studio." |
| CTAs | Dark "Start a project" pill + outlined "Explore the tracks" pill |
| Badges | `Products · Brands · Learning` / `Remote-first · Worldwide` mono chips with red dots |
| Anchor art | Hand-drawn SVG anchor with rope wraps, dashed orbit ring, float animation, floating "Taking on new projects" status card (pinging dot) |
| Keyword marquee | Infinite CSS marquee — Business Transformation · Unfair Advantage · AI-Powered Growth · Intelligent Systems · Competitive Edge · AI Strategy · Business Innovation · Building What's Next · AI Era Creatives |

## Beginner Quest 2 — link-in-bio page (`/bio`)

> One page with every Nexlevr link — in the Nexlevr look: dark accents, red accent, bold type. A live page that works on mobile.

- **Dark theme** (`#16110d` warm near-black) with red glows, dot grid and a giant anchor watermark
- **All five links, real URLs** scraped from nexlevr.app (site JSON-LD + footer):
  1. Website — https://www.nexlevr.app
  2. WhatsApp — https://wa.me/917603914829?text=Hi%20NexLevr
  3. Instagram — https://www.instagram.com/nexlevr/
  4. LinkedIn — https://www.linkedin.com/company/103313540/
  5. GitHub — https://github.com/Nexlevr
- **Identity block:** anchor mark chip, bold Space Grotesk wordmark, `@nexlevr` mono handle, tagline with red accent span, pinging "Taking on new projects" status chip
- **Link cards:** icon chip that fills red on hover, mono sublabels, sliding arrow, lift on hover (hover effects correctly gated behind `@media (hover: hover)`)
- **Mobile-first:** verified at 375px — no overflow, cards full-width, safe spacing

---

## Design system

Tokens sampled from nexlevr.app: cream `#F6EEE1`, ink `#211A13`, red `#E23429`, paper `#FDFBF6`, line `#E3D5BD`. Fonts: Space Grotesk (display), Inter (body), IBM Plex Mono (labels/eyebrows).

Accessibility: semantic landmarks, aria-expanded mobile menu, aria-pressed filter/status controls, focus-visible rings, and all animations disabled under `prefers-reduced-motion`.

## Structure

```
app/
  layout.tsx              # fonts + metadata (shared)
  globals.css             # Tailwind v4 @theme tokens, keyframes, reduced-motion
  page.tsx                # Quest B1 — hero section (server component)
  bio/page.tsx            # Quest B2 — link-in-bio page (dark, mobile-first)
  apply/page.tsx          # Quest I1 — internship application form
  admin/page.tsx          # Quest I1 — recruiting desk (Suspense-streamed)
  verify/page.tsx         # Quest I2 — certificate verification (dark panel)
  api/applications/       # GET/POST + [id] PATCH handlers
  api/verify/route.ts     # Quest I2 — ID lookup against the JSON registry
  api/assistant/route.ts  # Quest I3 — AI helper endpoint (FAQ-grounded)
data/
  certificates.json       # Quest I2 — official registry (six demo certificates)
  faq.json                # Quest I3 — the short FAQ the helper answers from
components/
  Nav.tsx                 # floating pill nav (client, mobile menu state)
  AnchorMark.tsx          # SVG anchor artwork (shared by all pages)
  ApplyForm.tsx           # form with domain pills, validation, success panel
  AdminBoard.tsx          # domain groups, filters, live refresh, status cycle
  VerifyPanel.tsx         # Quest I2 — lookup states: found / not found / error
  AskNexlevr.tsx          # Quest I3 — AI helper chat (suggestions, badges)
  FaqPanel.tsx            # Quest I3 — FAQ accordion rendered from data/faq.json
lib/
  prisma.ts               # Prisma client singleton
  tracker.ts              # domains, statuses, refs, chip styling, shared types
  assistant.ts            # Quest I3 — FAQ retrieval, grounded LLM call, fallback
prisma/
  schema.prisma           # Application model
  seed.mjs                # six demo applications
  dev.db                  # SQLite database (created by `prisma db push`)
```
