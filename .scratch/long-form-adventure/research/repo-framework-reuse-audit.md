# Repo Framework Reuse Audit: MythicBot → Standalone Classic IF Engine

**Date:** 2026-12-12  
**Ticket:** [`02-repo-framework-reuse-audit.md`](../issues/02-repo-framework-reuse-audit.md)  
**Scope:** Primary-source audit of `/Users/robcavill/Projects/Dungeons-and-dragons` (`MythicBot`: React 18, Vite 6, Tailwind 3) to assess what transfers to a standalone, local-first classic interactive fiction (IF) engine (no AI DM, no 5e combat, no 3D diorama) vs. what must be built from scratch, and the maintenance trade-off against Twine/SugarCube or a hybrid.

---

## Executive Summary

Only **~15–20%** of this repository is genuinely reusable for a standalone classic IF engine: the Vite/Vitest/`node:test` toolchain, Tailwind dark/light/reader theme primitives, small common UI components, the versioned `localStorage` wrapper pattern, and the static graph-validation concept in `storyEngine.js`. The core runtime (`gameState.js`, `storyEngine.js` resolution, `GameInterface.jsx`, `ChatInterface.jsx`, and all five `src/data/adventures/*.js` modules) is tightly shaped around **8–10 room D&D 5e dungeon crawls with chat-style AI/dice turns**, not a 10–20+ hour branching prose game. Building a standalone IF app from this stack means writing almost every core IF subsystem from scratch—inline conditional prose, compound state/effect evaluation, undo/rewind history, multi-slot saves, a scalable visual node-graph viewer, and a clickable region/hub map.

---

## 1. What Is Genuinely Reusable (and What Is Not)

### Directly Reusable (or Trivial to Extract)

| Area | Primary Source | What Transfers | Caveats / Cleanup Needed |
|---|---|---|---|
| **Build & Test Toolchain** | `package.json:11-48`, `vite.config.js`, `vitest.config.js`, `tests/setup.js` | React 18 + Vite 6 + Tailwind 3; dual test runner (`node --test tests/*.test.js` for fast zero-DOM engine/graph tests + `vitest run` with `jsdom` and `@testing-library/react` for UI). Includes a Node 25+ `localStorage` polyfill (`tests/setup.js:5-36`). | Strip Three.js/R3F dependencies (`package.json:22-27`) and `vendor-three` chunking (`vite.config.js:15`). |
| **Static Graph Validator** | `src/services/storyEngine.js:683-755`, `tests/storyEngine.test.js:17-54` | `validateAdventureGraph()` checks missing `startNodeId`, dangling `targetNodeId` links, and runs a BFS from `startNodeId` to flag orphan/unreachable nodes. Directly useful as a CI check for large branching stories. | Remove 5e skill-ID warning (`storyEngine.js:713-720`) and `isBossNode` climax assumption (`storyEngine.js:704`). |
| **Versioned `localStorage` Pattern** | `src/services/storage.js:1-120`, `tests/storage.test.js` | Clean 120-line wrapper with `schemaVersion`, `savedAt`, `migrateState()`, and corrupt-JSON recovery. | Single-slot only (`STORAGE_KEY = 'mythicbot_game_state'`). Must be expanded for multi-slot saves and file import/export. |
| **Tailwind & Reader Theming** | `tailwind.config.js`, `src/index.css:6-170`, `src/components/game/ChatInterface.jsx:217-235`, `src/pages/GameInterface.jsx:114-116` | Class-based dark mode, CSS variable surface tokens (`--bg-primary`, `--text-primary`, etc.), `Inter`/`Outfit` typography (17px base), and the `dark` / `parchment` / `midnight` reader themes + `normal` / `large` / `huge` font-size toggles. | Reader theme classes are currently inline inside `ChatInterface.jsx` and `GameInterface.jsx`; extract into a dedicated reader layout. |
| **Common UI Primitives** | `src/components/common/Button.jsx`, `Card.jsx`, `Modal.jsx`, `ArtworkImage.jsx`, `ErrorBoundary.jsx`, `MagicalRevealText.jsx` | Zero-dependency Tailwind components (`Button`, `Card`, `Modal`), resilient fallback image loader (`ArtworkImage`), error boundary, and optional word-by-word reveal (`MagicalRevealText`). | `ErrorBoundary.jsx:19` hardcodes `localStorage.removeItem('mythicbot_game_state')`. |
| **Optional Ambient Audio** | `src/services/soundService.js:1-706` | Self-contained procedural Web Audio ambient drones (`dungeon`, `cavern`, `crypt`, `manor`, `city`, `temple`, `forest`, `town`) + SFX + audio queue. | Decouple `artworkCatalog.js` and `voiceCatalog.js` imports (`soundService.js:5-6`). |

### Partially Reusable (Concepts Only; Rewrite in Practice)

- **`src/services/storyEngine.js` (`evaluateChoiceEligibility`, `getNodeView`)**:
  - Lines `111-215` and `262-362` already model `storyFlags`, `completedChoices`, `npcAttitudes`, `requiresItem`, `requiresFlag`, `showWhenLocked`/`lockedReason`, and `hiddenUntilSearched`.
  - However, `resolveChoice()` (`storyEngine.js:453-659`) and `enterNode()` (`storyEngine.js:368-425`) are tightly coupled to 5e mechanics: `dndEngine.js` d20 rolls, proficiency bonuses, DC checks, 0-HP defeat, XP gain, encounter alerts, and hardcoded campaign milestone voice maps (`storyEngine.js:25-50`).
- **`src/components/common/LoreText.jsx` (588 lines)**:
  - The inline markdown-to-clickable-glossary-modal pattern (`parseFormattedSegments` at lines `286-396`) is nice for IF codex/lore tooltips, but lines `2-236` hardcode a D&D `LORE_DICTIONARY` and import `monsters.js`, `equipment.js`, and `spells.js`.

### Not Reusable (Must Be Dropped)

- **Existing Adventure Data (`src/data/adventures/*.js`, `src/data/adventures.js`)**:
  - Empirical inspection of all 5 authored modules shows they are tiny 5e dungeon-room graphs, not branching narratives:
    - `lostMine.js`: 10 nodes, 36 choices
    - `dragonLair.js`: 8 nodes, 29 choices
    - `hauntedManor.js`: 8 nodes, 28 choices
    - `thievesGuild.js`: 8 nodes, 27 choices
    - `ancientTemple.js`: 8 nodes, 30 choices
  - **Zero** choices across all 5 modules use `requiresFlag`, `setFlag`, `failSetFlag`, or `hiddenUntilSearched`. Every node is structured around `readAloud`, `dmNotes`, `encounter`, `trapOrHazard`, `loot`, and `shopInventory`.
- **State Reducer (`src/context/gameState.js`, 725 lines)**: ~80% of actions and state fields are 5e-specific (ability scores, spell slots, hit dice, death saves, XP/leveling, short/long rests, combat, companions). Only ~7 fields (`currentNodeId`, `visitedNodes`, `completedChoices`, `storyFlags`, `npcAttitudes`, `inventory`, `settings`) apply to classic IF—writing a fresh ~100-line IF reducer is cleaner than stripping 600 lines of 5e rules.
- **Game Shell (`src/pages/GameInterface.jsx`, 1,615 lines; `src/components/game/ChatInterface.jsx`, 1,138 lines)**: Built around a scrolling chat log, AI DM responses, dice rolls, 3D tactical combat arena, and 5e sidebars.
- **3D & AI subsystems**: `src/tactical-diorama/*`, `src/services/aiService.js`, `src/services/dndEngine.js`, `src/services/combatNarrative.js`, `src/pages/CharacterCreator.jsx`.

---

## 2. What Would Have to Be Built from Scratch

If we build a standalone classic IF engine on this repo's React + Vite + Tailwind stack, three major subsystems do not exist in the codebase today:

### A. Visual Node-Graph Canvas / Authoring Viewer (for a 10–20+ Hour Story)
- **Why `DungeonAutomap.jsx` is not enough:** `src/components/game/DungeonAutomap.jsx` (351 lines) is a player-facing fog-of-war minimap rendered in a fixed `viewBox="0 0 100 100"` SVG (`DungeonAutomap.jsx:115`) using manually authored `{ x, y }` percentages (`DungeonAutomap.jsx:72-82, 208`). It has no pan/zoom, no automatic graph layout, no edge labels/conditions, no grouping by act/chapter/region, and becomes unreadable beyond ~15–20 nodes.
- **What must be built:** For 150–500+ passages co-authored with AI in text files, you need:
  - Pan/zoom canvas (e.g., integrating `@xyflow/react` + `elkjs` or `dagre` auto-layout).
  - Chapter/region/tag filtering, search, and visual badges for conditional branches, flag setters/readers, dead ends, and orphan passages.
  - Dev-mode live reload from story source files + click-to-open-source / jump-to-passage preview.

### B. Deterministic Passage Renderer, Conditional Prose/Choices, and Undo/Save History
- **Inline conditional prose & templating:** Today, `node.readAloud` is a plain static string (`src/data/adventures/lostMine.js:45`). There is **no** support for conditional text blocks (`if/else` inside a passage), variable interpolation (`$playerName`, faction rep), cycling/sticky text, or reusable passage snippets/macros.
- **Compound condition & effect engine:** `storyEngine.js` only checks single flat predicates (`requiresFlag: string`, `requiresItem: string`) and sets single booleans (`setFlag: string`). A 10–20+ hour IF story requires compound boolean/numeric expressions (e.g., `trust_guild >= 3 && !betrayed_captain`), counters/clocks, inventory consumption/swaps, and atomic multi-effect transitions.
- **State-transition history (Undo / Rewind) & Multi-Slot Saves:**
  - `src/context/GameContext.jsx` has **no** history stack—every dispatch mutates forward only, with no way to step back a turn.
  - `src/services/storage.js` stores a single overwrite-only blob under `mythicbot_game_state` with no save slots, no save metadata (chapter/passage title, timestamp), no autosave vs. manual save separation, and no JSON save-file export/import.
  - All of this (immutable turn-snapshot ring buffer, Back/Forward navigation, multi-slot save/load modal, JSON export/import) must be written from scratch.

### C. Clickable Region / Hub Map UI
- `DungeonAutomap.jsx` renders an abstract dungeon node-and-edge graph over a CSS grid with fog-of-war circles (`DungeonAutomap.jsx:113-186`).
- A classic IF hub/region map needs:
  - Illustrated regional/overworld map layers (clickable SVG hotspots or positioned pins over art, responsive across desktop/mobile).
  - Multi-level navigation (world map ↔ region/city hub ↔ local sub-locations).
  - State-driven pin visibility and travel gating (discovered vs. undiscovered hubs, locked locations with tooltip reasons, quest/event markers, fast-travel triggers into target passages).

---

## 3. Effort & Maintenance Trade-Off

| Option | Custom Engine Plumbing You Own | Reusable from MythicBot | Pros | Cons |
|---|---|---|---|---|
| **1. Custom React IF Engine** (built on MythicBot's stack) | **High (~2,500–4,500 LOC):** passage/conditional-prose parser, expression/effect evaluator, undo/rewind history stack, multi-slot save + export/import, React Flow + auto-layout graph viewer, region/hub map, reader shell. | Vite/Vitest/`node:test`, Tailwind + reader themes, `Button`/`Card`/`Modal`/`ArtworkImage`, `storage.js` versioning pattern, `validateAdventureGraph` concept. | Total UI/UX freedom; single TypeScript/JS codebase; easy to add custom React widgets. | You spend weeks building and maintaining an IF engine before writing the story; authoring graph viewer is a mini-product on its own. |
| **2. Twine / SugarCube 2** (authored in **Twee 3** text files + `tweego` compiler) | **Low (~200–400 LOC):** custom CSS theme + a lightweight clickable region/hub map widget + optional build/validation script. | Only visual inspiration (parchment/dark palette) and `node:test` for static Twee lint checks. | Deterministic passage rendering, inline `<<if>>` prose, macros, Back/Forward undo history, multi-slot saves + disk export/import, and Twine 2's visual node-graph canvas work out of the box. Twee 3 plain-text files are git- and AI-friendly. | SugarCube's macro syntax + jQuery-era DOM model feels dated if you later want complex React UI; Twine 2 visual layout requires syncing `{"position":"x,y"}` metadata in Twee headers. |
| **3. Hybrid: Authoring Format + React Renderer** (e.g., **ink / `inkjs`** or **Twee subset** compiled to JSON, rendered in React) | **Medium (~1,000–2,000 LOC):** React passage renderer, multi-slot save UI (wrapping runtime JSON snapshots), undo stack, clickable region/hub map, and (if needed) a graph viewer. | Same ~15–20% as Option 1 (Vite, Tailwind reader themes, common components, test setup). | Offloads conditional prose, branching logic, and state tracking to a battle-tested IF runtime while keeping modern React/Tailwind UI and custom hub maps. | Still lacks a built-in visual node-graph canvas unless paired with an external visualizer (or Twee/Twine round-tripping, which adds sync complexity). |

### Bottom-Line Assessment
- **Do not** try to "gut and refactor" `GameInterface.jsx`, `gameState.js`, or `storyEngine.js` into a classic IF engine—there is far more D&D 5e / AI-chat scaffolding to rip out (~3,500+ lines) than reusable IF code (~400 lines).
- If the goal is to **author and ship a 10–20+ hour branching story** with minimal engine maintenance and a ready-made visual node-graph canvas + undo + multi-slot saves, **Twine/SugarCube (via Twee 3 + Tweego)** eliminates ~90% of the plumbing you would otherwise have to build and maintain.
- If a **modern React/Tailwind UI + rich clickable region/hub map** is a hard requirement, a **fresh standalone React app** (cherry-picking MythicBot's Vite/Vitest config, Tailwind theme tokens, and `common/` primitives) paired with a proven story runtime (like `inkjs` or a clean Twee-to-JSON compiler) cuts engine plumbing roughly in half compared to a bespoke React IF engine—at the cost of still needing a lightweight graph-viewer solution for authoring.
