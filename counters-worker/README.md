# almohandis-counters

Cloudflare Worker + D1 behind the counters on the ALMOHANDIS site pages and on
`stats.html`. It replaces the third-party counter service the site used before.

- Worker: `almohandis-counters` → https://almohandis-counters.raminabilali.workers.dev
- Database: D1 `almohandis-counters` (separate from `almohandis-cards`)
- Table: `counters (ns, k, n, updated_at)`, primary key `(ns, k)`

## Routes

| Route | What it does |
|---|---|
| `GET /hit/:ns/:key` | adds 1 to that counter, returns `{"value": n}` |
| `GET /get/:ns/:key` | returns `{"value": n}`, `0` if the key was never hit |
| `GET /get/:ns` | returns every counter in a namespace: `{"values": {...}}` |
| `POST /reset/:ns` | owner only: deletes every counter in a namespace, returns `{"ok": true, "cleared": n}` |
| `GET /` | health check |

`POST /reset/:ns` is the only write route. It needs the owner key in the
`x-reset-key` header, compared with the `RESET_KEY` secret on the worker; a
missing or wrong key gets `401 {"error":"unauthorized"}` and changes nothing.
The key is not in this repo and not in any page: `stats.html` shows its
«تصفير» button only when it is opened as `stats.html?k=<key>`, and sends that
key in the header when the owner confirms the confirmation box.

Apart from that route, a counter only moves when a real visitor's browser
calls `/hit/...`.

## Namespaces in use

- `almohandis-page-views` — `home`, `en-home`, `app-erp`, `app-noor`,
  `app-reaya`, `en-app-erp`, `en-app-noor`, `en-app-reaya`, `card-demo`,
  `loyalty-card`
- `almohandis-card-demo` — `open`, `card`, `stamp`, `redeem`

## Deploy

```sh
cd counters-worker
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npx wrangler deploy
npx wrangler secret put RESET_KEY   # owner key for POST /reset/:ns, set once
```

The reset key lives only in the worker's `RESET_KEY` secret and in the owner's
bookmarked `stats.html?k=...` link. Changing it means `wrangler secret put`
again and a new link; nothing else needs editing.
