# Nexlevr Quests — Hero Rebuild + Link-in-Bio

Beginner-track quests for the Nexlevr platform, built in **Next.js 16 + Tailwind CSS v4**.

- **Quest 1 (+100 XP):** Rebuild a Nexlevr section → the homepage hero at `/`
- **Quest 2 (+100 XP):** Link-in-bio page → dark-mode bio page at `/bio`

## Win condition

> A deployed link and a GitHub repo with the section.

- **Section chosen:** the homepage hero (with its floating pill navigation)
- **Stack:** Next.js 16 (App Router, Turbopack) · Tailwind CSS v4 · TypeScript · React 19
- **Responsive:** desktop / tablet / phone (375px) — the layout restacks, the nav collapses to a hamburger menu with a dropdown panel, and the anchor art moves below the copy on small screens

## What's rebuilt

| Piece | Details |
| --- | --- |
| Floating pill nav | Stacked NEX/LEVR wordmark, Nexus · Proof · Tasks · Internship links, moon chip, dark **Call** pill with rotating arrow chip |
| Hero eyebrow | `DATA, DESIGN & PRODUCT` mono badge with red spark |
| Headline | "We turn AI into **business advantage.**" (red accent span) — Space Grotesk, fluid `clamp()` sizing |
| Sub copy | "Strategy, design and engineering under one roof. Nexlevr is an AI innovation and business growth studio." |
| CTAs | Dark "Start a project" pill + outlined "Explore the tracks" pill |
| Badges | `Products · Brands · Learning` / `Remote-first · Worldwide` mono chips with red dots |
| Anchor art | Hand-drawn SVG anchor with rope wraps, dashed orbit ring, float animation, floating "Taking on new projects" status card (pinging dot) |
| Keyword marquee | Infinite CSS marquee — Business Transformation · Unfair Advantage · AI-Powered Growth · Intelligent Systems · Competitive Edge · AI Strategy · Business Innovation · Building What's Next · AI Era Creatives |

Design tokens sampled from nexlevr.app: cream `#F6EEE1`, ink `#211A13`, red `#E23429`, paper `#FDFBF6`, line `#E3D5BD`. Fonts: Space Grotesk (display), Inter (body), IBM Plex Mono (labels/eyebrows).

Accessibility: semantic landmarks, aria-expanded mobile menu, focus-visible rings, and all animations disabled under `prefers-reduced-motion`.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000        (/ = hero, /bio = link-in-bio)
npm run build   # production build
```

## Quest 2 — link-in-bio page (`/bio`)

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

## Structure

```
app/
  layout.tsx        # fonts + metadata (shared)
  globals.css       # Tailwind v4 @theme tokens, keyframes, reduced-motion
  page.tsx          # Quest 1 — hero section (server component)
  bio/page.tsx      # Quest 2 — link-in-bio page (dark, mobile-first)
components/
  Nav.tsx           # floating pill nav (client, mobile menu state)
  AnchorMark.tsx    # SVG anchor artwork (shared by both quests)
```
