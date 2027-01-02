# BuildBoard Server

REST API for managing building commissions, built with Express and PostgreSQL. Team: Safiya Sadykova.

## Setup

Requires Node.js 22+ and PostgreSQL. From `server/`:

```bash
npm install
createdb -U postgres buildboard
psql -U postgres -d buildboard -f db/schema.sql
psql -U postgres -d buildboard -f db/seed.sql
cp .env.example .env
npm run dev
```

`schema.sql` drops and recreates the tables.

| Variable | Meaning |
|---|---|
| `PORT` | Server port (default 3000) |
| `DATABASE_URL` | PostgreSQL connection string |
| `RATES_API_URL` | Exchange rate source (no key needed) |

## Data model

```mermaid
erDiagram
  clients ||--o{ commissions : orders
  commissions ||--o{ updates : has
  clients {
    int id PK
    text name
    text email UK
  }
  commissions {
    int id PK
    int client_id FK
    text title
    text build_type
    text description
    numeric budget
    text status
  }
  updates {
    int id PK
    int commission_id FK
    text note
    int progress
    timestamptz created_at
  }
```

- `clients` to `commissions`: `ON DELETE RESTRICT`, so a client with commissions cannot be removed by accident.
- `commissions` to `updates`: `ON DELETE CASCADE`, because an update has no meaning without its commission.

## Endpoints

| Method | Path | Success | Errors |
|---|---|---|---|
| GET | `/api/commissions?page=&limit=&search=` | 200 `{ data, page, limit, total }` | 400 |
| POST | `/api/commissions` | 201 | 400 |
| GET | `/api/commissions/:id` | 200 | 400, 404 |
| PUT | `/api/commissions/:id` | 200 | 400, 404 |
| DELETE | `/api/commissions/:id` | 204 | 400, 404 |
| GET | `/api/commissions/:id/updates` | 200 | 400, 404 |
| POST | `/api/commissions/:id/updates` | 201 | 400, 404 |
| DELETE | `/api/updates/:id` | 204 | 400, 404 |
| GET | `/api/commissions/:id/budget?currency=KZT` | 200 | 400, 404, 502 |
| GET | `/api/clients` | 200 | — |
| POST | `/api/clients` | 201 | 400, 409 |
| GET | `/api/clients/:id` | 200 | 400, 404 |
| PUT | `/api/clients/:id` | 200 | 400, 404, 409 |
| DELETE | `/api/clients/:id` | 204 | 400, 404, 409 |
| GET | `/api/clients/:id/commissions` | 200 | 400, 404 |

Any endpoint may return 500. Errors have the shape `{ "message": "..." }`.

Bodies:

- Client: `name`, `email`
- Commission: `clientId`, `title`, `buildType`, `description`, `budget` (USD), optional `status` (`Pending`, `In progress`, `Completed`)
- Update: `note`, `progress` (0–100)

Rates by [Exchange Rate API](https://www.exchangerate-api.com).