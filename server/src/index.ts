import express, { type ErrorRequestHandler, type Response } from 'express';
import { pool, saveRegistration } from './db.js';
import { REGISTRATION_OPEN } from './registrationOpen.js';
import { registrationSchema } from './validation.js';

const app = express();
app.disable('x-powered-by');
// Vercel sets the visitor's IP header itself, so it can only be trusted there
app.set('trust proxy', Boolean(process.env.VERCEL));

app.use('/api', (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
app.use(express.json({ limit: '20kb' }));

function sendError(res: Response, status: number, code: string, message: string, fields?: Record<string, string>) {
  res.status(status).json({ error: { code, message, fields } });
}

/** Database errors are logged by code only, because their text can contain personal data */
function logError(context: string, error: unknown) {
  console.error(context, (error as { code?: string } | null)?.code ?? 'unknown error');
}

// Simple in-memory limit: 30 valid submissions per IP per hour. College Wi-Fi often shares one IP.
const LIMIT = 30;
const HOUR = 60 * 60 * 1000;
const hits = new Map<string, number>();
let resetAt = 0;

function overLimit(ip: string) {
  if (Date.now() >= resetAt) {
    hits.clear();
    resetAt = Date.now() + HOUR;
  }
  const count = (hits.get(ip) ?? 0) + 1;
  hits.set(ip, count);
  return count > LIMIT;
}

const DUPLICATES: Record<string, { field: string; message: string }> = {
  registrations_team_name_key: { field: 'teamName', message: 'This team name is already registered.' },
  registrations_leader_email_key: {
    field: 'leaderEmail',
    message: 'This email has already registered a team.',
  },
};

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  } catch (error) {
    logError('Health check failed:', error);
    sendError(res, 503, 'DATABASE_UNAVAILABLE', 'The database is not available right now.');
  }
});

app.post('/api/registrations', async (req, res) => {
  if (!REGISTRATION_OPEN) {
    return sendError(res, 403, 'REGISTRATION_CLOSED', 'Registration is closed.');
  }

  // Honeypot: people never see this field, so only bots fill it in
  if (req.body?.website) {
    return sendError(res, 400, 'REJECTED', 'This registration could not be accepted.');
  }

  const result = registrationSchema.safeParse(req.body ?? {});
  if (!result.success) {
    const fields: Record<string, string> = {};
    for (const issue of result.error.issues) {
      if (issue.path.length) fields[issue.path.join('.')] ??= issue.message;
    }
    return sendError(res, 400, 'INVALID_INPUT', 'Please check the highlighted fields.', fields);
  }

  if (overLimit(req.ip ?? 'unknown')) {
    return sendError(res, 429, 'TOO_MANY_REQUESTS', 'Too many registrations from this network. Please try again in an hour.');
  }

  try {
    const id = await saveRegistration(result.data);
    res.status(201).json({ entryNo: `HOV27-${String(id).padStart(4, '0')}` });
  } catch (error) {
    // The unique indexes decide, so two identical requests at once still create one team
    const { code, constraint } = error as { code?: string; constraint?: string };
    const duplicate = code === '23505' && DUPLICATES[constraint ?? ''];
    if (duplicate) {
      return sendError(res, 409, 'ALREADY_REGISTERED', duplicate.message, { [duplicate.field]: duplicate.message });
    }
    logError('Registration was not saved:', error);
    sendError(res, 500, 'NOT_SAVED', 'Your registration was not saved. Please try again.');
  }
});

app.use((_req, res) => sendError(res, 404, 'NOT_FOUND', 'Not found.'));

const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error?.type === 'entity.too.large') return sendError(res, 413, 'TOO_LARGE', 'The request is too large.');
  if (error?.status >= 400 && error?.status < 500) return sendError(res, 400, 'BAD_REQUEST', 'The request could not be read.');
  logError('Unexpected error:', error);
  sendError(res, 500, 'SERVER_ERROR', 'Something went wrong. Please try again.');
};
app.use(handleError);

// Vercel uses the exported app. Locally, listen on this computer only.
if (!process.env.VERCEL) {
  const port = Number(process.env.PORT) || 3001;
  app.listen(port, '127.0.0.1', (error) => {
    if (error) logError('Server could not start:', error);
    else console.log(`API running at http://127.0.0.1:${port}/api/health`);
  });
}

export default app;
