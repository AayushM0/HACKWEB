import { useState } from 'react';
import { Mail, Phone, Users } from 'lucide-react';
import { CAMPUS_MANTRIS, EVENT_INFO, PR_LEAD, PR_TEAM } from '../data/hackathonData';
import { BlurFadeIn, ContainerTextFlip } from './TextAnimations';
import type { RoutePath } from './Navbar';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function ContactPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-14 max-w-2xl border-b border-[#1B3B1A]/15 pb-12">
          <BlurFadeIn as="p" delay={0} className="font-mono mb-3 text-xs font-medium uppercase tracking-widest text-[#2E5D2C]">
            04 — Next Steps
          </BlurFadeIn>
          <BlurFadeIn as="h1" delay={80} className="font-display mb-4 text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
            Let&apos;s{' '}
            <span className="italic text-[#2E5D2C]">Collaborate.</span>
          </BlurFadeIn>
          <BlurFadeIn as="p" delay={140} className="text-base leading-relaxed text-[#4B644A] sm:text-lg">
            Partner with us to support innovation, creativity, and the next generation of
            developers at IIIT Kota.
          </BlurFadeIn>
        </div>

        {/* Chapter Email Banner */}
        <div className="mb-10 flex flex-col justify-between gap-4 border border-[#1B3B1A] bg-[#1B3B1A] p-7 text-[#F3FBE6] md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#2E5D2C] text-[#C7E9A5]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#8FCF6A]">
                Official Chapter Email
              </p>
              <a
                href={`mailto:${EVENT_INFO.chapterEmail}`}
                className="font-sans text-base font-bold text-[#F3FBE6] transition-colors hover:text-[#C7E9A5] sm:text-lg"
              >
                {EVENT_INFO.chapterEmail}
              </a>
            </div>
          </div>
          <span className="font-mono text-xs text-[#C7E9A5]/80">
            {EVENT_INFO.institute}
          </span>
        </div>

        {/* Campus Mantris & PR Team */}
        <div className="grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 lg:grid-cols-2">
          <div className="bg-[#F7F5EE] p-7">
            <div className="mb-6 flex items-center gap-2 text-[#2E5D2C]">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                Campus Mantris
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CAMPUS_MANTRIS.map((person) => (
                <div
                  key={person.name}
                  className="flex flex-col justify-between border border-[#1B3B1A]/12 bg-[#ECE8DC]/50 p-5 transition-colors duration-200 hover:border-[#1B3B1A]/35 hover:bg-[#ECE8DC]/85"
                >
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#1B3B1A]">
                      {person.name}
                    </h2>
                    <p className="font-mono mb-3 text-xs text-[#2E5D2C]">{person.role}</p>
                    <div className="space-y-1.5 text-xs text-[#4B644A]">
                      <a
                        href={`tel:${person.phone}`}
                        className="flex items-center gap-2 hover:text-[#1B3B1A]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
                        <span>{person.phone}</span>
                      </a>
                      <a
                        href={`mailto:${person.email}`}
                        className="flex items-center gap-2 break-all hover:text-[#1B3B1A]"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#2E5D2C]" aria-hidden="true" />
                        <span>{person.email}</span>
                      </a>
                    </div>
                  </div>

                  <a
                    href={`mailto:${person.email}?subject=Hack-O-Vation%202027%20Inquiry`}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#1B3B1A] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F3FBE6] transition-colors hover:bg-[#2E5D2C]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Contact</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F7F5EE] p-7">
            <div className="mb-6 flex items-center gap-2 text-[#2E5D2C]">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                PR Team
              </span>
            </div>

            {/* PR Lead Card */}
            <div className="mb-4 flex flex-col justify-between gap-3 border border-[#1B3B1A]/20 bg-[#ECE8DC]/80 p-5 transition-colors duration-200 hover:border-[#1B3B1A]/40 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#1B3B1A]">
                  {PR_LEAD.name}
                </h2>
                <p className="font-mono text-xs font-medium text-[#2E5D2C]">
                  {PR_LEAD.role}
                </p>
              </div>
              <div className="flex flex-col gap-1.5 sm:items-end">
                <a
                  href={`tel:${PR_LEAD.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#1B3B1A] hover:text-[#2E5D2C]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
                  <span>{PR_LEAD.phone}</span>
                </a>
                <a
                  href={`mailto:${PR_LEAD.email}`}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#4B644A] hover:text-[#1B3B1A]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
                  <span>{PR_LEAD.email}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PR_TEAM.map((person) => (
                <div
                  key={person.name}
                  className="border border-[#1B3B1A]/12 bg-[#ECE8DC]/50 p-5 transition-colors duration-200 hover:border-[#1B3B1A]/35 hover:bg-[#ECE8DC]/85"
                >
                  <h2 className="font-display text-lg font-semibold text-[#1B3B1A]">
                    {person.name}
                  </h2>
                  <p className="font-mono mb-3 text-xs text-[#2E5D2C]">{person.role}</p>
                  <div className="space-y-1.5 text-xs text-[#4B644A]">
                    <a
                      href={`tel:${person.phone}`}
                      className="flex items-center gap-1.5 hover:text-[#1B3B1A]"
                    >
                      <Phone className="h-3 w-3 shrink-0 text-[#2E5D2C]" aria-hidden="true" />
                      <span>{person.phone}</span>
                    </a>
                    <a
                      href={`mailto:${person.email}`}
                      className="flex items-center gap-1.5 break-all hover:text-[#1B3B1A]"
                    >
                      <Mail className="h-3 w-3 shrink-0 text-[#2E5D2C]" aria-hidden="true" />
                      <span>{person.email}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Footer({ onNavigate }: FooterProps) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);
  const [wordPos, setWordPos] = useState({ x: 0, y: 0 });
  const [wordHovered, setWordHovered] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleWordMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setWordPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <footer
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden border-t border-[#C7E9A5]/15 bg-[#1B3B1A] text-[#F3FBE6]"
    >
      {/* HeroHighlight Dot-Matrix Backdrop + Pointer Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(rgba(199, 233, 165, 0.32) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, rgba(143, 207, 106, 0.18), transparent 80%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-10 lg:px-8">
        {/* Top Row: Brand Left + 4 Link Columns Right */}
        <div className="mb-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column with ContainerTextFlip */}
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

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <ContainerTextFlip
                words={[
                  'Hack-O-Vation 2027',
                  'GFG Campus Body',
                  'IIIT Kota, Rajasthan',
                ]}
              />
            </div>

            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#C7E9A5]/75">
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
                  <a href="/" onClick={(e) => handleNav(e, '/')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => handleNav(e, '/about')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    About
                  </a>
                </li>
                <li>
                  <a href="/track-record" onClick={(e) => handleNav(e, '/track-record')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    Hack-O-Vation 1.0
                  </a>
                </li>
                <li>
                  <a href="/sponsors" onClick={(e) => handleNav(e, '/sponsors')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    Sponsors
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display mb-4 text-lg font-semibold tracking-tight text-[#8FCF6A]">
                Participate
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C7E9A5]/90">
                <li>
                  <a href="/register" onClick={(e) => handleNav(e, '/register')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    Register Team
                  </a>
                </li>
                <li>
                  <a href="/sponsor-us" onClick={(e) => handleNav(e, '/sponsor-us')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    Sponsor Us
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => handleNav(e, '/about')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    Event Pillars
                  </a>
                </li>
                <li>
                  <a href="/track-record" onClick={(e) => handleNav(e, '/track-record')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    2026 Jury
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display mb-4 text-lg font-semibold tracking-tight text-[#8FCF6A]">
                Campus Body
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C7E9A5]/90">
                <li>
                  <a href="/about" onClick={(e) => handleNav(e, '/about')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    GFG IIIT Kota
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    Campus Mantris
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]">
                    PR Team
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display mb-4 text-lg font-semibold tracking-tight text-[#8FCF6A]">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C7E9A5]/90">
                <li>
                  <a
                    href={`mailto:${EVENT_INFO.chapterEmail}`}
                    className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]"
                  >
                    Chapter Email
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:aayushmittal0813@gmail.com?subject=Hack-O-Vation%202027%20Sponsorship%20Inquiry"
                    className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]"
                  >
                    Request Deck
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+918882146731"
                    className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6]"
                  >
                    PR Lead
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Single-line Giant Watermark Wordmark with localized text-only hover spotlight */}
        <div
          className="select-none overflow-hidden pt-4 text-center"
          aria-hidden="true"
        >
          <span
            onMouseMove={handleWordMove}
            onMouseEnter={() => setWordHovered(true)}
            onMouseLeave={() => setWordHovered(false)}
            className="relative inline-block cursor-default font-sans whitespace-nowrap text-[clamp(2.2rem,8.6vw,7.6rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-[#C7E9A5]/20"
          >
            Hack-O-Vation
            <span
              className="pointer-events-none absolute inset-0 bg-clip-text text-transparent transition-opacity duration-200"
              style={{
                opacity: wordHovered ? 1 : 0,
                backgroundImage: `radial-gradient(150px circle at ${wordPos.x}px ${wordPos.y}px, #8FCF6A 0%, #F3FBE6 38%, transparent 72%)`,
              }}
            >
              Hack-O-Vation
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
