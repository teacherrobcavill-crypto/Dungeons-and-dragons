# Ashmere 2.5D Pet Battle Combat Module — Pre-Coding Handoff Pack

**Status:** Design Locked & Ready for Implementation  
**Companion To:** *Ashmere 2.5D Pet Battle Combat Module — Master Build Specification (v1.0)*  
**Target Workspace:** `ashmere/`

This document captures all finalized product/UX decisions, repo-specific facts, starter Ashmere roster/encounter data, Nano Banana 3 art prompts, and copy-paste prompts for Milestones 1–8.

---

## 1. Locked Product & UX Decisions (Spec Addenda)

These decisions extend and clarify the Master Build Specification v1.0 and are binding for implementation:

1. **Deployment & Trust Model:** Local + LAN (`./serve.sh` on `0.0.0.0:4178` for desktop & iPhone Safari) during development; static public hosting (`dist/`) later. Zero auth, zero tokens, full client trust.
2. **Test Arena First (Act 1 Untouched):** Replace the existing throwaway prototype (`99-combat-prototype.*`) with a standalone **Battle Test Arena** passage first. Leave existing Act 1 story passages untouched until the combat loop is verified end-to-end.
3. **Victory & Defeat Overlays:**
   - **Victory:** Show an in-stage Victory overlay displaying XP gained per deployed unit, any level-ups (with stat increases), and a **Continue** button navigating to `onWin`.
   - **Defeat:** Show an in-stage Defeat overlay with both **Retry Battle** (restarts the encounter cleanly from Turn 1) and **Continue** (navigates to `onLose`).
4. **Difficulty Mode & Hard Mode Anti-Soft-Lock:**
   - **Normal / Hard Mode** is switchable anytime from the launcher/settings (not locked at New Game).
   - If a player enters a battle in Hard Mode with **0 standing companions** (all Downed at `0 HP`), automatically rally their `lastSquadIds` (or first 3 companions) at **1 HP** so they can never soft-lock.
5. **Stunned Turn Agency:**
   - When the active companion is stunned and healthy reserves are available, disable the 3 ability buttons (badged `Stunned`), keep **Swap `[4]`** enabled, and provide a **Pass Turn** button so the player can choose to absorb a hit instead of being forced to swap.
   - Auto-skip (`TURN_SKIPPED`) only when stunned/locked with **no** legal swaps.
6. **iPhone Safari Layout Priority:** Portrait-first mobile layout (compact top unit frames → 2.5D stage middle → 44px+ 4-button dock bottom with safe-area padding). Landscape still framed cleanly via the responsive camera.
7. **The Surveyor in the Compendium:** *The Surveyor* is a playable **Humanoid** unit inside `campaign.compendium` (can be fielded or benched freely in Team Select; no forced-deployment lock).
8. **Combat Log Style:** Crisp, scannable **tactical feed** (e.g., `Rd 2 · Lantern-Jack uses Searing Beam → 48 dmg (Strong ▲)`), tucked inside the collapsible log panel beside the top-right `⚙` popover.
9. **XP Curve & Book 1 Calibration:**
   - Formula: `xpToNextLevel(level) = 100 * level` (Lv 1→2 = 100 XP, Lv 2→3 = 200 XP, ..., Lv 5→6 = 500 XP; cumulative Lv 1→6 = 1,500 XP per unit).
   - Post-battle total XP splits evenly across all deployed squad members (up to 3, dead or alive).
   - Target pacing: Standard skirmishes award ~⅓ to ½ a level per deployed unit; Act Bosses (1 per Act across Ashmere) award ~1 full level per deployed unit so the squad reaches **at least Level 6** by the end of Ashmere (leaving Levels 7–25 for future books).
10. **Canonical Family Names + Ashmere Flavor:**
    - Display the **10 canonical family names** (*Humanoid, Mechanical, Undead, Magic, Aquatic, Elemental, Beast, Critter, Flying, Dragonkin*) by default across all books so players never re-learn the type chart between books. Keep `familyDisplayNames` supported in `<bookId>.json` as an optional override.
    - Use Ashmere dark-estuary flavor for unit names, ability flavor, and weather display names (`darkness` → *Sea-Fog*, `sandstorm` → *Salt-Squall*, `scorched_earth` → *Furnace Ash*, `cleansing_rain` → *Estuary Deluge*, `arcane_winds` → *Lantern Gale*).
11. **Campaign Export / Import UI:** Expose a simple **Copy / Paste Campaign Code** box inside the Test Arena launcher only; keep the in-battle HUD uncluttered.
12. **Placeholder Art First:** Milestones 1–6 run entirely on procedural placeholder standees (unit name + family color) so coding is never blocked on art generation.

### Approved Guardrails
- `validate-data.mjs` fails `./build.sh` on broken JSON IDs or schema errors.
- No mid-battle flee/forfeit (finish fight or use SugarCube Undo/reload).
- Hard Mode KO'd units stay Downed (`0 HP`, unselectable) until resting (except the 0-standing auto-rally at 1 HP).
- Stunned active unit disables its 3 ability buttons (Swap and Pass Turn remain available).
- Campaign Code import validates schema/version before overwriting `campaign`.
- Touch tooltips on iPhone Safari use a 350ms hold or `?` toggle so quick taps cast immediately.
- Reloading or loading a save on a battle passage restarts cleanly from Turn 1.

---

## 2. Repo Reality Notes (Zero-Guesswork Plumbing)

Checked directly against `ashmere/`:

- **Assets Symlink:** `ashmere/build.sh` runs `ln -sfn "$DIR/assets" "$DIR/dist/assets"`.
  - Real files live in **`ashmere/assets/`** (`assets/js/`, `assets/data/`, `assets/art/`).
  - Set Vite `outDir` to `../assets/js` (so `vite build` works even if `dist/` hasn't been created yet, and `dist/assets/js/ashmere-battlefield.js` resolves automatically via the symlink).
- **`head.html` Already Wired:** `ashmere/head.html` already includes:
  ```html
  <script defer src="assets/js/ashmere-battlefield.js"></script>
  ```
- **Build Pipeline (`ashmere/build.sh`):** Insert `node "$DIR/battlefield/scripts/validate-data.mjs"` and `(cd "$DIR/battlefield" && npm run build)` right before `lint-twee.mjs` and `tweego`.
- **Legacy Prototype Files to Replace:**
  - `ashmere/src/00-config/99-combat-prototype.js`
  - `ashmere/src/01-styles/99-combat-prototype.css`
  - `ashmere/src/03-passages/99-combat-prototype.twee`
  - `ashmere/assets/js/ashmere-battlefield.js` (overwritten by Vite IIFE build)
- **Pre-Built Assets Already Ready:**
  - `ashmere/assets/data/core.json` and `ashmere/assets/data/ashmere.json` are already authored (Milestone 2 only needs the `src/data/` runtime loader + `validate-data.mjs` check).
  - All 12 starter transparent WebP standees are already generated and processed in `ashmere/assets/art/ashmere/units/*.webp` (512×512 standard, 768×768 for `hull-peeler.webp`, bottom-center 5% pad, defringed). Raw PNGs are archived in `ashmere/art-raw/ashmere/`.
  - Arena backdrops reuse existing district artwork in `ashmere/assets/art/districts/` (`salt-refinery.webp`, `silt-docks.webp`, `lantern-square.webp`, etc.).
- **Existing Tests:** `build.sh` runs `lint-twee.mjs`, `node --test *.test.mjs`, and `python3 -m unittest` in `music-prompts/`. Keep all existing tests green.

---

## 3. Starter `ashmere.json` Blueprint

### 3.1 Five Starter Companions (Tests Team Select > 3 & Hard Mode Attrition)
Base stats sum to ~24 (`hp + power + speed`):

| Slug | Display Name | Family | Base Stats (HP/Pwr/Spd) | Role | Starter 3 Abilities (from `core.json`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ashmere:surveyor` | The Surveyor | `humanoid` | `8 / 8 / 8` | Balanced Bruiser | `strike` (Humanoid), `deflection` (Priority block), `concuss` (Stun) |
| `ashmere:lantern-jack` | Lantern-Jack | `mechanical` | `9 / 9 / 6` | Tanky Reviver / Weather | `zap` (Mechanical), `scorched_earth` (*Furnace Ash*), `conflagrate` (Burn finisher) |
| `ashmere:ash-wisp` | Ash-Wisp | `magic` | `7 / 9 / 8` | Fast Caster / Darkness | `arcane_bolt` (Magic), `darkness` (*Sea-Fog*), `nocturnal_strike` (Darkness finisher) |
| `ashmere:brine-hound` | Brine-Hound | `aquatic` | `9 / 8 / 7` | DoT & Rain Bruiser | `water_jet` (Aquatic), `cleansing_rain` (*Estuary Deluge*), `whirlpool` (Delayed hit) |
| `ashmere:sluice-crow` | Sluice-Crow | `flying` | `6 / 8 / 10` | Speedster / Multi-Hit | `pecking_strike` (Flying), `flurry` (Multi-hit), `sandstorm` (*Salt-Squall*) |

### 3.2 Three Starter Test Encounters (Covers All 3 AI Profiles & Boss Rules)

1. **`ashmere:refinery-skirmish`** — *Salt-Refinery 3v3 Skirmish* (`aiProfile: "wild"`, `arenaId: "salt-refinery"`, `xpReward: 180` → 60 XP/unit)
   - Enemies (Lv 1–2): `ashmere:cinder-burner` (`elemental`, Lv 1), `ashmere:brine-ooze` (`aquatic`, Lv 1), `ashmere:salt-rat` (`critter`, Lv 2)
2. **`ashmere:dock-rivals`** — *Silt Docks Rival Crew* (`aiProfile: "tactical"`, `arenaId: "silt-docks"`, `xpReward: 270` → 90 XP/unit)
   - Enemies (Lv 2): `ashmere:dock-enforcer` (`humanoid`, Lv 2), `ashmere:dredge-automaton` (`mechanical`, Lv 2), `ashmere:drowned-mariner` (`undead`, Lv 2)
3. **`ashmere:hull-peeler-boss`** — *Act I Boss: The Hull-Peeler* (`aiProfile: "scripted"`, `isBoss: true`, `bossDamageReduction: 0.50`, `arenaId: "silt-docks"`, `xpReward: 450` → 150 XP/unit)
   - Solo Boss (Lv 3, `rank: 1.3`): `ashmere:hull-peeler` (`undead`, Base `10 / 9 / 5`)
   - Scripted cycle: Turn 1 casts `darkness` (*Sea-Fog*); every 3rd turn (`turnMod: 3, remainder: 0`) casts heavy `nocturnal_strike`; below 50% HP (`hpBelowPct: 50, once: true`) casts `howl` (2x amp); otherwise falls back to `tactical`.

---

## 4. Nano Banana 3 Art Prompt Sheet (Ready to Paste)

Use these whenever you want to generate transparent cutouts. Save raw PNGs to `ashmere/art-raw/ashmere/<slug>.png`, then run `node battlefield/scripts/prep-sprites.mjs --book ashmere`.

**Shared Style Suffix (appended to every character prompt):**
> `dark fantasy painterly game art style, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp silhouette edges.`

### Companions (512×512)
- **`surveyor.png`**: Full-body character illustration of a weathered Regency investigator in a salt-stained charcoal greatcoat, brass lantern-ward at their belt, wielding an iron-shod survey truncheon, [STYLE SUFFIX]
- **`lantern-jack.png`**: Full-body character illustration of a compact riveted brass-and-iron automaton with a glowing amber ash-lantern core inside its chest cage and heavy flanged gauntlets, [STYLE SUFFIX]
- **`ash-wisp.png`**: Full-body character illustration of a hovering hooded sea-fog specter stitched from tattered pale sailcloth and floating cinder-embers, no legs, drifting lower hem clearly visible, [STYLE SUFFIX]
- **`brine-hound.png`**: Full-body character illustration of a lean estuary mastiff coated in dark wet kelp and glittering white sea-salt crystals, pale luminescent eyes, crouched ready to pounce, [STYLE SUFFIX]
- **`sluice-crow.png`**: Full-body character illustration of a large iron-banded estuary raven with soot-black feathers, tarnished brass leg-rings, and wings half-spread in a sharp combat perch, [STYLE SUFFIX]

### Test Enemies (512×512) & Boss (768×768)
- **`cinder-burner.png`**: Full-body character illustration of a hunched furnace-elemental made of cracked slag iron and glowing orange cinder-salt embers venting thin ash wisps, [STYLE SUFFIX]
- **`brine-ooze.png`**: Full-body character illustration of a translucent greenish-slate estuary brine slime studded with corroded iron nails and barnacles, pulsing salt-crystal core inside, [STYLE SUFFIX]
- **`salt-rat.png`**: Full-body character illustration of an oversized dockyard wharf rat with bristling grey fur encrusted in pale sea-salt and sharp yellowed teeth, [STYLE SUFFIX]
- **`dock-enforcer.png`**: Full-body character illustration of a burly harbor tough in an oiled leather apron and woolen cap gripping a heavy iron cargo-hook, [STYLE SUFFIX]
- **`dredge-automaton.png`**: Full-body character illustration of a corroded copper diving-bell construct with a heavy iron claw arm and barnacle-encrusted shoulder plates, [STYLE SUFFIX]
- **`drowned-mariner.png`**: Full-body character illustration of a salt-stiffened drowned sailor revenant in sodden wool coat with pale glowing eyes, clutching a rusted boarding pike, [STYLE SUFFIX]
- **`hull-peeler.png`** *(Boss — 768×768)*: Full-body boss monster illustration of a towering drowned-hulk leviathan fused with splintered ship-timbers, barnacle-armored shoulders, and a massive rusted anchor-blade arm leaking pale sea-fog, [STYLE SUFFIX]

---

## 5. Copy-Paste Coding Prompts (Milestones 1–8)

When your weekly usage resets, run these one milestone at a time. Each references this handoff pack plus the Master Build Spec.

### Milestone 1 — Workspace & Build Pipeline
> Read `ashmere/docs/combat-spec-v1-handoff.md` and implement **Milestone 1**: initialize `ashmere/battlefield/` with TypeScript, Vite (IIFE library mode outputting to `../assets/js/ashmere-battlefield.js`), Three.js, and Vitest. Create `battlefield/scripts/validate-data.mjs` (checking JSON schema & referential integrity for `assets/data/core.json` and `assets/data/<bookId>.json`), add a stub `src/index.ts`, and wire `validate-data.mjs` + `vite build` into `ashmere/build.sh` before `lint-twee.mjs`. Verify `./build.sh` succeeds cleanly.

### Milestone 2 — Data Packs & Content Loader
> Implement **Milestone 2** per `ashmere/docs/combat-spec-v1-handoff.md`: verify and wire up the already-authored `ashmere/assets/data/core.json` and `ashmere/assets/data/ashmere.json`, implement `battlefield/src/data/` with runtime fetch + session cache, and ensure `validate-data.mjs` passes on both files.

### Milestone 3 — Headless Combat Engine & Vitest Suite
> Implement **Milestone 3** in `ashmere/battlefield/src/engine/` (zero DOM/Three.js imports): Mulberry32 PRNG, 10-family matrix, Patch 5.4 passives, Level 1–25 stat scaling, `100 * level` XP curve + even split across deployed squad, 4-phase round pipeline (including Stunned Pass Turn / Swap / auto-skip), `TurnEvent[]` emitter, Boss 50% DR + immunities, and `wild` / `tactical` / `scripted` AI profiles. Write comprehensive Vitest unit tests covering all math, passives, speed ties, stun immunity, determinism, and AI profiles, and run `npm test`.

### Milestone 4 — Three.js 2.5D Diorama Stage & Event Player
> Implement **Milestone 4** in `ashmere/battlefield/src/stage/`: stone diorama arena, bottom-center standee plinths, auto-mirrored enemies, procedural placeholder standee fallback for missing WebPs, 5 weather lighting/particle presets, responsive `(0, 4.1, 11.8)` camera (portrait-first framing on narrow screens) with Gentle Pan + Locked Static toggle, and sequential `TurnEvent[]` animation player (~550ms beat). Enforce iPhone Safari WebGL guards (DPR ≤ 2, 1024px mobile shadows, `visibilitychange` pause, `webglcontextlost` recovery, strict `dispose()`).

### Milestone 5 — Self-Contained `.ab-` Battle HUD & Overlays
> Implement **Milestone 5** in `ashmere/battlefield/src/hud/` with inlined `.ab-` CSS: symmetrical unit frames with canonical family names, reserve pips, 44px+ portrait-first 4-button dock (`[1]`–`[3]` + `[4]` Swap + `Pass Turn` when stunned with reserves), inline strong `▲`/weak `▼`/CD/Hit% badges, desktop hover + touch 350ms hold/`?` tooltips, Team Select overlay (`lastSquadIds` + Hard Mode Downed state), slide-up Swap drawer, top-center Weather Pill, collapsible tactical Combat Log + `⚙` popover (Camera toggle), and in-stage Victory (XP/level-up + Continue) & Defeat (Retry + Continue) overlays.

### Milestone 6 — SugarCube Bridge, Test Arena & Persistence
> Implement **Milestone 6**: wire `battlefield/src/index.ts` (`window.AshmereBattlefield`: `start`, `destroy`, `preload`, `exportCampaignCode`, `importCampaignCode`, `restCompendium`), one-shot `:passagestart` WebGL teardown, Normal/Hard Mode HP write-back (with 0-standing 1 HP auto-rally), and `Engine.play(onWin / onLose)`. Replace `ashmere/src/00-config/99-combat-prototype.js`, `src/01-styles/99-combat-prototype.css`, and `src/03-passages/99-combat-prototype.twee` with a clean standalone **Battle Test Arena** launcher (including Normal/Hard toggle, Rest Compendium, Copy/Paste Campaign Code box, and buttons for all 3 test encounters). Verify `./build.sh` and all tests pass.

### Milestone 7 — Nano Banana 3 Art Prep CLI
> Implement **Milestone 7**: create `ashmere/battlefield/scripts/prep-sprites.mjs` using `sharp` to read `ashmere/art-raw/<bookId>/*.png`, run edge-connected white-background flood-fill removal (since Nano Banana outputs solid `#FFFFFF` backgrounds — never global white threshold so pale interior highlights stay opaque), trim excess transparency, defringe semi-transparent edges against white matte, pad to bottom-center square with 5% bottom margin (512×512 standard, 768×768 boss), and export optimized WebP to `ashmere/assets/art/<bookId>/units/<slug>.webp`. Test it on `ashmere/art-raw/ashmere/surveyor.png`.

### Milestone 8 — End-to-End Verification (Desktop & iPhone Safari)
> Run **Milestone 8**: execute `./build.sh` and `./serve.sh`, verify all 3 test encounters (3v3 `wild`, 3v3 `tactical`, 1v3 `scripted` Boss), Team Select, Stunned Pass/Swap, Hard Mode KO attrition + 1 HP auto-rally, Campaign Code export/import, Victory/Defeat overlays, SugarCube Save/Load Turn-1 restart, and Undo WebGL cleanup on desktop and iPhone Safari portrait.
