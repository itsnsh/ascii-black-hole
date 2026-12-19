# ASCII Black Hole

Watch the inner streams of gas overtake the outer bands. The stars, gas and narrow ring are all printable ASCII. Even the faint glow is punctuation.

Open [docs/index.html](docs/index.html) in a browser. The page works offline, with no build step, external fonts, libraries or media files. If your device requests reduced motion, press Space or tap to start.

## Controls

- **Space**, a click or a tap pauses and resumes the animation.

## How it works

The renderer traces curved light paths once and caches where each cell sees the disk. The gas moves independently: inner bands orbit faster than outer ones. Brightness selects a character and a color. Only changed cells are repainted with `fillText`.

The entire animation lives in `docs/index.html`. Edit that file directly. To run the optional tests, use `node --test` with Node.js 20 or later.
