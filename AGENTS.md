# AGENTS.md — Hack-O-Vation 2027 (GFG Campus Body, IIIT Kota)

## Project Overview
Official frontend web application for **Hack-O-Vation 2027**, the flagship 30-hour offline inter-college hackathon organized by **GFG Campus Body, IIIT Kota** (Indian Institute of Information Technology, Kota, Rajasthan).

## Architecture & Stack
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS tokens in `src/index.css`
- **Icons**: `lucide-react`
- **Design Source**: Generated and aligned with Google Stitch (`Hack-O-Vation 2027 - GFG Campus Body IIIT Kota`) and `DESIGN.md`
- **Browser Support & Motion Policy**:
  - Use **Baseline** modern web platform features (`scroll-behavior: smooth`, CSS Scroll-Driven Animations `animation-timeline: view()` with `@supports ((animation-timeline: view()) and (animation-range: entry))` + `IntersectionObserver` fallback, and View Transitions API `document.startViewTransition()` with progressive enhancement fallback).
  - Always respect `@media (prefers-reduced-motion: no-preference)` and `@media (prefers-reduced-motion: reduce)`.
  - Animate only compositor-friendly properties (`transform`, `opacity`, `clip-path`).

## Key Directories & Files
- `DESIGN.md` — Visual design tokens, Match Day football theme, green palette, typography, layout rhythm, and transition specifications.
- `src/data/hackathonData.ts` — Single source of truth for all event details, 2026 track record metrics, jury, sponsorship tiers, perks, and organizing team contacts (sourced from the Hack-O-Vation 2027 Sponsorship Proposal PDF).
- `src/components/` — Modular section components (`Navbar`, `Hero`, `AboutPillars`, `TrackRecord`, `Sponsorship`, `RegisterPage`, `TeamPage` with `Locker`, `ContactPage`, `ContactFooter`, `NotFoundPage`) and shared Match Day parts (`Pitch`, `BackgroundWordmark`, `Scoreboard`, `TouchlineProgress`).
- `public/team/` — Photos for the Our Team page (`/team`). Members come from `TEAM` in `hackathonData.ts`; its `README.md` explains how to add a photo.
- `src/index.css` — Tailwind v4 import, theme tokens, scroll-driven reveal classes, and transition keyframes.

## Development Commands
- `npm run dev` — Start local Vite dev server
- `npm run build` — Typecheck and build production bundle (`tsc -b && vite build`)
- `npm run preview` — Preview production build locally

## Coding Conventions
- Keep all copy, dates, stats, and contact details strictly accurate to `src/data/hackathonData.ts` and the official Sponsorship Proposal.
- Maintain accessible contrast (WCAG AA+) between `#F3FBE6` (mint cream) / `#C7E9A5` (soft sage) and `#1B3B1A` (deep forest green) / `#2E5D2C` (pine green).
- Ensure keyboard navigation, visible focus rings, and `prefers-reduced-motion` compliance on all interactive elements and transitions.
