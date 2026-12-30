import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Users } from 'lucide-react';
import {
  CAMPUS_MANTRIS,
  EVENT_INFO,
  PR_LEAD,
  PR_TEAM,
  type ContactPerson,
} from '../data/hackathonData';
import { BlurFadeIn } from './TextAnimations';
import type { RoutePath } from './Navbar';
import { PitchLines, PitchSurface } from './Pitch';
import { useInView } from './useInView';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function ContactCard({
  person,
  accent = false,
}: {
  person: ContactPerson;
  accent?: boolean;
}) {
  const cleanPhone = person.phone.replace(/\s+/g, '');

  return (
    <article
      className={`reveal-card group flex flex-col justify-between rounded-2xl border bg-white/85 p-7 transition-[transform,box-shadow,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#1B3B1A]/35 hover:bg-white hover:shadow-xl hover:shadow-[#1B3B1A]/5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        accent ? 'border-[#1B3B1A]/25' : 'border-[#1B3B1A]/15'
      }`}
    >
      <div>
        <div className="mb-6 flex items-center justify-between gap-3">
          <div className="font-mono flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1B3B1A] text-sm font-bold text-[#F3FBE6] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            {getInitials(person.name)}
          </div>
          <span className="rounded-full border border-[#1B3B1A]/15 bg-[#ECE8DC]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#2E5D2C]">
            {person.role}
          </span>
        </div>

        <h3 className="font-display mb-5 text-2xl font-semibold tracking-tight text-[#1B3B1A]">
          {person.name}
        </h3>
      </div>

      <div className="space-y-1.5 border-t border-[#1B3B1A]/10 pt-4 text-xs text-[#4B644A]">
        <a
          href={`tel:${cleanPhone}`}
          className="group/link flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition-colors duration-200 hover:bg-[#ECE8DC]/75 hover:text-[#1B3B1A]"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#2E5D2C]" aria-hidden="true" />
            <span className="font-mono truncate">{person.phone}</span>
          </span>
          <ArrowUpRight
            className="h-3.5 w-3.5 shrink-0 text-[#4B644A]/60 opacity-0 transition-all duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[#1B3B1A] group-hover/link:opacity-100"
            aria-hidden="true"
          />
        </a>

        <a
          href={`mailto:${person.email}`}
          className="group/link flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition-colors duration-200 hover:bg-[#ECE8DC]/75 hover:text-[#1B3B1A]"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#2E5D2C]" aria-hidden="true" />
            <span className="truncate">{person.email}</span>
          </span>
          <ArrowUpRight
            className="h-3.5 w-3.5 shrink-0 text-[#4B644A]/60 opacity-0 transition-all duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[#1B3B1A] group-hover/link:opacity-100"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(EVENT_INFO.chapterEmail);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Full-Width Balanced Editorial Header */}
        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-[#1B3B1A]/15 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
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

          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#1B3B1A]/15 bg-[#ECE8DC]/80 px-4 py-2 font-mono text-xs font-medium text-[#1B3B1A]">
            <MapPin className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
            <span>{EVENT_INFO.institute}</span>
          </div>
        </div>

        {/* Elevated Official Chapter Email Card */}
        <div className="mb-14 flex flex-col justify-between gap-6 rounded-2xl border border-[#2E5D2C]/40 bg-gradient-to-br from-[#1B3B1A] to-[#244a23] p-7 text-[#F3FBE6] shadow-xl shadow-[#1B3B1A]/15 md:flex-row md:items-center lg:p-8">
          <div className="flex items-center gap-4">
            <i className="ri-mail-line text-3xl text-[#8FCF6A]" aria-hidden="true" />
            <div className="border-l border-[#C7E9A5]/20 pl-4">
              <p className="font-mono mb-1 text-[11px] font-semibold uppercase tracking-widest text-[#8FCF6A]">
                Official Chapter Email
              </p>
              <a
                href={`mailto:${EVENT_INFO.chapterEmail}`}
                className="font-display text-lg font-semibold text-[#F3FBE6] transition-colors hover:text-[#C7E9A5] sm:text-2xl"
              >
                {EVENT_INFO.chapterEmail}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[#C7E9A5]/25 bg-[#2E5D2C]/60 px-4 py-2.5 font-mono text-xs font-semibold text-[#F3FBE6] transition-colors hover:bg-[#2E5D2C]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#8FCF6A]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#8FCF6A]" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
            <a
              href={`mailto:${EVENT_INFO.chapterEmail}?subject=Hack-O-Vation%202027%20Collaboration`}
              className="group inline-flex items-center gap-2 rounded-xl bg-[#F3FBE6] px-5 py-2.5 text-xs font-semibold text-[#1B3B1A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C7E9A5]"
            >
              <span>Send Email</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Campus Mantris & PR Team */}
        <div className="space-y-14">
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-[#1B3B1A]/12 pb-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECE8DC] text-[#1B3B1A]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1B3B1A] sm:text-3xl">
                  Campus Mantris
                </h2>
              </div>
              <span className="font-mono text-xs font-medium text-[#4B644A]">
                Chapter Leads
              </span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {CAMPUS_MANTRIS.map((person) => (
                <ContactCard key={person.name} person={person} accent />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-center justify-between border-b border-[#1B3B1A]/12 pb-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECE8DC] text-[#1B3B1A]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#1B3B1A] sm:text-3xl">
                  PR Team
                </h2>
              </div>
              <span className="font-mono text-xs font-medium text-[#4B644A]">
                Outreach &amp; Partnerships
              </span>
            </div>

            {/* PR Lead Card */}
            <div className="mb-6 max-w-md">
              <ContactCard person={PR_LEAD} accent />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PR_TEAM.map((person) => (
                <ContactCard key={person.name} person={person} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A bank of lamps and its beam. Both fade up through the .lamp class. */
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
            'radial-gradient(120% 95% at 7% 0%, rgba(243, 251, 230, 0.14), rgba(199, 233, 165, 0.05) 42%, transparent 70%)',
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

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      ref={ref}
      className={`relative isolate overflow-hidden border-t border-[#C7E9A5]/15 bg-[#122A12] text-[#F3FBE6] ${seen ? 'floodlit' : ''}`}
    >
      {/* Night pitch under two floodlights, which switch on once */}
      <PitchSurface tone="night">
        <PitchLines color="rgba(243, 251, 230, 0.12)" radius={190} centre="bottom" />
      </PitchSurface>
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
                  <a href="/" onClick={(e) => handleNav(e, '/')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => handleNav(e, '/about')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
                    About
                  </a>
                </li>
                <li>
                  <a href="/track-record" onClick={(e) => handleNav(e, '/track-record')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
                    Hack-O-Vation 1.0
                  </a>
                </li>
                <li>
                  <a href="/sponsors" onClick={(e) => handleNav(e, '/sponsors')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
                    Sponsors
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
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
                  <a href="/register" onClick={(e) => handleNav(e, '/register')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
                    Register Team
                  </a>
                </li>
                <li>
                  <a href="/sponsor-us" onClick={(e) => handleNav(e, '/sponsor-us')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
                    Sponsor Us
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => handleNav(e, '/about')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
                    Event Pillars
                  </a>
                </li>
                <li>
                  <a href="/track-record" onClick={(e) => handleNav(e, '/track-record')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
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
                  <a href="/about" onClick={(e) => handleNav(e, '/about')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
                    GFG IIIT Kota
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
                    Campus Mantris
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]">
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
                    className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]"
                  >
                    Chapter Email
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:aayushmittal0813@gmail.com?subject=Hack-O-Vation%202027%20Sponsorship%20Inquiry"
                    className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]"
                  >
                    Request Deck
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+918882146731"
                    className="inline-block rounded-sm transition-all duration-200 hover:translate-x-1 hover:text-[#F3FBE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8FCF6A]"
                  >
                    PR Lead
                  </a>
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
          <span className="inline-block font-sans whitespace-nowrap text-[clamp(2.2rem,8.6vw,7.6rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-[#F3FBE6]/20">
            Hack-O-Vation
          </span>
        </div>
      </div>
    </footer>
  );
}
