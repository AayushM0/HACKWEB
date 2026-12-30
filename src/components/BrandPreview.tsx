import { useEffect, useRef, useState, type ChangeEvent, type CSSProperties, type ReactNode } from 'react';
import { EVENT_INFO, SPONSORSHIP_TIERS, SPONSOR_BENEFITS } from '../data/hackathonData';
import { PitchSurface } from './Pitch';

export type TierName = (typeof SPONSORSHIP_TIERS)[number]['tier'];

const MAX_LOGO_BYTES = 2 * 1024 * 1024;
const LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

const [TITLE, ASSOCIATE, SUPPORTING] = SPONSORSHIP_TIERS;

/** The listed benefit behind each placement. A tier without one does not get that placement. */
const PLACEMENTS: Record<TierName, { board: string | null; banner: string; certificate: string; website: string }> = {
  [TITLE.tier]: {
    board: TITLE.highlights[0],
    banner: TITLE.highlights[4],
    certificate: SPONSOR_BENEFITS[4].description,
    website: TITLE.highlights[4],
  },
  [ASSOCIATE.tier]: {
    board: ASSOCIATE.highlights[3],
    banner: ASSOCIATE.highlights[0],
    certificate: ASSOCIATE.highlights[0],
    website: ASSOCIATE.highlights[0],
  },
  [SUPPORTING.tier]: {
    board: null,
    banner: SUPPORTING.highlights[0],
    certificate: SUPPORTING.highlights[0],
    website: SUPPORTING.highlights[0],
  },
};

/** Logo height in pixels for each tier */
const LOGO_SIZE: Record<TierName, number> = { [TITLE.tier]: 64, [ASSOCIATE.tier]: 46, [SUPPORTING.tier]: 32 };

const CONTROL =
  'w-full rounded-md border border-[#1B3B1A]/40 bg-white px-3.5 py-2.5 text-base text-[#1B3B1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A] sm:text-sm';

function Placement({ name, benefit, order, className = '', children }: { name: string; benefit: string; order: number; className?: string; children: ReactNode }) {
  return (
    <figure className={`flex flex-col ${className}`}>
      <div className="board flex flex-1" style={{ '--board-delay': `${order * 110}ms` } as CSSProperties}>
        {children}
      </div>
      <figcaption className="mt-3 text-sm leading-snug text-[#C7E9A5]">
        <strong className="block text-[#F3FBE6]">{name}</strong>
        {benefit}
      </figcaption>
    </figure>
  );
}

interface BrandPreviewProps {
  tier: TierName;
  onTierChange: (tier: TierName) => void;
  company: string;
  onCompanyChange: (company: string) => void;
}

/** A company sees its name or logo at the ground. The logo stays in the browser. */
export function BrandPreview({ tier, onTierChange, company, onCompanyChange }: BrandPreviewProps) {
  const [logo, setLogo] = useState<string | null>(null);
  const [logoError, setLogoError] = useState('');
  const logoInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (logo) return () => URL.revokeObjectURL(logo);
  }, [logo]);

  const pickLogo = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    const refuse = (message: string) => {
      setLogoError(message);
      setLogo(null);
      input.value = '';
    };
    if (!LOGO_TYPES.includes(file.type)) return refuse('Choose a PNG, JPG or WebP file.');
    if (file.size > MAX_LOGO_BYTES) return refuse('This file is over 2 MB. Choose a smaller one.');
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
    } catch {
      URL.revokeObjectURL(url);
      return refuse("This file couldn't be read as an image. Try another one.");
    }
    setLogoError('');
    setLogo(url);
  };

  const removeLogo = () => {
    setLogo(null);
    if (logoInput.current) {
      logoInput.current.value = '';
      logoInput.current.focus();
    }
  };

  const places = PLACEMENTS[tier];
  const name = company.trim();
  /** The logo, the name, or both as one group. The name sits beside the logo in a row, otherwise below it. */
  const brand = (scale = 1, row = false) => {
    const size = LOGO_SIZE[tier] * scale;
    const shown = name || 'Your brand';
    const image = logo && <img src={logo} alt={name ? '' : 'Your logo'} style={{ height: size, maxWidth: '100%' }} className="object-contain" />;
    const text = (
      <span
        style={{ fontSize: Math.max(logo ? 11 : 12, (size * (logo ? 0.34 : 0.52)) / Math.max(1, shown.length / 16)) }}
        className="max-w-full leading-tight font-extrabold [overflow-wrap:anywhere] text-[#1B3B1A]"
      >
        {shown}
      </span>
    );
    if (!image) return text;
    if (!name) return image;
    return (
      <div className={`flex max-w-full min-w-0 items-center justify-center gap-x-4 gap-y-2 ${row ? 'flex-wrap' : 'flex-col'}`}>
        {image}
        {text}
      </div>
    );
  };

  return (
    <div className="grid overflow-hidden rounded-lg border border-[#1B3B1A]/25 bg-[#FBFDF8] grid-cols-[minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="space-y-6 p-6 sm:p-8">
        <label className="block text-sm font-semibold text-[#1B3B1A]">
          <span className="mb-1.5 block">Company name</span>
          <input type="text" maxLength={40} autoComplete="organization" value={company} onChange={(e) => onCompanyChange(e.target.value)} className={CONTROL} />
        </label>

        <div className="text-sm text-[#1B3B1A]">
          <label htmlFor="brand-logo" className="mb-1.5 block font-semibold">
            Logo (optional)
          </label>
          <input
            ref={logoInput}
            id="brand-logo"
            type="file"
            accept={LOGO_TYPES.join(',')}
            onChange={pickLogo}
            aria-describedby="brand-logo-note brand-logo-error"
            className={`${CONTROL} file:mr-3 file:rounded file:border-0 file:bg-[#C7E9A5] file:px-3 file:py-1 file:font-semibold file:text-[#1B3B1A]`}
          />
          {logo && (
            <button
              type="button"
              onClick={removeLogo}
              className="mt-2 block rounded font-semibold underline underline-offset-2 hover:text-[#2E5D2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]"
            >
              Remove logo
            </button>
          )}
          <p id="brand-logo-note" className="mt-1.5 leading-snug text-[#4B644A]">
            PNG, JPG or WebP, up to 2 MB. It stays in your browser and is never uploaded.
          </p>
          <p id="brand-logo-error" role="status" className="mt-1 font-semibold text-[#A32116]">
            {logoError}
          </p>
        </div>

        <fieldset>
          <legend className="mb-1.5 text-sm font-semibold text-[#1B3B1A]">Partner tier</legend>
          <div className="grid gap-2">
            {[SUPPORTING, ASSOCIATE, TITLE].map((option) => (
              <label
                key={option.tier}
                className="flex cursor-pointer items-center gap-3 rounded-md border border-[#1B3B1A]/40 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1B3B1A] transition-colors duration-200 has-checked:border-[#1B3B1A] has-checked:bg-[#1B3B1A] has-checked:text-[#F3FBE6] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#1B3B1A]"
              >
                <input type="radio" name="preview-tier" checked={tier === option.tier} onChange={() => onTierChange(option.tier)} className="accent-[#8FCF6A] outline-none" />
                {option.tier}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="relative isolate p-6 sm:p-8">
        <div className="absolute inset-0 -z-10">
          <PitchSurface tone="forest" />
        </div>
        <p className="mb-5 w-fit rounded bg-[#F3FBE6] px-2.5 py-0.5 text-sm font-bold text-[#1B3B1A]">Preview</p>
        {/* The boards swing up again whenever the tier or the logo changes */}
        <div key={`${tier}${logo}`} className="boards-up grid gap-x-6 gap-y-7 grid-cols-[minmax(0,1fr)] sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          {places.board && (
            <Placement name="Pitch-side board" benefit={places.board} order={0} className="sm:col-span-2">
              <div className="flex min-h-36 w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 border-b-[6px] border-[#8FCF6A] bg-[#FBFDF8] p-5 text-center">
                {tier === TITLE.tier && (
                  <>
                    <span className="font-display text-2xl font-semibold text-[#2E5D2C] sm:text-3xl">{EVENT_INFO.fullTitle}</span>
                    <span aria-hidden="true" className="text-2xl text-[#4B644A]">
                      ×
                    </span>
                  </>
                )}
                {brand(1.25, true)}
              </div>
            </Placement>
          )}
          <Placement name="Website" benefit={places.website} order={1}>
            <div className="flex min-h-48 w-full flex-col overflow-hidden rounded-md bg-[#FBFDF8]">
              <div aria-hidden="true" className="flex gap-1.5 bg-[#122A12] px-3 py-2.5">
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="h-2 w-2 rounded-full bg-[#C7E9A5]/60" />
                ))}
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-4 text-center">
                <span className="font-display text-lg font-semibold text-[#2E5D2C]">Our sponsors</span>
                {brand()}
              </div>
            </div>
          </Placement>
          <Placement name="Banner" benefit={places.banner} order={2} className="sm:row-span-2">
            {/* A hanging banner with a notched hem */}
            <div className="flex min-h-64 w-full flex-col items-center justify-between gap-4 border-t-[5px] border-[#C7E9A5] bg-[#FBFDF8] px-4 pt-7 pb-14 text-center [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-26px),0_100%)]">
              <span className="font-display text-2xl leading-tight font-semibold text-[#2E5D2C]">{EVENT_INFO.fullTitle}</span>
              {brand()}
            </div>
          </Placement>
          <Placement name="Certificate" benefit={places.certificate} order={3}>
            <div className="flex w-full bg-[#FBFDF8] p-2">
              <div className="flex min-h-40 w-full flex-col items-center justify-between gap-3 border-[3px] border-double border-[#2E5D2C] p-4 text-center">
                <span className="font-display text-xl font-semibold text-[#2E5D2C]">Certificate</span>
                <span aria-hidden="true" className="w-3/5 border-b border-[#1B3B1A]/50" />
                {brand(0.8)}
              </div>
            </div>
          </Placement>
        </div>
      </div>
    </div>
  );
}
