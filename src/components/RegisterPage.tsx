import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { REGISTRATION_OPEN } from '../../server/src/registrationOpen';
import { EVENT_INFO } from '../data/hackathonData';
import { BackgroundWordmark } from './BackgroundWordmark';
import { GoalShot } from './GoalShot';
import { MatchTicket } from './MatchTicket';
import { PitchSurface } from './Pitch';
import { BlurFadeIn } from './TextAnimations';
import { UiverseRegisterButton } from './UiverseRegisterButton';

interface Member {
  name: string;
  email: string;
  college: string;
  year: string;
}

/** Same field names as the API. Years stay text until they are sent. */
interface Sheet {
  teamName: string;
  track: 'open' | 'first-year';
  size: 3 | 4;
  college: string;
  leaderName: string;
  leaderEmail: string;
  leaderPhone: string;
  leaderYear: string;
  /** Always three, so switching from 4 to 3 and back loses nothing */
  members: Member[];
}

type Errors = Record<string, string>;

const STEPS = ['Team', 'Members', 'Review'];
const TRACKS = { open: 'Open Track', 'first-year': 'First-Year Track' };
const EMPTY_MEMBER: Member = { name: '', email: '', college: '', year: '' };
const EMPTY_SHEET: Sheet = {
  teamName: '',
  track: 'open',
  size: 4,
  college: '',
  leaderName: '',
  leaderEmail: '',
  leaderPhone: '',
  leaderYear: '',
  members: [EMPTY_MEMBER, EMPTY_MEMBER, EMPTY_MEMBER],
};
const DRAFT_KEY = 'hackovation-team-sheet';
/** The ball reaches the net after 650ms; the stamp lands once it has dropped */
const STAMP_DELAY = 1150;

const ROUNDS = [
  {
    title: 'Round 01 · Ideation',
    text: 'Submit a PDF proposal covering your problem statement, solution, tech stack, and wireframes. Shortlisted teams advance on campus.',
  },
  {
    title: 'Round 02 · 30-Hour Build',
    text: 'Build your working prototype offline at IIIT Kota with mentor guidance, mid-evaluation checkpoints, and surprise technical twists.',
  },
  {
    title: 'Round 03 · Final Showcase',
    text: 'Present live demos to our industry jury and compete for cash prizes, subscriptions, merchandise, and first-year awards.',
  },
];

function loadDraft(): { sheet: Sheet; step: number } {
  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '');
    if (saved.sheet.members.length === 3) return { sheet: { ...EMPTY_SHEET, ...saved.sheet }, step: saved.step };
  } catch {
    // No draft, or storage is blocked
  }
  return { sheet: EMPTY_SHEET, step: 0 };
}

/** The same rules as the server, so mistakes show up before sending. The server still checks everything. */
function check(sheet: Sheet): Errors {
  const errors: Errors = {};
  const need = (key: string, value: string, message: string) => {
    if (!value.trim()) errors[key] = message;
  };
  const email = (key: string, value: string) => {
    if (!value.trim()) errors[key] = 'Enter an email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) errors[key] = 'Enter a valid email address.';
  };
  const year = (key: string, value: string) => {
    if (!value) errors[key] = 'Choose a year.';
    else if (sheet.track === 'first-year' && value !== '1') errors[key] = 'Everyone on a First-Year Track team must be in year 1.';
  };

  need('teamName', sheet.teamName, 'Enter a team name.');
  need('college', sheet.college, 'Enter a college.');
  need('leaderName', sheet.leaderName, "Enter the leader's name.");
  email('leaderEmail', sheet.leaderEmail);
  if (!sheet.leaderPhone.trim()) errors.leaderPhone = 'Enter a phone number.';
  else if (!/^(\+?91|0)?[6-9]\d{9}$/.test(sheet.leaderPhone.replace(/[\s()-]/g, '')))
    errors.leaderPhone = 'Enter a valid 10-digit Indian mobile number.';
  year('leaderYear', sheet.leaderYear);
  sheet.members.slice(0, sheet.size - 1).forEach((member, i) => {
    need(`members.${i}.name`, member.name, "Enter the member's name.");
    email(`members.${i}.email`, member.email);
    need(`members.${i}.college`, member.college, 'Enter a college.');
    year(`members.${i}.year`, member.year);
  });
  return errors;
}

const stepOf = (key: string) => (key.startsWith('members') ? 1 : 0);
const fieldId = (key: string) => `field-${key.replaceAll('.', '-')}`;

const BUTTON =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B1A]';
const LIGHT_BUTTON = `${BUTTON} border border-[#1B3B1A]/35 text-[#1B3B1A] hover:bg-[#E4F3D2]`;
const CONTROL =
  'w-full rounded-md border bg-white px-3.5 py-2.5 text-base text-[#1B3B1A] placeholder-[#5F735E] focus-visible:border-[#1B3B1A] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2E5D2C] sm:text-sm';

/** Label, control and error message, wired together for screen readers */
function Field({
  name,
  label,
  hint,
  error,
  children,
}: {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  children: (props: { id: string; className: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => ReactNode;
}) {
  const id = fieldId(name);
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-[#1B3B1A]">
        {label}
      </label>
      {children({
        id,
        className: `${CONTROL} ${error ? 'border-[#A32116]' : 'border-[#1B3B1A]/40'}`,
        'aria-invalid': !!error,
        'aria-describedby': describedBy || undefined,
      })}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-[#4B644A]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-[#A32116]">
          {error}
        </p>
      )}
    </div>
  );
}

function YearSelect({
  value,
  onChange,
  ...props
}: {
  value: string;
  onChange: (year: string) => void;
  id: string;
  className: string;
}) {
  return (
    <select {...props} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Choose a year</option>
      {[1, 2, 3, 4, 5].map((year) => (
        <option key={year} value={year}>
          Year {year}
        </option>
      ))}
    </select>
  );
}

/** Two radio buttons drawn as a pair of tabs */
function Choice<T extends string | number>({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: [T, string][];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold text-[#1B3B1A]">{legend}</legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map(([option, label]) => (
          <label
            key={option}
            className="cursor-pointer rounded-md border border-[#1B3B1A]/40 bg-white px-2 py-2.5 text-center text-sm font-semibold text-[#1B3B1A] transition-colors duration-200 hover:bg-[#E4F3D2] has-checked:border-[#1B3B1A] has-checked:bg-[#1B3B1A] has-checked:text-[#F3FBE6] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#2E5D2C]"
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={value === option}
              onChange={() => onChange(option)}
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function RegisterPage() {
  const [draft] = useState(loadDraft);
  const [sheet, setSheet] = useState(draft.sheet);
  const [step, setStep] = useState(draft.step);
  const [errors, setErrors] = useState<Errors>({});
  const [website, setWebsite] = useState('');
  const [closed, setClosed] = useState(!REGISTRATION_OPEN);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [entryNo, setEntryNo] = useState<string | null>(null);
  const [stamped, setStamped] = useState(false);
  const [copyNote, setCopyNote] = useState('');
  const sendingRef = useRef(false);
  /** Element to focus after the next render */
  const focusRef = useRef<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // The draft stays in this tab only, and goes once the server has the team
  useEffect(() => {
    try {
      if (entryNo) sessionStorage.removeItem(DRAFT_KEY);
      else sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ sheet, step }));
    } catch {
      // Storage is blocked: the form still works without a draft
    }
  }, [sheet, step, entryNo]);

  useEffect(() => {
    if (!focusRef.current) return;
    const target = document.getElementById(focusRef.current);
    target?.focus({ preventScroll: true });
    // A new panel is shown from its top, so the goal is on screen when the ball is kicked
    if (focusRef.current.endsWith('-title')) panelRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    else target?.scrollIntoView({ block: 'center', behavior: 'instant' });
    focusRef.current = null;
  });

  useEffect(() => {
    if (!entryNo) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setStamped(true), reduced ? 0 : STAMP_DELAY);
    return () => window.clearTimeout(timer);
  }, [entryNo]);

  /** Updates the sheet and clears the messages that the change may have fixed */
  const update = (change: Partial<Sheet>, ...fixed: string[]) => {
    setSheet((old) => ({ ...old, ...change }));
    setErrors((old) => Object.fromEntries(Object.entries(old).filter(([key]) => !fixed.includes(key))));
    setFailure(null);
  };
  const updateMember = (index: number, field: keyof Member, value: string) =>
    update(
      { members: sheet.members.map((member, i) => (i === index ? { ...member, [field]: value } : member)) },
      `members.${index}.${field}`
    );
  const setTrack = (track: Sheet['track']) =>
    update({ track }, 'track', 'leaderYear', 'members.0.year', 'members.1.year', 'members.2.year');

  const goTo = (next: number) => {
    setStep(next);
    setErrors({});
    focusRef.current = 'sheet-title';
  };

  /** Shows the errors, on the step that holds the first one, and focuses that field */
  const showErrors = (found: Errors) => {
    // Page order, whatever order the server listed them in
    const order = ['teamName', 'track', 'college', 'leaderName', 'leaderEmail', 'leaderPhone', 'leaderYear'];
    const rank = (key: string) => (order.includes(key) ? order.indexOf(key) : order.length);
    const first = Object.keys(found).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))[0];
    setErrors(found);
    setStep(stepOf(first));
    focusRef.current = fieldId(first);
  };

  const fail = (message: string) => {
    setFailure(message);
    focusRef.current = 'send-failure';
  };

  const send = async () => {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setSending(true);
    setFailure(null);
    const { size, leaderYear, members, ...team } = sheet;

    try {
      const response = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...team,
          website,
          leaderYear: Number(leaderYear),
          members: members.slice(0, size - 1).map((member) => ({ ...member, year: Number(member.year) })),
        }),
        signal: AbortSignal.timeout(30_000),
      });
      const body = await response.json();

      if (response.status === 201 && /^HOV27-\d{4,}$/.test(body.entryNo)) {
        setEntryNo(body.entryNo);
        focusRef.current = 'registered-title';
      } else if (response.ok) {
        throw new Error('Unexpected answer');
      } else if (body.error?.code === 'REGISTRATION_CLOSED') {
        setClosed(true);
      } else if (body.error?.fields && Object.keys(body.error.fields).length) {
        showErrors(body.error.fields);
        setFailure('Your team is not registered yet. Please fix the marked field and send it again.');
      } else {
        fail(`Your team is not registered. ${body.error?.message ?? 'Please try again.'}`);
      }
    } catch {
      // No readable answer, so the save may or may not have happened
      fail(
        `We couldn't confirm your registration. Check your connection and try again. If it then says your team name is taken, your first try may have worked: email ${EVENT_INFO.chapterEmail} to check.`
      );
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.entries(check(sheet)).filter(([key]) => stepOf(key) <= step));
    if (Object.keys(found).length) showErrors(found);
    else if (step < 2) goTo(step + 1);
    else void send();
  };

  const copyEntryNo = async () => {
    try {
      await navigator.clipboard.writeText(entryNo ?? '');
      setCopyNote('Copied');
    } catch {
      setCopyNote("Couldn't copy. Please select the number instead.");
    }
  };

  const members = sheet.members.slice(0, sheet.size - 1);

  return (
    <>
      <section className="relative isolate overflow-hidden pt-14 pb-20 lg:pt-20 lg:pb-28">
        <BackgroundWordmark variant="stencil" className="items-start pt-6" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 max-w-3xl lg:mb-14">
            <BlurFadeIn as="h1" className="font-display mb-4 text-4xl font-semibold tracking-[-0.025em] text-[#1B3B1A] sm:text-5xl lg:text-6xl">
              Register your team for <span className="italic text-[#2E5D2C]">30 hours of building.</span>
            </BlurFadeIn>
            <BlurFadeIn as="p" delay={80} className="max-w-2xl text-base leading-relaxed text-[#4B644A] sm:text-lg">
              {EVENT_INFO.participants} Teams have {EVENT_INFO.teamSize}, and first-year teams get their own track.
            </BlurFadeIn>
          </div>

          {closed ? (
            <div role="status" className="max-w-2xl rounded-lg border border-[#1B3B1A]/25 bg-[#FBFDF8] p-7 sm:p-9">
              <h2 className="font-display mb-3 text-3xl font-semibold text-[#1B3B1A]">Registration is closed</h2>
              <p className="leading-relaxed text-[#4B644A]">
                We are not taking new teams right now. For questions, write to{' '}
                <a
                  href={`mailto:${EVENT_INFO.chapterEmail}`}
                  className="font-semibold text-[#2E5D2C] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]"
                >
                  {EVENT_INFO.chapterEmail}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div ref={panelRef} className="scroll-mt-28 rounded-lg border border-[#1B3B1A]/25 bg-[#FBFDF8] p-5 shadow-[0_1px_3px_rgba(27,59,26,0.1)] sm:p-9 lg:col-span-7">
                {entryNo ? (
                  <div>
                    <GoalShot />
                    <h2
                      id="registered-title"
                      tabIndex={-1}
                      className="font-display mt-7 mb-2 text-3xl font-semibold text-[#1B3B1A] outline-none sm:text-4xl"
                    >
                      Goal! Your team is registered.
                    </h2>
                    <p className="leading-relaxed text-[#4B644A]">
                      Keep your entry number safe. We don&apos;t send a confirmation email, so copy it or download your
                      ticket before you leave this page.
                    </p>
                    <div className="mt-6 flex min-h-24 flex-wrap items-end justify-between gap-4 border-y-[3px] border-double border-[#1B3B1A]/35 py-5" aria-live="polite">
                      {stamped && (
                        <>
                          <p>
                            <span className="block text-sm font-semibold text-[#2E5D2C]">Entry number</span>
                            <span className="font-mono text-3xl font-medium text-[#1B3B1A] sm:text-4xl">{entryNo}</span>
                          </p>
                          <div className="flex items-center gap-3">
                            <button type="button" onClick={copyEntryNo} className={LIGHT_BUTTON}>
                              {copyNote === 'Copied' ? (
                                <Check className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <Copy className="h-4 w-4" aria-hidden="true" />
                              )}
                              {copyNote === 'Copied' ? 'Copied' : 'Copy number'}
                            </button>
                          </div>
                          {copyNote && copyNote !== 'Copied' && <p className="w-full text-sm text-[#4B644A]">{copyNote}</p>}
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submit} noValidate>
                    <ol className="mb-7 grid grid-cols-3 gap-2">
                      {STEPS.map((name, i) => (
                        <li
                          key={name}
                          aria-current={i === step ? 'step' : undefined}
                          className={`border-t-[3px] pt-2 text-sm ${
                            i <= step ? 'border-[#2E5D2C] text-[#1B3B1A]' : 'border-[#1B3B1A]/20 text-[#4B644A]'
                          } ${i === step ? 'font-bold' : 'font-medium'}`}
                        >
                          {name}
                          {i < step && <span className="sr-only"> (done)</span>}
                        </li>
                      ))}
                    </ol>

                    <h2 id="sheet-title" tabIndex={-1} className="font-display mb-6 text-3xl font-semibold text-[#1B3B1A] outline-none">
                      {['Team sheet', 'Team members', 'Check your team sheet'][step]}
                    </h2>

                    {/* Left empty by people; bots tend to fill it in */}
                    <div className="absolute -left-[9999px]" aria-hidden="true">
                      <label>
                        Leave this empty
                        <input
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                        />
                      </label>
                    </div>

                    {step === 0 && (
                      <div className="space-y-5">
                        <Field name="teamName" label="Team name" error={errors.teamName}>
                          {(props) => (
                            <input
                              {...props}
                              type="text"
                              maxLength={60}
                              autoComplete="off"
                              value={sheet.teamName}
                              onChange={(e) => update({ teamName: e.target.value }, 'teamName')}
                            />
                          )}
                        </Field>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Choice
                            name="track"
                            legend="Track"
                            value={sheet.track}
                            onChange={setTrack}
                            options={[
                              ['open', 'Open'],
                              ['first-year', 'First-Year'],
                            ]}
                          />
                          <Choice
                            name="size"
                            legend="Team size, with leader"
                            value={sheet.size}
                            onChange={(size) => update({ size }, 'members')}
                            options={[
                              [3, '3 members'],
                              [4, '4 members'],
                            ]}
                          />
                        </div>
                        <Field name="college" label="College" error={errors.college}>
                          {(props) => (
                            <input
                              {...props}
                              type="text"
                              maxLength={150}
                              autoComplete="organization"
                              value={sheet.college}
                              onChange={(e) => update({ college: e.target.value }, 'college')}
                            />
                          )}
                        </Field>

                        <h3 className="font-display border-t border-[#1B3B1A]/20 pt-6 text-xl font-semibold text-[#1B3B1A]">
                          Team leader (captain)
                        </h3>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field name="leaderName" label="Full name" error={errors.leaderName}>
                            {(props) => (
                              <input
                                {...props}
                                type="text"
                                maxLength={100}
                                autoComplete="name"
                                value={sheet.leaderName}
                                onChange={(e) => update({ leaderName: e.target.value }, 'leaderName')}
                              />
                            )}
                          </Field>
                          <Field name="leaderYear" label="Year of study" error={errors.leaderYear}>
                            {(props) => (
                              <YearSelect
                                {...props}
                                value={sheet.leaderYear}
                                onChange={(leaderYear) => update({ leaderYear }, 'leaderYear')}
                              />
                            )}
                          </Field>
                          <Field name="leaderEmail" label="Email" error={errors.leaderEmail}>
                            {(props) => (
                              <input
                                {...props}
                                type="email"
                                maxLength={254}
                                autoComplete="email"
                                value={sheet.leaderEmail}
                                onChange={(e) => update({ leaderEmail: e.target.value }, 'leaderEmail')}
                              />
                            )}
                          </Field>
                          <Field name="leaderPhone" label="Mobile number" hint="10-digit Indian number" error={errors.leaderPhone}>
                            {(props) => (
                              <input
                                {...props}
                                type="tel"
                                maxLength={20}
                                autoComplete="tel"
                                value={sheet.leaderPhone}
                                onChange={(e) => update({ leaderPhone: e.target.value }, 'leaderPhone')}
                              />
                            )}
                          </Field>
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div className="space-y-8">
                        <p className="text-[#4B644A]">
                          Add the {sheet.size - 1} members besides {sheet.leaderName.trim() || 'the leader'}. They can be
                          from different colleges.
                        </p>
                        {errors.members && (
                          <p id={fieldId('members')} tabIndex={-1} className="text-sm font-semibold text-[#A32116]">
                            {errors.members}
                          </p>
                        )}
                        {members.map((member, i) => (
                          <fieldset key={i} className="border-t border-[#1B3B1A]/20 pt-5">
                            <legend className="font-display pr-3 text-xl font-semibold text-[#1B3B1A]">Member {i + 2}</legend>
                            <div className="grid gap-5 sm:grid-cols-2">
                              <Field name={`members.${i}.name`} label="Full name" error={errors[`members.${i}.name`]}>
                                {(props) => (
                                  <input
                                    {...props}
                                    type="text"
                                    maxLength={100}
                                    autoComplete="off"
                                    value={member.name}
                                    onChange={(e) => updateMember(i, 'name', e.target.value)}
                                  />
                                )}
                              </Field>
                              <Field name={`members.${i}.year`} label="Year of study" error={errors[`members.${i}.year`]}>
                                {(props) => (
                                  <YearSelect {...props} value={member.year} onChange={(year) => updateMember(i, 'year', year)} />
                                )}
                              </Field>
                              <Field name={`members.${i}.email`} label="Email" error={errors[`members.${i}.email`]}>
                                {(props) => (
                                  <input
                                    {...props}
                                    type="email"
                                    maxLength={254}
                                    autoComplete="off"
                                    value={member.email}
                                    onChange={(e) => updateMember(i, 'email', e.target.value)}
                                  />
                                )}
                              </Field>
                              <Field name={`members.${i}.college`} label="College" error={errors[`members.${i}.college`]}>
                                {(props) => (
                                  <input
                                    {...props}
                                    type="text"
                                    maxLength={150}
                                    autoComplete="off"
                                    value={member.college}
                                    onChange={(e) => updateMember(i, 'college', e.target.value)}
                                  />
                                )}
                              </Field>
                            </div>
                          </fieldset>
                        ))}
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-6 text-[15px] text-[#1B3B1A]">
                        {[
                          {
                            title: sheet.teamName,
                            edit: 0,
                            label: 'Edit team',
                            lines: [`${TRACKS[sheet.track]} · ${sheet.size} members`, sheet.college],
                          },
                          {
                            title: `${sheet.leaderName} (leader)`,
                            edit: 0,
                            label: 'Edit leader',
                            lines: [`Year ${sheet.leaderYear}`, sheet.leaderEmail, sheet.leaderPhone],
                          },
                          ...members.map((member, i) => ({
                            title: member.name,
                            edit: 1,
                            label: `Edit member ${i + 2}`,
                            lines: [`Year ${member.year} · ${member.college}`, member.email],
                          })),
                        ].map((row) => (
                          <div key={row.label} className="flex items-start justify-between gap-4 border-b border-[#1B3B1A]/20 pb-5">
                            <div className="min-w-0 [overflow-wrap:anywhere]">
                              <h3 className="font-display text-xl font-semibold">{row.title}</h3>
                              {row.lines.map((line, i) => (
                                <p key={i} className="mt-1 text-[#4B644A]">
                                  {line}
                                </p>
                              ))}
                            </div>
                            <button
                              type="button"
                              disabled={sending}
                              onClick={() => goTo(row.edit)}
                              aria-label={row.label}
                              className="shrink-0 rounded px-1 text-sm font-semibold text-[#2E5D2C] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B1A]"
                            >
                              Edit
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {failure && (
                      <div
                        id="send-failure"
                        role="alert"
                        tabIndex={-1}
                        className="mt-7 flex gap-3.5 rounded-md border border-[#A32116]/45 bg-[#FDF3F1] p-4 text-sm leading-relaxed text-[#1B3B1A] outline-none"
                      >
                        {/* Referee's red card */}
                        <span className="mt-0.5 h-6 w-4 shrink-0 rotate-6 rounded-[3px] bg-[#C93A2B]" aria-hidden="true" />
                        <p>
                          <strong>{failure}</strong> Everything you typed is still here.
                        </p>
                      </div>
                    )}

                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                      {step > 0 ? (
                        <button type="button" disabled={sending} onClick={() => goTo(step - 1)} className={LIGHT_BUTTON}>
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          Back
                        </button>
                      ) : (
                        <span />
                      )}
                      {step < 2 ? (
                        <button type="submit" className={`${BUTTON} bg-[#1B3B1A] text-[#F3FBE6] hover:bg-[#2E5D2C]`}>
                          {step === 0 ? 'Next: members' : 'Next: review'}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      ) : (
                        <UiverseRegisterButton
                          type="submit"
                          disabled={sending}
                          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B1A]"
                        >
                          {sending ? 'Registering…' : 'Register team'}
                        </UiverseRegisterButton>
                      )}
                    </div>
                  </form>
                )}
              </div>

              <div className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:col-span-5 lg:max-w-[23rem]">
                <MatchTicket
                  teamName={sheet.teamName.replace(/\s+/g, ' ').trim()}
                  college={sheet.college.replace(/\s+/g, ' ').trim()}
                  track={TRACKS[sheet.track]}
                  size={sheet.size}
                  entryNo={stamped ? entryNo : null}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="rounds-title" className="relative isolate overflow-hidden py-16 text-[#F3FBE6] lg:py-20">
        <div className="absolute inset-0 -z-20">
          <PitchSurface tone="forest" />
        </div>
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 id="rounds-title" className="font-display mb-9 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
            How the three rounds work
          </h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {ROUNDS.map((round) => (
              <li key={round.title} className="border-t-2 border-[#F3FBE6]/70 pt-4">
                <h3 className="font-display mb-2 text-xl font-semibold">{round.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#E4F3D2]">{round.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
