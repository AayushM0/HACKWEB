import { useState } from 'react';
import {
  Check,
  Cpu,
  Eye,
  HeartHandshake,
  Mail,
  Megaphone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  EVENT_INFO,
  SPONSORSHIP_TIERS,
  SPONSOR_BENEFITS,
  SUPPORT_WAYS,
} from '../data/hackathonData';

const BENEFIT_ICONS = [
  Eye,
  ShieldCheck,
  UserCheck,
  Cpu,
  Megaphone,
  HeartHandshake,
];

export function Sponsorship() {
  const [selectedTier, setSelectedTier] = useState(0);

  const handleSelectTier = (index: number) => {
    if (index === selectedTier) return;
    if (document.startViewTransition) {
      document.startViewTransition(() => {
        setSelectedTier(index);
      });
    } else {
      setSelectedTier(index);
    }
  };

  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-[#1B3B1A]/15 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono mb-3 text-xs font-medium uppercase tracking-widest text-[#2E5D2C]">
              03 — Partnership &amp; Looking Ahead
            </p>
            <h1 className="font-display mb-4 text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
              Partner With{' '}
              <span className="italic text-[#2E5D2C]">Hack-O-Vation 2027.</span>
            </h1>
            <p className="text-base leading-relaxed text-[#4B644A] sm:text-lg">
              {EVENT_INFO.plans2027}
            </p>
          </div>

          <a
            href={`mailto:${EVENT_INFO.chapterEmail}?subject=Hack-O-Vation%202027%20Sponsorship%20Inquiry`}
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#1B3B1A] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F3FBE6] transition-colors hover:bg-[#2E5D2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Request Custom Deck</span>
          </a>
        </div>

        {/* Partnership Tiers */}
        <div className="mb-20 grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 lg:grid-cols-3">
          {SPONSORSHIP_TIERS.map((tier, index) => {
            const isSelected = selectedTier === index;
            return (
              <button
                key={tier.tier}
                type="button"
                onClick={() => handleSelectTier(index)}
                aria-pressed={isSelected}
                className={`reveal-card flex flex-col justify-between p-8 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1B3B1A] ${
                  isSelected
                    ? 'bg-[#1B3B1A] text-[#F3FBE6]'
                    : 'bg-[#F7F5EE] text-[#1B3B1A] hover:bg-[#ECE8DC]/70'
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className={`font-mono px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                        isSelected
                          ? 'bg-[#2E5D2C] text-[#C7E9A5]'
                          : 'bg-[#ECE8DC] text-[#2E5D2C]'
                      }`}
                    >
                      {tier.accent ? 'Flagship Tier' : 'Partner Tier'}
                    </span>
                    {isSelected && (
                      <span
                        className="font-mono text-xs font-semibold text-[#8FCF6A]"
                        style={{ viewTransitionName: 'active-tier-badge' }}
                      >
                        Selected
                      </span>
                    )}
                  </div>
                  <h2 className="font-display mb-2 text-2xl font-semibold">
                    {tier.tier}
                  </h2>
                  <p
                    className={`mb-6 text-sm ${
                      isSelected ? 'text-[#C7E9A5]/90' : 'text-[#4B644A]'
                    }`}
                  >
                    {tier.tagline}
                  </p>
                  <ul className="space-y-3">
                    {tier.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[#8FCF6A]' : 'text-[#2E5D2C]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-8 border-t pt-4 font-mono text-[11px] ${
                    isSelected
                      ? 'border-[#F3FBE6]/15 text-[#C7E9A5]/80'
                      : 'border-[#1B3B1A]/15 text-[#4B644A]'
                  }`}
                >
                  Customizable to your organization&apos;s goals
                </div>
              </button>
            );
          })}
        </div>

        {/* What You Get */}
        <div className="mb-16">
          <h2 className="font-display mb-8 text-2xl font-semibold tracking-tight text-[#1B3B1A]">
            What You Get
          </h2>
          <div className="grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 sm:grid-cols-2 lg:grid-cols-3">
            {SPONSOR_BENEFITS.map((benefit, index) => {
              const Icon = BENEFIT_ICONS[index] ?? Eye;
              return (
                <div
                  key={benefit.number}
                  className="reveal-card group bg-[#F7F5EE] p-7 transition-colors duration-200 hover:bg-[#ECE8DC]/70"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <Icon
                      className="h-5 w-5 text-[#2E5D2C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110"
                      aria-hidden="true"
                    />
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
              );
            })}
          </div>
        </div>

        {/* How You Can Support Us */}
        <div className="border border-[#1B3B1A]/15 bg-[#ECE8DC]/60 p-8">
          <h2 className="font-display mb-2 text-2xl font-semibold text-[#1B3B1A]">
            How You Can Support Us
          </h2>
          <p className="mb-6 text-sm text-[#4B644A]">
            All contributions are utilized responsibly as per event requirements.
          </p>
          <div className="grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORT_WAYS.map((way) => (
              <div key={way.title} className="bg-[#F7F5EE] p-5">
                <p className="font-sans text-sm font-semibold text-[#1B3B1A]">
                  {way.title}
                </p>
                <p className="mt-1 text-xs text-[#4B644A]">{way.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
