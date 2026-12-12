// frank2b: nimmt die cookielosen Messereignisse von /assets/a.js an und schreibt sie in D1 (Binding DB).
// Gespeichert werden keine IP-Adressen und keine Kennungen, die Besucher wiedererkennen.
const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS views (v TEXT PRIMARY KEY, day TEXT, ts INTEGER, path TEXT, ref TEXT, country TEXT, device TEXT, lang TEXT, dur INTEGER DEFAULT 0, scroll INTEGER DEFAULT 0, exit INTEGER DEFAULT 1, clicks INTEGER DEFAULT 0)",
  "CREATE INDEX IF NOT EXISTS views_day ON views(day)",
  "CREATE TABLE IF NOT EXISTS clicks (day TEXT, ts INTEGER, path TEXT, label TEXT, target TEXT)",
  "CREATE INDEX IF NOT EXISTS clicks_day ON clicks(day)",
  "CREATE TABLE IF NOT EXISTS forms (day TEXT, ts INTEGER, path TEXT, form TEXT)",
  "CREATE INDEX IF NOT EXISTS forms_day ON forms(day)"
];
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|embedly|python|curl|wget/i;
const ALLOWED = /(^|\.)frank2b\.com$|(^|\.)frank2b\.pages\.dev$|^localhost$/;
const clip = (s, n) => String(s == null ? '' : s).slice(0, n);
const int = (x, max) => { const n = Math.round(Number(x)); return isFinite(n) ? Math.max(0, Math.min(max, n)) : 0; };

async function run(env, fn) {
  try { return await fn(); }
  catch (e) {
    if (!/no such table/i.test(String(e && e.message))) throw e;
    await env.DB.batch(SCHEMA.map((q) => env.DB.prepare(q)));
    return await fn();
  }
}

export async function onRequestPost({ request, env }) {
  const nothing = new Response(null, { status: 204 });
  if (!env.DB) return nothing;
  const ua = request.headers.get('user-agent') || '';
  if (BOT.test(ua)) return nothing;
  const origin = request.headers.get('origin');
  if (origin) { try { if (!ALLOWED.test(new URL(origin).hostname)) return nothing; } catch (e) { return nothing; } }
  let o;
  try { o = JSON.parse(await request.text()); } catch (e) { return new Response(null, { status: 400 }); }
  const v = clip(o.v, 40), path = clip(o.p, 200) || '/';
  if (!v) return nothing;
  const now = Date.now();
  const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Vienna' }).format(now);
  const device = /iPad|Tablet/i.test(ua) ? 'tablet' : (/Mobi|Android|iPhone/i.test(ua) ? 'mobil' : 'desktop');
  const country = clip(request.cf && request.cf.country, 2);

  await run(env, async () => {
    if (o.t === 'view') {
      await env.DB.prepare('INSERT OR IGNORE INTO views (v, day, ts, path, ref, country, device, lang) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(v, day, now, path, clip(o.r, 120), country, device, clip(o.l, 8)).run();
    } else if (o.t === 'end') {
      await env.DB.prepare('UPDATE views SET dur = MAX(dur, ?), scroll = MAX(scroll, ?), exit = ? WHERE v = ?')
        .bind(int(o.d, 7200), int(o.s, 100), o.x ? 1 : 0, v).run();
    } else if (o.t === 'click') {
      await env.DB.batch([
        env.DB.prepare('INSERT INTO clicks (day, ts, path, label, target) VALUES (?, ?, ?, ?, ?)').bind(day, now, path, clip(o.k, 60), clip(o.g, 120)),
        env.DB.prepare('UPDATE views SET clicks = clicks + 1 WHERE v = ?').bind(v)
      ]);
    } else if (o.t === 'form') {
      await env.DB.prepare('INSERT INTO forms (day, ts, path, form) VALUES (?, ?, ?, ?)').bind(day, now, path, clip(o.f, 40)).run();
    }
    if (Math.random() < 0.01) {
      const old = now - 400 * 864e5;
      await env.DB.batch(['views', 'clicks', 'forms'].map((t) => env.DB.prepare('DELETE FROM ' + t + ' WHERE ts < ?').bind(old)));
    }
  });
  return nothing;
}

export function onRequest() { return new Response(null, { status: 405 }); }
