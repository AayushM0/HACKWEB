import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe2,
  Lightbulb,
  Presentation,
  Terminal,
  Zap,
} from 'lucide-react';
import { EVENT_INFO, PILLARS } from '../data/hackathonData';
import { BlurFadeIn } from './TextAnimations';
import type { RoutePath } from './Navbar';

interface AboutPillarsProps {
  onNavigate: (path: RoutePath) => void;
}

const EVENT_SPECS = [
  { label: 'Event', value: EVENT_INFO.fullTitle },
  { label: 'Format', value: EVENT_INFO.format },
  { label: 'Team Size', value: EVENT_INFO.teamSize },
  { label: 'Venue', value: EVENT_INFO.location },
  { label: 'Participants', value: EVENT_INFO.participants },
  { label: 'Proposed Dates', value: EVENT_INFO.proposedDates },
];

export function AboutPillars({ onNavigate }: AboutPillarsProps) {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Balanced Editorial Hero */}
        <div className="mb-16 border-b border-[#1B3B1A]/15 pb-14">
          <BlurFadeIn as="p" delay={0} className="font-mono mb-4 text-xs font-medium uppercase tracking-widest text-[#2E5D2C]">
            01 — About Us &amp; The Event
          </BlurFadeIn>
          <BlurFadeIn as="h1" delay={80} className="font-display mb-10 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
            Practical skills, problem solving &amp;{' '}
            <span className="italic text-[#2E5D2C]">peer learning.</span>
          </BlurFadeIn>
          <BlurFadeIn delay={150} className="grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 lg:grid-cols-2">
            <div className="bg-[#F7F5EE] p-7 lg:p-8">
              <p className="font-mono mb-2 text-[11px] font-semibold uppercase tracking-widest text-[#5B8F43]">
                About Hack-O-Vation
              </p>
              <p className="text-base leading-relaxed text-[#4B644A]">
                {EVENT_INFO.aboutEvent}
              </p>
            </div>
            <div className="bg-[#ECE8DC]/60 p-7 lg:p-8">
              <p className="font-mono mb-2 text-[11px] font-semibold uppercase tracking-widest text-[#2E5D2C]">
                {EVENT_INFO.organizer}
              </p>
              <p className="text-base leading-relaxed text-[#1B3B1A]/90">
                {EVENT_INFO.aboutChapter}
              </p>
            </div>
          </BlurFadeIn>
        </div>

        {/* Event Specification Table */}
        <div className="mb-20">
          <h2 className="font-display mb-6 text-2xl font-semibold tracking-tight text-[#1B3B1A]">
            Event Overview
          </h2>
          <div className="divide-y divide-[#1B3B1A]/15 border border-[#1B3B1A]/15 bg-[#F7F5EE]">
            {EVENT_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-12 sm:items-center"
              >
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#4B644A] sm:col-span-4">
                  {spec.label}
                </span>
                <span className="text-sm font-medium text-[#1B3B1A] sm:col-span-8 sm:text-base">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Pillars — Aceternity Feature Grid with Illustrations & Bento */}
        <div className="mb-16">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display mb-3 text-3xl font-semibold tracking-tight text-[#1B3B1A]">
              What Makes Hack-O-Vation Different?
            </h2>
            <p className="text-base text-[#4B644A]">
              Six structured pillars designed to turn 30 hours of coding into real,
              demo-ready prototypes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
            {/* 01 Expert Mentorship (3 cols) */}
            <article className="reveal-card group flex flex-col justify-between rounded-2xl border border-[#1B3B1A]/15 bg-white/85 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B3B1A]/35 hover:shadow-xl hover:shadow-[#1B3B1A]/5 md:col-span-3">
              {/* Illustration Skeleton */}
              <div className="mb-6 rounded-xl border border-[#1B3B1A]/10 bg-[#F7F5EE] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B3B1A] font-mono text-[10px] font-bold text-[#F3FBE6]">
                      M1
                    </span>
                    <div>
                      <p className="font-sans text-xs font-semibold text-[#1B3B1A]">
                        1-on-1 Mentor Session
                      </p>
                      <p className="font-mono text-[10px] text-[#4B644A]">
                        Architecture &amp; Pitch Review
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#C7E9A5]/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1B3B1A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2E5D2C] animate-pulse" />
                    Live
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="w-4/5 rounded-lg border border-[#1B3B1A]/10 bg-white px-3 py-2 text-[11px] text-[#4B644A] transition-transform duration-200 group-hover:translate-x-1">
                    &ldquo;Tighten the API latency before Round 2 eval.&rdquo;
                  </div>
                  <div className="ml-auto w-3/5 rounded-lg bg-[#1B3B1A] px-3 py-2 text-[11px] text-[#F3FBE6] transition-transform duration-200 group-hover:-translate-x-1">
                    &ldquo;Got it — caching layer added!&rdquo;
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#5B8F43]">
                    {PILLARS[0].number}
                  </span>
                  <Lightbulb className="h-4 w-4 text-[#2E5D2C]" aria-hidden="true" />
                </div>
                <h3 className="font-display mb-2 text-xl font-semibold text-[#1B3B1A]">
                  {PILLARS[0].title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B644A]">
                  {PILLARS[0].description}
                </p>
              </div>
            </article>

            {/* 02 Mid-Evaluation Rounds (3 cols) */}
            <article className="reveal-card group flex flex-col justify-between rounded-2xl border border-[#1B3B1A]/15 bg-white/85 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B3B1A]/35 hover:shadow-xl hover:shadow-[#1B3B1A]/5 md:col-span-3">
              {/* Illustration Skeleton */}
              <div className="mb-6 rounded-xl border border-[#1B3B1A]/10 bg-[#F7F5EE] p-4">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-[#4B644A]">
                  <span>CHECKPOINT_PROGRESS</span>
                  <span className="font-semibold text-[#2E5D2C]">2 / 3 PASSED</span>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'Problem & Wireframe Approval', done: true },
                    { label: 'Mid-Event Working Prototype', done: true },
                    { label: 'Final Jury Demo Readiness', done: false },
                  ].map((step) => (
                    <div
                      key={step.label}
                      className="flex items-center justify-between rounded-lg border border-[#1B3B1A]/10 bg-white px-3 py-2 text-[11px]"
                    >
                      <span className="font-medium text-[#1B3B1A]">{step.label}</span>
                      <span
                        className={`font-mono text-[10px] font-semibold ${
                          step.done ? 'text-[#2E5D2C]' : 'text-[#4B644A]/70'
                        }`}
                      >
                        {step.done ? '✓ Done' : 'Next'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#5B8F43]">
                    {PILLARS[1].number}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-[#2E5D2C]" aria-hidden="true" />
                </div>
                <h3 className="font-display mb-2 text-xl font-semibold text-[#1B3B1A]">
                  {PILLARS[1].title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B644A]">
                  {PILLARS[1].description}
                </p>
              </div>
            </article>

            {/* 03 Surprise Twists & Challenges (2 cols) */}
            <article className="reveal-card group flex flex-col justify-between rounded-2xl border border-[#1B3B1A]/15 bg-white/85 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B3B1A]/35 hover:shadow-xl hover:shadow-[#1B3B1A]/5 md:col-span-2">
              <div className="mb-6 rounded-xl border border-[#1B3B1A]/10 bg-[#ECE8DC]/75 p-4 transition-transform duration-200 group-hover:scale-[1.02]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono rounded bg-[#1B3B1A] px-2 py-0.5 text-[10px] font-semibold text-[#8FCF6A]">
                    TWIST_UNLOCKED
                  </span>
                  <Zap className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
                </div>
                <p className="font-sans text-xs font-semibold text-[#1B3B1A]">
                  Live Technical Constraint
                </p>
                <p className="mt-1 font-mono text-[10px] text-[#4B644A]">
                  Adapt &amp; ship bonus feature within 90 mins
                </p>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#5B8F43]">
                    {PILLARS[2].number}
                  </span>
                  <Zap className="h-4 w-4 text-[#2E5D2C]" aria-hidden="true" />
                </div>
                <h3 className="font-display mb-2 text-xl font-semibold text-[#1B3B1A]">
                  {PILLARS[2].title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B644A]">
                  {PILLARS[2].description}
                </p>
              </div>
            </article>

            {/* 04 Real-World Building (2 cols) */}
            <article className="reveal-card group flex flex-col justify-between rounded-2xl border border-[#1B3B1A]/15 bg-white/85 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B3B1A]/35 hover:shadow-xl hover:shadow-[#1B3B1A]/5 md:col-span-2">
              <div className="mb-6 rounded-xl bg-[#1B3B1A] p-4 font-mono text-[11px] text-[#C7E9A5]">
                <div className="mb-2 flex items-center gap-1.5 text-[#8FCF6A]">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>30h-sprint</span>
                </div>
                <p className="text-[#F3FBE6]">$ npm run build</p>
                <p className="mt-1 text-[#8FCF6A]">✓ Prototype deployed</p>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#5B8F43]">
                    {PILLARS[3].number}
                  </span>
                  <Code2 className="h-4 w-4 text-[#2E5D2C]" aria-hidden="true" />
                </div>
                <h3 className="font-display mb-2 text-xl font-semibold text-[#1B3B1A]">
                  {PILLARS[3].title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B644A]">
                  {PILLARS[3].description}
                </p>
              </div>
            </article>

            {/* 05 Inter-College Participation (2 cols) */}
            <article className="reveal-card group flex flex-col justify-between rounded-2xl border border-[#1B3B1A]/15 bg-white/85 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B3B1A]/35 hover:shadow-xl hover:shadow-[#1B3B1A]/5 md:col-span-2">
              <div className="mb-6 rounded-xl border border-[#1B3B1A]/10 bg-[#F7F5EE] p-4">
                <div className="flex flex-wrap gap-1.5">
                  {['IIIT Kota', 'NITs', 'State Univs', '1st-Year Track'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#1B3B1A]/15 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#1B3B1A] transition-colors group-hover:border-[#2E5D2C]/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#5B8F43]">
                    {PILLARS[4].number}
                  </span>
                  <Globe2 className="h-4 w-4 text-[#2E5D2C]" aria-hidden="true" />
                </div>
                <h3 className="font-display mb-2 text-xl font-semibold text-[#1B3B1A]">
                  {PILLARS[4].title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B644A]">
                  {PILLARS[4].description}
                </p>
              </div>
            </article>

            {/* 06 Final Project Showcase (6 cols full-width bento) */}
            <article className="reveal-card group grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#1B3B1A]/15 bg-[#ECE8DC]/65 p-7 transition-all duration-200 hover:border-[#1B3B1A]/35 md:col-span-6 lg:grid-cols-12 lg:p-8">
              <div className="lg:col-span-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#5B8F43]">
                    {PILLARS[5].number}
                  </span>
                  <Presentation className="h-4 w-4 text-[#2E5D2C]" aria-hidden="true" />
                </div>
                <h3 className="font-display mb-2.5 text-2xl font-semibold text-[#1B3B1A]">
                  {PILLARS[5].title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B644A] sm:text-base">
                  {PILLARS[5].description}
                </p>
              </div>

              <div className="rounded-xl border border-[#1B3B1A]/12 bg-white/90 p-5 lg:col-span-6">
                <p className="font-mono mb-3 text-[10px] font-semibold uppercase tracking-widest text-[#2E5D2C]">
                  Jury Evaluation Criteria
                </p>
                <div className="space-y-2.5">
                  {[
                    { name: 'Working Prototype & Execution', pct: '92%' },
                    { name: 'Innovation & Problem Fit', pct: '88%' },
                    { name: 'Live Demo & Pitch Clarity', pct: '95%' },
                  ].map((row) => (
                    <div key={row.name}>
                      <div className="mb-1 flex justify-between text-xs font-medium text-[#1B3B1A]">
                        <span>{row.name}</span>
                        <span className="font-mono text-[#2E5D2C]">{row.pct}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8DC]">
                        <div
                          className="h-full rounded-full bg-[#1B3B1A] transition-all duration-500"
                          style={{ width: row.pct }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Next Page Callout */}
        <div className="flex flex-col items-start justify-between gap-6 border border-[#1B3B1A] bg-[#1B3B1A] p-8 text-[#F3FBE6] sm:flex-row sm:items-center">
          <div>
            <p className="font-mono mb-1 text-xs uppercase tracking-widest text-[#8FCF6A]">
              Next Page
            </p>
            <h3 className="font-display text-2xl font-semibold">
              See what we achieved in Hack-O-Vation 1.0
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/track-record')}
            className="inline-flex items-center gap-2 rounded-sm bg-[#F3FBE6] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#1B3B1A] transition-colors hover:bg-[#C7E9A5]"
          >
            <span>Hack-O-Vation 1.0</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
