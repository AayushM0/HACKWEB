/*
 * From Uiverse.io by elijahgummer - https://uiverse.io/elijahgummer/hard-turkey-58
 * MIT License, Copyright (c) Farrel Putra - https://x.com/farrelput/status/1772222462329287156
 */
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

function ArrowIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      height={size}
      width={size}
      className="uiverse-register-icon"
      aria-hidden="true"
    >
      <defs>
        <linearGradient y2="100%" x2="100%" y1="0%" x1="0%" id="uiverseForestArrowGrad">
          <stop style={{ stopColor: '#F3FBE6', stopOpacity: 1 }} offset="0%" />
          <stop style={{ stopColor: '#8FCF6A', stopOpacity: 1 }} offset="100%" />
        </linearGradient>
      </defs>
      <path
        fill="url(#uiverseForestArrowGrad)"
        d="M4 15a1 1 0 0 0 1 1h19.586l-4.292 4.292a1 1 0 0 0 1.414 1.414l6-6a.99.99 0 0 0 .292-.702V15c0-.13-.026-.26-.078-.382a.99.99 0 0 0-.216-.324l-6-6a1 1 0 0 0-1.414 1.414L24.586 14H5a1 1 0 0 0-1 1z"
      />
    </svg>
  );
}

interface UiverseRegisterLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

export function UiverseRegisterLink({
  children,
  className = '',
  ...props
}: UiverseRegisterLinkProps) {
  return (
    <a {...props} className={`uiverse-register-btn uiverse-register-btn--sm ${className}`}>
      <span>{children}</span>
      <span className="uiverse-register-inner uiverse-register-inner--sm">
        <ArrowIcon size={18} />
      </span>
    </a>
  );
}

interface UiverseRegisterButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function UiverseRegisterButton({
  children,
  className = '',
  ...props
}: UiverseRegisterButtonProps) {
  return (
    <button {...props} className={`uiverse-register-btn ${className}`}>
      <span>{children}</span>
      <span className="uiverse-register-inner">
        <ArrowIcon size={26} />
      </span>
    </button>
  );
}
