# ASCII Black Hole

Drag the disk upward to look down on it, or turn it nearly edge-on to see light bend around the shadow. The stars, gas and narrow ring are all printable ASCII. Even the faint glow is punctuation.

Open [docs/index.html](docs/index.html) in a browser. The page works offline, with no build step, external fonts, libraries or media files. If your device requests reduced motion, press Space or tap to start.

## Controls

- **Drag** or use the **arrow keys** to tilt and rotate the disk.
- **Space**, a click or a tap pauses and resumes the animation.
- **C** switches between amber and monochrome. **R** resets the view.
- **S** hides or shows the statistics in the upper-left corner.

## Reading the counters

- **FPS** measures animation frames per second over half-second intervals. Paused and hidden time is excluded.
- **CHARS** counts nonblank cells in the scene, including the stars.
- **DRAWN** counts characters actually painted on the sampled animation frame, not unchanged cells or erasures. It reads zero while paused.
- **GRID** is the number of columns and rows, not the pixel resolution.

## How it works

The renderer traces curved light paths once and caches where each cell sees the disk. Changing the viewing angle rebuilds that map. The gas moves independently: inner bands orbit faster than outer ones. Brightness selects a character and a color. Only changed cells are repainted with `fillText`.

The entire animation lives in `docs/index.html`. Edit that file directly. To run the optional tests, use `node --test` with Node.js 20 or later.
