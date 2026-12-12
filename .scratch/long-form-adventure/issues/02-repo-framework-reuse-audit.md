# Audit reusable pieces from this repo for a standalone IF engine

Type: research
Status: resolved

## Question

Inspect this repository (`MythicBot`: React 18, Vite 6, Tailwind 3, `src/data/adventures/*.js`, save/load services, UI components, and tests) to answer:

1. **What is genuinely reusable** for a standalone, local-first classic interactive fiction engine (no AI DM, no 5e combat, no 3D diorama)? Specifically check how existing adventure node graphs (`src/data/adventures/*.js`), localStorage persistence, Tailwind theming, and test tooling are structured.
2. **What would have to be built from scratch** if we code a standalone IF app from this repo's stack — especially:
   - A visual node-graph canvas/viewer for authoring a 10–20+ hour branching story alongside AI-edited files
   - Deterministic passage rendering, conditional text/choices, and state-transition history (multi-slot saves + undo/rewind)
   - Clickable region/hub map UI
3. **Effort & maintenance trade-off**: Roughly how much custom engine plumbing would we own compared to adopting Twine/SugarCube (or a hybrid where Twine/Twee is the authoring format and React renders it)?

Capture findings with exact repo file citations in `.scratch/long-form-adventure/research/repo-framework-reuse-audit.md`.

## Answer

Full audit with file/line citations: [repo-framework-reuse-audit.md](../research/repo-framework-reuse-audit.md).

- **Genuinely reusable (~15–20%):** Vite 6 + React 18 + Tailwind 3 + dual `node:test`/Vitest toolchain (`package.json`, `vitest.config.js`, `tests/setup.js`), Tailwind dark/light/parchment reader theming (`tailwind.config.js`, `src/index.css`, `ChatInterface.jsx:217-235`), small `src/components/common/*` primitives (`Button`, `Card`, `Modal`, `ArtworkImage`, `ErrorBoundary`), the versioned `localStorage` wrapper pattern (`src/services/storage.js`), and the BFS/dangling-link static graph validator (`validateAdventureGraph` in `src/services/storyEngine.js:683-755`). All 5 existing adventures (`src/data/adventures/*.js`) are 8–10 node 5e dungeon crawls that never use story flags or hidden choices, and `gameState.js` (725 LOC), `GameInterface.jsx` (1,615 LOC), and `ChatInterface.jsx` (1,138 LOC) are too 5e/AI-coupled to refactor.
- **Must be built from scratch on this stack:** (1) A pan/zoom, auto-laid-out visual node-graph viewer for 150–500+ passages (`DungeonAutomap.jsx` is a fixed `0..100` SVG minimap with manual `{x,y}` coords); (2) an inline conditional-prose renderer, compound condition/effect DSL, immutable undo/rewind history stack, and multi-slot save/export system (`storage.js` is single-slot; `GameContext.jsx` has no history); (3) an illustrated, multi-layer clickable region/hub map with state-gated travel pins.
- **Trade-off:** A full custom React IF engine requires ~2,500–4,500 LOC of permanent engine + authoring-tool plumbing; Twine/SugarCube 2 (authored in git/AI-friendly Twee 3 + Tweego) provides passage rendering, conditional prose, undo history, multi-slot saves, and a visual node-graph canvas out of the box (~200–400 LOC custom CSS + hub map widget); a hybrid (proven runtime like `inkjs` or Twee-to-JSON + fresh React/Tailwind UI) sits in the middle (~1,000–2,000 LOC) while still requiring a graph-viewer story.
