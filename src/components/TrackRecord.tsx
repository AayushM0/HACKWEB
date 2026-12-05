import { ArrowRight, Award, Calendar, MapPin, Sparkles } from 'lucide-react';
import { TRACK_RECORD_2026 } from '../data/hackathonData';
import { BlurFadeIn } from './TextAnimations';
import type { RoutePath } from './Navbar';

interface TrackRecordProps {
  onNavigate: (path: RoutePath) => void;
}

export function TrackRecord({ onNavigate }: TrackRecordProps) {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#1B3B1A]/15 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <BlurFadeIn as="p" delay={0} className="font-mono mb-3 text-xs font-medium uppercase tracking-widest text-[#2E5D2C]">
              02 — Hack-O-Vation 1.0 (2026 Edition)
            </BlurFadeIn>
            <BlurFadeIn as="h1" delay={80} className="font-display mb-4 text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
              Hack-O-Vation{' '}
              <span className="italic text-[#2E5D2C]">1.0.</span>
            </BlurFadeIn>
            <BlurFadeIn as="p" delay={140} className="text-base leading-relaxed text-[#4B644A] sm:text-lg">
              Our previous edition set the benchmark for student engineering at IIIT Kota
              before expanding inter-college in 2027.
            </BlurFadeIn>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 border border-[#1B3B1A]/15 bg-[#ECE8DC]/75 px-4 py-2 font-mono text-xs font-medium text-[#1B3B1A]">
              <Calendar className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
              {TRACK_RECORD_2026.dates}
            </span>
            <span className="inline-flex items-center gap-2 border border-[#1B3B1A]/15 bg-[#ECE8DC]/75 px-4 py-2 font-mono text-xs font-medium text-[#1B3B1A]">
              <MapPin className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
              {TRACK_RECORD_2026.venue}
            </span>
          </div>
        </div>

        {/* Metrics Hairline Grid */}
        <div className="mb-16 grid grid-cols-2 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 lg:grid-cols-4">
          {TRACK_RECORD_2026.metrics.map((metric) => (
            <div
              key={metric.label}
              className="reveal-card bg-[#F7F5EE] p-6 lg:p-8"
            >
              <div className="font-display mb-2 text-4xl font-semibold tracking-tight text-[#1B3B1A] lg:text-5xl">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#2E5D2C] sm:text-base">
                {metric.label}
              </div>
              {metric.sublabel && (
                <div className="font-mono mt-1 text-xs text-[#4B644A]">
                  {metric.sublabel}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 2026 Summary Details */}
        <div className="mb-16 grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 md:grid-cols-3">
          <div className="bg-[#ECE8DC]/55 p-7">
            <p className="font-mono mb-2 text-xs uppercase tracking-wider text-[#2E5D2C]">
              Prize Pool
            </p>
            <p className="text-sm leading-relaxed text-[#1B3B1A]">
              {TRACK_RECORD_2026.prizeSummary}
            </p>
          </div>
          <div className="bg-[#ECE8DC]/55 p-7">
            <p className="font-mono mb-2 text-xs uppercase tracking-wider text-[#2E5D2C]">
              Perks
            </p>
            <p className="text-sm leading-relaxed text-[#1B3B1A]">
              {TRACK_RECORD_2026.perksSummary}
            </p>
          </div>
          <div className="bg-[#ECE8DC]/55 p-7">
            <p className="font-mono mb-2 text-xs uppercase tracking-wider text-[#2E5D2C]">
              Special Recognition
            </p>
            <p className="text-sm leading-relaxed text-[#1B3B1A]">
              {TRACK_RECORD_2026.specialNote}
            </p>
          </div>
        </div>

        {/* 3-Round Weekend Flow */}
        <div className="mb-20">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1B3B1A]">
              How the Weekend Ran
            </h2>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2E5D2C]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              3-Round Structured Format
            </span>
          </div>
          <div className="grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 md:grid-cols-3">
            {TRACK_RECORD_2026.rounds.map((round) => (
              <div
                key={round.badge}
                className="reveal-card group bg-[#F7F5EE] p-7 transition-colors duration-200 hover:bg-[#ECE8DC]/70"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono flex h-8 w-8 items-center justify-center bg-[#1B3B1A] text-xs font-bold text-[#F3FBE6] transition-transform duration-200 group-hover:scale-105">
                    {round.badge}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#1B3B1A]">
                    {round.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#4B644A]">
                  {round.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Esteemed Jury */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-2">
            <Award className="h-5 w-5 text-[#2E5D2C]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1B3B1A]">
              Our Esteemed 2026 Jury
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 md:grid-cols-2">
            {TRACK_RECORD_2026.jury.map((member) => (
              <div
                key={member.name}
                className="reveal-card flex flex-col gap-5 bg-[#F7F5EE] p-7 sm:flex-row sm:items-start"
              >
                <div className="font-mono flex h-14 w-14 shrink-0 items-center justify-center bg-[#1B3B1A] text-base font-bold text-[#F3FBE6]">
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1B3B1A]">
                    {member.name}
                  </h3>
                  <p className="font-mono mb-3 text-xs font-medium uppercase tracking-wider text-[#2E5D2C]">
                    {member.role}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#4B644A]">
                    {member.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#5B8F43]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Page Callout */}
        <div className="flex flex-col items-start justify-between gap-6 border border-[#1B3B1A] bg-[#1B3B1A] p-8 text-[#F3FBE6] sm:flex-row sm:items-center">
          <div>
            <p className="font-mono mb-1 text-xs uppercase tracking-widest text-[#8FCF6A]">
              Partner With Us
            </p>
            <h3 className="font-display text-2xl font-semibold">
              Sponsor Hack-O-Vation 2027
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/sponsor-us')}
            className="inline-flex items-center gap-2 rounded-sm bg-[#F3FBE6] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#1B3B1A] transition-colors hover:bg-[#C7E9A5]"
          >
            <span>View Sponsorship Tiers</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
