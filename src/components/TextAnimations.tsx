import { useEffect, useRef, useState, type ReactNode } from 'react';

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
