import { ArrowRight } from 'lucide-react';

/** Closing row that leads on to the next page */
export function NextPageBand({ title, cta, onClick }: { title: string; cta: string; onClick: () => void }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 lg:px-8 lg:pb-24">
      <div className="flex flex-col items-start justify-between gap-6 border-t-[3px] border-double border-[#1B3B1A]/35 pt-9 sm:flex-row sm:items-center">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1B3B1A] sm:text-3xl">{title}</h2>
        <button
          type="button"
          onClick={onClick}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1B3B1A] px-6 py-3 text-sm font-bold text-[#F3FBE6] transition-colors duration-200 hover:bg-[#2E5D2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]"
        >
          {cta}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
