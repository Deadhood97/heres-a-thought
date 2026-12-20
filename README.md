# Here's a Thought — production repository

A narration-first workspace for short-form visual essays. ChatGPT supplies scripts, storyboards, original illustrations and creative feedback. Production work in this repository focuses on assembly, precise timing, transitions, selective scientific animation, subtle camera movement and rendering.

**Current status:** waiting for the first approved narration and storyboard. No new full-length programmatic animation is planned.

## Episode assets

Place the approved narration, storyboard and supplied artwork in the local folders described in [the episode asset guide](public/episodes/ep001-maths/README.md). Those folders are ignored by Git, as are render outputs. Keep provenance and approval information with the local assets or in appropriately cleared source notes; do not commit recordings or large media.

After the approved material arrives, assemble the visuals to the narration, check scientific wording and asset provenance, render a review draft, and incorporate feedback before preparing a master. Publishing remains a separate user-directed step.

## Existing prototypes

The following studies are retained for comparison. They do not define the new production workflow.

The Remotion studies use Node 24 LTS, FFmpeg and a compatible Chrome/Chromium:

```sh
nvm use 24
npm ci
npm run studio
npm run typecheck
npm test
npm run render:preview
npm run render:study
```

In Studio, `EP001-Proof` is the earlier 20-second study and `EP001-EditorialStudy` is the separate 11-second study. Their local outputs are `renders/ep001-proof.mp4` and `renders/ep001-editorial-study.mp4`. `npm run render:stills` and `npm run render:study-stills` produce representative frames. Their source remains in `src/episodes/ep001-maths/`.

The separate [Motion Canvas experiment](motion-canvas/README.md) has its own editor, dependencies and export configuration. Remotion licensing information is available in the [official terms and pricing](https://www.remotion.dev/docs/license/pricing).
