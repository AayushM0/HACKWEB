import type { ComponentProps } from 'react';
import { ArrowRight, Calendar, GraduationCap, MapPin, Timer } from 'lucide-react';
import { CURRENT_SPONSORS, EVENT_INFO } from '../data/hackathonData';
import { Hero } from './Hero';
import { CardHoverGrid } from './CardHoverEffect';
import { ChangingWord, MarkedText } from './HandMarks';
import { BackgroundWordmark } from './BackgroundWordmark';
import { PitchSurface } from './Pitch';
import { Scoreboard } from './Scoreboard';
import { BlurFadeIn } from './TextAnimations';
import type { RoutePath } from './Navbar';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const SNAPSHOT = [
  {
    icon: Calendar,
    label: 'When',
    // 'January 2027 (tentative)' becomes the value 'January 2027' and the note 'Tentative dates'
    value: EVENT_INFO.proposedDates.replace(/\s*\(.*\)$/, ''),
    detail: EVENT_INFO.proposedDates.includes('tentative') ? 'Tentative dates' : 'Confirmed dates',
  },
  { icon: MapPin, label: 'Where', value: 'IIIT Kota', detail: 'Campus, Rajasthan' },
  { icon: Timer, label: 'Format', value: '30 Hours', detail: 'Offline, teams of 3–4' },
  { icon: GraduationCap, label: 'Eligibility', value: 'All Colleges', detail: 'With a first-year track' },
];

const INTRO_WORDS: ComponentProps<typeof ChangingWord>['words'] = [
  { text: '30-hour offline', mark: 'ellipse' },
  { text: 'inter-college', mark: 'double' },
  { text: 'mentor-led', mark: 'wavy' },
  { text: 'prototype-first', mark: 'hook' },
];

const INTRO_MARKS: ComponentProps<typeof MarkedText>['marks'] = [
  { phrase: 'working prototype', mark: 'underline' },
  { phrase: '30 hours', mark: 'ellipse' },
  { phrase: 'first-year teams', mark: 'highlight' },
];

const PAGE_PREVIEWS: {
  index: string;
  title: string;
  summary: string;
  cta: string;
  path: RoutePath;
}[] = [
  {
    index: '01',
    title: 'About & 6 Pillars',
    summary:
      'How GFG Campus Body IIIT Kota runs Hack-O-Vation with expert mentorship, mid-evaluations, and surprise twists.',
    cta: 'Read About Event',
    path: '/about',
  },
  {
    index: '02',
    title: 'Hack-O-Vation 1.0',
    summary:
      '250+ participants at the grand finale, 61+ prototypes, ₹1.5L+ prize pool, and an esteemed jury from Google and Microsoft.',
    cta: 'Explore 1.0 Impact',
    path: '/track-record',
  },
  {
    index: '03',
    title: 'Sponsorship & Partners',
    summary:
      'Explore Title, Associate, and Supporting Partner opportunities to connect with student builders across campuses.',
    cta: 'Explore Partnerships',
    path: '/sponsors',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <Hero onNavigate={onNavigate} />

      <Scoreboard label="Event details" items={SNAPSHOT} />

      {/* Editorial Overview & Hairline Grid */}
      <section className="relative isolate overflow-hidden pt-18 pb-20 lg:py-28">
        <div className="absolute inset-0 -z-20">
          <PitchSurface tone="pale" />
        </div>
        <BackgroundWordmark variant="grass" className="items-start pt-10" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-20 text-center">
            <BlurFadeIn as="p" delay={0} className="font-mono mb-6 text-xs font-medium uppercase tracking-widest text-[#2E5D2C]">
              {EVENT_INFO.organizer}
            </BlurFadeIn>
            <BlurFadeIn as="h2" delay={80} className="font-display mb-8 text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#1B3B1A] lg:mb-10">
              <span className="sr-only">
                Flagship 30-hour offline, inter-college hackathon at IIIT Kota.
              </span>
              <span aria-hidden="true" className="block">
                <span className="block">Flagship</span>
                <ChangingWord
                  words={INTRO_WORDS}
                  className="text-[clamp(2.5rem,8.5vw,6.5rem)] italic text-[#2E5D2C]"
                />
                <span className="block">
                  hackathon at <span className="whitespace-nowrap italic text-[#2E5D2C]">IIIT Kota.</span>
                </span>
              </span>
            </BlurFadeIn>
            <BlurFadeIn as="p" delay={160} className="mx-auto max-w-[46rem] text-balance text-[17px] leading-[1.75] text-[#4B644A] lg:text-xl lg:leading-[1.75]">
              <MarkedText text={EVENT_INFO.aboutEvent} marks={INTRO_MARKS} />
            </BlurFadeIn>
          </div>

          <CardHoverGrid className="grid-cols-1 gap-2 md:grid-cols-3">
            {PAGE_PREVIEWS.map((card) => (
              <div key={card.path} data-hover-card="true" className="relative z-10 p-2">
                <button
                  type="button"
                  onClick={() => onNavigate(card.path)}
                  className="reveal-card group relative flex h-full w-full flex-col justify-between rounded-r-lg rounded-l-sm border border-[#1B3B1A]/20 bg-[#FBFDF8] py-7 pl-10 pr-7 text-left shadow-[0_1px_2px_rgba(27,59,26,0.08)] transition-colors duration-200 hover:border-[#1B3B1A]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]"
                >
                  {/* Folded spine with two staples */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-4 border-r border-[#1B3B1A]/15 bg-gradient-to-r from-[#C7E9A5]/70 to-[#C7E9A5]/15 before:absolute before:left-1/2 before:top-1/4 before:h-5 before:w-0.5 before:-translate-x-1/2 before:rounded-full before:bg-[#4B644A]/60 after:absolute after:bottom-1/4 after:left-1/2 after:h-5 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-[#4B644A]/60"
                  />
                  <div>
                    <span className="font-mono flex items-baseline justify-between border-b-[3px] border-double border-[#1B3B1A]/35 pb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#2E5D2C]">
                      <span>Match programme</span>
                      <span>Page {card.index}</span>
                    </span>
                    <h3 className="font-display mt-6 mb-3 text-[27px] font-semibold leading-tight tracking-tight text-[#1B3B1A]">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B644A]">
                      {card.summary}
                    </p>
                  </div>

                  <div className="mt-8 inline-flex w-fit items-center gap-2 border-b-2 border-[#1B3B1A]/35 pb-1 font-sans text-sm font-bold tracking-tight text-[#1B3B1A] transition-colors duration-200 group-hover:border-[#2E5D2C] group-hover:text-[#2E5D2C]">
                    <span>{card.cta}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </div>
            ))}
          </CardHoverGrid>
        </div>
      </section>

      {/* Pitch-side sponsor boards */}
      <section aria-labelledby="home-sponsors" className="relative isolate overflow-hidden pt-14 lg:pt-16">
        <div className="absolute inset-0 -z-20">
          <PitchSurface tone="forest" />
        </div>
        <h2
          id="home-sponsors"
          className="px-6 text-center font-display text-3xl font-semibold tracking-[-0.02em] text-[#F3FBE6] sm:text-4xl"
        >
          Our sponsors
        </h2>
        <ul className="mx-auto mt-9 grid max-w-6xl grid-cols-2 gap-1 px-6 sm:grid-cols-3 lg:grid-cols-6 lg:px-8">
          {CURRENT_SPONSORS.map((sponsor) => (
            <li key={sponsor.id}>
              <a
                href={sponsor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col items-center gap-4 bg-[#FBFDF8] px-3 pt-7 pb-5 text-center transition-colors duration-200 hover:bg-[#E4F3D2] focus-visible:relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FCF6A]"
              >
                <img src={sponsor.logo} alt="" loading="lazy" className="h-20 w-20 object-contain" />
                <span className="font-sans text-sm font-bold text-[#1B3B1A]">
                  {sponsor.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        {/* Touchline in front of the boards */}
        <div aria-hidden="true" className="mt-8 mb-10 h-[3px] bg-[#F3FBE6]/70" />
      </section>
    </>
  );
}
