import { memo, type ReactNode } from 'react';

export type PitchTone = 'cream' | 'forest' | 'sage' | 'pale' | 'night';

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
export function Football({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`block ${className}`} aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="#FFFFFF" stroke="#1B3B1A" strokeWidth="4" />
      <path d={PATCHES} fill="#1B3B1A" />
      <path d={SEAMS} fill="none" stroke="#1B3B1A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
