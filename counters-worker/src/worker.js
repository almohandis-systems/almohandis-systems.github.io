// ALMOHANDIS SYSTEMS — site + card-demo counters (Cloudflare Worker + D1)
//
//   GET  /hit/:ns/:key   increment one counter, returns {"value": n}
//   GET  /get/:ns/:key   read one counter (0 when it was never hit), returns {"value": n}
//   GET  /get/:ns        read a whole namespace, returns {"values": {key: n, ...}}
//   POST /reset/:ns      zero a whole namespace (owner only), returns {"ok": true, "cleared": n}
//   GET  /               health check, returns {"ok": true}
//
// Counters start at zero: nothing is seeded, a key only exists after its first real hit.
// /reset is the only write route and needs the owner key in the x-reset-key header,
// compared against the RESET_KEY secret; a missing or wrong key is answered with 401.

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET,POST,OPTIONS',
  'access-control-allow-headers': 'content-type,x-reset-key',
  'cache-control': 'no-store',
};

const SEG = /^[a-z0-9][a-z0-9._-]{0,63}$/;

const SCHEMA =
  'CREATE TABLE IF NOT EXISTS counters (' +
  ' ns TEXT NOT NULL,' +
  ' k TEXT NOT NULL,' +
  ' n INTEGER NOT NULL DEFAULT 0,' +
  ' updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,' +
  ' PRIMARY KEY (ns, k))';

let schemaReady = null;
function ready(db) {
  if (!schemaReady) {
    schemaReady = db
      .prepare(SCHEMA)
      .run()
      .then(() => true)
      .catch((e) => {
        schemaReady = null;
        throw e;
      });
  }
  return schemaReady;
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', ...CORS },
  });
}

// Constant-time compare so a wrong key cannot be guessed byte by byte.
function sameKey(given, expected) {
  if (typeof given !== 'string' || given.length === 0) return false;
  const a = new TextEncoder().encode(given);
  const b = new TextEncoder().encode(expected);
  let diff = a.length ^ b.length;
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) diff |= (a[i] || 0) ^ (b[i] || 0);
  return diff === 0;
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });

    const method = request.method;
    const parts = new URL(request.url).pathname.split('/').filter(Boolean).map(decodeURIComponent);
    if (parts.length === 0) {
      if (method !== 'GET') return json({ error: 'method not allowed' }, 405);
      return json({ ok: true, service: 'almohandis-counters' });
    }
    if (parts.length > 3) return json({ error: 'not found' }, 404);

    const [action, ns, key] = parts;
    if (action !== 'hit' && action !== 'get' && action !== 'reset') return json({ error: 'not found' }, 404);
    const allowed = action === 'reset' ? 'POST' : 'GET';
    if (method !== allowed) return json({ error: 'method not allowed' }, 405);
    if (!ns || !SEG.test(ns)) return json({ error: 'bad namespace' }, 400);
    if (key !== undefined && !SEG.test(key)) return json({ error: 'bad key' }, 400);

    const db = env.DB;
    if (!db) return json({ error: 'database not bound' }, 500);

    if (action === 'reset') {
      if (key !== undefined) return json({ error: 'not found' }, 404);
      const secret = env.RESET_KEY;
      if (!secret) return json({ error: 'reset not configured' }, 500);
      if (!sameKey(request.headers.get('x-reset-key'), secret)) return json({ error: 'unauthorized' }, 401);
      try {
        await ready(db);
        const res = await db.prepare('DELETE FROM counters WHERE ns = ?1').bind(ns).run();
        const cleared = res && res.meta && typeof res.meta.changes === 'number' ? res.meta.changes : 0;
        return json({ ok: true, ns, cleared });
      } catch (err) {
        return json({ error: 'database error', detail: String((err && err.message) || err) }, 500);
      }
    }

    try {
      await ready(db);

      if (action === 'hit') {
        if (!key) return json({ error: 'missing key' }, 400);
        const row = await db
          .prepare(
            'INSERT INTO counters (ns, k, n, updated_at) VALUES (?1, ?2, 1, CURRENT_TIMESTAMP)' +
              ' ON CONFLICT (ns, k) DO UPDATE SET n = counters.n + 1, updated_at = CURRENT_TIMESTAMP' +
              ' RETURNING n'
          )
          .bind(ns, key)
          .first();
        return json({ value: row ? row.n : 0 });
      }

      if (key) {
        const row = await db
          .prepare('SELECT n FROM counters WHERE ns = ?1 AND k = ?2')
          .bind(ns, key)
          .first();
        return json({ value: row ? row.n : 0 });
      }

      const res = await db.prepare('SELECT k, n FROM counters WHERE ns = ?1 ORDER BY k').bind(ns).all();
      const values = {};
      for (const r of res.results || []) values[r.k] = r.n;
      return json({ values });
    } catch (err) {
      return json({ error: 'database error', detail: String((err && err.message) || err) }, 500);
    }
  },
};
