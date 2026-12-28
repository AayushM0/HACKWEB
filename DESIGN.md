# DESIGN.md — Hack-O-Vation 2027 Design System

## 1. Visual Philosophy & Aesthetic Direction
**Botanical Editorial** — Inspired by the official Hack-O-Vation 2027 Sponsorship Proposal and modern agency typography. Warm cream and beige surfaces establish calm, generous whitespace, anchored by deep forest green (`#1B3B1A`) and crisp black (`#111611`) ink, with pine/meadow green accents used intentionally.

## 2. Color Palette
| Token | Hex | Role |
|---|---|---|
| `--color-cream` | `#F6F4EC` | Primary editorial canvas, light surface |
| `--color-beige` | `#ECE8DC` | Subtle elevated surfaces, cards, dividers |
| `--color-ink` | `#111611` | Primary high-contrast body & heading ink |
| `--color-forest` | `#1B3B1A` | Deep forest green for focal bands, primary buttons, and dark hero layer |
| `--color-pine` | `#2E5D2C` | Secondary brand green & hover states |
| `--color-meadow` | `#5B8F43` | Muted green accent & structural highlights |
| `--color-sage` | `#C7E9A5` | Soft sage accent on dark forest surfaces |
| `--color-lime` | `#8FCF6A` | Restraint highlight on dark forest surfaces |

## 3. Typography
- **Display / UI Headings**: `Plus Jakarta Sans` (`-0.03em` tracking, crisp geometric hierarchy)
- **Editorial Accent**: `Instrument Serif` (used sparingly for italic/editorial contrast)
- **Body**: `Inter` (`16px` base, `1.65` line-height, `65ch` max measure)
- **Mono**: `JetBrains Mono` (indices `01`–`06` and metadata labels)

## 4. Multi-Page Information Architecture
Instead of crowding everything onto one long page, content is organized into dedicated routes:
- `/` — **Home**: Uncluttered Pendulum Wipe Hero, 4-metric event snapshot, and clean page previews.
- `/about` — **About**: GFG Campus Body IIIT Kota, event format details, and the 6 Pillars.
- `/track-record` — **Track Record**: 2026 metrics (`250+`, `61+`, `24 hrs`, `₹1.5L+`), 3-round flow, and 2026 Jury.
- `/sponsors` — **Sponsors**: Title, Associate, and Supporting Partner tiers, 6-item benefits, and support avenues.
- `/contact` — **Contact**: Chapter email, Campus Mantris, and PR Team.

## 5. Motion & Transition System
- **Interactive Pendulum Swinging-Logo Wipe (Hero)**: Anchored at the bottom-center of the navbar, a grabbable logo pendant swings with damped pendulum physics. Its live rope angle drives a diagonal `clip-path: polygon(...)` wipe across two full-bleed typographic states, paired with a live 3-theme switcher and a primary `Register Now` button. With `prefers-reduced-motion`, the pendulum rests at full sweep so one slide is shown whole.
- **Hand-Drawn Pen Marks (Home intro)**: `HandMarks.tsx` draws irregular meadow pen strokes and a sage marker swipe behind measured words; with `prefers-reduced-motion` they show fully drawn.
- **View Transitions**: `document.startViewTransition()` wraps route changes and interactive tier selections.
- **Scroll-Driven Reveals**: Native `animation-timeline: view()` with `IntersectionObserver` fallback.
