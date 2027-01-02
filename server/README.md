# BuildBoard Server

## Setup

From `server/`:

```bash
npm install
createdb -U postgres buildboard
psql -U postgres -d buildboard -f db/schema.sql
psql -U postgres -d buildboard -f db/seed.sql
cp .env.example .env
npm run dev
```

Edit `.env`: `PORT` (server port), `DATABASE_URL` (your database), `RATES_API_URL` (exchange rates, no key).

## Endpoints

| Method | Path |
|---|---|
| GET | `/api/commissions` |
| POST | `/api/commissions` |
| GET | `/api/commissions/:id` |
| PUT | `/api/commissions/:id` |
| DELETE | `/api/commissions/:id` |
| GET | `/api/clients` |
| POST | `/api/clients` |
| GET | `/api/clients/:id` |
| PUT | `/api/clients/:id` |
| DELETE | `/api/clients/:id` |
| GET | `/api/clients/:id/commissions` |
| GET | `/api/commissions/:id/budget` |

`GET /api/commissions` takes `page` and `limit`.