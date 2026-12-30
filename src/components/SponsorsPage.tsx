import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CURRENT_SPONSORS, CURRENT_SPONSORS_INTRO, type CurrentSponsor } from '../data/hackathonData';
import { BackgroundWordmark } from './BackgroundWordmark';
import { NextPageBand } from './NextPageBand';
import { PitchSurface } from './Pitch';
import { BlurFadeIn } from './TextAnimations';
import { useInView } from './useInView';
import type { RoutePath } from './Navbar';

/** An advertising board that always faces the viewer, so the logo is never distorted */
function Board({ sponsor, order }: { sponsor: CurrentSponsor; order: number }) {
  return (
    <li className="board flex flex-col" style={{ '--board-delay': `${order * 130}ms` } as CSSProperties}>
      <a
        href={sponsor.website}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex flex-1 flex-col items-center justify-center gap-3 border-b-[6px] border-[#8FCF6A] bg-white px-3 py-6 text-center transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FCF6A]"
      >
        <ArrowUpRight
          className="absolute top-2.5 right-2.5 h-4 w-4 text-[#2E5D2C]/50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1B3B1A]"
          aria-hidden="true"
        />
        <img src={sponsor.logo} alt="" className="h-24 w-24 object-contain lg:h-28 lg:w-28" />
        <span className="font-bold text-[#1B3B1A] lg:text-lg">
          {sponsor.name}
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
      </a>
      {/* Feet and shadow on the grass */}
      <div aria-hidden="true" className="mx-6 flex justify-between">
        <span className="h-2.5 w-2 bg-[#F3FBE6]/70" />
        <span className="h-2.5 w-2 bg-[#F3FBE6]/70" />
      </div>
      <div aria-hidden="true" className="-mt-1 h-2 rounded-[50%] bg-[#0B1C0B]/60" />
    </li>
  );
}

function PitchSideBoards() {
  const [ref, seen] = useInView<HTMLDivElement>({ threshold: 0.2 });
  return (
    <div ref={ref} className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${seen ? 'boards-up' : ''}`}>
      {/* The pitch in perspective, behind and between the boards */}
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-28 bottom-0 -z-10 h-[calc(100%-7rem)] w-full" fill="none">
        <path d="M190 60H810L1000 400H0Z" fill="#2E5D2C" />
        <path d="M314 60H438L400 400H200ZM562 60H686L800 400H600Z" fill="#3B6E37" fillOpacity="0.6" />
        <g stroke="#F3FBE6" strokeOpacity="0.7" strokeWidth="2.5">
          <path d="M190 60H810L1000 400H0ZM500 60V400" vectorEffect="non-scaling-stroke" />
          <ellipse cx="500" cy="205" rx="120" ry="52" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <ul aria-label="Sponsor boards" className="grid grid-cols-2 gap-x-3 gap-y-5 pb-10 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10 lg:pb-14 lg:*:nth-7:col-start-4">
        {CURRENT_SPONSORS.map((sponsor, i) => (
          <Board key={sponsor.id} sponsor={sponsor} order={i} />
        ))}
      </ul>
    </div>
  );
}

export function SponsorsPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-14 lg:pt-20">
        <div className="absolute inset-0 -z-20">
          <PitchSurface tone="forest" />
        </div>
        <BackgroundWordmark variant="led" className="items-start pt-6" />
        <div className="mx-auto mb-14 max-w-6xl px-6 lg:mb-16 lg:px-8">
          <BlurFadeIn as="h1" className="font-display mb-5 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-[#F3FBE6] sm:text-5xl lg:text-6xl">
            Our sponsors, <span className="text-[#C7E9A5] italic">right beside the pitch.</span>
          </BlurFadeIn>
          <BlurFadeIn as="p" delay={80} className="max-w-3xl text-base leading-relaxed text-[#E4F3D2] sm:text-lg">
            {CURRENT_SPONSORS_INTRO}
          </BlurFadeIn>
        </div>
        <PitchSideBoards />
      </section>

      <NextPageBand title="Want to partner with Hack-O-Vation 2027?" cta="Sponsor Us" onClick={() => onNavigate('/sponsor-us')} />
    </>
  );
}
