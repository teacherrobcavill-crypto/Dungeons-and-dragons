---
trigger: model_decision
description: Twee 3 / SugarCube 2 (v2.37.3) authoring rules for writing, editing, or reviewing narrative .twee files in interactive fiction projects (e.g., ashmere/src/, if-prototype/src/).
---

# Twee 3 / SugarCube 2 Authoring Rules

Applies to narrative `.twee` files in `src/`. Keep prose passes scoped to `03-passages/` (leave `00-config/`, `01-styles/`, and `02-ui/` untouched unless the task explicitly includes engine/UI work).

## 1. Engine & Syntax (SugarCube 2 v2.37.3)
- Author strictly in **SugarCube 2 (v2.37.3)** syntax: Twee 3 headers (`:: PassageName [tags]`), `[[Display text|TargetPassage]]` choices, `_temp` for passage-local variables, and `$var` for persistent state.
- Mount story battles through `<<battleEncounter "encounterId" "WinPassage" "LosePassage" [startHpPct] [startWeather]>>` (never access `window.AshmereBattlefield` directly in `.twee` passages; enforced by `lint-twee.mjs`).

## 2. State Mutations & Undo Integrity
SugarCube snapshots History and Autosave **only on passage transitions**.
- Route every choice that mutates persistent `$state` (stats, items, flags, factions, trust) to a dedicated passage transition.
- Reserve `<<link>>` + `<<replace>>` strictly for non-stateful flavor (examining objects, lore tooltips, optional dialogue beats).

## 3. HTML / SVG Attribute Directives
Compute dynamic classes/attributes into a `_temp` variable and bind them with SugarCube's `@attribute` directive (`lint-twee.mjs` rejects `<<` macros inside opening tags):
```twee
<<set _boxClass = "callout-box " + ($ok ? "is-success" : "is-fail")>>
<div @class="_boxClass">...</div>
```

## 4. State & Graph Hygiene
- Declare any new persistent `$variable` in `01-domain.js` (`createInitialState`) and `StoryInit` first; `lint-twee.mjs` enforces declared `$vars`, valid passage targets, and reachability.
- Follow the assigned Act spec's node map and target passage IDs.

## 5. Mobile-First Fighting Fantasy Prose & Markup
- **Perspective & Tense**: Second-person present tense (*"You push open the iron gate..."*).
- **Length Cap**: Target **120–180 words** per passage (2–3 short paragraphs) for one-handed iPhone reading.
- **Choices**: End every playable passage with **2–4 concrete choices** inside `<div class="choices">...</div>`.
- **Voice**: Grounded, tactile Ian Livingstone / Steve Jackson grit — concrete sensory details (wet rust, tallow smoke, ledger ink, cold brine) and clipped, natural dialogue.
- **Standard Passage Shell**:
  ```twee
  :: PassageName [nobr]
  <p class="passage-kicker">Region &middot; Context</p>
  <h1>Location or Beat Title</h1>

  <p>Prose body here.</p>

  <div class="callout-box is-success">Optional mechanical outcome or clue.</div>

  <div class="choices">
    [[Choice one|TargetA]]
    [[Choice two|TargetB]]
  </div>
  ```

## 6. Verification Gate
After editing any `.twee` batch, run `(cd ashmere && ./build.sh)` and confirm zero errors from `lint-twee.mjs`, tests, and `tweego`.
