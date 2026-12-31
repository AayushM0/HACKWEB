import type { ComponentProps, CSSProperties, SyntheticEvent } from 'react';
import { EVENT_INFO } from '../data/hackathonData';
import { gmailLink } from './gmailLink';
import type { RoutePath } from './Navbar';
import { Football, PitchLines, PitchSurface } from './Pitch';
import { useFloodlights } from './useFloodlights';
import { useInView } from './useInView';

interface FooterProps {
  onNavigate: (path: RoutePath, section?: string) => void;
}

const BALL = 9;

/** Tells the chalk-line ball how far to roll, and how much to turn on the way */
const measureRoll = (e: SyntheticEvent<HTMLAnchorElement>) => {
  const link = e.currentTarget;
  const run = link.offsetWidth - BALL;
  link.style.setProperty('--run', `${run}px`);
  link.style.setProperty('--turn', `${(run / (Math.PI * BALL)) * 360}deg`);
};

/** A link in the footer columns. Hover or focus draws a chalk line under it, with a ball rolling along. */
function FooterLink({ children, ...link }: ComponentProps<'a'>) {
  return (
    <a
      {...link}
      onPointerEnter={measureRoll}
      onFocus={measureRoll}
      className="footer-link relative inline-block rounded-sm transition-colors duration-200 hover:text-[#F3FBE6] focus-visible:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#8FCF6A]"
    >
      {children}
      <span className="chalk" aria-hidden="true">
        <span className="chalk-line" />
        <span className="chalk-ball">
          <Football className="chalk-spin" />
        </span>
      </span>
    </a>
  );
}

/** A bank of lamps and its faint glow. Both fade up through the .lamp class. */
function Floodlight({ side }: { side: 'left' | 'right' }) {
  const delay = side === 'left' ? 0 : 260;
  return (
    <div
      className={`pointer-events-none absolute inset-y-0 w-[62%] ${side === 'left' ? 'left-0' : 'right-0 -scale-x-100'}`}
      aria-hidden="true"
    >
      <div
        className="lamp absolute inset-0"
        style={{
          '--lamp-delay': `${delay}ms`,
          background:
            'radial-gradient(120% 95% at 7% 0%, rgba(243, 251, 230, 0.05), rgba(199, 233, 165, 0.02) 42%, transparent 70%)',
        } as CSSProperties}
      />
      <svg viewBox="0 0 96 40" className="absolute left-5 top-0 w-20 sm:w-24 lg:left-10">
        <path d="M48 0V8" stroke="#C7E9A5" strokeOpacity="0.5" strokeWidth="4" />
        <rect x="4" y="7" width="88" height="30" rx="4" fill="#0B1C0B" stroke="#C7E9A5" strokeOpacity="0.35" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <circle
            key={i}
            className="lamp"
            style={{ '--lamp-delay': `${delay + (i % 5) * 70}ms` } as CSSProperties}
            cx={16 + (i % 5) * 16}
            cy={i < 5 ? 16 : 29}
            r={5}
            fill="#FBFDF8"
          />
        ))}
      </svg>
    </div>
  );
}

export function Footer({ onNavigate }: FooterProps) {
  const [ref, seen] = useInView<HTMLElement>({ threshold: 0.35 });
  const { lights, dew, litText } = useFloodlights(ref, seen);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath, section?: string) => {
    // Leave "open in a new tab" clicks to the browser
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    onNavigate(path, section);
  };

  return (
    <footer
      ref={ref}
      className={`relative isolate overflow-hidden border-t border-[#C7E9A5]/15 bg-[#0C1D0C] text-[#F3FBE6] ${seen ? 'floodlit' : ''}`}
    >
      {/* Night pitch under two floodlights, which switch on once */}
      <PitchSurface tone="midnight">
        <PitchLines color="rgba(243, 251, 230, 0.12)" radius={190} centre="bottom" />
      </PitchSurface>
      {/* Beams turn on their lamps and land as two ovals, which wake the dew (useFloodlights.ts) */}
      <div ref={lights} className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="lamp absolute inset-0">
          <div className="beam left-[60px] sm:left-[68px] lg:left-[88px]" />
          <div className="light-oval" />
        </div>
        <div className="lamp absolute inset-0" style={{ '--lamp-delay': '260ms' } as CSSProperties}>
          <div className="beam left-[calc(100%-60px)] sm:left-[calc(100%-68px)] lg:left-[calc(100%-88px)]" />
          <div className="light-oval" />
        </div>
        <canvas ref={dew} className="absolute inset-0 h-full w-full" />
      </div>
      <Floodlight side="left" />
      <Floodlight side="right" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-24 pb-10 lg:px-8">
        {/* Top Row: Brand Left + 4 Link Columns Right */}
        <div className="mb-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]"
            >
              <img
                src="/gfg-logo.png"
                alt="GeeksforGeeks"
                className="h-9 w-9 rounded-full border border-[#C7E9A5]/30 bg-white object-cover transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-sans text-lg font-bold tracking-tight text-[#F3FBE6]">
                Hack-O-Vation{' '}
                <span className="font-display italic font-normal text-[#8FCF6A]">2027</span>
              </span>
            </a>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#C7E9A5]">
              © 2027 {EVENT_INFO.organizer}. All rights reserved.
            </p>
          </div>

          {/* 4 Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="font-display mb-4 text-lg font-semibold tracking-tight text-[#8FCF6A]">
                Pages
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C7E9A5]/90">
                <li>
                  <FooterLink href="/" onClick={(e) => handleNav(e, '/')}>
                    Home
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/about" onClick={(e) => handleNav(e, '/about')}>
                    About
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/track-record" onClick={(e) => handleNav(e, '/track-record')}>
                    Hack-O-Vation 1.0
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/sponsors" onClick={(e) => handleNav(e, '/sponsors')}>
                    Sponsors
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/team" onClick={(e) => handleNav(e, '/team')}>
                    Our Team
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/contact" onClick={(e) => handleNav(e, '/contact')}>
                    Contact
                  </FooterLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display mb-4 text-lg font-semibold tracking-tight text-[#8FCF6A]">
                Participate
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C7E9A5]/90">
                <li>
                  <FooterLink href="/register" onClick={(e) => handleNav(e, '/register')}>
                    Register Team
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/sponsor-us" onClick={(e) => handleNav(e, '/sponsor-us')}>
                    Sponsor Us
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/about#pillars" onClick={(e) => handleNav(e, '/about', 'pillars')}>
                    Event Pillars
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/track-record#jury" onClick={(e) => handleNav(e, '/track-record', 'jury')}>
                    2026 Jury
                  </FooterLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display mb-4 text-lg font-semibold tracking-tight text-[#8FCF6A]">
                Campus Body
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C7E9A5]/90">
                <li>
                  <FooterLink href="/about#chapter" onClick={(e) => handleNav(e, '/about', 'chapter')}>
                    GFG IIIT Kota
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/contact#campus-mantris" onClick={(e) => handleNav(e, '/contact', 'campus-mantris')}>
                    Campus Mantris
                  </FooterLink>
                </li>
                <li>
                  <FooterLink href="/contact#pr-team" onClick={(e) => handleNav(e, '/contact', 'pr-team')}>
                    PR Team
                  </FooterLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display mb-4 text-lg font-semibold tracking-tight text-[#8FCF6A]">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C7E9A5]/90">
                <li>
                  <FooterLink
                    href={gmailLink(EVENT_INFO.chapterEmail)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chapter Email
                  </FooterLink>
                </li>
                <li>
                  <FooterLink
                    href={gmailLink('aayushmittal620@gmail.com', 'Hack-O-Vation 2027 Sponsorship Inquiry')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Request Deck
                  </FooterLink>
                </li>
                <li>
                  <FooterLink
                    href="tel:+918882146731"
                  >
                    PR Lead
                  </FooterLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Single-line wordmark, painted on the grass */}
        <div
          className="select-none overflow-hidden pt-4 text-center"
          aria-hidden="true"
        >
          <span className="relative inline-block font-sans whitespace-nowrap text-[clamp(2.2rem,8.6vw,7.6rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-[#F3FBE6]/20">
            Hack-O-Vation
            {/* The same letters again, painted only where the light falls */}
            <span className="lamp absolute inset-0" style={{ '--lamp-delay': '260ms' } as CSSProperties}>
              <span ref={litText} className="absolute inset-0">
                {['left', 'right'].map((side) => (
                  <span key={side} className="lit-window">
                    <span className="lit-text">Hack-O-Vation</span>
                  </span>
                ))}
              </span>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
