import type { LucideIcon } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useInView } from './useInView';

interface ScoreboardProps {
  label: string;
  items: { icon: LucideIcon; label: string; value: string; detail: string }[];
}

/** Stadium scoreboard. The letters flip over once, the first time it is seen. */
export function Scoreboard({ label, items }: ScoreboardProps) {
  const [ref, seen] = useInView<HTMLDListElement>();

  return (
    <section aria-label={label} className="bg-[#122A12] text-[#F3FBE6]">
      <dl
        ref={ref}
        className={`mx-auto grid max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${seen ? 'flaps-seen' : ''}`}
      >
        {items.map(({ icon: Icon, label: name, value, detail }, cell) => (
          <div
            key={name}
            className="relative border-[#C7E9A5]/15 py-6 pl-20 pr-4 not-first:border-t sm:px-6 sm:py-9 lg:px-8 sm:even:border-l sm:nth-2:border-t-0 lg:not-first:border-l lg:not-first:border-t-0"
          >
            <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#C7E9A5]">
              <span
                className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-lg bg-[#2E5D2C] text-[#C7E9A5] sm:static sm:mb-6"
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              {name}
            </dt>
            <dd className="mt-2.5 text-[26px] sm:text-[24px] lg:text-[21px] xl:text-[24px]">
              <span className="sr-only">{value}</span>
              <span aria-hidden="true" className="flex flex-wrap gap-px whitespace-pre font-mono font-medium uppercase">
                {[...value].map((letter, i) => (
                  <span key={i} className="flap" style={{ '--flap-delay': `${cell * 140 + i * 40}ms` } as CSSProperties}>
                    {letter}
                  </span>
                ))}
              </span>
            </dd>
            <dd className="mt-3 font-sans text-sm text-[#C7E9A5]">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
