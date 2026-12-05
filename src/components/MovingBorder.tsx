import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

interface MovingBorderLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  borderClassName?: string;
  innerClassName?: string;
}

export function MovingBorderLink({
  children,
  className = '',
  borderClassName = 'bg-[conic-gradient(from_0deg,transparent_65%,#8FCF6A_84%,#F3FBE6_94%,transparent_100%)]',
  innerClassName = 'bg-[#F3FBE6] text-[#1B3B1A] hover:bg-[#C7E9A5]',
  ...props
}: MovingBorderLinkProps) {
  return (
    <a
      {...props}
      className={`group relative inline-flex overflow-hidden rounded-lg p-[1.5px] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FCF6A] ${className}`}
    >
      <span
        className={`moving-border-beam pointer-events-none absolute inset-[-120%] ${borderClassName}`}
        aria-hidden="true"
      />
      <span
        className={`relative z-10 inline-flex items-center justify-center rounded-[calc(0.5rem-1.5px)] px-4 py-2 text-xs font-semibold transition-colors duration-200 ${innerClassName}`}
      >
        {children}
      </span>
    </a>
  );
}

interface MovingBorderButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  borderClassName?: string;
  innerClassName?: string;
}

export function MovingBorderButton({
  children,
  className = '',
  borderClassName = 'bg-[conic-gradient(from_0deg,transparent_65%,#8FCF6A_84%,#F3FBE6_94%,transparent_100%)]',
  innerClassName = 'bg-[#1B3B1A] text-[#F3FBE6] hover:bg-[#2E5D2C]',
  ...props
}: MovingBorderButtonProps) {
  return (
    <button
      {...props}
      className={`group relative inline-flex overflow-hidden rounded-md p-[2px] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A] ${className}`}
    >
      <span
        className={`moving-border-beam pointer-events-none absolute inset-[-120%] ${borderClassName}`}
        aria-hidden="true"
      />
      <span
        className={`relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-[calc(0.375rem-2px)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${innerClassName}`}
      >
        {children}
      </span>
    </button>
  );
}
