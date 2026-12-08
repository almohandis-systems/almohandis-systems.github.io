// ALMOHANDIS SYSTEMS — site + card-demo counters (Cloudflare Worker + D1)
//
//   GET /hit/:ns/:key   increment one counter, returns {"value": n}
//   GET /get/:ns/:key   read one counter (0 when it was never hit), returns {"value": n}
//   GET /get/:ns        read a whole namespace, returns {"values": {key: n, ...}}
//   GET /               health check, returns {"ok": true}
//
// Counters start at zero: nothing is seeded, a key only exists after its first real hit.
// There is no reset or delete route.

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET,OPTIONS',
  'access-control-allow-headers': 'content-type',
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

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (request.method !== 'GET') return json({ error: 'method not allowed' }, 405);

    const parts = new URL(request.url).pathname.split('/').filter(Boolean).map(decodeURIComponent);
    if (parts.length === 0) return json({ ok: true, service: 'almohandis-counters' });
    if (parts.length > 3) return json({ error: 'not found' }, 404);

    const [action, ns, key] = parts;
    if (action !== 'hit' && action !== 'get') return json({ error: 'not found' }, 404);
    if (!ns || !SEG.test(ns)) return json({ error: 'bad namespace' }, 400);
    if (key !== undefined && !SEG.test(key)) return json({ error: 'bad key' }, 400);

    const db = env.DB;
    if (!db) return json({ error: 'database not bound' }, 500);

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
