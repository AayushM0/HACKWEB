import type { ComponentProps } from 'react';
import { ArrowRight, Calendar, GraduationCap, MapPin, Timer } from 'lucide-react';
import { EVENT_INFO } from '../data/hackathonData';
import { Hero } from './Hero';
import { CardHoverGrid } from './CardHoverEffect';
import { ChangingWord, MarkedText } from './HandMarks';
import { BlurFadeIn } from './TextAnimations';
import type { RoutePath } from './Navbar';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const SNAPSHOT = [
  { icon: Calendar, label: 'When', value: 'January 2027', detail: 'Tentative dates' },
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

      {/* Editorial Event Info Band */}
      <section aria-label="Event details" className="border-b border-[#1B3B1A]/15 bg-[#F7F5EE]">
        <dl className="mx-auto grid max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {SNAPSHOT.map(({ icon: Icon, label, value, detail }) => (
            <div
              key={label}
              className="group relative border-[#1B3B1A]/15 py-6 pl-20 pr-6 transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] not-first:border-t after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#8FCF6A] after:transition-transform after:duration-250 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#C7E9A5]/25 hover:after:scale-x-100 motion-reduce:after:transition-none sm:px-6 sm:py-9 lg:px-8 sm:even:border-l sm:nth-2:border-t-0 lg:not-first:border-l lg:not-first:border-t-0"
            >
              <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2E5D2C]">
                <span
                  className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-xl bg-[#C7E9A5]/45 text-[#2E5D2C] transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#1B3B1A] group-hover:text-[#8FCF6A] sm:static sm:mb-6"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                {label}
              </dt>
              <dd className="font-display mt-1.5 whitespace-nowrap text-[28px] font-semibold leading-tight tracking-[-0.025em] text-[#1B3B1A] lg:text-[32px] xl:text-[34px]">
                {value}
              </dd>
              <dd className="mt-1.5 font-sans text-sm text-[#4B644A]">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Editorial Overview & Hairline Grid */}
      <section className="pt-18 pb-20 lg:py-28">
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
                  className="reveal-card group flex h-full w-full flex-col justify-between rounded-2xl border border-[#1B3B1A]/15 bg-[#F7F5EE] p-7 text-left transition-colors duration-200 hover:border-[#1B3B1A]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]"
                >
                  <div>
                    <span className="font-mono mb-6 inline-block text-xs font-medium text-[#5B8F43]">
                      {card.index}
                    </span>
                    <h3 className="font-display mb-3 text-2xl font-semibold tracking-tight text-[#1B3B1A]">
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
    </>
  );
}
