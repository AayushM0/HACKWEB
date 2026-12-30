import { Calendar, MapPin, MonitorCheck, Timer, Trophy, Users } from 'lucide-react';
import { TRACK_RECORD_2026 } from '../data/hackathonData';
import { BackgroundWordmark } from './BackgroundWordmark';
import { NextPageBand } from './NextPageBand';
import { PitchSurface } from './Pitch';
import { Scoreboard } from './Scoreboard';
import { SeatStand } from './SeatStand';
import { BlurFadeIn } from './TextAnimations';
import type { RoutePath } from './Navbar';

const METRIC_ICONS = [Users, MonitorCheck, Timer, Trophy];
const FULL_TIME = TRACK_RECORD_2026.metrics.map((metric, i) => ({
  icon: METRIC_ICONS[i],
  label: metric.label,
  value: metric.value,
  detail: metric.sublabel ?? '',
}));

const PERIODS = ['First Half', 'Second Half', 'Final Whistle'];

const AWARDS = [
  { label: 'Prize pool', text: TRACK_RECORD_2026.prizeSummary },
  { label: 'Perks', text: TRACK_RECORD_2026.perksSummary },
  { label: 'Special recognition', text: TRACK_RECORD_2026.specialNote },
];

export function TrackRecord({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <>
      {/* No overflow clipping on this wrapper: the seats below stick to the screen while you scroll */}
      <div className="relative isolate">
        <div className="absolute inset-0 -z-20">
          <PitchSurface tone="night" />
        </div>
        <section className="relative isolate overflow-hidden pt-14 pb-16 lg:pt-20 lg:pb-24">
          <BackgroundWordmark variant="dots" className="items-start pt-6" />
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <BlurFadeIn as="h1" className="font-display mb-4 text-4xl font-semibold tracking-[-0.025em] text-[#F3FBE6] sm:text-5xl lg:text-6xl">
              Hack-O-Vation 1.0, <span className="text-[#C7E9A5] italic">last season.</span>
            </BlurFadeIn>
            <BlurFadeIn as="p" delay={80} className="max-w-2xl text-base leading-relaxed text-[#E4F3D2] sm:text-lg">
              Our previous edition set the benchmark for student engineering at IIIT Kota before expanding inter-college in 2027.
            </BlurFadeIn>
            <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 font-semibold text-[#F3FBE6]">
              <li className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-[#8FCF6A]" aria-hidden="true" />
                {TRACK_RECORD_2026.dates}
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#8FCF6A]" aria-hidden="true" />
                {TRACK_RECORD_2026.venue}
              </li>
            </ul>
          </div>
        </section>
        <SeatStand />
      </div>

      <div className="border-t border-[#C7E9A5]/25 bg-[#122A12] pt-10 pb-4">
        <h2 className="font-display text-center text-3xl font-semibold tracking-[-0.02em] text-[#F3FBE6] sm:text-4xl">Full time: the numbers</h2>
        <Scoreboard label="Hack-O-Vation 1.0 results" items={FULL_TIME} />
      </div>

      <section aria-labelledby="rounds-title" className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <h2 id="rounds-title" className="font-display mb-9 text-3xl font-semibold tracking-[-0.02em] text-[#1B3B1A] sm:text-4xl">
          How the three rounds ran
        </h2>
        <ol className="grid gap-x-10 gap-y-9 md:grid-cols-3">
          {TRACK_RECORD_2026.rounds.map((round, i) => (
            <li key={round.badge} className="reveal-card border-t-[3px] border-double border-[#1B3B1A]/35 pt-5">
              <p className="mb-1 font-semibold text-[#2E5D2C]">{PERIODS[i]}</p>
              <h3 className="font-display mb-2 text-2xl font-semibold text-[#1B3B1A]">{round.title}</h3>
              <p className="leading-relaxed text-[#4B644A]">{round.description}</p>
            </li>
          ))}
        </ol>

        <dl className="mt-16 border-y border-[#1B3B1A]/25">
          {AWARDS.map((award) => (
            <div key={award.label} className="grid gap-1 border-[#1B3B1A]/15 py-4 not-last:border-b sm:grid-cols-[220px_1fr] sm:gap-6">
              <dt className="text-[#4B644A]">{award.label}</dt>
              <dd className="font-semibold text-[#1B3B1A]">{award.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="jury" aria-labelledby="jury-title" className="mx-auto max-w-6xl px-6 pb-16 lg:px-8 lg:pb-24">
        <h2 id="jury-title" tabIndex={-1} className="outline-none font-display mb-9 text-3xl font-semibold tracking-[-0.02em] text-[#1B3B1A] sm:text-4xl">
          Match Officials: the 2026 jury
        </h2>
        <ul className="grid gap-10 md:grid-cols-2">
          {TRACK_RECORD_2026.jury.map((member) => (
            <li key={member.name} className="flex gap-5 sm:gap-6">
              {/* Referee's card */}
              <span aria-hidden="true" className="flex h-24 w-17 shrink-0 items-center justify-center rounded-md bg-[#1B3B1A] text-xl font-extrabold text-[#F3FBE6] shadow-[5px_5px_0_#C7E9A5]">
                {member.initials}
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#1B3B1A]">{member.name}</h3>
                <p className="mb-2.5 font-semibold text-[#2E5D2C]">{member.role}</p>
                <ul className="space-y-1 text-[#4B644A]">
                  {member.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <NextPageBand title="Sponsor Hack-O-Vation 2027" cta="Sponsor Us" onClick={() => onNavigate('/sponsor-us')} />
    </>
  );
}
