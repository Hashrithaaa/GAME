# Low Tide

Explore Nell Vale’s laptop, restore photographs, and compare the clues with the case files beside the desktop. All people, places, and records are fictional.

## Play on GitHub

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/Hashrithaaa/GAME?ref=main)

1. Sign in to GitHub, click the badge, then select **Create codespace**.
2. Wait for setup. The container supplies Node.js 22 and npm, installs the locked project, runs tests and starts the game.
3. If the game does not open automatically, open the **Ports** tab in Codespaces and click the globe beside **3000 · Play Low Tide**. Keep the port private.

Use a modern browser with JavaScript, Canvas, Web Audio and local storage. Codespaces requires internet access and available Codespaces usage. Stop the codespace when finished to conserve compute time. Reopen the same codespace in the same browser to keep your save.

If startup fails, check the terminal with `cat /tmp/low-tide.log`. Run `npm start` if the server has stopped. For an existing codespace created before these settings, use **Codespaces: Rebuild Container** after updating the checkout.

## Run locally

Install [Node.js](https://nodejs.org/) 20 or newer with npm. Version 22 matches Codespaces. Git is optional if you download and extract the [source ZIP](https://github.com/Hashrithaaa/GAME/archive/refs/heads/main.zip). The game uses built-in Node modules and browser APIs. No database, environment file, API keys, or additional packages are required.

```sh
git clone https://github.com/Hashrithaaa/GAME.git
cd GAME
npm ci
npm start
```

If you downloaded the ZIP, open a terminal in the extracted folder containing package.json and start at `npm ci`. With nvm installed, `nvm use` selects the version in .nvmrc if available.

Open [the game](http://127.0.0.1:3000). Keep the terminal open while playing and press Ctrl+C to stop. PORT defaults to 3000. Run `npm test` for the automated checks. GitHub Actions also tests the game and both pages on pushes and pull requests.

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
