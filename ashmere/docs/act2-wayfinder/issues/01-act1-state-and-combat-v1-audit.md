# Audit Act I live state flags, carryover hooks, and Combat v1 engine schema

- **Label**: `wayfinder:research`
- **Status**: Closed (Resolved — AFK)
- **Map**: [Ashmere Act II (*The Rationing*) & Combat v2](../map.md)

## Question

Before locking Act II reactivity and Combat v2 design, surface the exact live facts from `ashmere/`:

1. **Act I Carryover State**: What exact SugarCube variables (`$flags`, `$wards`, `$stats`, `$factions`, `$items`, `$stillness`, `$campaign`, etc.) does Act I set by the end of `50-pillars-and-handoff.twee` and `01-domain.js` — specifically for `P1`, `P2`, `hullPeeler` win/loss, companion recruitment, and Calling?
2. **Act II Handoff Seam**: How does Act I currently end (`50-pillars-and-handoff.twee` / `01-hubs-skeleton.twee`), and what passage/flag transitions Act I → Act II?
3. **Combat v1 Engine & Data Extension Points**: In `ashmere/battlefield/src/` and `ashmere/assets/data/{core,ashmere}.json`, what already exists vs. what would need extending for:
   - Swappable ability loadouts (ability pools, unlock levels, UI entry point in Team Select / Sheet),
   - Battle-usable items or equippable enhancements,
   - Multi-phase boss rules / battlefield hazards,
   - Late-recruit level scaling (`median - 1`) and `levelCap: 6`.
4. **Glossary & Domain Drift**: Note any terminology mismatches between `ashmere/docs/GLOSSARY.md` and the live `battlefield/` implementation (e.g., 5 Anatomy Families vs. 10 canonical families).

---

## Resolution (Verified against live `ashmere/` codebase)

### 1. Act I Carryover State
- **Identity & Core Stats** (`src/00-config/01-domain.js:234-323`): `$name`, `$pronouns`, `$customPronouns`, `$calling` (`"ex-warden"` / `"archivist"` / `"fixer"`), `$secondaryStat`, `$stats` (`{ grit, insight, guile, resolve }`, clamped `1..5`; optional Calling beat awards `+1` to `resolve`/`insight`/`guile`). `$cinderSalt` starts at `2` (never mutated in Act I). `$stillness` (`0..3`) increments on `Act1_P2_Rite`, `Act1_Boss_Lost`, and failed Archive/Cloister checks.
- **Pillars (`$pillars`)** (`50-pillars-and-handoff.twee`):
  - `$pillars.P1`: `"maren"` (consumes `"deputy-note"`, Guild `+1`, Maren `+2`) | `"tamsin"` (consumes `"deputy-note"`, Silt-Breakers `+1`, Tamsin `+2`) | `"sealed"` (keeps `"deputy-note"`, also auto-defaulted at `:: Act2_Start`).
  - `$pillars.P2`: `"divert"` (`silt-docks` → `"lit"`, `high-terrace` → `"rationed"`, Guild `-1`, Silt-Breakers `+1`) | `"hold"` (`silt-docks` → `"dark"`, Guild `+1`, Silt-Breakers `-2`) | `"rite"` (`silt-docks` → `"rationed"`, Congregation `+1`, Guild `-1`, Stillness `+1`).
- **Wards, Factions, NPCs, Items, Leads**: 7 wards (`silt-docks` defaults `"rationed"`, rest `"lit"`; only `silt-docks` and `high-terrace` change in Act I). `$factions` (`guild`, `siltBreakers`, `congregation`, `-2..2`). 8 `$npcs` (`{ met, trust, note }`). `$items` starts `["regency-writ"]`; Act I can add `"ledger-extract"`, `"sluice-map"`, `"deputy-note"`, `"cask-seal"`. 3 core leads (`act1_lead_audit`, `act1_lead_watchtower`, `act1_lead_refinery`) + 5 optional storylets.
- **Flags (`$flags`) & Recruits**: Pre-declared `recruitedCrow`, `recruitedJack`, `recruitedHound`, `recruitedWisp`; `refinerySkirmish`, `dockRivals`, `hullPeeler` (`false | "won" | "lost"`; `hullPeeler === "won"` adds Tamsin `+1`, `"lost"` adds Stillness `+1`). Dynamic flags: `watchReported`, `sergeantSawNote`, `dunked`, `nessaConfided`.
- **Combat Campaign (`$campaign`)**: `{ schemaVersion: 1, bookId: "ashmere", hardMode, cameraMode, lastSquadIds, compendium: [{ unitId, level, xp, hp, rank }] }`, initialized with `ashmere:surveyor` Lv 1.

### 2. Act II Handoff Seam
- `:: Act2_Start` (`50-pillars-and-handoff.twee:187-198`) sets `$act = 2`, `$inScene = true`, defaults `$pillars.P1 = "sealed"` if unset, renders `plates/act-2-the-rationing.webp` + `$pillars.P2`-reactive prose + `<<backupNudge>>`, and currently dead-ends with no exit link to `Hub_LanternSquare`.
- `getAvailableStorylets(v, districtId)` (`01-domain.js:514-523`) filters by `s.act === v.act`, automatically retiring all 12 Act I storylets.
- **Hub Gotcha**: `Hub_LanternSquare:12` checks `<<elseif _coreCount === 3>>` without checking `$act === 1`, so returning to Lantern Square in Act II will replay the Act I breakwater-bell surge prose until gated by `$act === 1`. Spoke hub revisit prose also needs Act II branches.

### 3. Combat v1 Engine & Data Extension Points
- **Swappable Loadouts**: `UnitDef.abilities` is currently a fixed 3-tuple (`validate-data.mjs:390`); `CampaignUnitRecord` has no `loadout` field; `BattleHud.showTeamSelect()` only picks 3 units. Needs optional `abilityPool` (with `unlockLevel`) in `ashmere.json`, `loadout?: [string, string, string]` on `CampaignUnitRecord`, `member.abilities ?? def.abilities` in `engine/battle.ts`, and swap UI in `BattleHud` / Sheet.
- **Battle Items / Enhancements**: `BattleAction` has `{ type: "HEAL" }` hardcoded to universal `field_draught` (35% HP, 3-turn CD); no item/equipment tables exist in `core.json`/`ashmere.json` or `CampaignState`. Narrative `$items` are decoupled from `battlefield/`.
- **Multi-Phase Bosses & Hazards**: `engine/ai.ts` already evaluates `turn`, `turnMod`, `hpBelowPct`, `once`, `weather`/`weatherNot`, but `ScriptAction` only supports `ABILITY | SWAP | PASS` and `validate-data.mjs:492` requires scripted abilities to be inside the boss's 3-ability tuple. Needs a `phases` mechanism (cleanse/kit-swap/callout) and a `hazards` field (independent of single-slot `state.weather`) if Act II uses persistent hazards.
- **Late-Recruit Scaling & Level Cap**: `MAX_LEVEL = 25` is hardcoded in `engine/stats.ts:14`; `recruitCompanion()` hardcodes `level: 1, xp: 0`. Needs configurable `levelCap` (6 for Book 1) and `Math.max(1, medianLevel - 1)` join-level option in `bridge/campaign.ts` / `06-battle.js`.

### 4. Glossary & Domain Drift (`ashmere/docs/GLOSSARY.md` vs Live Code)
1. **Anatomy Family**: Glossary lists 5 custom families; live engine uses the 10 canonical families (`humanoid`, `mechanical`, `undead`, `magic`, `aquatic`, `elemental`, `beast`, `critter`, `flying`, `dragonkin`).
2. **Weather Names**: Glossary lists `Sea-Fog Surge` and `Cinder-Light`; live `ashmere.json` uses `Sea-Fog`, `Salt-Squall`, `Furnace Ash`, `Estuary Deluge`, `Lantern Gale`.
3. **Ability Loadout**: Glossary already describes 3 equipped from a 6-move pool; live code is still fixed 3-tuple.
4. **Stamina / Bestiary**: Orphaned `$stamina` and `setup.protoCombat.getBestiaryEntries()` still exist in `story.twee` / `hud-and-map.twee` (rendering an empty Bestiary).
5. **Break Off / Yield & Calling Gear**: Listed in Glossary, not implemented in Combat v1 (Calling combat perks are deferred to Act III).
