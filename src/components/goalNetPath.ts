/** Diamond size in pixels. Each row is half a diamond tall. */
const CELL = 14;
const ROW = 7;
const SAG = 5;
export const RIPPLE_MS = 600;

export interface Bulge {
  x: number;
  y: number;
  rx: number;
  ry: number;
  amount: number;
  speed: number;
}

export interface Ripple {
  x: number;
  y: number;
  age: number;
  reach: number;
}

/** One zigzag per row; neighbouring rows meet at their tips and form the diamonds */
export function netPath(width: number, height: number, bulges: Iterable<Bulge>, ripple: Ripple | null): string {
  const cols = Math.max(1, Math.round(width / CELL));
  const halfCell = width / cols / 2;
  const pushes = [...bulges];
  const progress = ripple ? ripple.age / RIPPLE_MS : 0;
  let d = '';

  for (let row = 0; row * ROW < height + ROW; row++) {
    for (let i = 0; i <= cols * 2; i++) {
      const restX = i * halfCell;
      let y = (row + ((i + row) % 2)) * ROW;
      // Tied to the crossbar at the top, hanging lower between the posts
      const t = restX / width;
      y += SAG * 4 * t * (1 - t) * Math.min(1, y / 40);
      let x = restX;

      // A ball pressing in spreads the net away from its centre
      for (const b of pushes) {
        const dx = restX - b.x;
        const dy = y - b.y;
        const push = b.amount * Math.exp(-((dx / b.rx) ** 2) - (dy / b.ry) ** 2);
        x += dx * push;
        y += dy * push;
      }

      if (ripple) {
        const dx = restX - ripple.x;
        const dy = y - ripple.y;
        const distance = Math.hypot(dx, dy) || 1;
        const behindFront = (distance - progress * ripple.reach) / 42;
        const push = 10 * (1 - progress) * Math.exp(-behindFront * behindFront);
        x += (dx / distance) * push;
        y += (dy / distance) * push;
      }

      d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  return d;
}
