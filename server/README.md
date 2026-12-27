# BuildBoard Server

BuildBoard is a simple API for managing building commissions. Team members: [add names].

## Install and run

- Node.js 18+ (ES modules)
- From this folder:

```bash
npm ci
npm run dev
```

Server listens on `http://localhost:3000` (or `process.env.PORT`).

## Endpoints

| Method | Path | Body | Success | Errors |
|--------|------|------|---------|--------|
| GET | `/api/commissions` | — | 200 | — |
| GET | `/api/commissions/:id` | — | 200 | 400, 404 |
| POST | `/api/commissions` | JSON | 201 | 400 |
| PUT | `/api/commissions/:id` | JSON | 200 | 400, 404 |
| DELETE | `/api/commissions/:id` | — | 204 | 400, 404 |

Query params on list: `?search=term` and/or `?limit=n`.

Required body fields: `title` (string), `clientName` (string), `buildType` (string), `description` (string), `budget` (number).

## Folder structure

- `src/app.js` — Express app setup and middleware
- `src/server.js` — starts the server
- `src/routes/` — route definitions
- `src/controllers/` — request handlers
- `src/models/` — in-memory data
- `src/middleware/` — logger and id validation

## Example

```bash
curl -X POST http://localhost:3000/api/commissions \
  -H "Content-Type: application/json" \
  -d '{"title":"Medieval castle","clientName":"Alex","buildType":"Medieval","description":"A small castle build","budget":100}'
```

Response (201):

```json
{"id":2,"title":"Medieval castle","clientName":"Alex","buildType":"Medieval","description":"A small castle build","budget":100,"status":"Pending"}
```
