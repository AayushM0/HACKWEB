import { ArrowRight, Calendar, CheckCircle2, GraduationCap, Loader2, Mail, MapPin, Users } from 'lucide-react';
import { useState } from 'react';
import { EVENT_INFO } from '../data/hackathonData';
import { BlurFadeIn } from './TextAnimations';

export function RegisterPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [teamName, setTeamName] = useState('');
  const [leaderName, setLeaderName] = useState('');
  const [email, setEmail] = useState('');
  const [institute, setInstitute] = useState('');
  const [teamSize, setTeamSize] = useState<'3' | '4'>('4');
  const [track, setTrack] = useState<'open' | 'first-year'>('open');

  const buildMailtoHref = () => {
    const trackLabel = track === 'first-year' ? 'First-Year Track' : 'Open Track';
    const subject = `Hack-O-Vation 2027 Pre-Registration: ${teamName}`;
    const body = [
      'Hack-O-Vation 2027 — Team Pre-Registration',
      '-----------------------------------------',
      `Team Name: ${teamName}`,
      `Team Leader: ${leaderName}`,
      `Leader Email: ${email}`,
      `College / Institute: ${institute}`,
      `Team Size: ${teamSize} Members`,
      `Category: ${trackLabel}`,
    ].join('\n');

    return `mailto:aayushmittal0813@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setSendError(null);

    const trackLabel = track === 'first-year' ? 'First-Year Track' : 'Open Track';

    try {
      const response = await fetch('https://formsubmit.co/ajax/aayushmittal0813@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Hack-O-Vation 2027 Pre-Registration: ${teamName}`,
          _template: 'table',
          'Team Name': teamName,
          'Team Leader': leaderName,
          'Leader Email': email,
          'College / Institute': institute,
          'Team Size': `${teamSize} Members`,
          Category: trackLabel,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send registration');
      }

      setSubmitted(true);
    } catch {
      setSendError('Could not auto-send right now. Please use the email draft button below.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-14 border-b border-[#1B3B1A]/15 pb-12">
          <p className="font-mono mb-3 text-xs font-medium uppercase tracking-widest text-[#2E5D2C]">
            Hack-O-Vation 2027 · Registration
          </p>
          <BlurFadeIn as="h1" delay={80} className="font-display mb-4 max-w-3xl text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
            Register your team for{' '}
            <span className="italic text-[#2E5D2C]">30 hours of building.</span>
          </BlurFadeIn>
          <BlurFadeIn as="p" delay={140} className="max-w-2xl text-base leading-relaxed text-[#4B644A] sm:text-lg">
            Open to all engineering students enrolled at recognized institutions, with a
            dedicated recognition category for first-year teams.
          </BlurFadeIn>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 border border-[#1B3B1A]/15 bg-[#ECE8DC]/75 px-4 py-2 font-mono text-xs font-medium text-[#1B3B1A]">
              <Calendar className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
              {EVENT_INFO.proposedDates}
            </span>
            <span className="inline-flex items-center gap-2 border border-[#1B3B1A]/15 bg-[#ECE8DC]/75 px-4 py-2 font-mono text-xs font-medium text-[#1B3B1A]">
              <MapPin className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
              {EVENT_INFO.location}
            </span>
            <span className="inline-flex items-center gap-2 border border-[#1B3B1A]/15 bg-[#ECE8DC]/75 px-4 py-2 font-mono text-xs font-medium text-[#1B3B1A]">
              <Users className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
              {EVENT_INFO.teamSize}
            </span>
            <span className="inline-flex items-center gap-2 border border-[#1B3B1A]/15 bg-[#ECE8DC]/75 px-4 py-2 font-mono text-xs font-medium text-[#1B3B1A]">
              <GraduationCap className="h-3.5 w-3.5 text-[#2E5D2C]" aria-hidden="true" />
              Inter-College + First-Year Track
            </span>
          </div>
        </div>

        {/* Registration Grid */}
        <div className="grid grid-cols-1 gap-px border border-[#1B3B1A]/15 bg-[#1B3B1A]/15 lg:grid-cols-12">
          {/* Left: Form */}
          <div className="bg-[#F7F5EE] p-8 lg:col-span-7 lg:p-10">
            {submitted ? (
              <div className="py-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B3B1A] text-[#8FCF6A]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-display mb-3 text-3xl font-semibold text-[#1B3B1A]">
                  Pre-registration recorded for {teamName || 'your team'}!
                </h2>
                <p className="mb-6 text-sm leading-relaxed text-[#4B644A] sm:text-base">
                  We&apos;ve noted your interest for{' '}
                  <span className="font-semibold text-[#1B3B1A]">{leaderName}</span> ({teamSize}{' '}
                  members · {track === 'first-year' ? 'First-Year Track' : 'Open Track'}).
                  Official Round 1 problem statements and submission links will be sent to{' '}
                  <span className="font-mono text-[#1B3B1A]">{email}</span>.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#1B3B1A] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F3FBE6] transition-colors hover:bg-[#2E5D2C]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setTeamName('');
                    }}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#1B3B1A]/25 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#1B3B1A] transition-colors hover:bg-[#ECE8DC]"
                  >
                    Register another team
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="font-display mb-1 text-2xl font-semibold text-[#1B3B1A]">
                    Team Pre-Registration
                  </h2>
                  <p className="text-sm text-[#4B644A]">
                    Reserve your team&apos;s spot for early updates and Round 1 ideation guidelines.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="team-name"
                      className="font-mono mb-2 block text-xs font-medium uppercase tracking-wider text-[#1B3B1A]"
                    >
                      Team Name
                    </label>
                    <input
                      id="team-name"
                      type="text"
                      required
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      placeholder="e.g. ByteBuilders"
                      className="w-full rounded-sm border border-[#1B3B1A]/20 bg-white/80 px-4 py-2.5 text-sm text-[#1B3B1A] placeholder-[#4B644A]/55 focus:border-[#1B3B1A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="leader-name"
                      className="font-mono mb-2 block text-xs font-medium uppercase tracking-wider text-[#1B3B1A]"
                    >
                      Team Leader
                    </label>
                    <input
                      id="leader-name"
                      type="text"
                      required
                      value={leaderName}
                      onChange={(e) => setLeaderName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-sm border border-[#1B3B1A]/20 bg-white/80 px-4 py-2.5 text-sm text-[#1B3B1A] placeholder-[#4B644A]/55 focus:border-[#1B3B1A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="leader-email"
                      className="font-mono mb-2 block text-xs font-medium uppercase tracking-wider text-[#1B3B1A]"
                    >
                      Email Address
                    </label>
                    <input
                      id="leader-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@college.ac.in"
                      className="w-full rounded-sm border border-[#1B3B1A]/20 bg-white/80 px-4 py-2.5 text-sm text-[#1B3B1A] placeholder-[#4B644A]/55 focus:border-[#1B3B1A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="institute"
                      className="font-mono mb-2 block text-xs font-medium uppercase tracking-wider text-[#1B3B1A]"
                    >
                      College / Institute
                    </label>
                    <input
                      id="institute"
                      type="text"
                      required
                      value={institute}
                      onChange={(e) => setInstitute(e.target.value)}
                      placeholder="e.g. IIIT Kota"
                      className="w-full rounded-sm border border-[#1B3B1A]/20 bg-white/80 px-4 py-2.5 text-sm text-[#1B3B1A] placeholder-[#4B644A]/55 focus:border-[#1B3B1A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <span className="font-mono mb-2 block text-xs font-medium uppercase tracking-wider text-[#1B3B1A]">
                      Team Size
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['3', '4'] as const).map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setTeamSize(size)}
                          aria-pressed={teamSize === size}
                          className={`rounded-sm border py-2.5 font-mono text-xs font-semibold transition-colors ${
                            teamSize === size
                              ? 'border-[#1B3B1A] bg-[#1B3B1A] text-[#F3FBE6]'
                              : 'border-[#1B3B1A]/20 bg-white/70 text-[#1B3B1A] hover:bg-[#ECE8DC]'
                          }`}
                        >
                          {size} Members
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-mono mb-2 block text-xs font-medium uppercase tracking-wider text-[#1B3B1A]">
                      Category
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setTrack('open')}
                        aria-pressed={track === 'open'}
                        className={`rounded-sm border py-2.5 font-mono text-xs font-semibold transition-colors ${
                          track === 'open'
                            ? 'border-[#1B3B1A] bg-[#1B3B1A] text-[#F3FBE6]'
                            : 'border-[#1B3B1A]/20 bg-white/70 text-[#1B3B1A] hover:bg-[#ECE8DC]'
                        }`}
                      >
                        Open Track
                      </button>
                      <button
                        type="button"
                        onClick={() => setTrack('first-year')}
                        aria-pressed={track === 'first-year'}
                        className={`rounded-sm border py-2.5 font-mono text-xs font-semibold transition-colors ${
                          track === 'first-year'
                            ? 'border-[#1B3B1A] bg-[#1B3B1A] text-[#F3FBE6]'
                            : 'border-[#1B3B1A]/20 bg-white/70 text-[#1B3B1A] hover:bg-[#ECE8DC]'
                        }`}
                      >
                        First-Year
                      </button>
                    </div>
                  </div>
                </div>

                {sendError && (
                  <div className="rounded-sm border border-[#1B3B1A]/25 bg-[#ECE8DC] p-4 text-xs text-[#1B3B1A]">
                    <p className="mb-2 font-medium">{sendError}</p>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 font-mono font-semibold underline"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Email Draft</span>
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#1B3B1A] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F3FBE6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2E5D2C] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Pre-Registration...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Pre-Registration</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right: 3-Round Process */}
          <div className="bg-[#ECE8DC]/60 p-8 lg:col-span-5 lg:p-10">
            <p className="font-mono mb-3 text-xs font-semibold uppercase tracking-widest text-[#2E5D2C]">
              How Selection Works
            </p>
            <h3 className="font-display mb-6 text-2xl font-semibold text-[#1B3B1A]">
              Three-Round Format
            </h3>
            <div className="space-y-6">
              <div className="border-l-2 border-[#1B3B1A] pl-4">
                <p className="font-mono text-xs font-semibold text-[#2E5D2C]">
                  Round 01 · Ideation
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#4B644A]">
                  Submit a PDF proposal covering your problem statement, solution, tech
                  stack, and wireframes. Shortlisted teams advance on campus.
                </p>
              </div>
              <div className="border-l-2 border-[#5B8F43] pl-4">
                <p className="font-mono text-xs font-semibold text-[#2E5D2C]">
                  Round 02 · 30-Hour Build
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#4B644A]">
                  Build your working prototype offline at IIIT Kota with mentor guidance,
                  mid-evaluation checkpoints, and surprise technical twists.
                </p>
              </div>
              <div className="border-l-2 border-[#5B8F43] pl-4">
                <p className="font-mono text-xs font-semibold text-[#2E5D2C]">
                  Round 03 · Final Showcase
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#4B644A]">
                  Present live demos to our industry jury and compete for cash prizes,
                  subscriptions, merchandise, and first-year awards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
