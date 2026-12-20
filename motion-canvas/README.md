# Motion Canvas experiment

A separate 14-second, silent miniature-city study. It uses the official Motion Canvas TypeScript starter, its built-in editor and the official FFmpeg exporter. The surrounding repository's Remotion implementations remain intact.

## Preview and export

From this directory with Node 24 LTS:

```sh
nvm use 24
npm ci
npm start
```

Open the local editor at http://127.0.0.1:9000/. Video Settings are saved in `src/project.meta`: portrait 1080 × 1920, 30 fps, half-scale render, Video (FFmpeg), no audio. Use the editor's Render control; its output is written under `output/` and is not tracked by Git. Change the resolution scale to 1 for a full-size render. `npm run typecheck` and `npm test` check the project and its illustrative trajectories.

For automated local rendering, with the same Vite server running, `/render/` invokes Motion Canvas's public Renderer and FFmpeg exporter; the resulting `output/motion-canvas-city.mp4` is silent. This is a minimal render entry point, not a custom editor.

The starter currently depends on Vite 4, which `npm audit` reports as having a critical advisory and other findings; Motion Canvas's published plugin declares Vite 4 compatibility. Keep the editor on localhost, close it when finished, and avoid exposing the dev server to a network. A forced Vite major-version upgrade would go outside the starter's declared compatibility.

## Creative and scientific notes

The city, vehicles and foliage are original Motion Canvas shapes; no external imagery, audio, or fonts are bundled. The car motion is a deterministic, illustrative kinematic wave: all cars move forward, maintain clearance, and its compression travels upstream. The road's Bézier paths remain the same while the geometry narrows to wires. Rates are an illustrative no-net-accumulation example; the depicted circuit is an ideal parallel circuit, and the analogy is conservation structure rather than an equality of physical quantities. Car markers do not literally count the displayed interval-average rates.

References: [Motion Canvas quickstart](https://motioncanvas.io/docs/quickstart/), [camera](https://motioncanvas.io/docs/camera/), [FFmpeg exporter](https://motioncanvas.io/docs/rendering/video/), [MIT traffic modeling](https://math.mit.edu/sites/traffic/), and the [equivalent-circuit traffic model](https://escholarship.org/content/qt5kx1c41b/qt5kx1c41b_noSplash_f83967a8ec8e0b03d0b0e8608340cc28.pdf), section 3.2.
