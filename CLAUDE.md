# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build (known static generation timeout — dev is preferred)
npm run start    # serve production build
```

No linter or test suite is configured.

## Project

Marketing landing page for **On The Map** — a web/mobile app studio helping small local businesses (tradies, cafes, gyms, homemade goods makers, content creators) get online visibility.

Single route: `app/page.tsx` renders all four sections in order: Hero → Services → About → Contact → Footer.

## Architecture

**Server / client split:**
- `app/page.tsx` and `app/layout.tsx` are server components.
- Any component using browser APIs (`useState`, `useEffect`, `IntersectionObserver`) must be a client component with `'use client'`. Event handlers cannot be passed from server components — extract interactive elements into their own client component file (see `ContactForm.tsx`).

**Client components:**
- `Navbar.tsx` — scroll detection + mobile menu toggle
- `Reveal.tsx` — scroll-reveal wrapper using `IntersectionObserver`; wraps any section or element that should fade+slide in on scroll. Accepts `delay` (ms) for staggering.
- `ContactForm.tsx` — isolated because `onSubmit` handler can't live in a server component

**Pure SVG components (no `'use client'` needed):**
- `EarthPin.tsx` — logo icon used in Navbar and Footer
- `HeroIllustration.tsx` — custom isometric-style SVG; all business icons (coffee cup, wrench, lightning bolt, candle, barbell, hammer) drawn as inline SVG paths. Edit this file to adjust the hero illustration.

## Design system

All colours are Tailwind custom tokens under the `brand.*` namespace — never use raw hex in components. The full token map is in `tailwind.config.js`. Key roles:

| Token | Value | Use |
|---|---|---|
| `brand-bg` | `#C8DFE0` | Page background, teal sections |
| `brand-cream` | `#F8F3EB` | Hero gradient start |
| `brand-surface` | `#F8FDFD` | Card and section backgrounds |
| `brand-text` | `#1A2535` | All body text |
| `brand-muted` | `#5B6E7F` | Secondary text |
| `brand-accent` | `#6B8FD4` | CTAs, links, icons |
| `brand-accent-dark` | `#4F72BC` | Hover state for accent |
| `brand-peach` | `#F5B8A0` | Secondary highlight |
| `brand-border` | `#B0CDD0` | Card/input borders |

**Typography:** `font-heading` = Caveat (handwritten, headings only — no `font-bold`; the typeface provides its own weight). `font-body` = Space Grotesk. Both loaded via `next/font/google` in `layout.tsx` as CSS variables `--font-heading` and `--font-body`. Stat numbers use `font-body font-bold` explicitly to avoid Caveat rendering on numerals.

**Shadows:** use `shadow-card`, `shadow-card-hover`, `shadow-btn` — defined in `tailwind.config.js`.

**Motion:** Hero illustration uses `motion-safe:animate-float` (defined in Tailwind config). Scroll reveals use `Reveal` with `delay` prop for staggering. Always include `motion-reduce:` Tailwind variants so animations disable for users who prefer reduced motion.

**Section backgrounds follow this pattern:**
Hero (cream→teal gradient) → Services (white) → About (brand-surface) → Contact (brand-bg teal) → Footer (brand-bg teal)

## Logo

`EarthPin.tsx` is a placeholder SVG. The owner is working on a custom logo — when provided, swap the SVG content in `EarthPin.tsx` or replace the component reference in `Navbar.tsx` and `page.tsx` (footer).

## Known issues

- `npm run build` times out during static page generation. The dev server (`npm run dev`) works correctly. Fix before deploying: add `export const dynamic = 'force-dynamic'` to `app/page.tsx` or investigate the timeout cause.
