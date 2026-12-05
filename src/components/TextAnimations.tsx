import { useEffect, useRef, useState, type ReactNode } from 'react';

interface FlipWordsProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

export function FlipWords({ words, intervalMs = 2600, className = '' }: FlipWordsProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || words.length <= 1) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [words.length, intervalMs]);

  return (
    <span className={`relative inline-flex align-baseline ${className}`}>
      <span key={words[index]} className="flip-word-enter inline-block">
        {words[index]}
      </span>
    </span>
  );
}

interface ContainerTextFlipProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

export function ContainerTextFlip({
  words,
  intervalMs = 2800,
  className = '',
}: ContainerTextFlipProps) {
  const [index, setIndex] = useState(0);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (measureRef.current) {
      setWidth(measureRef.current.offsetWidth + 24);
    }
  }, [index, words]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || words.length <= 1) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [words.length, intervalMs]);

  return (
    <span
      style={width ? { width: `${width}px` } : undefined}
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-lg border border-[#8FCF6A]/30 bg-[#2E5D2C]/55 px-3 py-1 font-mono text-xs font-semibold text-[#F3FBE6] shadow-inner transition-[width] duration-400 ease-out ${className}`}
    >
      <span
        ref={measureRef}
        key={words[index]}
        className="container-flip-enter whitespace-nowrap"
      >
        {words[index]}
      </span>
    </span>
  );
}

interface BlurFadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'h1' | 'h2' | 'p';
}

export function BlurFadeIn({
  children,
  delay = 0,
  className = '',
  as: Component = 'div',
}: BlurFadeInProps) {
  const ref = useRef<HTMLDivElement & HTMLHeadingElement & HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`blur-fade-in ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </Component>
  );
}
