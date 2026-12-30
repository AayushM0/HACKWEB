// Each page's own football treatment is added here with that page
const VARIANTS = {
  /** Painted on the grass in white, like a pitch logo */
  grass: 'wordmark-grass',
  /** Stencil lettering, like a printed ticket */
  stencil: 'wordmark-stencil',
  /** Knitted scarf */
  scarf: 'wordmark-scarf',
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
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 flex select-none justify-center overflow-hidden ${className}`}
    >
      <span className={`wordmark ${VARIANTS[variant]}`}>
        HACK-O-
        <br />
        VATION
      </span>
    </div>
  );
}
