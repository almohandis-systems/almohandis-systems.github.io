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
| `GET /` | health check |

There is no reset or delete route: a counter only moves when a real visitor's
browser calls `/hit/...`.

## Namespaces in use

- `almohandis-page-views` — `home`, `en-home`, `app-erp`, `app-noor`,
  `app-reaya`, `en-app-erp`, `en-app-noor`, `en-app-reaya`, `card-demo`,
  `loyalty-card`
- `almohandis-card-demo` — `open`, `card`, `stamp`, `redeem`

## Deploy

```sh
cd counters-worker
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npx wrangler deploy
```
