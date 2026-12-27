# Nexlevr Hero — Section Rebuild

A faithful rebuild of the **nexlevr.app homepage hero section** in **Next.js 16 + Tailwind CSS v4**, built as **Quest 1 of the Nexlevr Beginner track** ("Rebuild a Nexlevr section", +100 XP).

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
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Structure

```
app/
  layout.tsx        # fonts + metadata
  globals.css       # Tailwind v4 @theme tokens, keyframes, reduced-motion
  page.tsx          # the hero section (server component)
components/
  Nav.tsx           # floating pill nav (client, mobile menu state)
  AnchorMark.tsx    # SVG anchor artwork
```
