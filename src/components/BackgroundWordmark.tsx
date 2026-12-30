import { useInView } from './useInView';

const VARIANTS = {
  /** Painted on the grass in white, like a pitch logo */
  grass: 'wordmark-grass',
  /** Stencil lettering, like a printed ticket */
  stencil: 'wordmark-stencil',
  /** Knitted scarf */
  scarf: 'wordmark-scarf',
  /** Chalk outline on the tactics board */
  chalk: 'wordmark-chalk',
  /** Dot-matrix scoreboard lights */
  dots: 'wordmark-dots',
  /** LED boards, moving slowly */
  led: 'wordmark-led',
  /** Tifo banner made of cloth panels */
  tifo: 'wordmark-tifo',
};

/**
 * Huge "HACK-O-VATION" behind a section. The section needs `relative isolate`
 * and a background that lets the lettering show.
 */
export function BackgroundWordmark({
  variant,
  className = 'items-center',
}: {
  variant: keyof typeof VARIANTS;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0, once: false });
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 flex select-none justify-center overflow-hidden ${className}`}
    >
      <span className={`wordmark ${VARIANTS[variant]} ${inView ? '' : 'wordmark-paused'}`}>
        HACK-O-
        <br />
        VATION
      </span>
    </div>
  );
}
