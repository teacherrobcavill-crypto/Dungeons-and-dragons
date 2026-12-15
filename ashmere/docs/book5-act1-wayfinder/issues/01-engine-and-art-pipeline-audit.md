# Audit the engine and Books 1–3 art pipeline for Book 5 support

- **Label**: `wayfinder:research`
- **Status**: Closed (Resolved 2026-12-15)
- **Map**: [Book 5 Act I (*The Weighing of Ashmere*) — Handoff Spec](../map.md)
- **Blocked by**:
  - None (frontier)

## Question

AFK research. Gather the live facts from `ashmere/` (after Books 1–3 have been implemented) before any Book 5 Act I design is locked:
1. **Multi-book layout**: How do Books 2 and 3 currently sit alongside Ashmere (`assets/data/*.json`, `src/`, `build.sh`, `validate-data.mjs`, `prep-sprites.mjs --book`, audio resolver, `deploy.sh`)? What is the flattest working layout for `book5`?
2. **Levels & Mastery Ranks**: Where is `MAX_LEVEL` (previously 25) enforced across `battlefield/` and `src/`, and what has to change to support Lv 25–30 (`levelCap: 30`) and Core Stat cap 17? How do Books 2–3 handle Mastery Ranks and `unlockLevel`?
3. **Families, weathers, and local resources**: How are Anatomy Families, `FAMILY_MATRIX`, Weather States, and per-book local resources/district statuses currently structured after Books 2–3? What is required to add **Assessor-Clerk**, **Ledger-Construct**, **Lamp-Clear**, **Chalk-Still**, **True-Ink**, and **Ledger Status**?
4. **Books 1–3 combat art & animation pipeline**: Document the exact file structure, dimensions, naming conventions, JSON wiring, and generation/prep scripts for:
   - NB3 wraparound perspective battle arenas;
   - crisp 1024px un-muddied standee sprites (`prep-sprites.mjs`);
   - companion & pet poses;
   - Gemini Omni animated foe attack sprite sheets;
   - unified HUD & Team Select dossier requirements.
5. **Fresh-start seams**: How do "Begin at Book II" / "Begin at Book III" currently hook into the title screen and set up `$campaign` and story state? What existing Ashmere assets (plates, portraits, tracks) can Book 5 Act I reuse directly?

## Resolution (2026-12-15)

### 1. Multi-Book Layout

Books 2 (`book2`, art/audio slug `wyrmtithe`) and 3 (`book3`, art/audio slug `thornwinter`) live inside the single `ashmere/` project and compile into one `ashmere/dist/index.html`:

- **Combat data**: `ashmere/assets/data/core.json` (shared weathers/statuses/abilities) + `ashmere.json`, `book2.json`, `book3.json`. Loaded dynamically by `createContentLoader` (`battlefield/src/data/loader.ts:240-274`). Flattest layout: add `ashmere/assets/data/book5.json` (`bookId: "book5"`, `levelCap: 30`).
- **Validator**: `battlefield/scripts/validate-data.mjs:720` auto-discovers every `*.json` in `assets/data/` except `core.json`.
- **Passages**: `ashmere/src/03-passages/book5-act1/` (compiled recursively by `tweego` in `build.sh:44`; `lint-twee.mjs` has no hardcoded book list).
- **Domain / Map / UI**: Add `book5` branches to `src/00-config/01-domain.js`, `02-region-map.js`, `06-battle.js`, `src/02-ui/hud-and-map.twee`, and `widgets.twee`.
- **Art & Sprites**: Use `book5` as the art slug (`ashmere/art-raw/book5/` → `ashmere/assets/art/book5/units/` & `arenas/`) so `prep-sprites.mjs --book book5` (`prep-sprites.mjs:401,576-603`) matches `assets/data/book5.json` with zero slug-vs-bookId mismatch.
- **Audio & Deploy**: `music-prompts/generate_audio.py:64-73` registers prompt batches in `BOOK_ORDER` and emits `src/00-config/03-audio-tracks.js`; `04-audio-resolver.js` maps passage names to tracks. `build.sh` needs zero changes; `deploy.sh:23-28` needs `assets/audio/book5/web/` added if Book 5 ships new audio tracks (`assets/art/` is synced wholesale).

### 2. Levels, Core Stat Cap & Mastery Ranks

- **`MAX_LEVEL = 25` must be raised to `30`** at 4 sites:
  1. `ashmere/battlefield/src/engine/stats.ts:14` (`export const MAX_LEVEL = 25;`)
  2. `ashmere/battlefield/src/data/loader.ts:172` (`getLevelCap()` fallback `25`)
  3. `ashmere/battlefield/scripts/validate-data.mjs:382-384` (`book.levelCap > 25`)
  4. `ashmere/battlefield/scripts/validate-data.mjs:578-580` (`enemy.level > 25`)
- **Core Stat cap 17**: Add `if (v && v.book === "book5") return 17;` in `getStatCap(v)` (`src/00-config/01-domain.js:686-690`) plus `CALLING_STAT_PRESETS_BOOK5` (`01-domain.js:671-681`).
- **Mastery Ranks (`stats.ts:28-50`)**: `getMasteryRankTier(level)` maps Lv 7→Rank I (`1.1`) up to **Lv 14+ → Rank VIII (`1.8`)** via `1.0 + tier * 0.1`. `abilityPool` uses `{ id, unlockLevel }` and accepts any positive integer, so Lv 25–30 unlocks need zero engine changes.
- **Gap surfaced**: `hud/formatters.ts:458` supports `"I"`–`"VIII"`, but `src/00-config/06-battle.js:229` only lists `["", "I", "II", "III", "IV", "V", "VI"]`, and `getCampaignRosterRows` (`campaign.ts:539-561`) / `CampaignRosterRow` (`bridge/types.ts:35-48`) omit `masteryRank`.
- **Benched companion scaling**: Post-battle XP (`distributeEncounterXp`, `stats.ts:163-171`) goes only to `deployedSquad`; book-start helpers (`prepareBook3CarryOverCampaign`, `campaign.ts:195-217`) floor every compendium unit to the book's start level.

### 3. Families, Weathers, and Local Resources

- **Families (`assessor_clerk`, `ledger_construct`)**: Enumerated in 6 code sites (plus optional `familyDisplayNames` in `book5.json`): `validate-data.mjs:6-23`, `data/types.ts:8-46`, `engine/families.ts:21-41,63-99`, `engine/types.ts:195-210`, `engine/damage.ts:145-315` + `engine/battle.ts:1100-1255`, and `hud/formatters.ts:525-545`.
- **Weathers (`lamp_clear`, `chalk_still`)**: Add mechanical definitions to `assets/data/core.json` (`weathers`) and lighting/fog presets to `EXTRA_WEATHER_VISUALS` in `battlefield/src/stage/weather.ts:146-212`.
- **Local resource (`trueInk`) & district status (`ledgerStatus`)**: Follow Books 2–3 across `01-domain.js` (`createInitialState`, `adjustTrueInk`, `ledgerStatusLabel`/`Mood`, `isWeatheredBattle`), `02-region-map.js`, `hud-and-map.twee`, and `widgets.twee`. Guard `01-domain.js:2397` (`v.book === "ashmere"` instead of `v.book !== "book2"`) so Book 5 doesn't increment `cinderSalt`.

### 4. Books 1–3 Combat Art & Animation Pipeline

- **NB3 wraparound perspective battle arenas**: `1280×720` WebP (16:9) at `assets/art/<bookSlug>/arenas/<arena-id>-battle.webp`, wired in `book.arenas[id]` (`backdrop`, optional `phaseBackdrops` / `weatherBackdrops`). Rendered as full-bleed DOM `<img>` behind transparent WebGL (`BattleStage.ts:183-188`), with `ShadowMaterial` grounded contact shadows (`arena.ts:47-70`), tight family rings (`standee.ts:214-244`), boots locked to `PLINTH_HEIGHT` with no bounce (`standee.ts:604-615`), and no ambient weather particles (`weather.ts:328-329`).
- **Crisp 1024px un-muddied standee sprites**: All Books 1–3 unit sprites on disk are **`1024×1024` WebP** (note: `prep-sprites.mjs:7-8` still defaults to `512`/`768`, so run with **`--size 1024`** or bump defaults).
- **Companion & pet poses** (3 static `1024×1024` WebPs per unit: idle, `-attack.webp`, `-cast.webp`):
  - **Already on disk (all 3 poses)**: Surveyor, Nessa Kestrel, Silt-Wyrmling (`ashmere/units/`), Wren Ashby, Gilt-Hare (`wyrmtithe/units/`), Seren Frostbell, Clockwork Songbird (`thornwinter/units/`).
  - **Missing (need 3 poses each)**: **Pell Halyard** and **Brass Gull**.
- **Gemini Omni animated foe attack sprite sheets**: **`2048×2048` transparent WebP**, **`4×4` grid (16 frames of `512×512`)** at `assets/art/<bookSlug>/units/<slug>-attack-sheet.webp`, wired via `UnitDef.attackSheet` (`{ url, cols: 4, rows: 4, frames: 16, fps: 16, scaleMult: 1.8..2.12 }`, `data/types.ts:186-193,214`). *(Gap: `validate-data.mjs` validates `sprite` but does not yet check `attackSprite`/`castSprite`/`attackSheet.url` on disk.)*
- **Unified HUD & Team Select dossier**: 3-column top bar with hanging `.ab-action-ribbon`s, `.ab-center-crest`, inline status pills, no potion button (`BattleHud.ts:167-210`). Tactical Intel dossier auto-derives matchups and passives from `book.json`, `core.json`, `FAMILY_MATRIX`, `FAMILY_COLORS`, and `formatters.ts`.

### 5. Fresh-Start Seams & Ashmere Asset Reuse

- **Fresh-start pattern**: Title link (`00-title-and-prologue.twee`) → Setup passage (`$book = "book5"`, `resetBook5Campaign`, name/calling) → Tallyman Ledger passage (`B5_Ledger` with `Stamp as written` + expandable `Amend` `<details>`) → Stamp passage (`applyBook5Start(State.variables, false)`).
- **Directly reusable Ashmere assets**:
  - **District banners (`assets/art/districts/`)**: `lantern-square.webp`, `silt-docks.webp`, `sunken-archive.webp`, `salt-refinery.webp`, `drowned-vaults.webp`, etc.
  - **NPC portraits (`assets/art/portraits/`)**: `nessa-kestrel.webp`, **`tamsin-rook.webp`**, **`garrick-fenner.webp`**, `alistair-greaves.webp`, `maren-voss.webp`, `corvin-hale.webp`, `julian-vane.webp`, `olenna-marrow.webp`.
  - **NB3 battle arenas (`assets/art/ashmere/arenas/`)**: `lantern-square-battle.webp`, `silt-docks-battle.webp`, `salt-refinery-battle.webp`, `sunken-archive-battle.webp`, `drowned-vaults-battle.webp`, etc.
  - **Audio (`assets/audio/web/`)**: Ashmere beds (`bed-lantern-square`, `bed-silt-docks`, `bed-sunken-archive`, `bed-ward-fog-surge`, etc.), cues (`cue-nessa-hearth`, `cue-tamsin-docks`, `cue-greaves-investigation`, etc.), and stingers (`stinger-tallyman-stamp`, `stinger-foreclosure-writ`, `stinger-stillness-exposure`, `stinger-pillar-weight`, etc.).

### Open Items / AFK Plumbing Surfaced
1. Raise `MAX_LEVEL` from `25` → `30` across `stats.ts`, `loader.ts`, and `validate-data.mjs` (plus tests).
2. Fix Sheet Mastery Rank display (`CampaignRosterRow.masteryRank` + `06-battle.js:229` Roman numerals past `"VI"`).
3. Add `assessor_clerk` & `ledger_construct` families (6 files), `lamp_clear` & `chalk_still` weathers (`core.json` + `weather.ts`), `book5` domain/map/UI/audio plumbing, and `deploy.sh` audio sync.
4. Fix `cinderSalt` guard at `01-domain.js:2397` (`v.book === "ashmere"`).
5. Optional pipeline polish: bump `prep-sprites.mjs` default size to `1024` and validate `attackSprite`/`castSprite`/`attackSheet.url` in `validate-data.mjs`.
6. **Pell Halyard** and **Brass Gull** need 3-pose 1024px sprite sets; **Tamsin Rook** and **Garrick Fenner** portraits are already on disk.
