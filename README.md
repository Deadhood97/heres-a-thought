# Here's a Thought — motion studio

Editable Remotion sources for a short-form visual essay. Pass A is a silent 20-second motion study; this is not the full episode.

## Run

Use Node 24 LTS (`nvm install 24 && nvm use`), FFmpeg and a compatible Chrome/Chromium. Then:

```sh
npm ci
npm run studio
npm run typecheck
npm test
npm run render:preview
npm run render:stills
```

In Studio select `EP001-Proof`. Preview output is `renders/ep001-proof.mp4` (540 × 960, 30 fps, silent); four PNG frames are beside it. Renders are local and excluded from Git. `npx remotion render src/index.ts EP001-Proof renders/ep001-proof-full.mp4 --codec=h264 --pixel-format=yuv420p` makes a 1080 × 1920 proof, not a completed episode.

Edit timing in `src/episodes/ep001-maths/timing.ts`, colors and margins in `src/theme/tokens.ts`, illustration and copy in `Proof.tsx`, and traffic geometry in `traffic.mjs`. Consult the storyboard and sources before changing the scientific message. Remotion's free license covers individuals and small companies subject to its terms; see https://www.remotion.dev/docs/license/pricing.

## Editorial motion study

The separate `EP001-EditorialStudy` composition is an 11-second silent study of the traffic-to-circuit transformation. Run `npm run render:study` for `renders/ep001-editorial-study.mp4`, or `npm run render:study-stills` for three stills. The earlier `EP001-Proof` and its render command remain available for comparison. Edit the study in `src/episodes/ep001-maths/EditorialStudy.tsx`.

## Motion Canvas experiment

A separate official-starter-based miniature-world experiment lives in [motion-canvas/README.md](motion-canvas/README.md). It has its own built-in editor, FFmpeg export configuration and dependencies; the Remotion studies above remain available.
