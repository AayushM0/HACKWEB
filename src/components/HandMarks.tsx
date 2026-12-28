import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from 'react';

type MarkType = 'ellipse' | 'double' | 'wavy' | 'hook' | 'underline' | 'highlight';
type Point = [x: number, y: number];

interface Box {
  w: number;
  h: number;
  fs: number;
}

interface Stroke {
  d: string;
  /** Portion of the mark's total draw time this stroke occupies */
  from: number;
  to: number;
}

/** Smooth curve through every point (Catmull-Rom converted to cubic beziers) */
function curve(points: Point[]): string {
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

// Fixed "hand wobble", so a mark is irregular but looks the same on every render
const WOBBLE = [0.2, -0.7, 0.5, 0.9, -0.4, -0.9, 0.3, 0.8, -0.6, 0.1, 0.7, -0.5, -0.8, 0.4, 0.6, -0.3];

function ellipsePoints(cx: number, cy: number, rx: number, ry: number, tiltDeg: number): Point[] {
  const steps = 26;
  const start = (-128 * Math.PI) / 180;
  const sweep = (398 * Math.PI) / 180;
  const overlap = 38 / 398;
  const tilt = (tiltDeg * Math.PI) / 180;
  const points: Point[] = [];

  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const t = start + sweep * u;
    // The pen lands outside the loop and leaves outside it, so the two ends cross
    const landing = Math.max(0, 1 - u / overlap) * 0.13;
    const leaving = Math.max(0, (u - (1 - overlap)) / overlap) * 0.2;
    const r = 1 + landing + leaving - 0.02 * u + WOBBLE[i % WOBBLE.length] * 0.008;
    const cos = Math.cos(t);
    const sin = Math.sin(t);
    // Slightly squarer than a true ellipse, so it clears the first and last letters
    const x = rx * r ** 0.4 * Math.sign(cos) * Math.abs(cos) ** 0.76;
    const y = ry * r * Math.sign(sin) * Math.abs(sin) ** 0.76;
    points.push([
      cx + x * Math.cos(tilt) - y * Math.sin(tilt),
      cy + x * Math.sin(tilt) + y * Math.cos(tilt),
    ]);
  }
  return points;
}

/** Builds each mark in real pixels for the measured word */
function buildStrokes(type: MarkType, { w, h, fs }: Box, heading: boolean): Stroke[] {
  const mid = h / 2;
  const whole = (points: Point[]): Stroke[] => [{ d: curve(points), from: 0, to: 1 }];

  switch (type) {
    case 'ellipse':
      return heading
        ? whole(ellipsePoints(w / 2, mid + fs * 0.02, w / 2 + fs * 0.2, fs * 0.6, -1))
        : whole(ellipsePoints(w / 2, mid + fs * 0.03, w / 2 + fs * 0.24, fs * 0.68, -2));

    case 'double':
      return [
        {
          d: curve([
            [-w * 0.012, mid + fs * 0.64],
            [w * 0.24, mid + fs * 0.605],
            [w * 0.55, mid + fs * 0.61],
            [w * 0.82, mid + fs * 0.575],
            [w * 1.015, mid + fs * 0.56],
          ]),
          from: 0,
          to: 0.58,
        },
        {
          d: curve([
            [w * 0.15, mid + fs * 0.755],
            [w * 0.38, mid + fs * 0.715],
            [w * 0.62, mid + fs * 0.72],
            [w * 0.86, mid + fs * 0.675],
          ]),
          from: 0.62,
          to: 1,
        },
      ];

    case 'wavy': {
      const count = Math.max(8, Math.round(w / (fs * 0.29)));
      const points: Point[] = [];
      for (let i = 0; i <= count; i++) {
        const j = WOBBLE[i % WOBBLE.length];
        const amp = fs * (0.05 + j * 0.012) * (i % 2 ? 1 : -1);
        points.push([
          (w * i) / count + (i > 0 && i < count ? j * fs * 0.03 : 0),
          mid + fs * (0.6 - (0.09 * i) / count) + amp,
        ]);
      }
      return whole(points);
    }

    case 'hook':
      return whole([
        [-w * 0.01, mid + fs * 0.67],
        [w * 0.22, mid + fs * 0.635],
        [w * 0.5, mid + fs * 0.63],
        [w * 0.78, mid + fs * 0.595],
        [w * 0.975, mid + fs * 0.575],
        [w * 1.012, mid + fs * 0.6],
        [w * 0.985, mid + fs * 0.665],
        [w * 0.9, mid + fs * 0.735],
      ]);

    case 'underline':
      return whole([
        [-fs * 0.1, mid + fs * 0.74],
        [w * 0.27, mid + fs * 0.69],
        [w * 0.6, mid + fs * 0.705],
        [w * 0.86, mid + fs * 0.65],
        [w + fs * 0.08, mid + fs * 0.665],
      ]);

    case 'highlight': {
      const top: Point[] = [];
      const bottom: Point[] = [];
      const count = 6;
      for (let i = 0; i <= count; i++) {
        const x = -fs * 0.16 + ((w + fs * 0.32) * i) / count;
        const slope = fs * (0.05 - (0.1 * i) / count);
        top.push([x + (i === 0 ? fs * 0.08 : 0), mid - fs * 0.56 + slope + WOBBLE[i] * fs * 0.045]);
        bottom.unshift([
          x - (i === count ? fs * 0.1 : 0),
          mid + fs * 0.62 + slope + WOBBLE[i + 7] * fs * 0.05,
        ]);
      }
      return [{ d: `${curve(top)}L${curve(bottom).slice(1)}Z`, from: 0, to: 1 }];
    }
  }
}

interface HandMarkProps {
  type: MarkType;
  children: ReactNode;
  /** Large heading marks use a heavier stroke than marks inside body text */
  heading?: boolean;
  /** Marks stay hidden until true. With reduced motion they are always shown, fully drawn. */
  play?: boolean;
  delay?: number;
  duration?: number;
}

export function HandMark({
  type,
  children,
  heading = false,
  play = true,
  delay = 0,
  duration = 650,
}: HandMarkProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState<Box | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let mounted = true;

    // offsetWidth/Height ignore transforms, so entrance animations can't skew the result
    const measure = () => {
      if (!mounted || !el.offsetWidth) return;
      const next = {
        w: el.offsetWidth,
        h: el.offsetHeight,
        fs: parseFloat(getComputedStyle(el).fontSize),
      };
      setBox((prev) =>
        prev && prev.w === next.w && prev.h === next.h && prev.fs === next.fs ? prev : next
      );
    };

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    document.fonts?.ready.then(measure);

    return () => {
      mounted = false;
      observer.disconnect();
    };
  }, []);

  const highlight = type === 'highlight';
  const timing = (from: number, to: number) =>
    ({
      '--mark-delay': `${delay + duration * from}ms`,
      '--mark-duration': `${duration * (to - from)}ms`,
    }) as CSSProperties;

  return (
    <span
      ref={ref}
      className={`relative isolate inline-block whitespace-nowrap ${
        type === 'ellipse' && !heading ? 'mx-[0.2em]' : ''
      }`}
    >
      {box && (
        <svg
          width={box.w}
          height={box.h}
          viewBox={`0 0 ${box.w} ${box.h}`}
          fill="none"
          aria-hidden="true"
          style={highlight ? timing(0, 1) : undefined}
          className={`pointer-events-none absolute left-0 top-0 -z-10 max-w-none overflow-visible ${
            play ? (highlight ? 'hand-mark-swipe' : '') : 'hand-mark-wait'
          }`}
        >
          {buildStrokes(type, box, heading).map((stroke, i) =>
            highlight ? (
              <path key={i} d={stroke.d} fill="#C7E9A5" />
            ) : (
              <path
                key={i}
                d={stroke.d}
                pathLength={1}
                stroke="#5B8F43"
                strokeWidth={heading ? Math.min(4, Math.max(3, box.fs * 0.04)) : 2}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={timing(stroke.from, stroke.to)}
                className={play ? 'hand-mark-draw' : undefined}
              />
            )
          )}
        </svg>
      )}
      {children}
    </span>
  );
}

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function subscribeVisibility(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
}

const ENTER_MS = 480;
const DRAW_MS = 650;
const FADE_MS = 200;
const CYCLE_MS = 3800;

interface ChangingWordProps {
  words: { text: string; mark: MarkType }[];
  className?: string;
}

/** Decorative: give screen readers a fixed heading and keep this inside an aria-hidden element */
export function ChangingWord({ words, className = '' }: ChangingWordProps) {
  const lineRef = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [started, setStarted] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches
  );
  const tabVisible = useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === 'visible'
  );

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    const section = line.closest('section') ?? line;

    // The first word waits until it can be seen; the timer runs while its section is on screen
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === section) setOnScreen(entry.isIntersecting);
        if (entry.target === line && entry.isIntersecting) setStarted(true);
      }
    });
    observer.observe(section);
    observer.observe(line);
    return () => observer.disconnect();
  }, []);

  const running = started && onScreen && tabVisible && !reduced && words.length > 1;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => {
        if (leaving) setIndex((prev) => (prev + 1) % words.length);
        setLeaving(!leaving);
      },
      leaving ? FADE_MS : CYCLE_MS - FADE_MS
    );
    return () => window.clearTimeout(timer);
  }, [running, leaving, index, words.length]);

  const word = words[reduced ? 0 : index];

  return (
    <span
      ref={lineRef}
      className={`flex h-[1.8em] items-center justify-center whitespace-nowrap leading-none sm:h-[1.65em] ${className}`}
    >
      <span
        key={word.text}
        style={{ transitionDuration: `${FADE_MS}ms` }}
        className={`transition-opacity ${leaving && !reduced ? 'opacity-0' : ''}`}
      >
        <HandMark type={word.mark} heading play={started} delay={ENTER_MS} duration={DRAW_MS}>
          <span className={`inline-block ${started ? 'flip-word-enter' : 'hand-mark-wait'}`}>
            {word.text}
          </span>
        </HandMark>
      </span>
    </span>
  );
}

interface MarkedTextProps {
  text: string;
  marks: { phrase: string; mark: MarkType }[];
}

/** Marks the given phrases inside a string. Phrases that aren't found are left as plain text. */
export function MarkedText({ text, marks }: MarkedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const found = marks
    .map((item) => ({ ...item, at: text.indexOf(item.phrase) }))
    .filter((item) => item.at >= 0)
    .sort((a, b) => a.at - b.at);

  const parts: ReactNode[] = [];
  let cursor = 0;
  found.forEach(({ phrase, mark, at }, i) => {
    if (at < cursor) return;
    const end = at + phrase.length;
    // Keep following punctuation attached; an ellipse loops around it instead of cutting through
    const tail = /^[.,;:!?]*/.exec(text.slice(end))?.[0] ?? '';
    const inside = mark === 'ellipse' ? tail : '';
    parts.push(
      text.slice(cursor, at),
      <span key={phrase} className="whitespace-nowrap">
        <HandMark type={mark} play={play} delay={i * 250} duration={450}>
          {phrase}
          {inside}
        </HandMark>
        {inside ? '' : tail}
      </span>
    );
    cursor = end + tail.length;
  });
  parts.push(text.slice(cursor));

  return (
    <span ref={ref} className="block">
      {parts}
    </span>
  );
}
