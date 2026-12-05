import { useCallback, useRef, useState, type ReactNode } from 'react';

interface CardHoverGridProps {
  children: ReactNode;
  className?: string;
}

export function CardHoverGrid({ children, className = '' }: CardHoverGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [highlight, setHighlight] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    visible: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, visible: false });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;

    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-hover-card="true"]');
    if (!target || !grid.contains(target)) return;

    setHighlight({
      left: target.offsetLeft,
      top: target.offsetTop,
      width: target.offsetWidth,
      height: target.offsetHeight,
      visible: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHighlight((prev) => ({ ...prev, visible: false }));
  }, []);

  return (
    <div
      ref={gridRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative grid ${className}`}
    >
      {/* Gliding Aceternity-style hoverBackground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0 rounded-3xl bg-[#C7E9A5]/55 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          left: highlight.left,
          top: highlight.top,
          width: highlight.width,
          height: highlight.height,
          opacity: highlight.visible ? 1 : 0,
          transform: highlight.visible ? 'scale(1)' : 'scale(0.96)',
        }}
      />
      {children}
    </div>
  );
}
