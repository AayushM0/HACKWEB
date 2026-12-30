import { useState, type CSSProperties } from 'react';
import { EVENT_INFO, PILLARS } from '../data/hackathonData';
import { BackgroundWordmark } from './BackgroundWordmark';
import { NextPageBand } from './NextPageBand';
import { PitchSurface } from './Pitch';
import { BlurFadeIn } from './TextAnimations';
import type { RoutePath } from './Navbar';

const MATCH_FACTS = [
  { label: 'Event', value: EVENT_INFO.fullTitle },
  { label: 'Format', value: EVENT_INFO.format },
  { label: 'Team size', value: EVENT_INFO.teamSize },
  { label: 'Venue', value: EVENT_INFO.location },
  { label: 'Participants', value: EVENT_INFO.participants },
  { label: 'Proposed dates', value: EVENT_INFO.proposedDates },
];

const JUDGING_CRITERIA = ['Working Prototype & Execution', 'Innovation & Problem Fit', 'Live Demo & Pitch Clarity'];

/** Where each pillar stands on the 1000 x 600 board. The move runs from left to right, towards the goal. */
const SPOTS: [x: number, y: number][] = [
  [130, 330],
  [300, 130],
  [420, 420],
  [580, 180],
  [715, 430],
  [870, 270],
];
const KICK_OFF: [number, number] = [30, 170];

/** Coach's arrow that bends from the previous marker to this one, stopping short of both */
function arrowTo(index: number) {
  const [x1, y1] = index ? SPOTS[index - 1] : KICK_OFF;
  const [x2, y2] = SPOTS[index];
  const bend = index % 2 ? -0.38 : 0.2;
  const cx = (x1 + x2) / 2 - (y2 - y1) * bend;
  const cy = (y1 + y2) / 2 + (x2 - x1) * bend;
  const out = Math.atan2(cy - y1, cx - x1);
  const into = Math.atan2(y2 - cy, x2 - cx);
  // Moves that start downwards clear the label under the marker
  const startGap = !index ? 0 : index % 2 ? 48 : 98;
  const sx = x1 + Math.cos(out) * startGap;
  const sy = y1 + Math.sin(out) * startGap;
  const ex = x2 - Math.cos(into) * 50;
  const ey = y2 - Math.sin(into) * 50;
  const wing = (turn: number) => `${(ex - Math.cos(into + turn) * 26).toFixed(1)} ${(ey - Math.sin(into + turn) * 26).toFixed(1)}`;
  return {
    line: `M${sx.toFixed(1)} ${sy.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    head: `M${wing(0.5)}L${ex.toFixed(1)} ${ey.toFixed(1)}L${wing(-0.5)}`,
  };
}
const ARROWS = SPOTS.map((_, i) => arrowTo(i));

const draw = (duration: number, delay: number) =>
  ({ '--mark-duration': `${duration}ms`, '--mark-delay': `${delay}ms` }) as CSSProperties;

function TacticsBoard() {
  const [active, setActive] = useState(0);
  const pillar = PILLARS[active];

  return (
    <div className="hidden gap-8 sm:grid lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-10">
      <div className="relative aspect-[5/3] rounded-lg border-2 border-[#F3FBE6]/60">
        <svg viewBox="0 0 1000 600" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
          <g stroke="#F3FBE6" strokeOpacity="0.3" strokeWidth="2.5">
            <path d="M500 0V600M0 140H140V460H0M0 225H55V375H0M1000 140H860V460H1000M1000 225H945V375H1000" />
            <circle cx="500" cy="300" r="85" />
          </g>
          {/* The whole move, faintly */}
          <g stroke="#C7E9A5" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round">
            {ARROWS.map((arrow) => (
              <path key={arrow.line} d={arrow.line} />
            ))}
          </g>
          <g key={active} stroke="#8FCF6A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <path d={ARROWS[active].line} pathLength={1} className="hand-mark-draw" style={draw(520, 0)} />
            <path d={ARROWS[active].head} pathLength={1} className="hand-mark-draw" style={draw(180, 500)} />
          </g>
        </svg>
        {PILLARS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={i === active}
            aria-controls="pillar-details"
            onClick={() => setActive(i)}
            style={{ left: `${SPOTS[i][0] / 10}%`, top: `${SPOTS[i][1] / 6}%` }}
            className="group absolute -mt-7 flex w-32 -translate-x-1/2 flex-col items-center gap-1.5 rounded-md outline-none"
          >
            <span
              className={`flex h-14 w-14 items-center justify-center rounded-full border-2 text-lg font-extrabold transition-[color,background-color,scale] duration-200 group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[#F3FBE6] ${
                i === active
                  ? 'scale-110 border-[#F3FBE6] bg-[#8FCF6A] text-[#1B3B1A]'
                  : 'border-[#C7E9A5] bg-[#122A12] text-[#F3FBE6] group-hover:bg-[#2E5D2C]'
              }`}
            >
              {i + 1}
            </span>
            <span className="text-center text-[13px] leading-snug font-semibold text-[#F3FBE6] [text-shadow:0_0_5px_#122A12,0_0_2px_#122A12]">{item.title}</span>
          </button>
        ))}
      </div>

      <div id="pillar-details" aria-live="polite" className="min-h-44 border-t-[3px] border-double border-[#F3FBE6]/50 pt-7 lg:self-center lg:pb-7">
        <p className="mb-3 text-sm font-semibold text-[#C7E9A5]">
          Pillar {active + 1} of {PILLARS.length}
        </p>
        <h3 className="font-display mb-3 text-3xl font-semibold tracking-[-0.02em] text-[#F3FBE6]">{pillar.title}</h3>
        <p className="max-w-prose text-lg leading-relaxed text-[#E4F3D2]">{pillar.description}</p>
      </div>
    </div>
  );
}

/** Phones: the same move played up a vertical pitch, with the details under each marker */
function VerticalPitch() {
  return (
    <ol className="relative border-2 border-[#F3FBE6]/60 px-5 py-8 sm:hidden">
      <li aria-hidden="true" className="absolute inset-x-0 top-1/2 h-0.5 bg-[#F3FBE6]/20" />
      <li aria-hidden="true" className="absolute top-14 bottom-24 left-[46px] border-l-[3px] border-dotted border-[#8FCF6A]/70" />
      {PILLARS.map((item, i) => (
        <li key={item.id} className="relative grid grid-cols-[52px_1fr] gap-x-4 not-last:pb-9">
          <span aria-hidden="true" className="flex h-13 w-13 items-center justify-center rounded-full border-2 border-[#F3FBE6] bg-[#8FCF6A] text-lg font-extrabold text-[#1B3B1A]">
            {i + 1}
          </span>
          <h3 className="font-display self-center text-xl leading-tight font-semibold text-[#F3FBE6]">{item.title}</h3>
          <p className="col-start-2 mt-1 text-[15px] leading-relaxed text-[#E4F3D2]">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}

export function AboutPillars({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:px-8 lg:pt-20 lg:pb-20">
        <BlurFadeIn as="h1" className="font-display mb-10 max-w-4xl text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
          Practical skills, problem solving &amp; <span className="text-[#2E5D2C] italic">peer learning.</span>
        </BlurFadeIn>
        <BlurFadeIn delay={80} className="grid gap-9 md:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="font-display mb-2 text-2xl font-semibold text-[#1B3B1A]">About Hack-O-Vation</h2>
            <p className="leading-relaxed text-[#4B644A]">{EVENT_INFO.aboutEvent}</p>
          </div>
          <div id="chapter">
            <h2 tabIndex={-1} className="font-display mb-2 text-2xl font-semibold text-[#1B3B1A] outline-none">{EVENT_INFO.organizer}</h2>
            <p className="leading-relaxed text-[#4B644A]">{EVENT_INFO.aboutChapter}</p>
          </div>
        </BlurFadeIn>
      </section>

      <section id="pillars" aria-labelledby="pillars-title" className="relative isolate overflow-hidden py-14 lg:py-20">
        <div className="absolute inset-0 -z-20">
          <PitchSurface tone="forest" />
        </div>
        <BackgroundWordmark variant="chalk" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="pillars-title" tabIndex={-1} className="outline-none font-display mb-3 text-3xl font-semibold tracking-[-0.02em] text-[#F3FBE6] sm:text-4xl">
            The game plan: six pillars
          </h2>
          <p className="mb-9 max-w-2xl leading-relaxed text-[#E4F3D2]">
            Six parts of the event that help a team go from an idea to a demo in 30 hours.
            <span className="hidden sm:inline"> Choose a marker to follow the move.</span>
          </p>
          <TacticsBoard />
          <VerticalPitch />
        </div>
      </section>

      <section aria-labelledby="facts-title" className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <h2 id="facts-title" className="font-display mb-7 text-3xl font-semibold tracking-[-0.02em] text-[#1B3B1A] sm:text-4xl">
          Match Facts: event overview
        </h2>
        <dl className="border-y-[3px] border-double border-[#1B3B1A]/35">
          {MATCH_FACTS.map((fact) => (
            <div key={fact.label} className="grid gap-1 border-b border-[#1B3B1A]/15 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
              <dt className="text-[#4B644A]">{fact.label}</dt>
              <dd className="font-semibold text-[#1B3B1A]">{fact.value}</dd>
            </div>
          ))}
          <div className="grid gap-1 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
            <dt className="text-[#4B644A]">Judged on</dt>
            <dd>
              <ul className="space-y-1.5 font-semibold text-[#1B3B1A]">
                {JUDGING_CRITERIA.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </section>

      <NextPageBand title="See what we achieved in Hack-O-Vation 1.0" cta="Hack-O-Vation 1.0" onClick={() => onNavigate('/track-record')} />
    </>
  );
}
