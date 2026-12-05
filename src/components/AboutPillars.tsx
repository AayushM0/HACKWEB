import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe2,
  Lightbulb,
  Presentation,
  Zap,
} from 'lucide-react';
import { EVENT_INFO, PILLARS } from '../data/hackathonData';
import { BlurFadeIn } from './TextAnimations';
import type { RoutePath } from './Navbar';

interface AboutPillarsProps {
  onNavigate: (path: RoutePath) => void;
}

const PILLAR_ICONS = [
  Lightbulb,
  CheckCircle2,
  Zap,
  Code2,
  Globe2,
  Presentation,
];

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

        {/* 6 Pillars Hairline Grid */}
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

          <div className="grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index] ?? Code2;
              return (
                <article
                  key={pillar.id}
                  className="reveal-card group flex flex-col justify-between bg-[#F7F5EE] p-7 transition-colors duration-200 hover:bg-[#ECE8DC]/75"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#5B8F43]">
                        {pillar.number}
                      </span>
                      <Icon
                        className="h-5 w-5 text-[#2E5D2C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display mb-2.5 text-xl font-semibold text-[#1B3B1A]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B644A]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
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
