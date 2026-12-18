// The /secret page: people who find it claim a coffee with FRATUM's founder and a 1/1 tee.
// GET  /api/secret  -> { ok, left, limit }
// POST /api/secret  { name, email, emirate, instagram?, adult: true }
//   -> { ok, status: "claimed" | "already", finder }   or 409 { status: "full" }
// Claims are kept in the project's Neon Postgres database, table secret_finders.
// Only the first SECRET_COFFEES finders can claim (a Vercel environment variable; 10 if not set).
import { neon } from '@neondatabase/serverless';

const URL = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const n = Number.parseInt(process.env.SECRET_COFFEES ?? '', 10);
const LIMIT = Number.isFinite(n) && n >= 0 ? n : 10;
const EMIRATES = ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'];

let sql, ready;
function db() {
  sql ??= neon(URL);
  ready ??= sql`create table if not exists secret_finders (
    id bigint generated always as identity primary key,
    name text not null check (char_length(name) between 1 and 80),
    email text not null unique check (char_length(email) <= 254 and email like '%_@_%'),
    emirate text not null,
    instagram text check (instagram ~ '^[A-Za-z0-9._]{1,30}$'),
    created_at timestamptz not null default now()
  )`.catch(e => {                       // two first-ever requests can race to create the table;
    if (e.code !== '23505' && e.code !== '42P07') throw e;   // the loser can carry on
  });
  return ready;
}
const left = async () => Math.max(0, LIMIT - (await sql`select count(*)::int as n from secret_finders`)[0].n);
const finderNo = async id => (await sql`select count(*)::int as n from secret_finders where id <= ${id}`)[0].n;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Use GET or POST.' });
  }
  if (!URL) return res.status(503).json({ error: 'This opens in a moment. Please try again soon.' });

  if (req.method === 'GET') {
    try {
      await db();
      return res.status(200).json({ ok: true, left: await left(), limit: LIMIT });
    } catch (e) {
      console.error('secret count failed', e);
      ready = undefined;
      return res.status(500).json({ error: 'Something went wrong. Please try again.' });
    }
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};
  if (body.company) return res.status(200).json({ ok: true, status: 'claimed', finder: null });   // a bot filled the hidden field

  const name = String(body.name || '').trim().replace(/\s+/g, ' ');
  const email = String(body.email || '').trim().toLowerCase();
  const emirate = String(body.emirate || '');
  const ig = String(body.instagram || '').trim().replace(/^@+/, '') || null;
  if (!name || name.length > 80) return res.status(400).json({ error: 'Tell us your name.' });
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Enter an email address like you@example.com.' });
  if (!EMIRATES.includes(emirate)) return res.status(400).json({ error: 'Choose your emirate.' });
  if (ig && !/^[A-Za-z0-9._]{1,30}$/.test(ig)) return res.status(400).json({ error: 'Instagram handles use letters, numbers, dots and underscores.' });
  if (body.adult !== true) return res.status(400).json({ error: "This one is for over-18s. Tick the box to confirm you're 18 or over." });

  try {
    await db();
    const rows = await sql`insert into secret_finders (name, email, emirate, instagram)
                           select ${name}, ${email}, ${emirate}, ${ig}
                           where (select count(*) from secret_finders) < ${LIMIT}
                           on conflict (email) do nothing returning id`;
    if (rows.length) return res.status(200).json({ ok: true, status: 'claimed', finder: await finderNo(rows[0].id) });
    const prev = await sql`select id from secret_finders where email = ${email}`;
    if (prev.length) return res.status(200).json({ ok: true, status: 'already', finder: await finderNo(prev[0].id) });
    return res.status(409).json({ ok: false, status: 'full', limit: LIMIT, error: 'All the coffees are claimed.' });
  } catch (e) {
    console.error('secret claim failed', e);
    ready = undefined;
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
}
