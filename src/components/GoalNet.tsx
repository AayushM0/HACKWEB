import { useEffect, useRef, type ReactNode } from 'react';

/** Diamond size in pixels. Each row is half a diamond tall. */
const CELL = 14;
const ROW = 7;
const SAG = 5;
const SIDE_NET_MAX = 190;
const RIPPLE_MS = 600;

interface Bulge {
  x: number;
  y: number;
  rx: number;
  ry: number;
  amount: number;
  speed: number;
}

interface Ripple {
  x: number;
  y: number;
  age: number;
  reach: number;
}

/** One zigzag per row; neighbouring rows meet at their tips and form the diamonds */
function netPath(width: number, height: number, bulges: Iterable<Bulge>, ripple: Ripple | null): string {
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

const POST = 'absolute top-0 bottom-0 w-(--bar) bg-[linear-gradient(90deg,#C9D6C2,#FFF_35%,#FFF_60%,#B4C5AB)] shadow-[0_0_0_1px_rgba(46,93,44,0.6)]';
const FOOT = 'absolute h-[5px] w-6 bg-[radial-gradient(closest-side,rgba(18,42,18,0.55),transparent)]';

interface GoalNetProps {
  /** Phone menu open: the goal reaches down behind it */
  open: boolean;
  /** The phone menu */
  children: ReactNode;
}

/**
 * The navbar's goal: frame, net and side netting. It listens on its parent, so any
 * link in there presses into the net on hover or focus and ripples it on click.
 */
export function GoalNet({ open, children }: GoalNetProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const netRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const net = netRef.current;
    const path = pathRef.current;
    const goal = layer?.parentElement;
    if (!layer || !net || !path || !goal) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const canHover = window.matchMedia('(hover: hover)');
    const bulges = new Map<Element, Bulge>();
    let hovered: Element | null = null;
    let focused: Element | null = null;
    let ripple: Ripple | null = null;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const draw = () => path.setAttribute('d', netPath(width, height, bulges.values(), ripple));

    const step = (now: number) => {
      // Capped, so the ripple picks up where it was after a page transition holds a frame
      const ms = Math.min(50, now - last);
      last = now;
      let moving = false;

      for (const [link, b] of bulges) {
        const target = link === hovered || link === focused ? 0.6 : 0;
        b.speed += ((target - b.amount) * 190 - b.speed * 17) * (ms / 1000);
        b.amount += b.speed * (ms / 1000);
        if (Math.abs(target - b.amount) > 0.002 || Math.abs(b.speed) > 0.02) moving = true;
        else if (target === 0) bulges.delete(link);
        else b.amount = target;
      }
      if (ripple) {
        ripple.age += ms;
        if (ripple.age >= RIPPLE_MS) ripple = null;
        else moving = true;
      }

      draw();
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const centreOf = (link: Element) => {
      const a = link.getBoundingClientRect();
      const n = net.getBoundingClientRect();
      return { x: a.left - n.left + a.width / 2, y: a.top - n.top + a.height / 2, w: a.width };
    };
    const press = (link: Element | null) => {
      if (link && !reduced.matches && !bulges.has(link)) {
        const { x, y, w } = centreOf(link);
        bulges.set(link, { x, y, rx: w / 2 + 6, ry: 26, amount: 0, speed: 0 });
      }
      if (bulges.size) wake();
    };
    const linkAt = (e: Event) => (e.target as Element).closest('a');

    const onOver = (e: PointerEvent) => {
      const link = canHover.matches && e.pointerType !== 'touch' ? linkAt(e) : null;
      if (link === hovered) return;
      hovered = link;
      press(link);
    };
    const onLeave = () => {
      hovered = null;
      press(null);
    };
    const onFocus = (e: FocusEvent) => {
      const link = linkAt(e);
      focused = link?.matches(':focus-visible') ? link : null;
      press(focused);
    };
    const onBlur = () => {
      focused = null;
      press(null);
    };
    const onClick = (e: MouseEvent) => {
      const link = linkAt(e);
      if (!link || reduced.matches) return;
      const { x, y } = centreOf(link);
      ripple = { x, y, age: 0, reach: Math.max(x, width - x) };
      wake();
    };

    const observer = new ResizeObserver(() => {
      width = net.clientWidth;
      height = net.clientHeight;
      draw();

      // Side netting fills the free space beside the goal, short of the screen edge
      const free = goal.getBoundingClientRect().left - 10;
      const side = free < 16 ? 0 : Math.min(SIDE_NET_MAX, free);
      const drop = goal.clientHeight;
      const lines = side ? `${netPath(side, drop, [], null)}M0 0L${side} ${drop}` : '';
      for (const svg of layer.querySelectorAll<SVGSVGElement>('.side-net')) {
        svg.style.width = `${side}px`;
        svg.firstElementChild?.setAttribute('d', lines);
      }
    });
    observer.observe(layer);
    // The free space can change while the goal itself keeps its width
    observer.observe(document.documentElement);

    goal.addEventListener('pointerover', onOver);
    goal.addEventListener('pointerleave', onLeave);
    goal.addEventListener('focusin', onFocus);
    goal.addEventListener('focusout', onBlur);
    goal.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      goal.removeEventListener('pointerover', onOver);
      goal.removeEventListener('pointerleave', onLeave);
      goal.removeEventListener('focusin', onFocus);
      goal.removeEventListener('focusout', onBlur);
      goal.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className={`absolute inset-x-0 top-0 -z-10 pt-[74px] transition-[clip-path] duration-250 ease-out motion-reduce:transition-none ${
        open ? '[clip-path:inset(-8px_-200px_-24px)]' : '[clip-path:inset(-8px_-200px_calc(100%-74px))]'
      }`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {['right-full -scale-x-100', 'left-full'].map((side) => (
          <svg
            key={side}
            fill="none"
            stroke="#2E5D2C"
            strokeOpacity="0.25"
            className={`side-net absolute top-0 h-[74px] [clip-path:polygon(0_0,100%_100%,0_100%)] [mask-image:linear-gradient(90deg,#000_25%,transparent_96%)] ${side}`}
          >
            <path />
          </svg>
        ))}

        <div className="absolute inset-0 border-b border-[#A9C79A] bg-[linear-gradient(#122A12,#1B3B1A_60px)] shadow-[0_10px_24px_-8px_rgba(18,42,18,0.45)]" />
        <svg
          ref={netRef}
          fill="none"
          stroke="#F3FBE6"
          strokeOpacity="0.14"
          className="absolute top-(--bar) left-(--bar) h-[calc(100%-var(--bar))] w-[calc(100%-2*var(--bar))]"
        >
          <path ref={pathRef} />
        </svg>

        <span className={`${FOOT} ${open ? 'bottom-0' : 'top-[69px]'} -left-[9px]`} />
        <span className={`${FOOT} ${open ? 'bottom-0' : 'top-[69px]'} -right-[9px]`} />
        <span className={`${POST} left-0`} />
        <span className={`${POST} right-0`} />
        {/* Crossbar, over the tops of both posts */}
        <span className="absolute inset-x-0 top-0 h-(--bar) rounded-t-[3px] bg-[linear-gradient(#DCE6D6,#FFF_35%,#FFF_60%,#B4C5AB)] shadow-[0_0_0_1px_rgba(46,93,44,0.6),0_3px_4px_rgba(0,0,0,0.35)]" />
      </div>
      {children}
    </div>
  );
}
