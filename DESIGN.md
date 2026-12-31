# DESIGN.md — Hack-O-Vation 2027 Design System

## 1. Visual Philosophy & Aesthetic Direction
**Match Day** — a premium football match programme and a floodlit pitch. Every page mixes two surfaces:
- **Pitch** (dark): forest and pine mown-grass stripes, thin white line markings, soft floodlight glow.
- **Programme** (light): near-white paper, forest ink, thin rules, serif headings, scoreboard-style numbers.

Draw football objects only (ball, net, flag, lines, floodlights, scoreboard, cards, ticket, trophy). Never draw people, hands or silhouettes, and never use real club, league, player or brand names or crests. Keep the plain word beside any football word, so "Register" is always obvious.

## 2. Color Palette
| Token | Hex | Role |
|---|---|---|
| `--color-paper` | `#FBFDF8` | Page background and programme cards |
| `--color-night` | `#122A12` | Scoreboard and floodlit footer |
| `--color-cream` | `#F7F5EE` | First hero slide; older light surfaces |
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
- `/about` — **About**: the event and chapter, the six pillars on a tactics board, and Match Facts.
- `/track-record` — **Hack-O-Vation 1.0**: seats that become prototypes, the full-time scoreboard (`250+`, `61+`, `24 hrs`, `₹1.5L+`), three rounds, and the 2026 jury.
- `/sponsors` — **Sponsors**: current sponsors on pitch-side boards, then a plain list with role, highlight and link.
- `/sponsor-us` — **Sponsor Us**: brand preview, partner tiers, benefits, support ways, and an enquiry form.
- `/register` — **Register**: team sheet and match ticket.
- `/team` — **Our Team**: seven open lockers in a dressing room, one for each organiser in `TEAM`.
- `/contact` — **Contact**: Chapter email, Campus Mantris, and PR Team.

An unknown URL shows the "Offside!" 404 page (`NotFoundPage.tsx`).

## 5. Match Day Building Blocks
- `Pitch.tsx` — `PitchSurface` (grass tones `cream`, `forest`, `sage`, `pale`, `night`), `PitchLines` and `Football`.
- `BackgroundWordmark.tsx` — huge "HACK-O-VATION" behind the content, one variant per page. Its section needs `relative isolate`, and `wordmark-on-dark` on dark grass.
- `RegisterPage.tsx` — a three-step team sheet beside a live match ticket. `MatchTicket.tsx` draws the ticket on a canvas, so the page and the PNG are identical; it never shows emails or phone numbers. `GoalShot.tsx` plays only after the server has confirmed the save.
- `ContactPage.tsx` — the dugout, one seat for each organiser. Phone numbers appear only after "Show number". The message form opens a pre-filled email and stores nothing.
- `AboutPillars.tsx` — the tactics board: choosing a numbered marker draws a coach's arrow to it. Phones get a vertical pitch with every detail shown.
- `SeatStand.tsx` — one canvas: 250 seats light up on scroll, then group into 61 prototypes. With reduced motion it shows the finished prototypes and does not stick.
- `SponsorsPage.tsx` — boards always face the viewer; only the pitch is in perspective, so logos are never distorted or recoloured.
- `BrandPreview.tsx` — a company's name or logo on a board, website, banner and certificate. Each placement quotes a listed benefit; a tier without that benefit does not get the placement. The logo stays in the browser.
- `TeamPage.tsx` and `Locker.tsx` — the dressing room: an indoor tiled wall, never grass. Lockers stand open by default; the doors only swing open as decoration, and stay open with reduced motion. A locker without a photo shows the jersey with initials, and one without links shows folded kit on its shelf. Only Campus Mantris have the lime armband. Photos go in `public/team/`.
- `NextPageBand.tsx` — closing row that leads to the next page.
- `Scoreboard.tsx` — letter tiles that flip once on first view.
- `GoalNet.tsx` — the navbar is a goal seen from the front: white crossbar and posts (6px, 4px below `lg`), a forest interior with a fine mint net, and pine side netting that fades out on pale paper. The header is always exactly 80px tall, because the hero and 404 page use `100svh - 5rem`. On phones and tablets the menu extends the goal downwards over the page.
- `TouchlineProgress.tsx` — scroll progress: a ball rolls along the goal line under the navbar, in front of the posts, turning as far as it travels.
- `useInView.ts` — starts or pauses an animation when it is on screen.

Yellow and red appear only as small referee-card accents. At most one looping animation is on screen at a time, apart from the hero pendulum.

## 6. Motion & Transition System
- **Interactive Pendulum Swinging-Logo Wipe (Hero)**: Anchored at the bottom-center of the navbar, a grabbable logo pendant swings with damped pendulum physics. Its live rope angle drives a diagonal `clip-path: polygon(...)` wipe across two full-bleed typographic states, paired with a live 3-theme switcher and a primary `Register Now` button. With `prefers-reduced-motion`, the pendulum rests at full sweep so one slide is shown whole.
- **Hand-Drawn Pen Marks (Home intro)**: `HandMarks.tsx` draws irregular meadow pen strokes and a sage marker swipe behind measured words, with arrowheads like a coach's tactics drawing; with `prefers-reduced-motion` they show fully drawn.
- **View Transitions**: `document.startViewTransition()` wraps route changes and interactive tier selections.
- **Scroll-Driven Reveals**: Native `animation-timeline: view()` with `IntersectionObserver` fallback.
- **Goal net (Navbar)**: the net bulges behind a hovered or focused link and ripples once from a clicked link (600ms), without delaying navigation. It is one SVG path updated in `requestAnimationFrame`, and the loop stops when the net is still. With `prefers-reduced-motion` the net stays still.
- **Floodlights (Footer)**: switch on once when the footer comes into view. The two beams then follow the cursor and land as two overlapping ovals, which light the big lettering and wake dew drops on the grass. The ovals dim over footer text to keep it readable. On touch screens they sweep across it once; with reduced motion they stay still. Footer links draw a chalk line with a small ball rolling along it.
