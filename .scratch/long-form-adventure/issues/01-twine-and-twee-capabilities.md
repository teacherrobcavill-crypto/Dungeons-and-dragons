# Evaluate Twine 2, TwineJS, and Twee tooling for visual + AI-agent authoring

Type: research
Status: resolved

## Question

Against primary sources (Twine 2 / `klembot/twinejs`, SugarCube 2, Harlowe, Chapbook, Twee 3 specification, Tweego, and VS Code Twee extensions), evaluate how well Twine fits a standalone, local-first, 10–20+ hour lightweight RPG-IF adventure with these requirements:

1. **Dual authoring (visual graph + AI agent)**: Can you edit passages in plain-text Git-friendly files (e.g. Twee 3) with an AI coding agent *and* still view/edit the visual node-graph canvas (Twine 2 desktop/web or a VS Code graph extension) without painful import/export friction or losing node positions?
2. **Lightweight RPG-IF state**: How cleanly do SugarCube 2 (and alternatives) handle structured stats, inventory/key items, faction/relationship meters, and light skill checks?
3. **Interactive clickable region/hub map**: What does it take to build a custom clickable region/hub map inside Twine (e.g., SVG/HTML/JS inside SugarCube) versus a custom React app?
4. **Multi-slot saves + undo/rewind**: What is built in out of the box (especially SugarCube 2's save/history system) and what are its limits for a 10–20+ hour campaign?
5. **Dark/bookish UI styling**: How clean is it to customize the presentation and layout without fighting the story format's default chrome?

Capture findings with primary-source citations in `.scratch/long-form-adventure/research/twine-and-twee-capabilities.md`.

## Answer

See full cited report in [twine-and-twee-capabilities.md](../research/twine-and-twee-capabilities.md).

- **Dual authoring**: Twine 2 Desktop natively stores single `.html` files and treats Twee as a manual single-file import/export boundary (preserving `position`/`size` metadata, but collapsing multi-file repos). For frictionless AI-agent + visual graph authoring in Git, the viable stack is **multi-file Twee 3 + Tweego (`-w`) + VS Code Twee 3 Language Tools (T3LT)**. **Authoring constraint:** treat T3LT's visual Story Map strictly as a **read-only visualizer** (never an editor) to avoid silent data loss or sync conflicts when AI agents edit `.twee` files on disk.
- **Lightweight RPG-IF state**: **SugarCube 2 (v2.37+)** is decisively the strongest Twine format—full JS objects/arrays in `State.variables` (`$`), static tables in `setup`, `<<widget>>` reuse, and unrestricted JS. Harlowe 3 sandboxes JS away from state/undo; Chapbook 2 is minimalist and lacks built-in RPG/save UI primitives.
- **Clickable region/hub map**: Straightforward in SugarCube 2 using inline SVG + `data-passage` / `data-setter` + `@class` evaluation directives + `Dialog` / `Engine.play()`. Comparable to React for a static-viewport clickable hub map; React only pulls ahead for complex pan/zoom or heavy stateful UI.
- **Multi-slot saves + undo/rewind**: Built in out of the box in SugarCube 2 v2.37+ (`Config.saves.maxSlotSaves`, `maxAutoSaves`, `Save.disk` `.save`/`.savesbundle`, `Config.saves.version`, `Engine.backward()`/`forward()` up to `Config.history.maxStates`). v2.37+ supports exporting/importing all browser saves as a single file bundle to disk and enables mobile disk saves by default (`Config.saves.tryDiskOnMobile`), mitigating iOS Safari `localStorage` wipes. Keep mutable `$variables` lean (static data in `setup`), and note that new history/save moments are created *only on passage navigation*.
- **Dark/bookish UI**: Very clean in SugarCube 2—`UIBar.destroy()` or the `StoryInterface` special passage replaces all default chrome with custom HTML/CSS while keeping `data-passage` auto-updating HUD regions.
