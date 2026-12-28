import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MovingBorderLink } from './MovingBorder';
import { UiverseRegisterLink } from './UiverseRegisterButton';

export type RoutePath = '/' | '/about' | '/track-record' | '/sponsors' | '/sponsor-us' | '/register' | '/contact';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Hack-O-Vation 1.0', path: '/track-record' },
  { label: 'Sponsors', path: '/sponsors' },
  { label: 'Contact', path: '/contact' },
];

export function GfgLogoMark({ className = 'h-5 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Official GeeksforGeeks opposing double-G mark */}
      <path
        d="M36.5 22C36.5 14.5442 30.4558 8.5 23 8.5C15.5442 8.5 9.5 14.5442 9.5 22C9.5 29.4558 15.5442 35.5 23 35.5C28.85 35.5 33.83 31.78 35.71 26.58H24.5V21.5H39.8"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M43.5 22C43.5 14.5442 49.5442 8.5 57 8.5C64.4558 8.5 70.5 14.5442 70.5 22C70.5 29.4558 64.4558 35.5 57 35.5C51.15 35.5 46.17 31.78 44.29 26.58H55.5V21.5H40.2"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="site-header sticky top-0 z-50 w-full bg-[#F7F5EE]/90 px-4 py-2.5 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative flex h-14 items-center justify-between gap-4 rounded-xl border border-[#C7E9A5]/20 bg-[#1B3B1A] px-4 shadow-lg shadow-[#1B3B1A]/15">
          {/* Left: GFG Brand Mark + Title */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FCF6A]"
          >
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#C7E9A5]/30 bg-white transition-[scale,background-color,border-color] duration-250 group-hover:scale-105 group-hover:border-[#8FCF6A] group-hover:bg-[#2E5D2C] group-focus-visible:border-[#8FCF6A] group-focus-visible:bg-[#2E5D2C] motion-reduce:group-hover:scale-100">
              <img
                src="/gfg-logo.png"
                alt="GeeksforGeeks"
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-250 group-hover:opacity-0 group-focus-visible:opacity-0"
              />
              <img
                src="/gfg-mark-white.png"
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-250 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
            </span>
            <span className="font-sans text-sm font-bold tracking-tight text-[#F3FBE6] sm:text-base">
              Hack-O-Vation
            </span>
          </a>

          {/* Center: Clean Navigation Links */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-glow relative py-1 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A] ${
                    isActive
                      ? 'font-semibold text-[#F3FBE6]'
                      : 'font-medium text-[#C7E9A5]/80'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-[#8FCF6A] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: MovingBorder Sponsor Us + Uiverse Register CTA */}
          <div className="flex items-center gap-3">
            <MovingBorderLink
              href="/sponsor-us"
              onClick={(e) => handleLinkClick(e, '/sponsor-us')}
              aria-current={currentPath === '/sponsor-us' ? 'page' : undefined}
              borderClassName="bg-[conic-gradient(from_0deg,transparent_60%,#8FCF6A_82%,#F3FBE6_94%,transparent_100%)]"
              innerClassName="bg-[#2E5D2C] text-[#F3FBE6] hover:bg-[#C7E9A5] hover:text-[#1B3B1A]"
              className="hidden sm:inline-flex"
            >
              Sponsor Us
            </MovingBorderLink>

            <UiverseRegisterLink
              href="/register"
              onClick={(e) => handleLinkClick(e, '/register')}
              aria-current={currentPath === '/register' ? 'page' : undefined}
              className="hidden sm:inline-flex"
            >
              Register
            </UiverseRegisterLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C7E9A5]/20 bg-[#2E5D2C]/50 text-[#F3FBE6] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FCF6A]"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="mt-2 rounded-xl border border-[#C7E9A5]/20 bg-[#1B3B1A] p-3 shadow-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-[#2E5D2C] font-semibold text-[#F3FBE6]'
                          : 'font-medium text-[#C7E9A5]/85 hover:bg-[#2E5D2C]/50 hover:text-[#F3FBE6]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8FCF6A]" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
              <li className="mt-2 border-t border-[#C7E9A5]/15 pt-2">
                <a
                  href="/register"
                  onClick={(e) => handleLinkClick(e, '/register')}
                  className="flex items-center justify-center rounded-lg bg-[#F3FBE6] px-4 py-2.5 text-sm font-semibold text-[#1B3B1A]"
                >
                  Register Now
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
