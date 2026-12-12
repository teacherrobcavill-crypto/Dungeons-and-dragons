# Research: Twine 2, TwineJS, and Twee Tooling for Visual + AI-Agent Authoring

This report evaluates Twine 2 (`klembot/twinejs`), SugarCube 2, Harlowe 3, Chapbook 2, Twee 3, Tweego, and VS Code Twee 3 Language Tools against the requirements for a standalone, local-first, 10–20+ hour lightweight RPG-IF adventure.

---

## Executive Summary

**SugarCube 2 + multi-file Twee 3 + Tweego + VS Code Twee 3 Language Tools** is a strong, viable fit for a local-first, 10–20+ hour lightweight RPG-IF adventure—*provided* you treat **multi-file Twee 3 in Git** as the source of truth rather than Twine 2 Desktop's native HTML Story Library.

- **Best visual + AI-agent pairing**: VS Code **Twee 3 Language Tools (T3LT)** edits `.twee` files in place (preserving `position`/`size` metadata in passage headers across multiple files) while **Tweego** compiles/watches the repo into a standalone HTML build. Twine 2 Desktop itself stores single `.html` files and treats Twee as a manual single-file import/export boundary.
- **Best story format**: **SugarCube 2 (v2.37+)** is decisively ahead of Harlowe 3 and Chapbook 2 for structured RPG-IF state, clickable SVG maps, built-in multi-slot + disk saves, configurable undo/rewind, and full layout replacement (`StoryInterface`).
- **Key tradeoffs vs. a custom React/Vite app**: You gain a battle-tested IF runtime (saves, undo, passage navigation, macro/prose authoring ergonomics) for zero engine code, at the cost of `localStorage`-only browser saves (5–10 MB cap, requiring lean `$variables` and disk export backups), a passage-transition boundary for save moments, and jQuery/DOM-style scripting instead of React/TypeScript components for highly complex UI widgets.

---

## 1. Dual Authoring (Visual Node Graph + AI Coding Agent)

### How Twee 3 represents passages and graph positions
The **Twee 3 Specification (v3.0.2)** defines a UTF-8 plain-text format (`.twee` or `.tw`) where every passage has a single-line header containing its name, optional space-separated tags, and an optional inline JSON metadata block storing visual canvas coordinates:

```twee
:: Harbor Gate [hub act1] {"position":"600,400","size":"100,100"}
Rain beads on the iron chains...
```

Global story metadata (`ifid`, `format`, `format-version`, `start`, `tag-colors`, `zoom`) lives in a `:: StoryData` JSON passage. Because passages are plain text, a campaign can be split across many `.twee` files (e.g. by act, region, or questline), making Git diffs, search, and AI-agent editing straightforward.
- Primary source: [Twee 3 Specification (`iftechfoundation/twine-specs`)](https://github.com/iftechfoundation/twine-specs/blob/master/twee-3-specification.md)

### Twine 2 Desktop/Web (`klembot/twinejs`) — friction on live Git repos
- **Storage model**: Twine 2 Desktop's Story Library reads and writes **single `.html` files** from its story directory (explicitly filtering `/\.html$/i` in `src/electron/main-process/story-file.ts`), not `.twee` files or multi-file folders. The web version stores stories in browser storage.
- **Twee import/export**: Twine 2's built-in Twee converter (`src/util/twee.ts`: `storyToTwee` / `storyFromTwee`) *does* serialize and parse `"position"` and `"size"` metadata. However, import/export is a manual single-file boundary—importing a `.twee` file brings it in as a story in the library rather than live-watching a multi-file Git workspace.
- Primary sources: [TwineJS `story-file.ts`](https://github.com/klembot/twinejs/blob/develop/src/electron/main-process/story-file.ts), [TwineJS `twee.ts`](https://github.com/klembot/twinejs/blob/develop/src/util/twee.ts)

### Tweego — the compiler backbone
- **Multi-file compilation & watch mode**: **Tweego** recursively compiles directories of `.twee`/`.tw`, `.js`, and `.css` files into a single playable Twine 2 HTML file (defaulting to `sugarcube-2`), and supports live rebuilds via `-w` / `--watch`.
- **Decompilation caveat**: Tweego can decompile a Twine 2 HTML file back to Twee 3 (`-d` / `--decompile-twee3`) preserving passage metadata, but outputs a single file—meaning round-tripping through Twine 2 Desktop collapses a multi-file repo unless you maintain custom split/merge scripts.
- Primary source: [Tweego Official Documentation](https://www.motoslave.net/tweego/docs/)

### VS Code Twee 3 Language Tools (T3LT) — the practical dual-authoring bridge
- **In-place visual Story Map**: The `cyrusfirheir/twee3-language-tools` VS Code extension provides a **Story Map** visual node graph directly over a multi-file `.twee` workspace.
- **Preserves positions & supports multi-file repos**: Authors can view and edit passage `position`, `size`, and `tags` visually, multi-select passages for mass edits, and move passages across `.tw`/`.twee` files—all written back to the Twee 3 passage headers in Git.
- **Known friction**: Story Map edits are **not autosaved** (you must click the manual Save button in the Story Map view), and the graph UI is more utilitarian than Twine 2 Desktop's dedicated canvas. Even so, **multi-file Twee 3 + Tweego + T3LT** avoids import/export churn while letting AI agents edit prose, wiring, and logic directly in Git.
- Primary source: [Twee 3 Language Tools README (`cyrusfirheir/twee3-language-tools`)](https://github.com/cyrusfirheir/twee3-language-tools/blob/master/README.md)

---

## 2. Lightweight RPG-IF State (Stats, Inventory, Factions, Skill Checks)

| Capability | SugarCube 2 (v2.37+) | Harlowe 3 | Chapbook 2 |
| --- | --- | --- | --- |
| **Structured state** | Full JS objects, arrays, `Map`, `Set`, and custom classes in `State.variables` (`$var`); static tables in `setup` | Built-in `datamap` & `array` types via `(set:)` | YAML-like `vars` section (`--` divider) + JS expressions |
| **JavaScript interop** | First-class unrestricted Story JS, `<<script>>`/`<<run>>`, full runtime API (`State`, `Engine`, `Save`, `Dialog`) | Intentionally sandboxed; external JS does not integrate cleanly with Harlowe's state/undo | `[JavaScript]` modifier + `engine.state.get/set`, `write()` |
| **Reusable RPG logic/UI** | `<<widget>>`, `<<include>>`, Story JS functions (clean skill checks, inventory lists, faction meters) | Custom macros (`(macro:)`), `(display:)` | `{embed passage: ...}`, minimal built-in UI widgets |
| **Fit for lightweight RPG-IF** | **Strong** — industry standard for stateful Twine RPG-IF | **Moderate** — works for simple stats, fights custom UI/JS | **Weak-Moderate** — prose-first; lacks RPG/save UI primitives |

### SugarCube 2 state architecture highlights
- **Mutable vs. static separation**: Mutable campaign state (e.g. `$stats`, `$inventory`, `$factions`, `$flags`) lives in `State.variables` (`$`) and is initialized in the `StoryInit` special passage. Static definitions (item catalogs, faction metadata, region data, skill-check helpers) belong in the global `setup` object, which is **never** cloned into history or saves.
- **Custom class caveat**: Because SugarCube deep-clones `State.variables` on every turn, custom JS class instances lose their prototypes unless they implement `.clone()` and `.toJSON()` (using plain objects/arrays for `$stats`, `$factions`, and item IDs avoids this entirely).
- Primary sources: [SugarCube 2 Docs — `setup` & `State`](https://www.motoslave.net/sugarcube/2/docs/#special-variable-setup), [SugarCube 2 Docs — Non-Generic Object Types](https://www.motoslave.net/sugarcube/2/docs/#guide-non-generic-object-types), [Harlowe 3 Manual (`twine2.neocities.org`)](https://twine2.neocities.org/), [Chapbook Design Goals (`klembot/chapbook`)](https://github.com/klembot/chapbook/blob/main/DESIGN_GOALS.md)

---

## 3. Interactive Clickable Region / Hub Map

### Building a clickable map in SugarCube 2
SugarCube 2 supports raw HTML and inline SVG inside passages and modal dialogs without fighting the engine:
- **Native link & setter attributes**: SugarCube's special `data-passage` and `data-setter` attributes work directly on HTML and SVG elements (e.g. `<a data-passage="OldQuarter" data-setter="$region to 'old_quarter'">`, `<button data-passage="...">`, `<area ... data-passage="...">`), triggering normal passage navigation and state updates.
- **Dynamic state binding**: Evaluation attribute directives (`@attr` or `sc-eval:attr`) evaluate TwineScript expressions inside HTML and SVG attributes (e.g., `<g @class="$unlocked.harbor ? 'region unlocked' : 'region locked'">`), making it easy to style current location, visited hubs, and locked regions from `$variables`.
- **Programmatic navigation & modals**: For richer interactions (tooltips, hover details, click-to-travel buttons, or opening the map from a persistent HUD bar without leaving the current passage), Story JavaScript can open a SugarCube `Dialog` (`Dialog.wiki(...)`) and call `Engine.play("TargetPassage")` when the player confirms travel.
- Primary sources: [SugarCube 2 Docs — Special HTML & SVG Attributes](https://www.motoslave.net/sugarcube/2/docs/#markup-html-attribute), [SugarCube 2 Docs — Evaluation Attribute Directive](https://www.motoslave.net/sugarcube/2/docs/#markup-html-attribute-directive), [SugarCube 2 Docs — `Dialog` API](https://www.motoslave.net/sugarcube/2/docs/#dialog-api), [SugarCube 2 Docs — `Engine.play()`](https://www.motoslave.net/sugarcube/2/docs/#engine-api-method-play)

### Effort comparison vs. a custom React app
- **Region/hub map (SVG with clickable nodes, fog-of-war/unlock states, current-location marker, hover tooltips)**: **Low effort in SugarCube 2** (~100–200 lines of inline SVG + CSS + a reusable `<<widget>>` or `Dialog` trigger). Roughly comparable to React for a static-viewport SVG map.
- **Where React pulls ahead**: If the map needs smooth pan/zoom, multi-layer filters, animated route lines, or complex interactive panels synced with live sub-state, React + TypeScript is cleaner and easier to maintain than hand-wired DOM/jQuery listeners inside SugarCube's `:passagerender` lifecycle.

---

## 4. Multi-Slot Saves + Undo/Rewind at 10–20+ Hour Scale

### What SugarCube 2 provides out of the box (v2.37+)
- **Multi-slot browser saves**: Built-in Saves dialog with configurable slot count via `Config.saves.maxSlotSaves` (default `8`; docs recommend `1–10`) and rolling autosaves via `Config.saves.maxAutoSaves` (default `0`; configurable per-passage/tag with `Config.saves.isAllowed`), exposed via `Save.browser`.
- **Disk & Base64 export/import**: Built-in `Save.disk.save()` / `Save.disk.load()` for individual `.save` files, plus `Save.disk.export()` / `Save.disk.import()` (`.savesbundle` exporting all browser saves at once) and `Save.base64`.
- **Save versioning**: `Config.saves.version` paired with `Save.onLoad.add()` hooks lets you migrate older saves cleanly if campaign variables change during development.
- **Undo / Redo (History)**: Built-in `Engine.backward()` and `Engine.forward()` with UIBar controls, retaining up to `Config.history.maxStates` moments (default `40`). Expired moments remain tracked in an expired collection so `visited()` / `hasVisited()` still work accurately across a 20-hour playthrough even when `maxStates` is lowered.
- Primary sources: [SugarCube 2 Docs — `Config.saves.maxSlotSaves` & `maxAutoSaves`](https://www.motoslave.net/sugarcube/2/docs/#config-api-property-saves-maxslotsaves), [SugarCube 2 Docs — `Save` API (`Save.browser`, `Save.disk`, `Save.base64`)](https://www.motoslave.net/sugarcube/2/docs/#save-api), [SugarCube 2 Docs — `Config.history.maxStates`](https://www.motoslave.net/sugarcube/2/docs/#config-api-property-history-maxstates), [SugarCube 2 Docs — `Engine.backward()`](https://www.motoslave.net/sugarcube/2/docs/#engine-api-method-backward)

### Real limits for a 10–20+ hour campaign
1. **`localStorage` only (no IndexedDB)**: SugarCube 2's only built-in storage adapter is `webstorage.js` (`window.localStorage` for persistent saves, `window.sessionStorage` for active playthroughs). Browser `localStorage` is typically capped at ~5–10 MB per origin. SugarCube mitigates this by delta-encoding history moments (`deltaEncode` in `src/state.js`) and compressing saves, which is plenty for a 10–20+ hour campaign **if** `$variables` stay lean (stats, flags, item IDs, faction numbers) and static data stays in `setup`. Storing long prose logs or bloated objects in `$variables` will eventually hit quota limits; keeping `maxStates` around `10–20` and exposing Disk Save/Export provides a reliable safety net.
2. **Moment-boundary gotcha**: SugarCube creates a new history moment **only on passage navigation**. If a player mutates `$var` via an in-passage `<<link>>` (without navigating to a passage) and saves immediately, that mutation is **not** yet part of the current moment and will not be saved. Designing interactive drawers/actions with this rule in mind (or navigating/refreshing state intentionally) is mandatory.
3. **Private browsing**: In-browser saves fail or disappear in private/incognito browsing modes (disk saves still work).
- Primary sources: [SugarCube 2 `webstorage.js`](https://github.com/tmedwards/sugarcube-2/blob/master/src/storage/adapters/webstorage.js), [SugarCube 2 `state.js`](https://github.com/tmedwards/sugarcube-2/blob/master/src/state.js), [SugarCube 2 Docs — Guide: State, Sessions, and Saving](https://www.motoslave.net/sugarcube/2/docs/#guide-state-sessions-and-saving)

*(Comparison: Harlowe 3 has `(save-game:)`/`(load-game:)`/`(undo:)` macros but no built-in multi-slot dialog or disk export; Chapbook 2 has `{back link}` and automatic session persistence but no multi-slot save/disk export system.)*

---

## 5. Dark / Bookish UI Styling

### SugarCube 2 customization
- **Out of the box**: SugarCube ships with a dark theme and a collapsible left `UIBar` (`StoryCaption`, `StoryMenu`, `StoryBanner`, Saves/Restart/History controls). Full CSS (custom properties, `@font-face` / Google Fonts, serif typography, parchment-on-obsidian palettes, subtle transitions) can be dropped into `.css` files compiled by Tweego.
- **Escaping default chrome cleanly**:
  1. `UIBar.destroy()` completely removes the default sidebar, its styles, and its event handlers.
  2. Creating a **`StoryInterface`** special passage **replaces SugarCube's entire default HTML skeleton** with your own raw HTML layout (requiring only a `<div id="passages"></div>` container). Other regions in `StoryInterface` can use `data-passage="TopBar"` or `data-init-passage="Shell"` so SugarCube automatically renders and updates custom HUD/sidebar passages on every navigation—no fighting the default chrome.
- Primary sources: [SugarCube 2 Docs — `StoryInterface`](https://www.motoslave.net/sugarcube/2/docs/#special-passage-storyinterface), [SugarCube 2 Docs — `UIBar.destroy()`](https://www.motoslave.net/sugarcube/2/docs/#uibar-api-method-destroy)

### Comparison with Harlowe 3 and Chapbook 2
- **Harlowe 3**: Uses custom `<tw-story>` / `<tw-sidebar>` elements; achievable via CSS + `header`-tagged passages, but more constrained when building bespoke multi-region HUDs or modal overlays.
- **Chapbook 2**: Looks clean and bookish out of the box via `config.style.*` properties, but is intentionally opinionated around a single-column page metaphor and resists custom persistent HUDs/map drawers.

---

## Bottom-Line Assessment for Platform Selection

| Requirement | Twine (SugarCube 2 + Twee 3 + Tweego + T3LT) | Key Caveat / Risk |
| --- | --- | --- |
| **Visual graph + AI-agent authoring** | **Good** via T3LT Story Map + multi-file `.twee` + Tweego | Twine 2 Desktop itself is single-`.html` import/export only; T3LT Story Map requires manual Save |
| **Lightweight RPG-IF state** | **Excellent** (`State.variables`, `setup`, `<<widget>>`, full JS) | Keep `$variables` lean and plain-JSON-friendly (avoid class instances without `.clone()`/`.toJSON()`) |
| **Clickable region/hub map** | **Good** (inline SVG + `data-passage` + `@class` + `Dialog`) | Complex pan/zoom or rich interactive UI is cleaner in React + TypeScript |
| **Multi-slot saves + undo/rewind** | **Excellent** out of the box (v2.37+ slots, autosaves, disk `.save`/`.savesbundle`, `Engine.backward()`) | `localStorage`-only (5–10 MB cap) and passage-transition-only save moments |
| **Dark / bookish UI** | **Excellent** (`StoryInterface` + full CSS replaces all default chrome) | Requires writing custom HTML/CSS if replacing `UIBar` |
