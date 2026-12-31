import { TEAM } from '../data/hackathonData';
import { BackgroundWordmark } from './BackgroundWordmark';
import { Locker } from './Locker';
import type { RoutePath } from './Navbar';
import { NextPageBand } from './NextPageBand';
import { Football } from './Pitch';
import { BlurFadeIn } from './TextAnimations';

const LOCKERS = TEAM.map((member, i) => ({ member, number: i + 1 }));
const MANTRIS = LOCKERS.filter(({ member }) => member.role === 'Campus Mantri');
const HEADS = LOCKERS.filter(({ member }) => member.role !== 'Campus Mantri');

export function TeamPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-14 pb-16 lg:pt-20 lg:pb-24">
        <BackgroundWordmark variant="jersey" className="items-start pt-6" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <BlurFadeIn as="h1" className="font-display mb-4 max-w-3xl text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
            Meet the team <span className="text-[#2E5D2C] italic">behind the match.</span>
          </BlurFadeIn>
          <BlurFadeIn as="p" delay={80} className="max-w-2xl text-base leading-relaxed text-[#4B644A] sm:text-lg">
            Seven third-year students from GFG Campus Body, IIIT Kota lead Hack-O-Vation 2027, from design and tech to events and outreach.
          </BlurFadeIn>
        </div>
      </section>

      <section aria-labelledby="lockers-title" className="dressing-room relative isolate overflow-hidden pt-14 lg:pt-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 id="lockers-title" className="font-display mb-12 text-center text-3xl font-semibold tracking-[-0.02em] text-[#F3FBE6] sm:text-4xl">
            The dressing room: our team
          </h2>
          <ul className="mx-auto grid max-w-[290px] gap-x-10 gap-y-12 sm:max-w-[620px] sm:grid-cols-2">
            {MANTRIS.map((locker) => (
              <Locker key={locker.member.name} {...locker} mantri />
            ))}
          </ul>
          <ul className="locker-heads mt-14 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-6 sm:gap-x-7 lg:grid-cols-5 lg:gap-x-6">
            {HEADS.map((locker) => (
              <Locker key={locker.member.name} {...locker} />
            ))}
          </ul>
        </div>

        {/* Bench, with a football resting on it, and the edge of the tiled floor */}
        <div className="relative mt-4" aria-hidden="true">
          <div className="dressing-floor absolute inset-x-0 bottom-0 h-20" />
          <div className="relative mx-auto max-w-6xl px-3 pb-7 lg:px-4">
            <div className="relative ml-[12%] w-12 sm:w-14">
              <Football className="rotate-[18deg]" />
              <div className="absolute inset-x-[-12%] -bottom-1.5 h-3 rounded-[50%] bg-[#030A03]/70 blur-[3px]" />
            </div>
            <div className="bench-top relative h-4 rounded-t-[3px]" />
            <div className="bench-front h-6 rounded-b-[3px] shadow-[0_14px_18px_rgba(3,10,3,0.6)]" />
            <div className="flex justify-between px-[7%]">
              {[0, 1, 2].map((leg) => (
                <div key={leg} className="h-14 w-5 bg-linear-to-b from-[#1B3B1A] to-[#3B6F35] sm:w-7" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="pt-16 lg:pt-24">
        <NextPageBand title="Want to talk to the team?" cta="Contact us" onClick={() => onNavigate('/contact')} />
      </div>
    </>
  );
}
