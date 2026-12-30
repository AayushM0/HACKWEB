import { useRef, useState, type FormEvent } from 'react';
import { Check, Mail } from 'lucide-react';
import { EVENT_INFO, SPONSORSHIP_TIERS, SPONSOR_BENEFITS, SUPPORT_WAYS } from '../data/hackathonData';
import { BackgroundWordmark } from './BackgroundWordmark';
import { BrandPreview, type TierName } from './BrandPreview';
import { gmailLink } from './gmailLink';
import { PitchSurface } from './Pitch';
import { BlurFadeIn } from './TextAnimations';

const CUSTOM = 'Custom or in-kind support';

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]';
const CONTROL = `w-full rounded-md border border-[#1B3B1A]/40 bg-white px-3.5 py-2.5 text-base text-[#1B3B1A] sm:text-sm ${FOCUS}`;
const HEADING = 'font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl';

export function Sponsorship() {
  const [tier, setTier] = useState<TierName>(SPONSORSHIP_TIERS[0].tier);
  const [custom, setCustom] = useState(false);
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);
  const enquiryRef = useRef<HTMLHeadingElement>(null);

  const choice = custom ? CUSTOM : tier;
  const chooseTier = (next: TierName) => {
    setTier(next);
    setCustom(false);
  };

  const enquire = (next: TierName | null) => {
    if (next) chooseTier(next);
    else setCustom(true);
    enquiryRef.current?.focus({ preventScroll: true });
    enquiryRef.current?.scrollIntoView({ block: 'start' });
  };

  const openEmail = (e: FormEvent) => {
    e.preventDefault();
    const subject = `${EVENT_INFO.fullTitle} sponsorship: ${choice}`;
    const body = [`Company: ${company.trim()}`, `Contact: ${name.trim()}`, `Interested in: ${choice}`, '', message.trim()].join('\n');
    window.open(gmailLink(EVENT_INFO.chapterEmail, subject, body), '_blank', 'noopener');
    setOpened(true);
  };

  return (
    <>
      <section className="relative isolate overflow-hidden pt-14 pb-16 lg:pt-20 lg:pb-24">
        <BackgroundWordmark variant="tifo" className="items-start pt-6" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <BlurFadeIn as="h1" className="font-display mb-4 max-w-3xl text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
            Sponsor us: <span className="text-[#2E5D2C] italic">see your brand at the ground.</span>
          </BlurFadeIn>
          <BlurFadeIn as="p" delay={80} className="mb-11 max-w-3xl text-base leading-relaxed text-[#4B644A] sm:text-lg">
            {EVENT_INFO.plans2027}
          </BlurFadeIn>
          <h2 className="sr-only">Preview your brand</h2>
          <BrandPreview tier={tier} onTierChange={chooseTier} company={company} onCompanyChange={setCompany} />
        </div>
      </section>

      <section aria-labelledby="tiers-title" className="mx-auto max-w-6xl px-6 pb-16 lg:px-8 lg:pb-24">
        <h2 id="tiers-title" className={`${HEADING} mb-9 text-[#1B3B1A]`}>
          What each tier includes
        </h2>
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-3">
          {SPONSORSHIP_TIERS.map((item) => (
            <div key={item.tier} className="flex flex-col border-t-[3px] border-double border-[#1B3B1A]/35 pt-5">
              <h3 className="font-display text-2xl font-semibold text-[#1B3B1A]">{item.tier}</h3>
              <p className="mt-1 mb-5 leading-relaxed text-[#4B644A]">{item.tagline}</p>
              <ul className="mb-7 space-y-3">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 text-[#1B3B1A]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#2E5D2C]" aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => enquire(item.tier)}
                className={`mt-auto w-full rounded-full border-2 border-[#1B3B1A] px-5 py-2.5 text-sm font-bold transition-colors duration-200 ${FOCUS} ${
                  item.accent ? 'bg-[#1B3B1A] text-[#F3FBE6] hover:bg-[#2E5D2C]' : 'text-[#1B3B1A] hover:bg-[#E4F3D2]'
                }`}
              >
                Enquire as {item.tier}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="relative isolate overflow-hidden py-16 text-[#F3FBE6] lg:py-24">
        <div className="absolute inset-0 -z-10">
          <PitchSurface tone="forest" />
        </div>
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 id="benefits-title" className={`${HEADING} mb-9`}>
            What you get as a sponsor
          </h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {SPONSOR_BENEFITS.map((benefit) => (
              <div key={benefit.number} className="border-t border-[#F3FBE6]/50 pt-4">
                <dt className="font-display mb-1.5 text-xl font-semibold">{benefit.title}</dt>
                <dd className="leading-relaxed text-[#E4F3D2]">{benefit.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <h2 className={`${HEADING} mb-3 text-[#1B3B1A]`}>Other ways to support</h2>
          <p className="mb-6 leading-relaxed text-[#4B644A]">
            All contributions are utilized responsibly across event operations and participant experience. Support us through any combination below.
          </p>
          <dl className="mb-6 border-y border-[#1B3B1A]/25">
            {SUPPORT_WAYS.map((way) => (
              <div key={way.title} className="border-[#1B3B1A]/15 py-3 not-last:border-b">
                <dt className="font-semibold text-[#1B3B1A]">{way.title}</dt>
                <dd className="text-[#4B644A]">{way.detail}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={() => enquire(null)}
            className={`rounded font-bold text-[#1B3B1A] underline decoration-[#8FCF6A] decoration-2 underline-offset-4 hover:decoration-[#2E5D2C] ${FOCUS}`}
          >
            Enquire about custom or in-kind support
          </button>
        </div>

        <form onSubmit={openEmail}>
          <h2 ref={enquiryRef} tabIndex={-1} className={`${HEADING} mb-3 scroll-mt-28 text-[#1B3B1A] outline-none`}>
            Send an enquiry
          </h2>
          <p className="mb-6 leading-relaxed text-[#4B644A]">This opens Gmail with your details filled in. You press send there.</p>
          <div className="space-y-5 text-sm font-semibold text-[#1B3B1A]">
            <label className="block">
              <span className="mb-1.5 block">Interested in</span>
              <select
                value={choice}
                onChange={(e) => (e.target.value === CUSTOM ? setCustom(true) : chooseTier(e.target.value))}
                className={CONTROL}
              >
                {SPONSORSHIP_TIERS.map((item) => (
                  <option key={item.tier}>{item.tier}</option>
                ))}
                <option>{CUSTOM}</option>
              </select>
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block">Company</span>
                <input
                  type="text"
                  required
                  pattern=".*\S.*"
                  title="Enter your company name"
                  maxLength={40}
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={CONTROL}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block">Your name</span>
                <input
                  type="text"
                  required
                  pattern=".*\S.*"
                  title="Enter your name"
                  maxLength={100}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={CONTROL}
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block">Message (optional)</span>
              {/* Kept short because the whole message travels in the link */}
              <textarea rows={5} maxLength={800} value={message} onChange={(e) => setMessage(e.target.value)} className={`${CONTROL} resize-y font-normal`} />
            </label>
          </div>
          <button
            type="submit"
            className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B1A] px-6 py-3 text-sm font-bold text-[#F3FBE6] transition-colors duration-200 hover:bg-[#2E5D2C] sm:w-auto ${FOCUS}`}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in Gmail
          </button>
          <p role="status" className="mt-4 min-h-12 text-sm leading-relaxed text-[#1B3B1A]">
            {opened && (
              <>
                <strong>Your enquiry is not sent yet.</strong> Press send in Gmail. If it didn't open, write to{' '}
                <a href={`mailto:${EVENT_INFO.chapterEmail}`} className={`rounded font-semibold underline underline-offset-2 [overflow-wrap:anywhere] ${FOCUS}`}>
                  {EVENT_INFO.chapterEmail}
                </a>
                .
              </>
            )}
          </p>
        </form>
      </section>
    </>
  );
}
