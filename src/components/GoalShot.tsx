import { useEffect, useRef } from 'react';
import { netPath, RIPPLE_MS, type Bulge } from './goalNetPath';
import { Football, PitchSurface } from './Pitch';

// Scene in SVG units. The goal mouth is 300 x 140, standing on the ground line at y = 196.
const GOAL = { x: 90, y: 56, w: 300, h: 140 };
const NET = { w: GOAL.w - 12, h: GOAL.h - 6 };
const REST_NET = netPath(NET.w, NET.h, [], null);
const HIT = { x: 318, height: 98 };
const FLIGHT = 650;
/** After hitting the net the ball drops, then bounces twice: [duration, height] */
const DROP = 380;
const BOUNCES = [
  [300, 24],
  [180, 7],
] as const;
const ROLL = 500;
const TOTAL = FLIGHT + DROP + 480 + ROLL;

/** Ball position on the ground (x, ground), its height above it, its scale and its turn */
function ballAt(ms: number) {
  if (ms < FLIGHT) {
    const t = ms / FLIGHT;
    return {
      // Struck from the left, bending towards the top corner
      x: 150 + (HIT.x - 150) * (t + 0.25 * t * (1 - t)),
      ground: 240 - 44 * t,
      height: 246 * t - 148 * t * t,
      scale: 1.7 - 0.75 * t,
      turn: 620 * t,
    };
  }
  let after = ms - FLIGHT;
  const settled = Math.min(1, after / (TOTAL - FLIGHT));
  const slowed = 1 - (1 - settled) ** 2;
  let height = 0;
  if (after < DROP) height = HIT.height * (1 - (after / DROP) ** 2);
  else {
    after -= DROP;
    for (const [duration, top] of BOUNCES) {
      if (after < duration) {
        const t = after / duration;
        height = top * 4 * t * (1 - t);
        break;
      }
      after -= duration;
    }
  }
  return { x: HIT.x - 34 * slowed, ground: 196 + 8 * slowed, height, scale: 0.95 + 0.05 * slowed, turn: 620 - 150 * slowed };
}

/** One goal: the ball flies in, the net catches it and the ball bounces to rest. Plays once on mount. */
export function GoalShot() {
  const netRef = useRef<SVGPathElement>(null);
  const ballRef = useRef<SVGGElement>(null);
  const spinRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);

  useEffect(() => {
    let frame = 0;
    let start = 0;

    const draw = (ms: number) => {
      const b = ballAt(ms);
      ballRef.current?.setAttribute('transform', `translate(${b.x} ${b.ground - b.height - 11 * b.scale}) scale(${b.scale})`);
      spinRef.current?.setAttribute('transform', `rotate(${b.turn})`);
      const shadow = shadowRef.current;
      if (shadow) {
        // Higher ball: wider and fainter shadow
        shadow.setAttribute('transform', `translate(${b.x} ${b.ground}) scale(${b.scale * (1 + b.height / 160)})`);
        shadow.setAttribute('opacity', String(0.5 / (1 + b.height / 40)));
      }

      const hit = ms - FLIGHT;
      if (hit < 0 || ms >= TOTAL) {
        netRef.current?.setAttribute('d', REST_NET);
        return;
      }
      const x = HIT.x - GOAL.x - 6;
      const y = GOAL.h - HIT.height - 16;
      const bulge: Bulge = { x, y, rx: 46, ry: 40, amount: 0.9 * Math.exp(-hit / 220) * Math.cos(hit / 130), speed: 0 };
      const ripple = hit < RIPPLE_MS ? { x, y, age: hit, reach: x } : null;
      netRef.current?.setAttribute('d', netPath(NET.w, NET.h, [bulge], ripple));
    };

    const step = (now: number) => {
      start ||= now;
      draw(Math.min(TOTAL, now - start));
      if (now - start < TOTAL) frame = requestAnimationFrame(step);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) draw(TOTAL);
    else {
      draw(0);
      frame = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div aria-hidden="true" className="relative isolate overflow-hidden rounded-lg">
      <PitchSurface tone="forest" />
      <svg viewBox="0 0 480 262" className="relative block w-full">
        <rect width="480" height="196" fill="#122A12" />
        <path d="M0 196H480" stroke="#F3FBE6" strokeOpacity="0.8" strokeWidth="3" />
        <g fill="none" stroke="#F3FBE6" strokeOpacity="0.4" transform={`translate(${GOAL.x + 6} ${GOAL.y + 6})`}>
          <svg width={NET.w} height={NET.h}>
            <path ref={netRef} d={REST_NET} />
          </svg>
        </g>
        <path
          d={`M${GOAL.x + 3} ${GOAL.y + GOAL.h}V${GOAL.y + 3}H${GOAL.x + GOAL.w - 3}V${GOAL.y + GOAL.h}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <ellipse ref={shadowRef} rx="12" ry="3.5" fill="#071207" />
        <g ref={ballRef}>
          <g ref={spinRef}>
            <Football size={22} />
          </g>
        </g>
      </svg>
    </div>
  );
}
