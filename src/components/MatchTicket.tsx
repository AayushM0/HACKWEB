import { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { EVENT_INFO } from '../data/hackathonData';

export interface TicketInfo {
  teamName: string;
  college: string;
  track: string;
  size: number;
  /** Only set once the server has confirmed the registration */
  entryNo: string | null;
}

const W = 640;
const H = 800;
const PAD = 44;
const TEAR = 622;
const PIXELS = 2;

const SERIF = '"Source Serif 4", Georgia, serif';
const SANS = '"Plus Jakarta Sans", sans-serif';
const MONO = '"JetBrains Mono", monospace';

/** Draws text at the largest size that fits in two lines, and shortens it if even the smallest does not */
function fitText(ctx: CanvasRenderingContext2D, text: string, y: number, max: number, min: number, weight: number) {
  const width = W - PAD * 2;
  let lines: string[] = [];
  let size = max;
  for (; size >= min; size -= 2) {
    ctx.font = `${weight} ${size}px ${SERIF}`;
    lines = [''];
    for (const word of text.split(' ')) {
      const joined = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word;
      if (ctx.measureText(joined).width <= width || !lines[lines.length - 1]) lines[lines.length - 1] = joined;
      else lines.push(word);
    }
    if (lines.length <= 2 && lines.every((line) => ctx.measureText(line).width <= width)) break;
  }
  size = Math.max(size, min);
  lines.slice(0, 2).forEach((line, i) => {
    let shown = lines.length > 2 && i === 1 ? `${line}…` : line;
    while (ctx.measureText(shown).width > width) shown = `${shown.replace(/…$/, '').slice(0, -1)}…`;
    ctx.fillText(shown, PAD, y + i * size * 1.1);
  });
}

/** `stamp` runs from 0 (not stamped) to 1 (pressed onto the paper) */
function drawTicket(ctx: CanvasRenderingContext2D, info: TicketInfo, stamp: number) {
  ctx.setTransform(PIXELS, 0, 0, PIXELS, 0, 0);
  ctx.clearRect(0, 0, W, H);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  // Paper, with a notch on each side at the tear line
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(18, 1);
  ctx.arcTo(W - 1, 1, W - 1, H - 1, 18);
  ctx.lineTo(W - 1, TEAR - 18);
  ctx.arc(W - 1, TEAR, 18, -Math.PI / 2, Math.PI / 2, true);
  ctx.arcTo(W - 1, H - 1, 1, H - 1, 18);
  ctx.arcTo(1, H - 1, 1, 1, 18);
  ctx.lineTo(1, TEAR + 18);
  ctx.arc(1, TEAR, 18, Math.PI / 2, -Math.PI / 2, true);
  ctx.arcTo(1, 1, W - 1, 1, 18);
  ctx.closePath();
  ctx.fillStyle = '#FBFDF8';
  ctx.fill();
  ctx.clip();

  // Grass header
  ctx.fillStyle = '#1B3B1A';
  ctx.fillRect(0, 0, W, 166);
  ctx.fillStyle = 'rgba(46, 93, 44, 0.6)';
  for (let x = 0; x < W; x += 128) ctx.fillRect(x, 0, 64, 166);
  ctx.fillStyle = '#C7E9A5';
  ctx.font = `500 19px ${MONO}`;
  ctx.fillText('MATCH TICKET · TEAM ENTRY', PAD, 54);
  ctx.fillStyle = '#F3FBE6';
  ctx.font = `800 51px ${SANS}`;
  ctx.fillText('Hack-O-Vation', PAD, 122);
  const nameWidth = ctx.measureText('Hack-O-Vation ').width;
  ctx.fillStyle = '#8FCF6A';
  ctx.font = `italic 400 51px ${SERIF}`;
  ctx.fillText(EVENT_INFO.year, PAD + nameWidth, 122);

  const label = (text: string, x: number, y: number) => {
    ctx.fillStyle = '#2E5D2C';
    ctx.font = `500 19px ${MONO}`;
    ctx.fillText(text, x, y);
  };
  const value = (text: string, x: number, y: number) => {
    ctx.fillStyle = '#1B3B1A';
    ctx.font = `700 25px ${SANS}`;
    ctx.fillText(text, x, y);
  };
  const ink = (typed: string) => (typed ? '#1B3B1A' : '#5F735E');

  label('TEAM', PAD, 212);
  ctx.fillStyle = ink(info.teamName);
  fitText(ctx, info.teamName || 'Your team name', 260, 48, 28, 600);
  label('COLLEGE', PAD, 354);
  ctx.fillStyle = ink(info.college);
  fitText(ctx, info.college || 'Your college', 387, 29, 22, 500);

  ctx.fillStyle = 'rgba(27, 59, 26, 0.2)';
  ctx.fillRect(PAD, 440, W - PAD * 2, 1.5);
  label('TRACK', PAD, 476);
  value(info.track, PAD, 508);
  label('TEAM SIZE', 330, 476);
  value(`${info.size} members`, 330, 508);
  label('WHEN', PAD, 552);
  label('WHERE', 330, 552);
  ctx.fillStyle = '#1B3B1A';
  ctx.font = `600 20px ${SANS}`;
  ctx.fillText(EVENT_INFO.proposedDates, PAD, 580);
  ctx.fillText(EVENT_INFO.location, 330, 580, W - 330 - PAD);

  ctx.strokeStyle = 'rgba(27, 59, 26, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([3, 9]);
  ctx.beginPath();
  ctx.moveTo(30, TEAR);
  ctx.lineTo(W - 30, TEAR);
  ctx.stroke();
  ctx.setLineDash([]);

  label('ENTRY NUMBER', PAD, 676);
  ctx.fillStyle = ink(info.entryNo ?? '');
  ctx.font = info.entryNo ? `500 56px ${MONO}` : `500 26px ${SANS}`;
  ctx.fillText(info.entryNo ?? 'Given once you are registered', PAD, info.entryNo ? 744 : 724);
  ctx.restore();

  if (stamp > 0) {
    ctx.save();
    ctx.translate(494, 712);
    ctx.rotate(-0.2);
    ctx.scale(1.7 - 0.93 * stamp, 1.7 - 0.93 * stamp);
    ctx.globalAlpha = stamp * 0.88;
    ctx.fillStyle = 'rgba(251, 253, 248, 0.9)';
    ctx.strokeStyle = '#2E5D2C';
    ctx.beginPath();
    ctx.roundRect(-128, -36, 256, 72, 8);
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-119, -27, 238, 54);
    ctx.fillStyle = '#2E5D2C';
    ctx.font = `800 35px ${SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText('REGISTERED', 0, 13);
    ctx.restore();
  }
}

/** The team's ticket. The same drawing is shown on the page and saved as the PNG. */
export function MatchTicket({ teamName, college, track, size, entryNo }: TicketInfo) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const info = { teamName, college, track, size, entryNo };
    const animate = entryNo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stamp = entryNo && !animate ? 1 : 0;
    let frame = 0;
    let start = 0;
    let current = true;

    drawTicket(ctx, info, stamp);
    // Canvas text does not wait for web fonts by itself
    Promise.all(
      [`600 48px ${SERIF}`, `italic 400 48px ${SERIF}`, `800 48px ${SANS}`, `500 48px ${MONO}`].map((font) => document.fonts.load(font))
    ).then(
      () => current && drawTicket(ctx, info, stamp),
      () => {}
    );

    if (animate) {
      const step = (now: number) => {
        start ||= now;
        stamp = Math.min(1, (now - start) / 260) ** 2;
        drawTicket(ctx, info, stamp);
        if (stamp < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }
    return () => {
      current = false;
      cancelAnimationFrame(frame);
    };
  }, [teamName, college, track, size, entryNo]);

  const download = () => {
    const canvas = document.createElement('canvas');
    canvas.width = W * PIXELS;
    canvas.height = H * PIXELS;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setFailed(true);
      return;
    }
    drawTicket(ctx, { teamName, college, track, size, entryNo }, 1);
    canvas.toBlob((blob) => {
      setFailed(!blob);
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `hack-o-vation-ticket-${entryNo}.png`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  };

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={W * PIXELS}
        height={H * PIXELS}
        role="img"
        aria-label={`Match ticket. Team: ${teamName || 'not entered yet'}. College: ${college || 'not entered yet'}. ${track}, ${size} members. ${entryNo ? `Registered, entry number ${entryNo}.` : 'Not registered yet.'}`}
        className="block h-auto w-full drop-shadow-[0_10px_22px_rgba(27,59,26,0.22)]"
      />
      {entryNo && (
        <button
          type="button"
          onClick={download}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B1A] px-6 py-3 text-sm font-bold text-[#F3FBE6] transition-colors duration-200 hover:bg-[#2E5D2C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B1A]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download ticket (PNG)
        </button>
      )}
      {failed && (
        <p role="alert" className="mt-3 text-sm font-semibold text-[#A32116]">
          The ticket image couldn&apos;t be made. Copy your entry number or take a screenshot instead.
        </p>
      )}
    </div>
  );
}
