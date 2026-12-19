# ASCII Black Hole

A disk of luminous ASCII characters curves above and below a black hole, set against a field of stars.

Open [docs/index.html](docs/index.html) in a browser. The page works offline, with no build step, external fonts, libraries or media files.

## How it works

The renderer traces curved light paths and checks where each one crosses the disk, including the return path beneath it. Brightness selects a character and a color.

The entire scene lives in `docs/index.html`. Edit that file directly. To run the optional tests, use `node --test` with Node.js 20 or later.
