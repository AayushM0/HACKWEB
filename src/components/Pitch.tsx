import { memo, type CSSProperties, type ReactNode } from 'react';
import { useInView } from './useInView';

export type PitchTone = 'cream' | 'forest' | 'sage' | 'pale' | 'night' | 'midnight';

/** Mown-grass background layer. Fills its nearest positioned parent. */
export function PitchSurface({ tone, children }: { tone: PitchTone; children?: ReactNode }) {
  return (
    <div className={`pitch pitch-${tone} pointer-events-none absolute inset-0`} aria-hidden="true">
      {children}
    </div>
  );
}

interface PitchLinesProps {
  color: string;
  /** Centre circle radius in pixels */
  radius: number;
  /** Where the centre spot sits: on the top or the bottom edge */
  centre?: 'top' | 'bottom';
}

/** Halfway line, centre circle, centre spot and both penalty areas */
export const PitchLines = memo(function PitchLines({ color, radius, centre = 'top' }: PitchLinesProps) {
  const cy = centre === 'top' ? 0 : 100;
  const box = (side: 'left' | 'right', width: number, height: number) => (
    <rect
      x={side === 'left' ? '-1%' : `${101 - width}%`}
      y={`${cy - height / 2}%`}
      width={`${width}%`}
      height={`${height}%`}
    />
  );

  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none" stroke={color} strokeWidth={2}>
      <line x1="50%" y1="0" x2="50%" y2="100%" />
      <circle cx="50%" cy={`${cy}%`} r={radius} />
      <circle cx="50%" cy={`${cy}%`} r={6} fill={color} stroke="none" />
      {box('left', 13, 84)}
      {box('left', 6, 44)}
      {box('right', 13, 84)}
      {box('right', 6, 44)}
    </svg>
  );
});

const polar = (radius: number, degrees: number) => {
  const a = (degrees * Math.PI) / 180;
  return `${(50 + radius * Math.cos(a)).toFixed(1)} ${(50 + radius * Math.sin(a)).toFixed(1)}`;
};
const SPOKES = [0, 1, 2, 3, 4].map((i) => i * 72 - 90);
const PATCHES = [
  `M${SPOKES.map((a) => polar(17, a)).join('L')}Z`,
  ...SPOKES.map((a) => `M${polar(33, a)}L${polar(39, a + 21)}L${polar(48, a + 15)}L${polar(48, a - 15)}L${polar(39, a - 21)}Z`),
].join('');
const SEAMS = SPOKES.map((a) => `M${polar(17, a)}L${polar(33, a)}M${polar(39, a + 21)}L${polar(33, a + 36)}L${polar(39, a + 51)}`).join('');

/** Flat ball artwork. Rotate this element to roll it; put any shading on a parent that stays still. */
export function Football({ className = '', size }: { className?: string; /** Inside another SVG: width in its units, centred on 0,0 */ size?: number }) {
  const box = size && { x: -size / 2, y: -size / 2, width: size, height: size };
  return (
    <svg {...box} viewBox="0 0 100 100" className={`block ${className}`} aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#1B3B1A" strokeWidth="4" />
      <path d={PATCHES} fill="#1B3B1A" />
      <path d={SEAMS} fill="none" stroke="#1B3B1A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

const STRIPS = Array.from({ length: 24 }, (_, i) => i);

/** Corner flag. The cloth is cut into strips that ripple one after another. */
export function CornerFlag({ paused = false, className = 'h-56 sm:h-72' }: { paused?: boolean; className?: string }) {
  const [ref, inView] = useInView<SVGSVGElement>({ threshold: 0, once: false });
  return (
    <svg ref={ref} viewBox="0 0 220 300" className={`w-auto overflow-visible ${className}`} aria-hidden="true">
      {/* Corner lines and arc, seen from the side of the pitch */}
      <path d="M-40 290H260M36 290 -20 316M96 290A60 14 0 0 1 10 303" fill="none" stroke="#F3FBE6" strokeOpacity="0.75" strokeWidth="3" />
      <ellipse cx="40" cy="291" rx="16" ry="4" fill="#0B1C0B" opacity="0.5" />
      <g className={inView && !paused ? '' : 'flag-paused'}>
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
