# Low Tide

Explore Nell Vale’s laptop, restore photographs, and compare the clues with the case files beside the desktop. All people, places, and records are fictional.

## Run locally

Use Node.js 20 or newer. No dependencies or build step are required.

```sh
npm start
```

Open http://127.0.0.1:3000 in a browser. Set PORT to choose a different port. To run the automated checks, use `npm test`.

## Project layout

- `backend/` serves the two views, game assets, and read-only story API on loopback.
- `frontend/views.mjs` defines the desktop and case booklet layouts and script order.
- `frontend/graphics/` draws the pixel art, landscape, icons, and photos using Canvas.
- `frontend/audio/` synthesizes radio static and harbour sounds using Web Audio.
- `frontend/styles/` contains separate desktop, restoration, and booklet styles.
- `frontend/` also contains the window manager, GPS, photo puzzles, documents, and browser storage.
- `story/` contains editable JSON evidence, including spoilers. Restart the server after edits. Only use trusted story content because some records render markup.
- `test/` checks both views, dependencies, evidence groups, and route restrictions.

The server exposes JSON at /api/desktop and /api/records. The matching .js endpoints load the same data before the classic browser scripts run. Progress stays in the browser under the current origin. A standalone file save will not carry over to localhost. Use Start → About this laptop to reset progress.
