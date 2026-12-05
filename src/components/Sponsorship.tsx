import {
  ArrowUpRight,
  Check,
  Cpu,
  Eye,
  HeartHandshake,
  Mail,
  Megaphone,
  Plus,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  EVENT_INFO,
  SPONSOR_BENEFITS,
  SUPPORT_WAYS,
} from '../data/hackathonData';
import { CardHoverGrid } from './CardHoverEffect';
import { BlurFadeIn } from './TextAnimations';

const BENEFIT_ICONS = [
  Eye,
  ShieldCheck,
  UserCheck,
  Cpu,
  Megaphone,
  HeartHandshake,
];

interface TierCard {
  name: string;
  badge?: string;
  tagline: string;
  scopeLabel: string;
  scopeSub: string;
  featured: boolean;
  ctaLabel: string;
  features: string[];
}

const TIER_CARDS: TierCard[] = [
  {
    name: 'Supporting Partner',
    tagline: 'Targeted community & track support for student builders.',
    scopeLabel: 'Community',
    scopeSub: 'Perks, kits & outreach',
    featured: false,
    ctaLabel: 'Partner as Supporting',
    features: [
      'Logo placement on website, certificates & banners',
      'Support specific perks, participant kits, or fun challenges',
      'Social media & event coverage mentions',
      'Connect with top first-year & senior builders',
    ],
  },
  {
    name: 'Title Partner',
    badge: 'Flagship Tier',
    tagline: 'Headline ownership of Hack-O-Vation 2027 across all touchpoints.',
    scopeLabel: 'Headline',
    scopeSub: 'Co-branded flagship edition',
    featured: true,
    ctaLabel: 'Become Title Partner',
    features: [
      'Co-branded event title & main stage presence',
      'Dedicated keynote during opening & closing ceremony',
      'Custom sponsor problem statement & judging seat',
      'Priority talent access, resume book & internship outreach',
      'Prominent branding on posters, kits & digital campaigns',
    ],
  },
  {
    name: 'Associate Partner',
    tagline: 'High-impact brand visibility & hands-on developer engagement.',
    scopeLabel: 'Associate',
    scopeSub: 'Workshops & mentorship',
    featured: false,
    ctaLabel: 'Partner as Associate',
    features: [
      'Prominent logo on all digital & print collateral',
      'Dedicated API / SDK product showcase workshop',
      'Mentorship & mid-evaluation panel participation',
      'Direct campus recruiting & booth presence',
    ],
  },
];

export function Sponsorship() {
  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <BlurFadeIn as="p" delay={0} className="font-mono mb-3 text-xs font-medium uppercase tracking-widest text-[#2E5D2C]">
            03 — Partnership &amp; Looking Ahead
          </BlurFadeIn>
          <BlurFadeIn as="h1" delay={80} className="font-display mb-4 text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
            Partner With{' '}
            <span className="italic text-[#2E5D2C]">Hack-O-Vation 2027.</span>
          </BlurFadeIn>
          <BlurFadeIn as="p" delay={140} className="text-base leading-relaxed text-[#4B644A] sm:text-lg">
            {EVENT_INFO.plans2027}
          </BlurFadeIn>
        </div>

        {/* 3-Card Featured Tier Grid (Aceternity Featured + Enterprise Pattern) */}
        <div className="mb-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {TIER_CARDS.map((tier) => {
            const mailHref = `mailto:aayushmittal0813@gmail.com?subject=${encodeURIComponent(
              `Hack-O-Vation 2027 — ${tier.name} Inquiry`
            )}`;

            return (
              <div
                key={tier.name}
                className={`reveal-card relative flex flex-col justify-between rounded-2xl p-8 transition-all duration-200 ${
                  tier.featured
                    ? 'border-2 border-[#2E5D2C] bg-[#1B3B1A] text-[#F3FBE6] shadow-2xl shadow-[#1B3B1A]/20 lg:-my-3'
                    : 'border border-[#1B3B1A]/15 bg-white/85 text-[#1B3B1A] hover:-translate-y-0.5 hover:border-[#1B3B1A]/35 hover:shadow-lg hover:shadow-[#1B3B1A]/5'
                }`}
              >
                <div>
                  {/* Card Header */}
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <h2 className="font-display text-2xl font-semibold">
                      {tier.name}
                    </h2>
                    {tier.badge && (
                      <span className="font-mono rounded-full bg-[#8FCF6A] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1B3B1A]">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mb-6 text-sm leading-relaxed ${
                      tier.featured ? 'text-[#C7E9A5]/90' : 'text-[#4B644A]'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  {/* Scope / Package Display */}
                  <div className="mb-6">
                    <div className="font-display text-3xl font-semibold tracking-tight tabular-nums">
                      {tier.scopeLabel}
                    </div>
                    <p
                      className={`font-mono mt-1 text-xs ${
                        tier.featured ? 'text-[#8FCF6A]' : 'text-[#5B8F43]'
                      }`}
                    >
                      {tier.scopeSub}
                    </p>
                  </div>

                  {/* Full-width Tier CTA */}
                  <a
                    href={mailHref}
                    className={`group inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                      tier.featured
                        ? 'bg-[#F3FBE6] text-[#1B3B1A] hover:bg-[#C7E9A5]'
                        : 'bg-[#1B3B1A] text-[#F3FBE6] hover:bg-[#2E5D2C]'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  {/* Divider with centered + badge */}
                  <div className="relative my-7 flex items-center justify-center">
                    <div
                      className={`w-full border-t ${
                        tier.featured ? 'border-[#C7E9A5]/20' : 'border-[#1B3B1A]/12'
                      }`}
                    />
                    <span
                      className={`absolute flex h-6 w-6 items-center justify-center rounded-full border ${
                        tier.featured
                          ? 'border-[#C7E9A5]/25 bg-[#1B3B1A] text-[#8FCF6A]'
                          : 'border-[#1B3B1A]/15 bg-[#F7F5EE] text-[#2E5D2C]'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Checklist */}
                  <ul className="space-y-3">
                    {tier.features.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.featured ? 'text-[#8FCF6A]' : 'text-[#2E5D2C]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            tier.featured ? 'text-[#F3FBE6]/90' : 'text-[#1B3B1A]/90'
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Standalone Full-Width Enterprise / Custom Support Card */}
        <div className="reveal-card mb-20 flex flex-col justify-between gap-8 rounded-2xl border border-[#1B3B1A]/15 bg-[#ECE8DC]/80 p-8 lg:flex-row lg:items-center lg:p-10">
          <div className="max-w-2xl">
            <p className="font-mono mb-2 text-xs font-semibold uppercase tracking-widest text-[#2E5D2C]">
              Custom &amp; In-Kind Partnerships
            </p>
            <h2 className="font-display mb-2 text-2xl font-semibold text-[#1B3B1A] sm:text-3xl">
              Tailored to your organization&apos;s goals
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-[#4B644A]">
              All contributions are utilized responsibly across event operations and
              participant experience. Support us through any combination below:
            </p>
            <div className="flex flex-wrap gap-2">
              {SUPPORT_WAYS.map((way) => (
                <span
                  key={way.title}
                  title={way.detail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1B3B1A]/15 bg-[#F7F5EE] px-3.5 py-1.5 text-xs font-medium text-[#1B3B1A]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5B8F43]" aria-hidden="true" />
                  {way.title}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0">
            <a
              href="mailto:aayushmittal0813@gmail.com?subject=Hack-O-Vation%202027%20Sponsorship%20Inquiry"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#1B3B1A] px-6 py-4 text-sm font-semibold text-[#F3FBE6] shadow-lg shadow-[#1B3B1A]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2E5D2C] active:translate-y-0"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Request Custom Deck</span>
            </a>
          </div>
        </div>

        {/* What You Get — Clean Bento Cards */}
        <div>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display mb-2 text-3xl font-semibold tracking-tight text-[#1B3B1A]">
              What You Get
            </h2>
            <p className="text-sm text-[#4B644A] sm:text-base">
              Tangible brand visibility, product adoption, and early campus talent access.
            </p>
          </div>
          <CardHoverGrid className="grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SPONSOR_BENEFITS.map((benefit, index) => {
              const Icon = BENEFIT_ICONS[index] ?? Eye;
              return (
                <div key={benefit.number} data-hover-card="true" className="relative z-10 p-2">
                  <div className="reveal-card group h-full rounded-2xl border border-[#1B3B1A]/15 bg-white/90 p-7 transition-colors duration-200 hover:border-[#1B3B1A]/35">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECE8DC] text-[#2E5D2C] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-medium text-[#5B8F43]">
                        {benefit.number}
                      </span>
                    </div>
                    <h3 className="font-display mb-1.5 text-xl font-semibold text-[#1B3B1A]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B644A]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardHoverGrid>
        </div>
      </div>
    </div>
  );
}
