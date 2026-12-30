import { useEffect, useRef } from 'react';
import { Football } from './Pitch';

const BALL = 14;

/** Scroll progress: a ball rolls along the goal line under the navbar */
export function TouchlineProgress() {
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);
  const spinRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const draw = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track || !lineRef.current || !ballRef.current || !spinRef.current) return;
      const page = document.documentElement;
      const scrollable = page.scrollHeight - page.clientHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      const distance = progress * (track.clientWidth - BALL);
      // Rolling without slipping: angle in radians = distance / radius
      const angle = reduced.matches ? 0 : distance / (BALL / 2);

      lineRef.current.style.transform = `scaleX(${(distance + BALL / 2) / track.clientWidth})`;
      ballRef.current.style.transform = `translateX(${distance}px)`;
      spinRef.current.style.transform = `rotate(${angle}rad)`;
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    // Page height and width change with the route, images and window size
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={trackRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[79px] h-px bg-[#A9C79A]">
      <span ref={lineRef} className="absolute inset-x-0 -top-px h-[2px] origin-left bg-[#5B8F43]" />
      <span
        ref={ballRef}
        style={{ width: BALL, height: BALL }}
        className="absolute bottom-0 left-0 rounded-full"
      >
        <span ref={spinRef} className="block h-full w-full">
          <Football />
        </span>
      </span>
    </div>
  );
}
