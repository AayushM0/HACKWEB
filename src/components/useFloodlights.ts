import { useEffect, useRef, type RefObject } from 'react';

/** The lamps stutter for this long before they hold (see .lamp in index.css) */
const SWITCH_ON_MS = 1400;
const SWEEP_MS = 2400;
/** How fast the light chases the cursor, and how fast it goes back to rest */
const FOLLOW = 18;
const RETURN = 10;
/** Sizes of .beam and .light-oval in index.css, before they are turned and stretched */
const BEAM_LENGTH = 1000;
const OVAL_LENGTH = 290;
const OVAL_WIDTH = 144;
/** Brightness of the ovals while they lie on footer text, so it stays readable */
const DIM_OVER_TEXT = 0.2;

const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

type Rect = { left: number; top: number; right: number; bottom: number };

interface Drop {
  x: number;
  y: number;
  radius: number;
  strength: number;
  lime: boolean;
  phase: number;
  /** 0 is dark, 1 is fully lit */
  level: number;
  /** The short sparkle when the light arrives, 1 down to 0 */
  flash: number;
}

/** Small seeded generator (mulberry32), so the dew always lies in the same places */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Dew on the open grass. Every third drop lies in the band around the big lettering. */
function scatterDew(width: number, height: number, letters: Rect, texts: Rect[], count: number) {
  const random = seeded(2027);
  const drops: Drop[] = [];
  const middle = (letters.top + letters.bottom) / 2;
  const band = (letters.bottom - letters.top) / 2 + 45;
  const covers = (r: Rect, x: number, y: number, gap: number) =>
    x > r.left - gap && x < r.right + gap && y > r.top - gap && y < r.bottom + gap;

  for (let i = 0; i < count * 12 && drops.length < count; i++) {
    const [a, b, size, strength, phase] = [random(), random(), random(), random(), random()];
    const x = i % 3 ? a * width : letters.left - 40 + a * (letters.right - letters.left + 80);
    const y = i % 3 ? 45 + b * (height - 50) : middle + (b * 2 - 1) * band;
    if (y > height - 3 || covers(letters, x, y, -4) || texts.some((r) => covers(r, x, y, 10))) continue;
    drops.push({
      x,
      y,
      radius: 0.55 + size * 0.7,
      strength: 0.7 + strength * 0.3,
      lime: i % 7 === 0,
      phase: phase * Math.PI * 2,
      level: 0,
      flash: 0,
    });
  }
  return drops;
}

/**
 * Aims the two footer beams at the cursor. Each lands as an oval on the grass, which lights the big
 * lettering and the dew. Without a mouse the light sweeps across the lettering once.
 * With reduced motion it stays at rest.
 */
export function useFloodlights(footerRef: RefObject<HTMLElement | null>, on: boolean) {
  /** Holds both beams and both ovals, left first */
  const lights = useRef<HTMLDivElement>(null);
  const dew = useRef<HTMLCanvasElement>(null);
  /** Holds one copy of the lettering for each oval */
  const litText = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const text = litText.current;
    const canvas = dew.current;
    const pen = canvas?.getContext('2d');
    if (!footer || !text || !canvas || !pen || !lights.current) return;
    const beams = lights.current.querySelectorAll<HTMLElement>('.beam');
    const ovals = lights.current.querySelectorAll<HTMLElement>('.light-oval');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let willSweep = !still && !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /** Cursor position in the window, or null when it is not over the footer */
    let cursor: { x: number; y: number } | null = null;
    let ready = false;
    let sweepStart = 0;
    let frame = 0;
    let last = 0;
    const x = { at: 0, speed: 0 };
    const y = { at: 0, speed: 0 };
    /** Phones get smaller ovals */
    let size = 1;
    let texts: Rect[] = [];
    let drops: Drop[] = [];
    let dewShown = false;
    /** How strongly lit drops twinkle. It fades out once the light is still. */
    let twinkle = 0;
    /** Each oval as it lies on the grass now */
    const spots = [0, 1].map(() => ({ cos: 1, sin: 0, length: 1, width: 1 }));

    /** How far a point is from the light, as a share of the oval: 0 is its centre, 1 its edge */
    const within = ({ cos, sin, length, width }: (typeof spots)[number], px: number, py: number) => {
      const dx = px - x.at;
      const dy = py - y.at;
      return Math.hypot((dx * cos + dy * sin) / length, (dy * cos - dx * sin) / width);
    };

    const measure = () => {
      const box = footer.getBoundingClientRect();
      const letters = text.getBoundingClientRect();
      return { box, left: letters.left - box.left, top: letters.top - box.top, width: letters.width, height: letters.height };
    };
    type Layout = ReturnType<typeof measure>;

    /** Finds the text to keep clear, and lays out the dew and its canvas */
    const arrange = () => {
      const { box, left, top, width, height } = measure();
      size = box.width < 640 ? 0.6 : 1;
      texts = [...footer.querySelectorAll('a, h3, p')].map((el) => {
        const r = el.getBoundingClientRect();
        return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top };
      });
      drops = scatterDew(box.width, box.height, { left, top, right: left + width, bottom: top + height }, texts, box.width < 640 ? 30 : 80);
      const density = Math.min(3, window.devicePixelRatio || 1);
      canvas.width = Math.round(box.width * density);
      canvas.height = Math.round(box.height * density);
      pen.setTransform(density, 0, 0, density, 0, 0);
    };

    const draw = ({ left, top }: Layout) => {
      beams.forEach((beam, i) => {
        const dx = x.at - (beam.offsetLeft + beam.offsetWidth / 2);
        const dy = y.at - beam.offsetTop;
        const reach = Math.hypot(dx, dy);
        const stretch = reach / BEAM_LENGTH;
        beam.style.transform = `rotate(${Math.atan2(-dx, dy)}rad) scale(${size}, ${stretch})`;
        // A short beam is concentrated, so dim it to keep the text in front readable
        beam.style.opacity = `${Math.min(1, 0.35 + stretch * 0.65)}`;

        // Straight under its lamp the light is round, so turning quickly there does not show
        const scaleX = (size * (OVAL_WIDTH + (OVAL_LENGTH - OVAL_WIDTH) * Math.min(1, reach / 300))) / OVAL_LENGTH;
        const angle = Math.atan2(dy, dx);
        const oval = ovals[i];
        oval.style.transform = `translate(${x.at}px, ${y.at}px) rotate(${angle}rad) scale(${scaleX}, ${size}) translate(-50%, -50%)`;
        const spot = spots[i];
        Object.assign(spot, { cos: Math.cos(angle), sin: Math.sin(angle), length: (OVAL_LENGTH / 2) * scaleX, width: (OVAL_WIDTH / 2) * size });
        // How near the closest text is: below 1 it lies inside the oval
        const toText = Math.min(...texts.map((r) => within(spot, clamp(x.at, r.left, r.right), clamp(y.at, r.top, r.bottom))));
        oval.style.opacity = `${DIM_OVER_TEXT + (1 - DIM_OVER_TEXT) * clamp((toText - 0.9) / 0.2, 0, 1)}`;

        // The same oval is a window onto bright letters, which are turned back to lie on the faint ones
        const view = text.children[i] as HTMLElement;
        const letters = view.firstElementChild as HTMLElement;
        view.style.transform = `translate(${x.at - left}px, ${y.at - top}px) rotate(${angle}rad) scale(${scaleX}, ${size}) translate(-50%, -50%)`;
        letters.style.transform = `translate(${OVAL_LENGTH / 2}px, ${OVAL_WIDTH / 2}px) scale(${1 / scaleX}, ${1 / size}) rotate(${-angle}rad) translate(${left - x.at}px, ${top - y.at}px)`;
      });
      text.style.setProperty('--light-x', `${x.at - left}px`);
      text.style.setProperty('--light-y', `${y.at - top}px`);
      text.style.setProperty('--light-size', `${(OVAL_LENGTH / 2) * size}px`);
    };

    const isLit = (drop: Drop) => spots.some((spot) => within(spot, drop.x, drop.y) < 0.95);

    /** Moves every drop on by dt seconds and paints them. Returns true once they all hold still. */
    const drawDew = (now: number, dt: number, moving: boolean) => {
      twinkle = Math.max(0, Math.min(1, twinkle + (moving ? dt / 0.2 : -dt / 0.5)));
      let settled = twinkle === 0;
      if (dewShown) pen.clearRect(0, 0, canvas.width, canvas.height);
      dewShown = false;
      for (const drop of drops) {
        const lit = isLit(drop);
        if (lit && drop.level === 0) drop.flash = 1;
        drop.level = lit ? Math.min(1, drop.level + dt / 0.12) : Math.max(0, drop.level - dt);
        if (drop.level === 1 || !lit) drop.flash = Math.max(0, drop.flash - dt / 0.25);
        if (drop.level !== (lit ? 1 : 0) || drop.flash > 0) settled = false;
        if (drop.level === 0) continue;

        dewShown = true;
        const wave = Math.sin(now / 130 + drop.phase) * 0.22 * twinkle;
        const alpha = drop.level * drop.strength * Math.min(1, (still ? 0.6 : 0.8) + drop.flash * 0.4 + wave);
        pen.fillStyle = drop.lime ? '#8FCF6A' : '#F3FBE6';
        if (drop.radius > 1) {
          pen.globalAlpha = alpha * 0.25;
          pen.beginPath();
          pen.arc(drop.x, drop.y, drop.radius * 2.6, 0, Math.PI * 2);
          pen.fill();
        }
        pen.globalAlpha = alpha;
        pen.beginPath();
        pen.arc(drop.x, drop.y, drop.radius, 0, Math.PI * 2);
        pen.fill();
      }
      return settled;
    };

    /** At rest the light lies on the middle of the lettering. A sweep starts from its left end. */
    const rest = () => {
      const layout = measure();
      x.at = layout.left + (willSweep ? 0 : layout.width / 2);
      y.at = layout.top + layout.height / 2;
      x.speed = y.speed = 0;
      draw(layout);
      // Skips the fades: drops are simply on or off. Before the lamps are on they are all off.
      for (const drop of drops) {
        drop.level = (ready || still) && isLit(drop) ? 1 : 0;
        drop.flash = 0;
      }
      if (ready || still) drawDew(0, 0, false);
    };

    /** A critically damped spring: never overshoots, and the same at any frame rate */
    const ease = (axis: typeof x, target: number, stiffness: number, dt: number) => {
      const gap = axis.at - target;
      const push = (axis.speed + stiffness * gap) * dt;
      const decay = Math.exp(-stiffness * dt);
      axis.at = target + (gap + push) * decay;
      axis.speed = (axis.speed - stiffness * push) * decay;
      return Math.abs(axis.at - target) < 0.3 && Math.abs(axis.speed) < 3;
    };

    const tick = (now: number) => {
      frame = 0;
      const layout = measure();
      if (layout.box.bottom < 0 || layout.box.top > window.innerHeight) {
        sweepStart = 0;
        twinkle = 0;
        rest();
        return;
      }
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;

      let targetX = layout.left + layout.width / 2;
      let targetY = layout.top + layout.height / 2;
      const sweep = sweepStart ? (now - sweepStart) / SWEEP_MS : 1;
      if (cursor) {
        targetX = cursor.x - layout.box.left;
        targetY = cursor.y - layout.box.top;
      } else if (sweep < 1) {
        targetX = layout.left + layout.width * sweep;
      }
      const doneX = ease(x, targetX, cursor ? FOLLOW : RETURN, dt);
      const doneY = ease(y, targetY, cursor ? FOLLOW : RETURN, dt);
      const moving = !doneX || !doneY || sweep < 1;
      draw(layout);
      const dewSettled = drawDew(now, dt, moving);
      if (moving || !dewSettled) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!ready || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cursor = { x: e.clientX, y: e.clientY };
      start();
    };
    const onLeave = () => {
      cursor = null;
      start();
    };

    const layOut = () => {
      arrange();
      if (!frame) rest();
    };
    const resize = new ResizeObserver(layOut);
    resize.observe(footer);
    // Late fonts move the text without resizing the footer
    let gone = false;
    document.fonts.ready.then(() => {
      if (!gone) layOut();
    });

    let timer = 0;
    if (!still) {
      footer.addEventListener('pointermove', onMove, { passive: true });
      footer.addEventListener('pointerleave', onLeave);
      if (on) {
        timer = window.setTimeout(() => {
          ready = true;
          if (willSweep) sweepStart = performance.now();
          willSweep = false;
          start();
        }, SWITCH_ON_MS);
      }
    }

    return () => {
      gone = true;
      resize.disconnect();
      footer.removeEventListener('pointermove', onMove);
      footer.removeEventListener('pointerleave', onLeave);
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [footerRef, on]);

  return { lights, dew, litText };
}
