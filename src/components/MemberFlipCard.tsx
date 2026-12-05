/*
 * From Uiverse.io by Praashoo7 - https://uiverse.io/Praashoo7/black-lizard-62
 * MIT License, Copyright (c) Praashoo7 (Prashant)
 */
import { Mail, Phone } from 'lucide-react';

interface MemberFlipCardProps {
  name: string;
  role: string;
  phone: string;
  email: string;
  accent?: boolean;
}

export function MemberFlipCard({
  name,
  role,
  phone,
  email,
  accent = false,
}: MemberFlipCardProps) {
  const cleanPhone = phone.replace(/\s+/g, '');

  return (
    <div className="uiverse-member-flip-card" tabIndex={0}>
      <div className="uiverse-member-flip-inner">
        {/* Front Face */}
        <div
          className={`uiverse-member-flip-front ${
            accent ? 'uiverse-member-flip-front--lead' : ''
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <img
                src="/gfg-logo.png"
                alt=""
                className="h-7 w-7 rounded-full border border-[#C7E9A5]/40 bg-white object-cover"
              />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C7E9A5]/85">
                GFG · IIIT Kota
              </span>
            </div>
            <span className="rounded-full border border-[#8FCF6A]/40 bg-[#2E5D2C]/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#8FCF6A]">
              {role}
            </span>
          </div>

          <div className="my-auto pt-3 text-left">
            <p className="font-mono mb-1 text-[10px] uppercase tracking-[0.18em] text-[#C7E9A5]/70">
              Hack-O-Vation 2027
            </p>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F3FBE6]">
              {name}
            </h3>
          </div>

          <div className="flex items-center justify-between border-t border-[#C7E9A5]/15 pt-3 font-mono text-[10px] text-[#C7E9A5]/75">
            <span>{phone}</span>
            <span className="text-[#8FCF6A]">Hover to contact →</span>
          </div>
        </div>

        {/* Back Face */}
        <div className="uiverse-member-flip-back">
          <div className="uiverse-member-flip-strip" aria-hidden="true" />

          <div className="mt-10 flex flex-1 flex-col justify-between px-5 pb-5 text-left">
            <div className="space-y-2 rounded-lg bg-[#F7F5EE] p-3 text-[#1B3B1A]">
              <a
                href={`tel:${cleanPhone}`}
                className="flex items-center gap-2 font-mono text-xs font-semibold text-[#1B3B1A] hover:text-[#2E5D2C]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#2E5D2C]" aria-hidden="true" />
                <span>{phone}</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 break-all font-mono text-[11px] text-[#4B644A] hover:text-[#1B3B1A]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#2E5D2C]" aria-hidden="true" />
                <span>{email}</span>
              </a>
            </div>

            <a
              href={`mailto:${email}?subject=Hack-O-Vation%202027%20Inquiry`}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#8FCF6A] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#1B3B1A] transition-colors hover:bg-[#C7E9A5]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Contact {name.split(' ')[0]}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
