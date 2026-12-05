import { ArrowRight, ArrowUpRight, Award, Sparkles } from 'lucide-react';
import { CURRENT_SPONSORS, CURRENT_SPONSORS_INTRO } from '../data/hackathonData';
import { CardHoverGrid } from './CardHoverEffect';
import { BlurFadeIn } from './TextAnimations';
import type { RoutePath } from './Navbar';

interface SponsorsPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function SponsorsPage({ onNavigate }: SponsorsPageProps) {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="mb-14 border-b border-[#1B3B1A]/15 pb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1B3B1A]/15 bg-[#ECE8DC]/80 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-[#2E5D2C]">
            <Sparkles className="h-3.5 w-3.5 text-[#5B8F43]" aria-hidden="true" />
            <span>03 — Current Sponsors &amp; Partners</span>
          </div>
          <BlurFadeIn as="h1" delay={80} className="font-display mb-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
            Backed by{' '}
            <span className="italic text-[#2E5D2C]">industry &amp; developer</span>{' '}
            partners.
          </BlurFadeIn>
          <BlurFadeIn as="p" delay={140} className="max-w-3xl text-base leading-relaxed text-[#4B644A] sm:text-lg">
            {CURRENT_SPONSORS_INTRO}
          </BlurFadeIn>
        </div>

        {/* Sponsors Card Grid with Gliding CardHoverEffect */}
        <CardHoverGrid className="mb-16 grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
          {CURRENT_SPONSORS.map((sponsor) => (
            <div key={sponsor.id} data-hover-card="true" className="relative z-10 p-2">
              <article className="reveal-card group flex h-full flex-col justify-between rounded-2xl border border-[#1B3B1A]/15 bg-white/90 p-7 transition-colors duration-200 hover:border-[#1B3B1A]/35">
                <div>
                  {/* Top Row: Official Partner Logo + External Link */}
                  <div className="mb-6 flex items-start justify-between gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#1B3B1A]/15 bg-white p-2.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
                      <img
                        src={sponsor.logo}
                        alt={`${sponsor.name} logo`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <a
                      href={sponsor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${sponsor.name} website`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1B3B1A]/12 bg-[#F7F5EE] text-[#2E5D2C] transition-colors hover:bg-[#1B3B1A] hover:text-[#F3FBE6]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Partner Name & Role */}
                  <h2 className="font-display mb-1 text-2xl font-semibold text-[#1B3B1A]">
                    {sponsor.name}
                  </h2>
                  <p className="font-mono mb-4 text-xs font-medium uppercase tracking-wider text-[#5B8F43]">
                    {sponsor.role}
                  </p>

                  {/* Highlight Pill (if any) */}
                  {sponsor.highlight && (
                    <div className="mb-4 inline-flex items-center gap-1.5 rounded-lg bg-[#C7E9A5]/45 px-3 py-1.5 text-xs font-semibold text-[#1B3B1A]">
                      <Award className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
                      <span>{sponsor.highlight}</span>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-[#4B644A]">
                    {sponsor.description}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </CardHoverGrid>

        {/* Ongoing Discussions Callout -> Links to /sponsor-us */}
        <div className="reveal-card flex flex-col justify-between gap-6 rounded-2xl bg-[#1B3B1A] p-8 text-[#F3FBE6] sm:flex-row sm:items-center lg:p-10">
          <div className="max-w-xl">
            <p className="font-mono mb-2 text-xs uppercase tracking-widest text-[#8FCF6A]">
              Sponsorships Open
            </p>
            <h2 className="font-display mb-2 text-2xl font-semibold sm:text-3xl">
              Want to partner with Hack-O-Vation 2027?
            </h2>
            <p className="text-sm leading-relaxed text-[#C7E9A5]/90">
              Sponsorship discussions with further partners are ongoing. Explore our
              Title, Associate, Supporting, and custom partnership tiers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/sponsor-us')}
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F3FBE6] px-6 py-3.5 text-sm font-semibold text-[#1B3B1A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C7E9A5] active:translate-y-0"
          >
            <span>Sponsor Us</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
