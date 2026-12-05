import { ArrowRight } from 'lucide-react';
import { EVENT_INFO } from '../data/hackathonData';
import { Hero } from './Hero';
import { CardHoverGrid } from './CardHoverEffect';
import { BlurFadeIn, FlipWords } from './TextAnimations';
import type { RoutePath } from './Navbar';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const SNAPSHOT = [
  { label: 'When', value: 'January 2027 (Tentative)' },
  { label: 'Where', value: 'IIIT Kota Campus, Rajasthan' },
  { label: 'Format', value: '30-Hr Offline · 3–4 Members' },
  { label: 'Eligibility', value: 'Inter-College + First-Year Track' },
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

      {/* Hairline Event Snapshot Strip */}
      <section className="border-b border-[#1B3B1A]/15 bg-[#ECE8DC]/55">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#1B3B1A]/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {SNAPSHOT.map((item) => (
            <div key={item.label} className="px-6 py-8 lg:px-8">
              <p className="font-mono mb-2 text-[11px] font-medium uppercase tracking-widest text-[#4B644A]">
                {item.label}
              </p>
              <p className="font-sans text-sm font-semibold text-[#1B3B1A] sm:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Overview & Hairline Grid */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-14 max-w-2xl">
            <BlurFadeIn as="p" delay={0} className="font-mono mb-3 text-xs font-medium uppercase tracking-widest text-[#2E5D2C]">
              {EVENT_INFO.organizer}
            </BlurFadeIn>
            <BlurFadeIn as="h2" delay={80} className="font-display mb-5 text-3xl font-semibold tracking-[-0.02em] text-[#1B3B1A] sm:text-5xl">
              Flagship{' '}
              <FlipWords
                words={['30-hour offline', 'inter-college', 'mentor-led', 'prototype-first']}
                className="italic text-[#2E5D2C]"
              />{' '}
              hackathon at <span className="italic text-[#2E5D2C]">IIIT Kota.</span>
            </BlurFadeIn>
            <BlurFadeIn as="p" delay={160} className="text-base leading-relaxed text-[#4B644A]">
              {EVENT_INFO.aboutEvent}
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
