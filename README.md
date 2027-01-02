# BuildBoard

BuildBoard is a basic web application for managing building commissions. Users can create, view, search, edit, and delete commission records.

## Project structure

- `client/` — HTML, CSS, and browser JavaScript.
- `server/` — Express API, organized using MVC.
- `server/src/app.js` — configure and export the Express app.
- `server/src/server.js` — start the server.
- `server/src/routes/` — API route definitions.
- `server/src/controllers/` — request handling.
- `server/src/models/` — SQL queries and external API access.
- `server/src/middleware/` — logger and validation middleware.

## Run the project

1. Follow the setup steps in [server/README.md](server/README.md) (database, `.env`, `npm run dev`).
2. Open `client/index.html` in a browser.

The API runs at `http://localhost:3000/api`; its endpoints are listed in the server README.

## Team

- Team members: Safiya Sadykova
- Group: SE-2527
- GitHub repository: https://github.com/Polarbee-beep/BuildBoard/blob/master/README.md
