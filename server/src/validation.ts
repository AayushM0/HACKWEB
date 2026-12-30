import { z } from 'zod';

const text = (label: string, max: number) =>
  z
    .string(`Enter ${label}.`)
    .transform((value) => value.replace(/\s+/g, ' ').trim())
    .pipe(
      z
        .string()
        .min(1, `Enter ${label}.`)
        .max(max, `Use ${max} characters or fewer.`)
        // Control characters and broken Unicode can't be stored in Postgres
        .regex(/^[^\p{Cc}\p{Cs}]*$/u, 'Remove the unsupported characters.')
    );

const email = z
  .string('Enter an email address.')
  .trim()
  .toLowerCase()
  .max(254, 'Use 254 characters or fewer.')
  .pipe(z.email('Enter a valid email address.'));

const year = z
  .number('Choose a year from 1 to 5.')
  .int('Choose a year from 1 to 5.')
  .min(1, 'Choose a year from 1 to 5.')
  .max(5, 'Choose a year from 1 to 5.');

// Accepts 9876543210, 09876543210 and +91 98765-43210. Always stored as +919876543210.
const phone = z
  .string('Enter a phone number.')
  .transform((value) => value.replace(/[\s()-]/g, ''))
  .pipe(z.string().regex(/^(\+?91|0)?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number.'))
  .transform((value) => `+91${value.slice(-10)}`);

const TEAM_SIZE = 'A team needs 3 or 4 members, including the leader.';
const FIRST_YEAR = 'Everyone on a First-Year Track team must be in year 1.';

export const registrationSchema = z
  .object({
    teamName: text('a team name', 60),
    track: z.enum(['open', 'first-year'], 'Choose a track.'),
    leaderName: text("the leader's name", 100),
    leaderEmail: email,
    leaderPhone: phone,
    leaderYear: year,
    college: text('a college', 150),
    members: z
      .array(
        z.object({ name: text("the member's name", 100), email, college: text('a college', 150), year }, 'Enter this member.'),
        TEAM_SIZE
      )
      .min(2, TEAM_SIZE)
      .max(3, TEAM_SIZE),
  })
  .superRefine((team, ctx) => {
    if (team.track !== 'first-year') return;
    if (team.leaderYear !== 1) ctx.addIssue({ code: 'custom', path: ['leaderYear'], message: FIRST_YEAR });
    team.members.forEach((member, i) => {
      if (member.year !== 1) ctx.addIssue({ code: 'custom', path: ['members', i, 'year'], message: FIRST_YEAR });
    });
  });
