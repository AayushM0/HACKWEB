import { useEffect, useRef } from 'react';
import { TRACK_RECORD_2026 } from '../data/hackathonData';

const [PEOPLE, PROTOTYPES] = TRACK_RECORD_2026.metrics;
const SEATS = parseInt(PEOPLE.value, 10);
const BLOCKS = parseInt(PROTOTYPES.value, 10);

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => t * t * (3 - 2 * t);

/** Centre of each cell in a grid whose last row is centred, plus the cell size */
function grid(count: number, cols: number, width: number, height: number) {
  const rows = Math.ceil(count / cols);
  const cell = Math.min(width / cols, height / rows);
  const top = (height - rows * cell) / 2;
  const at = (i: number) => {
    const row = Math.floor(i / cols);
    const inRow = row === rows - 1 ? count - row * cols : cols;
    return [width / 2 + ((i % cols) - (inRow - 1) / 2) * cell, top + (row + 0.5) * cell];
  };
  return { cell, at };
}

/** `progress` 0 to 1: seats light up in the first half, then gather into prototypes */
function drawStand(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number) {
  const narrow = width < 640;
  const seats = grid(SEATS, narrow ? 14 : 25, width, height * 0.9);
  const blocks = grid(BLOCKS, narrow ? 8 : 13, width, height);
  const lit = Math.round(SEATS * clamp(progress / 0.45));
  const gather = clamp((progress - 0.52) / 0.38);
  const solid = clamp((gather - 0.75) / 0.25);

  ctx.clearRect(0, 0, width, height);
  if (solid < 1) {
    const size = seats.cell * 0.66;
    for (let i = 0; i < SEATS; i++) {
      const [seatX, seatY] = seats.at(i);
      const [blockX, blockY] = blocks.at(i % BLOCKS);
      const t = ease(clamp(gather * 1.5 - (i % BLOCKS) / BLOCKS / 2));
      // The stand curves up at both ends
      const bowl = ((seatX - width / 2) / (width / 2)) ** 2 * seats.cell;
      const x = seatX + (blockX - seatX) * t;
      const y = seatY + height * 0.1 - bowl + (blockY - seatY - height * 0.1 + bowl) * t;
      // 97 shares no factor with 250, so this scatters the order in which seats light up
      const on = (i * 97) % SEATS < lit;
      ctx.globalAlpha = (on ? 1 : 0.18) * (1 - solid);
      ctx.fillStyle = '#C7E9A5';
      ctx.beginPath();
      ctx.roundRect(x - size / 2, y - size / 2, size, size * 0.62, [size * 0.28, size * 0.28, 0, 0]);
      ctx.roundRect(x - size * 0.58, y + size * 0.22, size * 1.16, size * 0.26, size * 0.1);
      ctx.fill();
    }
  }
  if (solid > 0) {
    const size = blocks.cell * 0.76;
    ctx.globalAlpha = solid;
    for (let i = 0; i < BLOCKS; i++) {
      const [x, y] = blocks.at(i);
      ctx.fillStyle = '#8FCF6A';
      ctx.beginPath();
      ctx.roundRect(x - size / 2, y - size / 2, size, size, size * 0.14);
      ctx.fill();
      // A window bar, so each block reads as a piece of software
      ctx.fillStyle = '#1B3B1A';
      ctx.fillRect(x - size * 0.34, y - size * 0.28, size * 0.68, size * 0.09);
      ctx.fillRect(x - size * 0.34, y - size * 0.02, size * 0.42, size * 0.07);
      ctx.fillRect(x - size * 0.34, y + size * 0.16, size * 0.54, size * 0.07);
    }
  }
  ctx.globalAlpha = 1;
}

/** 250 seats light up as you scroll, then group into 61 prototypes. One canvas. */
export function SeatStand() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const resultRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    const result = resultRef.current;
    const ctx = canvas?.getContext('2d');
    if (!track || !canvas || !result || !ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const paint = () => {
      frame = 0;
      const box = track.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const stage = track.firstElementChild!.clientHeight;
      const progress = reduced ? 1 : clamp((window.innerHeight - stage - box.top) / (box.height - stage));
      const { clientWidth, clientHeight } = canvas;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const [w, h] = [Math.round(clientWidth * scale), Math.round(clientHeight * scale)];
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawStand(ctx, clientWidth, clientHeight, progress);
      result.style.opacity = String(clamp((progress - 0.75) / 0.15));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      resize.disconnect();
    };
  }, []);

  return (
    <div ref={trackRef} className="motion-safe:h-[280svh]">
      <div className="sticky top-20 mx-auto flex h-[calc(100svh-5rem)] max-h-[760px] max-w-6xl flex-col px-6 py-8 lg:px-8">
        <h2 className="sr-only">Participants and prototypes</h2>
        <canvas ref={canvasRef} aria-hidden="true" className="min-h-0 w-full flex-1" />
        <div className="mt-6 grid grid-cols-2 gap-6 text-[#F3FBE6]">
          <p>
            <span className="font-display block text-4xl font-semibold sm:text-6xl">{PEOPLE.value}</span>
            <span className="text-[#C7E9A5]">{PEOPLE.label}</span>
          </p>
          <p ref={resultRef} className="text-right">
            <span className="font-display block text-4xl font-semibold sm:text-6xl">{PROTOTYPES.value}</span>
            <span className="text-[#C7E9A5]">
              {PROTOTYPES.label} {PROTOTYPES.sublabel}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
