import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { CAMPUS_MANTRIS, EVENT_INFO, PR_LEAD, PR_TEAM, type ContactPerson } from '../data/hackathonData';
import { BackgroundWordmark } from './BackgroundWordmark';
import { gmailLink } from './gmailLink';
import { CornerFlag, Football, PitchSurface } from './Pitch';
import { BlurFadeIn } from './TextAnimations';

const TOPICS = ['Registration', 'Sponsorship', 'Event details', 'Something else'];

const BALL = 30;
const ROLL_MS = 1500;
const WAVE_MS = 4800;

const LIGHT_FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FCF6A]';
const DARK_FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]';
const CONTROL = `w-full rounded-md border border-[#1B3B1A]/40 bg-white px-3.5 py-2.5 text-base text-[#1B3B1A] sm:text-sm ${DARK_FOCUS}`;

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

/** One dugout seat: headrest with initials, backrest with the details, cushion */
function Seat({ person }: { person: ContactPerson }) {
  const [shown, setShown] = useState(false);
  const phoneRef = useRef<HTMLAnchorElement>(null);

  // The button is replaced by the number, so keyboard focus moves along
  useEffect(() => {
    if (shown) phoneRef.current?.focus();
  }, [shown]);

  const row = `flex min-h-10 w-full items-center gap-2.5 rounded text-left text-sm text-[#F3FBE6] ${LIGHT_FOCUS}`;

  return (
    <li className="flex flex-col">
      <div className="mx-auto flex h-16 w-28 items-center justify-center rounded-t-[22px] bg-[#C7E9A5] text-xl font-extrabold text-[#1B3B1A]" aria-hidden="true">
        {getInitials(person.name)}
      </div>
      <div className="flex-1 rounded-t-[26px] bg-[#2E5D2C] px-5 pt-5 pb-4">
        <h4 className="font-display text-center text-xl font-semibold text-[#F3FBE6]">{person.name}</h4>
        <p className="mb-4 text-center text-sm text-[#C7E9A5]">{person.role}</p>
        <div className="border-t border-[#C7E9A5]/30 pt-2">
          {shown ? (
            <a ref={phoneRef} href={`tel:${person.phone.replace(/\s+/g, '')}`} className={`${row} hover:underline`}>
              <Phone className="h-4 w-4 shrink-0 text-[#C7E9A5]" aria-hidden="true" />
              {person.phone}
            </a>
          ) : (
            <button type="button" onClick={() => setShown(true)} className={`${row} font-semibold hover:underline`}>
              <Phone className="h-4 w-4 shrink-0 text-[#C7E9A5]" aria-hidden="true" />
              <span>
                Show number<span className="sr-only"> for {person.name}</span>
              </span>
            </button>
          )}
          <a href={`mailto:${person.email}`} className={`${row} hover:underline`}>
            <Mail className="h-4 w-4 shrink-0 text-[#C7E9A5]" aria-hidden="true" />
            <span className="min-w-0 [overflow-wrap:anywhere]">{person.email}</span>
          </a>
        </div>
      </div>
      <div className="-mx-1 h-5 rounded-b-xl rounded-t-sm bg-[#8FCF6A] shadow-[0_8px_12px_-4px_rgba(0,0,0,0.5)]" aria-hidden="true" />
    </li>
  );
}

function SeatGroup({ id, title, people, className = '' }: { id?: string; title: string; people: ContactPerson[]; className?: string }) {
  return (
    <div id={id} className={className}>
      <h3 tabIndex={-1} className="mb-6 outline-none text-center text-base font-bold text-[#C7E9A5]">{title}</h3>
      <ul
        className={`grid gap-x-6 gap-y-9 ${
          people.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : people.length === 2 ? 'sm:grid-cols-2' : ''
        }`}
      >
        {people.map((person) => (
          <Seat key={person.name} person={person} />
        ))}
      </ul>
    </div>
  );
}

/** The ball rolls to the corner flag each time `plays` goes up, then the flag waves for a while */
function CornerScene({ plays }: { plays: number }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const [waving, setWaving] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const ball = ballRef.current;
    if (!plays || !track || !ball) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Stops just short of the flag. The turn matches the distance, and both slow down together.
    const distance = track.clientWidth * 0.62 - BALL;
    const options = { duration: reduced ? 0 : ROLL_MS, easing: 'cubic-bezier(0.15, 0.6, 0.3, 1)', fill: 'forwards' } as const;
    const roll = ball.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${distance}px)` }], options);
    const spin = ball.firstElementChild?.animate(
      [{ transform: 'rotate(0rad)' }, { transform: `rotate(${distance / (BALL / 2)}rad)` }],
      options
    );
    const start = window.setTimeout(() => setWaving(true), ROLL_MS - 250);
    const stop = window.setTimeout(() => setWaving(false), ROLL_MS + WAVE_MS);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(stop);
      roll.cancel();
      spin?.cancel();
    };
  }, [plays]);

  return (
    <div aria-hidden="true" className="relative isolate min-h-72 overflow-hidden rounded-lg">
      <PitchSurface tone="forest" />
      <div ref={trackRef} className="absolute inset-x-6 bottom-9 h-60 sm:inset-x-9">
        <div className="absolute right-0 bottom-0">
          <CornerFlag paused={!waving} className="h-52 sm:h-60" />
        </div>
        <div ref={ballRef} style={{ width: BALL, height: BALL }} className="absolute bottom-1 left-0 rounded-full shadow-[0_7px_6px_-4px_rgba(0,0,0,0.6)]">
          <div>
            <Football />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [copyNote, setCopyNote] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  /** How many times an email has been opened */
  const [opened, setOpened] = useState(0);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_INFO.chapterEmail);
      setCopyNote('Copied');
      window.setTimeout(() => setCopyNote(''), 2000);
    } catch {
      setCopyNote("Couldn't copy. Please select the address instead.");
    }
  };

  const openEmail = (e: FormEvent) => {
    e.preventDefault();
    const subject = `${EVENT_INFO.fullTitle}: ${topic}`;
    const body = `${message.trim()}\n\n${name.trim()}`;
    window.open(gmailLink(EVENT_INFO.chapterEmail, subject, body), '_blank', 'noopener');
    setOpened((count) => count + 1);
  };

  return (
    <>
      <section className="relative isolate overflow-hidden pt-14 pb-16 lg:pt-20 lg:pb-20">
        <BackgroundWordmark variant="scarf" className="items-start pt-6" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <BlurFadeIn as="h1" className="font-display mb-4 max-w-3xl text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
            Contact <span className="italic text-[#2E5D2C]">the organisers.</span>
          </BlurFadeIn>
          <BlurFadeIn as="p" delay={80} className="max-w-2xl text-base leading-relaxed text-[#4B644A] sm:text-lg">
            Everyone in our dugout can help. Reach one person directly, or write to the whole chapter.
          </BlurFadeIn>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a
              href={`mailto:${EVENT_INFO.chapterEmail}`}
              className={`font-display rounded text-xl font-semibold text-[#1B3B1A] underline decoration-[#8FCF6A] decoration-2 underline-offset-[6px] [overflow-wrap:anywhere] hover:decoration-[#2E5D2C] sm:text-3xl ${DARK_FOCUS}`}
            >
              {EVENT_INFO.chapterEmail}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className={`inline-flex items-center gap-2 rounded-full border border-[#1B3B1A]/35 bg-[#FBFDF8] px-4 py-2 text-sm font-bold text-[#1B3B1A] transition-colors duration-200 hover:bg-[#E4F3D2] ${DARK_FOCUS}`}
            >
              {copyNote === 'Copied' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              Copy email
            </button>
            <span role="status" className="text-sm font-semibold text-[#2E5D2C]">
              {copyNote}
            </span>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-[#4B644A]">
            <MapPin className="h-4 w-4 shrink-0 text-[#2E5D2C]" aria-hidden="true" />
            {EVENT_INFO.institute}
          </p>
        </div>
      </section>

      {/* The dugout: a shelter with one seat for each organiser */}
      <section aria-labelledby="dugout-title" className="relative isolate overflow-hidden pt-14 text-[#F3FBE6] lg:pt-20">
        <div className="absolute inset-0 -z-20">
          <PitchSurface tone="forest" />
        </div>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 id="dugout-title" className="font-display mb-9 text-center text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
            Our team in the dugout
          </h2>
          <div className="rounded-t-[44px] border-[6px] border-b-0 border-[#F3FBE6] bg-[#122A12] sm:rounded-t-[72px]">
            {/* Clear roof panels */}
            <div
              aria-hidden="true"
              className="h-14 rounded-t-[38px] border-b-[3px] border-[#F3FBE6]/60 bg-[linear-gradient(115deg,rgba(243,251,230,0.22),rgba(243,251,230,0.05)_45%,rgba(243,251,230,0.16))] sm:h-20 sm:rounded-t-[66px]"
            />
            <div className="grid gap-x-6 gap-y-14 px-4 pt-10 pb-12 sm:px-8 lg:grid-cols-3 lg:px-10">
              <SeatGroup id="campus-mantris" title="Campus Mantris" people={CAMPUS_MANTRIS} className="lg:col-span-2" />
              <SeatGroup title="PR Lead" people={[PR_LEAD]} />
              <SeatGroup id="pr-team" title="PR Team" people={PR_TEAM} className="lg:col-span-3" />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="h-[3px] bg-[#F3FBE6]/80" />
        <div aria-hidden="true" className="h-10" />
      </section>

      <section aria-labelledby="message-title" className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <form onSubmit={openEmail}>
            <h2 id="message-title" className="font-display mb-2 text-3xl font-semibold tracking-[-0.02em] text-[#1B3B1A] sm:text-4xl">
              Write us a message
            </h2>
            <p className="mb-7 leading-relaxed text-[#4B644A]">
              This opens Gmail with your message filled in. You press send there.
            </p>
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-[#1B3B1A]">
                  <span className="mb-1.5 block">Topic</span>
                  <select value={topic} onChange={(e) => setTopic(e.target.value)} className={CONTROL}>
                    {TOPICS.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-semibold text-[#1B3B1A]">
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
              <label className="block text-sm font-semibold text-[#1B3B1A]">
                <span className="mb-1.5 block">Message</span>
                {/* Kept short because the whole message travels in the link */}
                <textarea
                  required
                  rows={6}
                  maxLength={800}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`${CONTROL} resize-y font-normal`}
                />
              </label>
            </div>
            <button
              type="submit"
              className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B1A] px-6 py-3 text-sm font-bold text-[#F3FBE6] transition-colors duration-200 hover:bg-[#2E5D2C] sm:w-auto ${DARK_FOCUS}`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Open in Gmail
            </button>
            <p role="status" className="mt-4 min-h-12 text-sm leading-relaxed text-[#1B3B1A]">
              {opened > 0 && (
                <>
                  <strong>Your message is not sent yet.</strong> Press send in Gmail. If it didn't open, write to{' '}
                  <a href={`mailto:${EVENT_INFO.chapterEmail}`} className={`rounded font-semibold underline underline-offset-2 [overflow-wrap:anywhere] ${DARK_FOCUS}`}>
                    {EVENT_INFO.chapterEmail}
                  </a>
                  .
                </>
              )}
            </p>
          </form>
          <CornerScene plays={opened} />
        </div>
      </section>
    </>
  );
}
