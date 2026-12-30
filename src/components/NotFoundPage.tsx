import { ArrowRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { BackgroundWordmark } from './BackgroundWordmark';
import type { RoutePath } from './Navbar';
import { PitchSurface } from './Pitch';
import { useInView } from './useInView';

const STRIPS = Array.from({ length: 24 }, (_, i) => i);

/** Corner flag. The cloth is cut into strips that ripple one after another. */
function CornerFlag() {
  const [ref, inView] = useInView<SVGSVGElement>({ threshold: 0, once: false });
  return (
    <svg ref={ref} viewBox="0 0 220 300" className="h-56 w-auto overflow-visible sm:h-72" aria-hidden="true">
      {/* Corner lines and arc, seen from the side of the pitch */}
      <path d="M-40 290H260M36 290 -20 316M96 290A60 14 0 0 1 10 303" fill="none" stroke="#F3FBE6" strokeOpacity="0.75" strokeWidth="3" />
      <ellipse cx="40" cy="291" rx="16" ry="4" fill="#0B1C0B" opacity="0.5" />
      <g className={inView ? '' : 'flag-paused'}>
        {STRIPS.map((i) => {
          const x = 40 + i * 5;
          // A pennant: the cloth narrows towards its free end
          const half = 40 - i * 1.45;
          const nextHalf = 40 - (i + 1.12) * 1.45;
          return (
            <path
              key={i}
              d={`M${x} ${62 - half}L${x + 5.6} ${62 - nextHalf}V${62 + nextHalf}L${x} ${62 + half}Z`}
              fill="#8FCF6A"
              stroke="#8FCF6A"
              strokeWidth="0.8"
              className="flag-strip"
              style={{ '--wave': `${(i * 0.35).toFixed(1)}px`, '--wave-delay': `${-1.6 + i * 0.05}s` } as CSSProperties}
            />
          );
        })}
      </g>
      <rect x="36" y="14" width="7" height="278" rx="3.5" fill="#F3FBE6" />
      <circle cx="39.5" cy="13" r="6" fill="#F3FBE6" />
    </svg>
  );
}

export function NotFoundPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <section className="wordmark-on-dark relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden py-16 text-[#F3FBE6]">
      <div className="absolute inset-0 -z-20">
        <PitchSurface tone="forest" />
      </div>
      <BackgroundWordmark variant="grass" />
      <div className="mx-auto flex w-full max-w-5xl flex-col-reverse items-center gap-10 px-6 text-center sm:flex-row sm:justify-between sm:text-left lg:px-8">
        <div>
          <p className="mb-5 flex items-center justify-center gap-3 font-mono text-xs font-medium uppercase tracking-widest text-[#C7E9A5] sm:justify-start">
            <span className="h-6 w-4 rotate-6 rounded-[3px] bg-[#F2C230]" aria-hidden="true" />
            Error 404 · Page not found
          </p>
          <h1 className="font-display mb-4 text-6xl font-semibold tracking-[-0.03em] sm:text-7xl lg:text-8xl">
            Offside!
          </h1>
          <p className="mb-8 max-w-md text-[17px] leading-relaxed text-[#E4F3D2]">
            This page doesn&apos;t exist, or it has moved. Head back to the home page and play on from there.
          </p>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="group inline-flex items-center gap-3 rounded-full bg-[#8FCF6A] px-6 py-3 font-sans text-sm font-bold text-[#1B3B1A] transition-colors duration-200 hover:bg-[#C7E9A5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3FBE6]"
          >
            Back to Home
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
        </div>
        <CornerFlag />
      </div>
    </section>
  );
}
