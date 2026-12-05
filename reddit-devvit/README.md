# HOST ZERO � Reddit Devvit

**Interactive Scientific Simulation & Oral Health Education**

HOST ZERO runs as a Reddit custom post. Its compact inline view is a launch card; **PLAY NOW** opens the existing simulation in Reddit Expanded Mode. The game core is generated from the current release selected by the repository `index.html`, so the GitHub Pages version remains the source of truth.

## Architecture

- The original HOST ZERO release remains a self-contained Canvas 2D simulation with procedural Web Audio, anatomy, bacterial ecology, interventions, and the two-level knowledge library.
- `src/client/index.html` and `preview.ts` implement the Reddit-native launch card and `requestExpandedMode` call.
- `scripts/prepare-game.mjs` extracts the current release's CSS and simulation script into temporary source assets. Vite bundles them as local files so the Devvit webview does not rely on inline JavaScript or external resources.
- `src/server/index.ts` exposes a moderator-only subreddit menu action that creates a custom post using the `default` entrypoint. The server checks current subreddit post permissions before creating the post.
- `devvit.json` keeps the inline and expanded entrypoints, server, menu permission, and source review roots separate from the GitHub Pages workflow.

The integration does not reimplement or simplify the biological model. The game retains the original bacteria and layered biofilm behavior, tissue progression, interventions, immune response, periodontal anatomy, audio, camera controls, and basic/advanced knowledge content.

## Develop and playtest

Use Node.js 24 or newer. From this directory:

```powershell
npm install
npm run build
npx devvit login
npx devvit upload
npx devvit playtest
```

`npm run build` resolves the current game release through the root `index.html`, checks the TypeScript client and server, then builds both Devvit entrypoints. Generated game source and `dist/` are build outputs and are not checked in.

On the playtest subreddit, use the subreddit moderator menu **Create HOST ZERO post**. Open the new custom post and press **PLAY NOW**. The launch card remains inside the post; the full simulation opens in Reddit Expanded Mode.

To test an eligible subreddit you moderate, use `npx devvit playtest <subreddit>` after the app is uploaded. Playtests require Reddit developer-account authentication. The CLI creates or uses a private test subreddit and installs the app for testing.

## Install and publish

After review, install the approved app in a subreddit you moderate with `npx devvit install <subreddit>`. The moderator menu action creates the community's interactive post. Submit the app for Reddit review with `npx devvit publish` only when the release is ready; publishing is not part of the build or playtest commands.

Set the Developer Portal display name to **HOST ZERO** and use this description:

> HOST ZERO is an interactive scientific simulation that explores oral microbiology, dental caries progression, biofilm formation, periodontal structures, bacterial invasion and host immune responses through an immersive educational experience.

The current preview uses the existing HOST ZERO wordmark. No external art, audio, CDN, or runtime website request is required. The app's generated art and sound remain local to the webview.

## Platform checks and limitations

- Devvit 0.15.3 and its Vite plugin are pinned to the current official template versions used by this integration.
- The game uses Canvas 2D rather than WebGL/WebGPU. The Devvit webview is a standard HTML/CSS/JavaScript client; Reddit documents Canvas API support.
- Inline mode contains only the short launch card and allows normal feed scrolling. The full canvas and its pan/touch controls load only in expanded mode.
- The game's existing visibility handler pauses simulation when the webview becomes hidden. Audio is synthesized with Web Audio and begins only after the game's own start interaction; the in-game sound and music controls are preserved.
- `localStorage` contains only sound preferences. Reddit documents that it clears on app updates; simulation state is in memory and a fresh launch starts a new run.
- A local Vite build cannot replace playtesting in Reddit clients. Test the Devvit post on desktop, Android, and iOS before submitting it for review.

See [the repository's scientific model](../docs/SCIENTIFIC_MODEL.md) and [current release notes](../docs/refinement-v0.3.5.0.md) for simulation scope and limits.
