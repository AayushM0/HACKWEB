import { Mail, Phone, Users } from 'lucide-react';
import { CAMPUS_MANTRIS, EVENT_INFO, PR_LEAD, PR_TEAM } from '../data/hackathonData';
import type { RoutePath } from './Navbar';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function ContactPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-14 max-w-2xl border-b border-[#1B3B1A]/15 pb-12">
          <p className="font-mono mb-3 text-xs font-medium uppercase tracking-widest text-[#2E5D2C]">
            04 — Next Steps
          </p>
          <h1 className="font-display mb-4 text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
            Let&apos;s{' '}
            <span className="italic text-[#2E5D2C]">Collaborate.</span>
          </h1>
          <p className="text-base leading-relaxed text-[#4B644A] sm:text-lg">
            Partner with us to support innovation, creativity, and the next generation of
            developers at IIIT Kota.
          </p>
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
              <a
                href={`tel:${PR_LEAD.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#1B3B1A] hover:text-[#2E5D2C]"
              >
                <Phone className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
                <span>{PR_LEAD.phone}</span>
              </a>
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
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#1B3B1A]/15 bg-[#ECE8DC]/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row lg:px-8">
        <div className="font-sans text-sm font-bold text-[#1B3B1A]">
          {EVENT_INFO.organizer}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#4B644A]">
          <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-[#1B3B1A]">
            Home
          </a>
          <a href="/about" onClick={(e) => handleNav(e, '/about')} className="hover:text-[#1B3B1A]">
            About
          </a>
          <a
            href="/track-record"
            onClick={(e) => handleNav(e, '/track-record')}
            className="hover:text-[#1B3B1A]"
          >
            Hack-O-Vation 1.0
          </a>
          <a
            href="/sponsors"
            onClick={(e) => handleNav(e, '/sponsors')}
            className="hover:text-[#1B3B1A]"
          >
            Sponsors
          </a>
          <a
            href="/sponsor-us"
            onClick={(e) => handleNav(e, '/sponsor-us')}
            className="hover:text-[#1B3B1A]"
          >
            Sponsor Us
          </a>
          <a
            href="/register"
            onClick={(e) => handleNav(e, '/register')}
            className="hover:text-[#1B3B1A]"
          >
            Register
          </a>
          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className="hover:text-[#1B3B1A]"
          >
            Contact
          </a>
        </div>
        <p className="font-mono text-xs text-[#4B644A]">
          © 2027 {EVENT_INFO.organizer}
        </p>
      </div>
    </footer>
  );
}
