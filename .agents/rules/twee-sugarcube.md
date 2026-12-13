---
trigger: model_decision
description: Twee 3 / SugarCube 2 (v2.37.3) authoring rules for writing, editing, or reviewing narrative .twee files in interactive fiction projects (e.g., ashmere/src/, if-prototype/src/).
---

# Twee 3 / SugarCube 2 Authoring Rules

Applies to all narrative `.twee` files in `src/`. Do not modify engine config (`00-config/`), CSS (`01-styles/`), or UI shells (`02-ui/`) during prose writing passes.

## 1. Engine & Syntax (SugarCube 2 v2.37.3 Only)
- Use **SugarCube 2 (v2.37.3)** syntax strictly. Never use Harlowe (`(set:)`, `(if:)`, `(link:)`), Chapbook, or Snowman syntax.
- Use standard Twee 3 passage headers (`:: PassageName` or `:: PassageName [tag]`).
- Use `[[Display text|TargetPassage]]` for choices.
- Use `_temp` for passage-local variables and `$var` for persistent story state.

## 2. State Mutations & Undo Integrity
SugarCube snapshots History and Autosave **only on passage transitions**.
- **MUST:** Any choice that mutates persistent `$state` (stats, items, codewords, factions, visited flags) must transition to a dedicated passage.
- **NEVER:** Do not use `<<link>>` + `<<replace>>` for state-changing actions, and never manually refresh `#hud-top` via jQuery.
- **ALLOWED:** Reserve `<<replace>>` strictly for non-stateful flavor (examining objects, lore tooltips, optional dialogue beats).

## 3. HTML / SVG Attribute Safety
SugarCube does **not** evaluate `<<if>>` macros inside HTML or SVG opening tags.
- **NEVER:** `<div class="callout-box <<if $ok>>is-success<</if>>">`
- **ALWAYS:** Use SugarCube's `@attribute` directive with a JS expression or precomputed `_temp` variable:
  ```twee
  <<set _boxClass = "callout-box " + ($ok ? "is-success" : "is-fail")>>
  <div @class="_boxClass">...</div>
  ```

## 4. State & Graph Hygiene
- Only read/write persistent `$variables` declared in `StoryInit` (update `StoryInit` first if introducing a new canonical flag).
- Every `[[Text|Target]]`, `<<goto "Target">>`, `<<include "Target">>`, and `data-map-passage="Target"` must match an exact passage name in the node map.
- Do not invent unmapped side-branches or alter pre-assigned node IDs/targets unless explicitly instructed.

## 5. Mobile-First Fighting Fantasy Prose & Markup
- **Perspective & Tense:** Second-person present tense (*"You push open the iron gate..."*).
- **Length Cap:** Target **120–180 words** per passage (2–3 short paragraphs) for comfortable one-handed iPhone reading.
- **Choices:** End every playable passage with **2–4 concrete choices** wrapped in `<div class="choices">...</div>`.
- **Standard Passage Shell:**
  ```twee
  :: PassageName
  <p class="passage-kicker">Region &middot; Context</p>
  <h1>Location or Beat Title</h1>

  Prose body here.

  <div class="callout-box is-success">Optional mechanical outcome or clue.</div>

  <div class="choices">
    [[Choice one|TargetA]]
    [[Choice two|TargetB]]
  </div>
  ```
- **Tone Guardrails:** Grounded, atmospheric, Ian Livingstone / Steve Jackson grit. Concrete sensory details over florid adjectives. Avoid stock LLM fantasy clichés (*"a tapestry of shadows"*, *"the air thick with..."*, *"shivers down your spine"*, *"little did you know"*).

## 6. Verification Gate
After writing or editing any `.twee` batch, run `./build.sh` (and the `.twee` graph linter once available) and confirm zero compile warnings, zero dead links, and zero `<<` macros inside HTML/SVG opening tags.
