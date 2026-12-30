import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { RoutePath } from './Navbar';
import { PitchLines, PitchSurface, type PitchTone } from './Pitch';

interface HeroProps {
  onNavigate: (path: RoutePath) => void;
}

interface HeroSlideTheme {
  id: string;
  eyebrow: string;
  line1: string;
  line2: string;
  /** Grass colour and painted lines */
  tone: PitchTone;
  lines: string;
  text: string;
  accent: string;
  ropeColor: string;
  badgeBg: string;
  badgeText: string;
}

const SLIDE_THEMES: HeroSlideTheme[] = [
  {
    id: 'botanical-cream',
    eyebrow: 'GFG Campus Body · IIIT Kota',
    line1: 'GOT 30 HOURS',
    line2: 'to build real code?',
    tone: 'cream',
    lines: 'rgba(46, 93, 44, 0.2)',
    text: '#1B3B1A',
    accent: '#4B644A',
    ropeColor: '#2E5D2C',
    badgeBg: '#1B3B1A',
    badgeText: '#F3FBE6',
  },
  {
    id: 'deep-forest',
    eyebrow: 'January 2027 · Tentative',
    line1: 'HACK-O-VATION',
    line2: '2027.',
    tone: 'forest',
    lines: 'rgba(243, 251, 230, 0.26)',
    text: '#F3FBE6',
    accent: '#8FCF6A',
    ropeColor: '#8FCF6A',
    badgeBg: '#8FCF6A',
    badgeText: '#1B3B1A',
  },
  {
    id: 'soft-sage',
    eyebrow: 'Offline · Inter-College · 3–4 Members',
    line1: 'BUILD. PITCH.',
    line2: 'ship at IIIT Kota.',
    tone: 'sage',
    lines: 'rgba(255, 255, 255, 0.8)',
    text: '#1B3B1A',
    accent: '#2E5D2C',
    ropeColor: '#1B3B1A',
    badgeBg: '#2E5D2C',
    badgeText: '#F3FBE6',
  },
];

// Full-sweep pendulum range so the rope wipes 100% from left edge to right edge
const SWEEP_AMPLITUDE = 1.24; // ~71 deg
const OMEGA = 1.65; // Smooth, deliberate agency-reel cadence

export function Hero({ onNavigate }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [angle, setAngle] = useState(-SWEEP_AMPLITUDE);
  const [baseThemeIdx, setBaseThemeIdx] = useState(0);
  const [wipeThemeIdx, setWipeThemeIdx] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [containerSize, setContainerSize] = useState({ width: 1200, height: 700 });

  // Physics + auto-cycle state in refs for 60fps loop
  const phaseRef = useRef(-Math.PI / 2); // Starts at -SWEEP_AMPLITUDE (full left)
  const angleRef = useRef(-SWEEP_AMPLITUDE);
  const velocityRef = useRef(0);
  const throwBlendRef = useRef(0); // > 0 right after user throws, decays back to auto-swing
  const isDraggingRef = useRef(false);
  const lastExtremeRef = useRef<'left' | 'right' | null>('left');
  const baseIdxRef = useRef(0);
  const wipeIdxRef = useRef(1);
  const lastPointerRef = useRef<{ angle: number; time: number } | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      // Rest at full sweep so one slide is shown whole (0 would split the headline in half)
      angleRef.current = SWEEP_AMPLITUDE;
      setAngle(SWEEP_AMPLITUDE);
      return;
    }

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

      if (!isDraggingRef.current) {
        if (throwBlendRef.current > 0.02) {
          // Damped free-swing after a user throw
          const accel = -14.0 * Math.sin(angleRef.current);
          velocityRef.current = (velocityRef.current + accel * dt) * 0.985;
          angleRef.current += velocityRef.current * dt;
          throwBlendRef.current = Math.max(0, throwBlendRef.current - dt * 0.45);

          if (angleRef.current > SWEEP_AMPLITUDE) {
            angleRef.current = SWEEP_AMPLITUDE;
            velocityRef.current = -Math.abs(velocityRef.current) * 0.75;
          } else if (angleRef.current < -SWEEP_AMPLITUDE) {
            angleRef.current = -SWEEP_AMPLITUDE;
            velocityRef.current = Math.abs(velocityRef.current) * 0.75;
          }

          // Re-sync phase so handoff back to auto-swing is seamless
          const clampedRatio = Math.max(-1, Math.min(1, angleRef.current / SWEEP_AMPLITUDE));
          phaseRef.current = Math.asin(clampedRatio);
        } else {
          // Smooth self-sustaining full left-to-right pendulum sweep
          phaseRef.current += OMEGA * dt;
          angleRef.current = SWEEP_AMPLITUDE * Math.sin(phaseRef.current);
        }

        // Auto-cycle hidden off-screen theme at each extreme!
        if (angleRef.current <= -SWEEP_AMPLITUDE * 0.94 && lastExtremeRef.current !== 'left') {
          lastExtremeRef.current = 'left';
          const nextWipe = (baseIdxRef.current + 1) % SLIDE_THEMES.length;
          wipeIdxRef.current = nextWipe;
          setWipeThemeIdx(nextWipe);
        } else if (
          angleRef.current >= SWEEP_AMPLITUDE * 0.94 &&
          lastExtremeRef.current !== 'right'
        ) {
          lastExtremeRef.current = 'right';
          const nextBase = (wipeIdxRef.current + 1) % SLIDE_THEMES.length;
          baseIdxRef.current = nextBase;
          setBaseThemeIdx(nextBase);
        }

        setAngle(angleRef.current);
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const computePointerAngle = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const anchorX = rect.left + rect.width / 2;
    const anchorY = rect.top;
    const dx = clientX - anchorX;
    const dy = Math.max(clientY - anchorY, 40);
    return Math.max(-SWEEP_AMPLITUDE, Math.min(SWEEP_AMPLITUDE, Math.atan2(dx, dy)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    setIsDragging(true);
    const nextAngle = computePointerAngle(e.clientX, e.clientY);
    angleRef.current = nextAngle;
    velocityRef.current = 0;
    lastPointerRef.current = { angle: nextAngle, time: performance.now() };
    setAngle(nextAngle);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const nextAngle = computePointerAngle(e.clientX, e.clientY);
    if (lastPointerRef.current) {
      const dt = Math.max((now - lastPointerRef.current.time) / 1000, 0.008);
      const instVel = (nextAngle - lastPointerRef.current.angle) / dt;
      velocityRef.current =
        velocityRef.current * 0.35 + Math.max(-10, Math.min(10, instVel)) * 0.65;
    }
    lastPointerRef.current = { angle: nextAngle, time: now };
    angleRef.current = nextAngle;
    setAngle(nextAngle);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDraggingRef.current) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    isDraggingRef.current = false;
    setIsDragging(false);
    throwBlendRef.current = 1;
    lastPointerRef.current = null;
  };

  const baseTheme = SLIDE_THEMES[baseThemeIdx];
  const wipeTheme = SLIDE_THEMES[wipeThemeIdx];

  // The rope hangs from the centre spot, and the centre circle has the same radius, so the logo
  // travels along the painted line.
  // Rope reaches the vertical center of the headline (~48% of hero height) so the badge sweeps right across the words
  const anchorX = containerSize.width / 2;
  const ropeLength = Math.min(360, Math.max(220, containerSize.height * 0.48));
  const pendantX = anchorX + ropeLength * Math.sin(angle);
  const pendantY = ropeLength * Math.cos(angle);

  // Exact pixel intersection with bottom edge so rope, badge center, and clip-path are 100% colinear
  const bottomX = anchorX + containerSize.height * Math.tan(angle);
  const clipPolygon = `polygon(0px 0px, ${anchorX.toFixed(2)}px 0px, ${bottomX.toFixed(2)}px ${containerSize.height.toFixed(2)}px, 0px ${containerSize.height.toFixed(2)}px)`;

  return (
    <section
      ref={containerRef}
      className="relative flex h-[calc(100svh-5rem)] min-h-[580px] flex-col justify-end overflow-hidden select-none border-b border-[#1B3B1A]/15"
    >
      {/* LAYER A (Base) */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ color: baseTheme.text }}
        aria-hidden="true"
      >
        <PitchSurface tone={baseTheme.tone}>
          <PitchLines color={baseTheme.lines} radius={ropeLength} />
        </PitchSurface>
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p
            className="font-mono mb-4 text-xs font-medium uppercase tracking-[0.26em]"
            style={{ color: baseTheme.accent }}
          >
            {baseTheme.eyebrow}
          </p>
          <h2 className="font-sans text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-[6.25rem]">
            {baseTheme.line1}
            <br />
            <span
              className="font-display italic font-normal"
              style={{ color: baseTheme.accent }}
            >
              {baseTheme.line2}
            </span>
          </h2>
        </div>
      </div>

      {/* LAYER B (Wiped by Live Rope Angle) */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          color: wipeTheme.text,
          clipPath: clipPolygon,
        }}
      >
        <PitchSurface tone={wipeTheme.tone}>
          <PitchLines color={wipeTheme.lines} radius={ropeLength} />
        </PitchSurface>
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p
            className="font-mono mb-4 text-xs font-medium uppercase tracking-[0.26em]"
            style={{ color: wipeTheme.accent }}
          >
            {wipeTheme.eyebrow}
          </p>
          <h1 className="font-sans text-5xl font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-[6.25rem]">
            {wipeTheme.line1}
            <br />
            <span
              className="font-display italic font-normal"
              style={{ color: wipeTheme.accent }}
            >
              {wipeTheme.line2}
            </span>
          </h1>
        </div>
      </div>

      {/* LONG ROPE LINE */}
      <svg
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        aria-hidden="true"
      >
        <circle cx={anchorX} cy={0} r={6} fill={wipeTheme.ropeColor} />
        <line
          x1={anchorX}
          y1={0}
          x2={pendantX}
          y2={pendantY}
          stroke={wipeTheme.ropeColor}
          strokeWidth={2}
        />
      </svg>

      {/* INTERACTIVE GRABBABLE GFG PENDANT (zero transition-transform so it stays pixel-locked to the rope) */}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Interactive Hack-O-Vation GFG pendant. Grab and throw to wipe across the hero."
        style={{
          transform: `translate3d(${(pendantX - 30).toFixed(2)}px, ${(pendantY - 30).toFixed(2)}px, 0) rotate(${((-angle * 180) / Math.PI).toFixed(2)}deg) scale(${isDragging ? 1.1 : 1})`,
          touchAction: 'none',
        }}
        className={`absolute left-0 top-0 z-30 flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-full border-2 border-[#8FCF6A] bg-white p-0.5 shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B1A] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <img
          src="/gfg-logo.png"
          alt=""
          draggable={false}
          className="h-full w-full rounded-full object-cover"
        />
      </button>

      {/* CLEAN BOTTOM BAR */}
      <div className="relative z-30 mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 pb-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 lg:px-8">
        {/* Primary CTA */}
        <button
          type="button"
          onClick={() => onNavigate('/register')}
          className="group inline-flex w-full items-center justify-center gap-3 whitespace-nowrap rounded-full border-[1.5px] border-[#1B3B1A] bg-[#8FCF6A] py-2 pl-6 pr-2 font-sans text-sm font-bold text-[#1B3B1A] shadow-lg shadow-[#1B3B1A]/25 transition-[translate,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#C7E9A5] active:translate-y-0 active:shadow-md active:shadow-[#1B3B1A]/25 focus-visible:ring-4 focus-visible:ring-[#F7F5EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B1A] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
        >
          <span>Register Now</span>
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1B3B1A] text-[#8FCF6A]"
            aria-hidden="true"
          >
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
          </span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#1B3B1A]/25 bg-[#F7F5EE] px-3 sm:flex-none sm:px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1B3B1A] shadow-md shadow-[#1B3B1A]/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ECE8DC] active:translate-y-0"
          >
            <span>Explore Event</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/sponsor-us')}
            className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#F3FBE6]/40 bg-[#1B3B1A] px-3 sm:flex-none sm:px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F3FBE6] shadow-md shadow-[#1B3B1A]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2E5D2C] active:translate-y-0"
          >
            <span>Sponsor Us</span>
          </button>
        </div>
      </div>
    </section>
  );
}
