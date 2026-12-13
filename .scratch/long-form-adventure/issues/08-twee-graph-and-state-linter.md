# Port validateAdventureGraph into a multi-file Twee 3 CLI linter

Type: task
Status: resolved
Blocked by: 03

## Question

**(AFK / plumbing)** Port the graph-validation approach from MythicBot's `validateAdventureGraph` (`src/services/storyEngine.js`) into a fast, zero-ceremony CLI linter for multi-file `.twee` passages so every AI-agent writing pass can be verified automatically.

Must catch:
1. Dead `[[link]]` / `<<goto>>` / `data-passage` targets pointing to nonexistent passages.
2. Unreachable or orphan passages (excluding explicit special passages like `StoryInit`, `StoryInterface`, `StoryCaption`, etc.).
3. Undefined or misspelled SugarCube state variables (`$var`) referenced in passages/conditions that are never initialized in `StoryInit` (or declared in a schema/allowlist).

## Answer

- **CLI linter**: Created zero-dependency Node.js ES module [`if-prototype/lint-twee.mjs`](../../../if-prototype/lint-twee.mjs) (run via `node if-prototype/lint-twee.mjs [srcDir] [--json] [--allow-vars=a,b]`).
- **Checks implemented**:
  1. **Start passage & duplicates**: Validates `StoryData.start` (default `"Start"`) exists and flags duplicate passage names across files.
  2. **Dead targets**: Checks `[[Target]]`, `[[Text|Target]]`, `[[Text->Target]]`, `[[Target<-Text]]` (with optional setters), `<<goto>>`, `<<include>>`, 2-arg `<<link>>`/`<<button>>`, `data-passage`, `data-map-passage`, and literal `Story.get()` / `Engine.play()` calls in `[script]` passages. Ignores external URLs and dynamic variable targets (`$next`, `_next`).
  3. **Orphan / unreachable passages**: BFS from `StoryData.start`, UI/hook special passages (`StoryInterface`, `PassageHeader`, etc.), and literal script entrypoints; exempts SugarCube special passages and `[script]`, `[stylesheet]`, `[widget]`, `[init]`, `[orphan-ok]` tags.
  4. **Undeclared / misspelled `$variables`**: Collects declarations from `StoryInit` / `[init]` (plus `State.variables.* =` in `[script]` and optional `--allow-vars=...`) and flags any undeclared `$var` in passages (including adjacent interpolations like `G$grit`) or `State.variables.<var>` in `[script]` / `<<script>>` blocks, while ignoring comments, currency (`$5`), and jQuery locals (`$el`).
  5. **HTML/SVG tag macro safety**: Catches SugarCube `<<...>>` macros embedded inside HTML/SVG opening tags (enforcing `@attribute` directive usage from `.agents/rules/twee-sugarcube.md`).
- **Build integration & verification**:
  - Wired into [`if-prototype/build.sh`](../../../if-prototype/build.sh) so every `./build.sh` lints `src/` before running Tweego (`PASS — 8 files, 16 passages, 10 declared $vars`).
  - Added 8 unit tests in [`if-prototype/lint-twee.test.mjs`](../../../if-prototype/lint-twee.test.mjs) (`node --test if-prototype/lint-twee.test.mjs`, all 8 passing).
