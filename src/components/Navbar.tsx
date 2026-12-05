import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export type RoutePath = '/' | '/about' | '/track-record' | '/sponsors' | '/contact';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Track Record', path: '/track-record' },
  { label: 'Sponsors', path: '/sponsors' },
  { label: 'Contact', path: '/contact' },
];

export function GfgLogoMark({ className = 'h-6 w-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left G loop */}
      <path
        d="M27.5 16H17.5V20H24.2C23.1 22.8 20.4 24.6 17.2 24.6C12.7 24.6 9.2 21.0 9.2 16C9.2 11.0 12.7 7.4 17.2 7.4C20.0 7.4 22.3 8.7 23.6 10.8L27.2 8.4C25.1 5.2 21.5 3.4 17.2 3.4C10.3 3.4 5.0 8.9 5.0 16C5.0 23.1 10.3 28.6 17.2 28.6C23.9 28.6 28.6 23.6 28.6 16.8C28.6 16.5 28.6 16.2 28.5 16H27.5Z"
        fill="currentColor"
      />
      {/* Right G loop */}
      <path
        d="M59.0 16H49.0V20H55.7C54.6 22.8 51.9 24.6 48.7 24.6C44.2 24.6 40.7 21.0 40.7 16C40.7 11.0 44.2 7.4 48.7 7.4C51.5 7.4 53.8 8.7 55.1 10.8L58.7 8.4C56.6 5.2 53.0 3.4 48.7 3.4C41.8 3.4 36.5 8.9 36.5 16C36.5 23.1 41.8 28.6 48.7 28.6C55.4 28.6 60.1 23.6 60.1 16.8C60.1 16.5 60.1 16.2 60.0 16H59.0Z"
        fill="currentColor"
      />
      {/* Center bridge */}
      <rect x="27" y="14" width="10" height="4" rx="1" fill="currentColor" />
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
    <header className="site-header sticky top-0 z-50 w-full border-b border-[#1B3B1A]/15 bg-[#F7F5EE]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B1A]"
        >
          <span className="flex h-9 items-center justify-center rounded-sm border border-[#1B3B1A]/15 bg-[#F3FBE6] px-2 text-[#2F8D46] transition-colors duration-200 group-hover:bg-[#1B3B1A] group-hover:text-[#8FCF6A]">
            <GfgLogoMark className="h-5 w-8" />
          </span>
          <div className="leading-tight">
            <span className="block font-sans text-sm font-bold tracking-tight text-[#1B3B1A] sm:text-base">
              GFG Campus Body
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-[#4B644A]">
              IIIT Kota · Hack-O-Vation 2027
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B1A] ${
                  isActive
                    ? 'font-semibold text-[#1B3B1A]'
                    : 'font-medium text-[#4B644A] hover:text-[#1B3B1A]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-1 h-[2px] origin-left bg-[#1B3B1A] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/sponsors"
            onClick={(e) => handleLinkClick(e, '/sponsors')}
            className="group hidden items-center gap-1.5 rounded-sm bg-[#1B3B1A] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F3FBE6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2E5D2C] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A] sm:inline-flex"
          >
            <span>Sponsor Us</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#1B3B1A]/20 bg-[#ECE8DC] text-[#1B3B1A] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[#1B3B1A]/15 bg-[#F7F5EE] px-6 py-4 md:hidden"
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
                    className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-base transition-colors ${
                      isActive
                        ? 'bg-[#ECE8DC] font-semibold text-[#1B3B1A]'
                        : 'font-medium text-[#4B644A] hover:bg-[#ECE8DC]/60 hover:text-[#1B3B1A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#1B3B1A]" aria-hidden="true" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
