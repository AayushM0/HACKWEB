import pg from 'pg';

export interface Registration {
  teamName: string;
  track: 'open' | 'first-year';
  leaderName: string;
  leaderEmail: string;
  leaderPhone: string;
  leaderYear: number;
  college: string;
  /** The other 2 or 3 members, without the leader */
  members: { name: string; email: string; college: string; year: number }[];
}

if (!process.env.NEON_DB) throw new Error('NEON_DB is missing. Add it to server/.env.');

export const pool = new pg.Pool({
  // verify-full always checks the database server's certificate
  connectionString: process.env.NEON_DB.replace('sslmode=require', 'sslmode=verify-full'),
  max: 5,
  connectionTimeoutMillis: 15_000,
});

// Without this, a dropped idle connection would crash the server
pool.on('error', () => console.error('A database connection was lost.'));

export async function createTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS registrations (
      id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      team_name text NOT NULL,
      track text NOT NULL CHECK (track IN ('open', 'first-year')),
      leader_name text NOT NULL,
      leader_email text NOT NULL,
      leader_phone text NOT NULL,
      college text NOT NULL,
      members jsonb NOT NULL,
      leader_year smallint NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );
    CREATE UNIQUE INDEX IF NOT EXISTS registrations_team_name_key ON registrations (lower(team_name));
    CREATE UNIQUE INDEX IF NOT EXISTS registrations_leader_email_key ON registrations (lower(leader_email));
  `);
}

/** Saves one team and returns its id. The entry number (HOV27-0001) is made from this id. */
export async function saveRegistration(r: Registration): Promise<number> {
  const { rows } = await pool.query<{ id: number }>(
    `INSERT INTO registrations
       (team_name, track, leader_name, leader_email, leader_phone, college, members, leader_year)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id`,
    [r.teamName, r.track, r.leaderName, r.leaderEmail, r.leaderPhone, r.college, JSON.stringify(r.members), r.leaderYear]
  );
  return rows[0]!.id;
}

// npm run db:setup
if (process.argv.includes('--setup')) {
  try {
    await createTable();
    console.log('Table ready');
  } catch (error) {
    // Only the code: full connection errors can contain the connection string
    console.error('Setup failed:', (error as { code?: string }).code ?? 'check NEON_DB in server/.env');
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}
