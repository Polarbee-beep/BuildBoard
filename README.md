# BuildBoard

BuildBoard is a basic web application for managing building commissions. Users can create, view, search, edit, and delete commission records.

## Project structure

- `client/` — HTML, CSS, and browser JavaScript.
- `server/` — Express API, organized using MVC.
- `server/src/app.js` — configure and export the Express app.
- `server/src/server.js` — start the server.
- `server/src/routes/` — API route definitions.
- `server/src/controllers/` — request handling.
- `server/src/models/` — in-memory commission data.
- `server/src/middleware/` — logger and validation middleware.

## Run the project

1. Install Node.js (use the version required by your course).
2. Open a terminal in `server/`.
3. Run `npm ci` after `package-lock.json` has been created.
4. Run `npm run dev`.
5. Open `client/index.html` in a browser.

The API is expected at `http://localhost:3000/api/commissions`.

## API endpoints

| Method | Path | Purpose | Success |
|---|---|---|---|
| GET | `/api/commissions` | List commissions; supports `?search=` and `?limit=` | 200 |
| GET | `/api/commissions/:id` | Get one commission | 200 |
| POST | `/api/commissions` | Create a commission | 201 |
| PUT | `/api/commissions/:id` | Update a commission | 200 |
| DELETE | `/api/commissions/:id` | Delete a commission | 204 |

POST and PUT JSON body:

```json
{
  "title": "Medieval castle",
  "clientName": "Alex",
  "buildType": "Medieval",
  "description": "A small castle build",
  "budget": 100
}
```

The server must return JSON error messages for invalid input (400), missing records (404), and unexpected errors (500).

## Test with curl

```bash
curl http://localhost:3000/api/commissions
```

```bash
curl -X POST http://localhost:3000/api/commissions \
  -H "Content-Type: application/json" \
  -d '{"title":"Medieval castle","clientName":"Alex","buildType":"Medieval","description":"A small castle build","budget":100}'
```

## Team

- Team members: Safiya Sadykova
- Group: SE-2527
- GitHub repository: [Add repository URL]
