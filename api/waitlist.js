// POST /api/waitlist  { email, size?: "S" | "M" | "L" }
// Saves a waitlist sign-up for Drop #001 in the project's Neon Postgres database.
import { neon } from '@neondatabase/serverless';

const URL = process.env.DATABASE_URL || process.env.POSTGRES_URL;
let sql, ready;
function db() {
  sql ??= neon(URL);
  ready ??= sql`create table if not exists waitlist (
    id bigint generated always as identity primary key,
    email text not null check (char_length(email) <= 254 and email like '%_@_%'),
    size text check (size in ('S', 'M', 'L')),
    drop_no text not null default '001',
    created_at timestamptz not null default now(),
    unique (email, drop_no)
  )`.catch(e => {                       // two first-ever requests can race to create the table;
    if (e.code !== '23505' && e.code !== '42P07') throw e;   // the loser can carry on
  });
  return ready;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Use POST.' }); }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};
  if (body.company) return res.status(200).json({ ok: true, status: 'joined' });          // a bot filled the hidden field
  const email = String(body.email || '').trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Enter an email address like you@example.com.' });
  const size = ['S', 'M', 'L'].includes(body.size) ? body.size : null;
  if (!URL) return res.status(503).json({ error: 'The waitlist opens in a moment. Please try again soon.' });
  try {
    await db();
    const rows = await sql`insert into waitlist (email, size, drop_no) values (${email}, ${size}, '001')
                           on conflict (email, drop_no) do nothing returning id`;
    return res.status(200).json({ ok: true, status: rows.length ? 'joined' : 'already' });
  } catch (e) {
    console.error('waitlist insert failed', e);
    ready = undefined;
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
}
