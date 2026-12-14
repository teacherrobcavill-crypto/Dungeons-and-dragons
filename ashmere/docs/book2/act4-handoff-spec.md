# Book 2 Act IV (*The Living Hoard*) — Handoff Spec

*Source: [Book 2 Act IV wayfinder](../book2-act4-wayfinder/map.md). Canon: [Book 2 Story Bible](book2-bible.md) §§13–15 and tickets [12](../book2-wayfinder/issues/12-act4-beat-outline.md)–[14](../book2-wayfinder/issues/14-epilogue-and-leap.md) — not re-litigated here.*

This is a build-ready spec, prose-free throughout. Opus writes all finished prose from this document.

---

## Part 1: Engineering milestones

1. **Level cap & Mastery Rank VII–VIII**: raise `assets/data/book2.json`'s `levelCap` from `12` to `14`. Extend Mastery Rank tier mapping on `rank`: Rank VII at Lv 13 (`rank: 1.7`), Rank VIII at Lv 14 (`rank: 1.8`). Same HUD Roman-numeral portrait badge and single Sheet line ("Mastery Rank VIII — a master's boost to Power and Speed"; no raw numbers). **No new ability unlocks** — Act III's Lv 11 kits carry through the finale.
2. **Objective-based finale plumbing** (AFK, flattest engine extension in `battlefield/src/engine/battle.ts` + `types.ts`):
   - **Invulnerable unit flag (`invulnerable?: boolean`)** on `UnitDef` / `EncounterEnemySpec`: direct damage and DoT ticks resolve to `0` damage with a brief callout/log note (*"Unmoved — cannot be harmed"*), while **stun / stagger** (`concuss`, `stunned`) and debuffs still apply normally to interrupt the unit's turn.
   - **Objective-target win condition (`objectiveTargetIds?: string[]` or `objectiveCount?: number`)** on `EncounterDef` / launch options: battle ends in immediate **Victory** once the required number of objective-tagged enemy units (`isObjectiveTarget: true`) are defeated, even while an `invulnerable` unit remains standing.
   - **Sworn-Wren start-state override**: launch option `startObjectivesBroken?: number` (set to `1` when Wren is **Sworn**; `0` when **Trusting**), so the encounter starts with 2 Collection-Lines remaining instead of 3 (with a Round 1 banner/log line noting Pip broke the first line).
   - **HUD objective counter**: show a compact pill/line in the existing battle header during objective fights (`Lines broken: 1 / 3`) without adding buttons to the 4-button portrait dock.
   - Rebuild the battlefield JS bundle (`ashmere/assets/js/ashmere-battlefield.js`) and update `validate-data.mjs` + Vitest coverage.
3. **New arenas, units, and encounters (`assets/data/book2.json`)**:
   - **2 new arenas**:
     - `"inside-the-hill"` (`assets/art/wyrmtithe/districts/inside-the-hill.webp`)
     - `"living-hoard"` (`assets/art/wyrmtithe/districts/living-hoard.webp`)
   - **2 new enemy units**:
     - `wyrmtithe:harvest-root` (`harvest_born`, *Reseeding*, `512×512`)
     - `wyrmtithe:collection-line` (`hollowed_year`, `isObjectiveTarget: true`, `512×512` — uses a clean tether/drain kit; does not trigger *Borrowed Time* evasion so players aren't stalled out of breaking lines, or omit `hollowed_year` slip on `isObjectiveTarget` units)
   - **Invulnerable finale Grey Knight spec**: reuses `wyrmtithe:grey-knight` standee with `invulnerable: true`, `isBoss: true`, `scripted` AI (heavy guard/pressure moves + telegraphed rite-surge that can be staggered/interrupted by `concuss`).
   - **3 Act IV encounters** (enemy `rank` climbs `2.15` → `2.25` → `2.35`; XP tuned so a full party climbs from Lv 12 to Lv 14 by the finale).
4. **Passage naming**: use the `Act4B2_...` prefix in `src/03-passages/book2-act4/` (consistent with `Act1B2_...`–`Act3B2_...`).
5. **New state fields** (plain entries in existing `$flags` / `$saga` bags):
   - `$flags.act4DescentSkirmish1`: `false | "won" | "lost"`
   - `$flags.act4DescentSkirmish2`: `false | "won" | "lost"`
   - `$flags.act4HoardFightWon`: `boolean`
   - `$flags.book2Ending`: `false | "renew" | "break" | "seat" | "merge"`
   - `$saga.marks`: append the Book 2 Reconciliation Mark (`"The Open Tither"` | `"Hoard-Waker"` | `"Hill-Warden"` | `"Year-Sharer"`)
   - `$saga.openAccountFragments`: append Fragment 2 (`"one world"`, formatted by `$calling`)
   - `$saga.witnesses`: record `"wren-ashby"` (with final Trust tier `"sworn"` or `"trusting"`)
   - `$saga.marginPets`: ink all recruited Book 2 pets (`brass-falcon`, `chaff-devil`, `gilt-hare`) alongside Ashmere pets into the Companion Log / Margin.
6. **Sprites**: run `cd ashmere && node battlefield/scripts/prep-sprites.mjs --book wyrmtithe --slug harvest-root,collection-line` once the 2 new standee PNGs exist.
7. **Deferred (out of scope for Act IV)**: Ashmere-epilogue → Book 2 save import (standalone pass), and Book 3 world/Cover details (Book 3 Leap hook stays a placeholder slot).

---

## Part 2: Narrative blueprint (no prose)

### Structure & pacing (linear endgame node — no hub return)

Like Ashmere Act IV, **Inside the Hill** is a single linear endgame sequence entered through the flank breach at the end of Act III. There are **no Pillar Choices**, **no side quests**, and **no return to Wyrmsfoot**.

### Beat sheet

1. **Act IV Opening (`Act4B2_Start`)**:
   - Title card: *"Act IV: The Living Hoard"* (full-bleed text, no art dependency), `bed-inside-the-hill`.
   - Party (Surveyor, Wren, Nessa, plus active pets) slips through the flank breach into the cold root-laced tunnels beneath the Hill.
   - Brief Act III carryover flavor: acknowledges how the breach was found (immediately via Gilt-hare vs. Wren finding it later), where Pip was sheltered before she slipped away (`shrine` / `thorne` / `greenwood`), and Gaunt's fate.
2. **Descent Skirmish 1 — *The Drained Gallery*** (`wyrmtithe:hill-hollowed-skirmish`):
   - Fight against **Hollowed Year Wisps** in **Wyrm's Breath** (`inside-the-hill` arena).
   - Fail-forward allowed (bruised push-through to the bones) or standard win.
3. **Quiet Beat & Full-Rest Camp — *The True Dragon's Bones*** (`Act4B2_DragonBones`):
   - The tunnel opens onto a vast subterranean gallery where the **real, long-dead Dragon's colossal skeleton** coils around the descent. First time the true dragon is seen — ancient, long dead, no living dragons.
   - **Wyrmling beat** (if `ashmere:wyrmling` is in roster — always true for *Begin at Book II* starts): the wyrmling curls up silently among the ribs and the hoard-magic flickers gently (never speaks). Seeds the `seat` ending.
   - **Full-Rest Camp UX**:
     - Automatic full HP restore for the entire squad.
     - Direct button to open the Sheet / squad loadout & Field Trinket swapper before pushing deeper.
     - Optional 1-beat final check-in with **Wren** (reflects **Sworn** vs. **Trusting**) and **Nessa** (reflects her Trust tier + Ashmere rhyme).
4. **Descent Skirmish 2 — *The Hoard-Roots*** (`wyrmtithe:hill-roots-skirmish`):
   - Where the golden threads run upward from the chamber to the Marches' fields.
   - Fight against **Harvest-Roots** + **Hollowed Year Wisp** (`inside-the-hill` arena, **Wyrm's Breath**).
   - Brief flavor nod if **Chaff-devil** was recruited.
5. **The Living Hoard Reveal (`Act4B2_LivingHoard`)**:
   - Backdrop switches to `living-hoard.webp`.
   - Vast golden cavern: generations of tithed children lie asleep in drifts of coin, unharmed and unageing (carried by prose, never shown in art). Golden threads rise from each sleeper into the rock ceiling.
   - **Pip** stands beside **the Grey Knight** at the Hoard's heart. She believes the rite will wake everyone (which is true) and doesn't know who it will cost. The Collection has begun; **three golden collection-lines** tether the rite.
   - **Sworn Wren payoff**: If Wren is **Sworn**, she speaks to Pip without trying to command her; Pip trusts Wren over the Grey Knight, steps away from the rite, and shatters **1 Collection-Line for free** (`startObjectivesBroken: 1`). If Wren is **Trusting**, Pip hesitates and all 3 lines must be broken in combat.
6. **Objective Finale Fight — *Break the Collection*** (`wyrmtithe:living-hoard-finale`):
   - Arena: `living-hoard`, Weather: **Wyrm's Breath**, Cue: `cue-living-hoard-finale`.
   - Opponents: **The Grey Knight** (`invulnerable: true`, staggerable) + **Collection-Line** targets (2 if Wren is Sworn, 3 if Trusting) + rising **Hollowed Year Wisp** reinforcement.
   - Breaking the final Collection-Line wins immediately.
   - **Loss handling**: Standard **Retry Battle** (routes via Team Select), never fail-forward.
7. **The Grey Knight's Withdrawal (`Act4B2_Withdrawal`)**:
   - The third line snaps; the Foreclosure halts half-begun.
   - For the first time, the Grey Knight speaks plainly (still visored; face/voice/gender never revealed):
     - *"There is always a second debt. I only collect it."*
     - *"Yours is the oldest unpaid account I carry."*
   - They withdraw into the Wyrm's Breath.
8. **The Reconciliation Choice (`Act4B2_Reconciliation`)**:
   - The sleepers stir but do not yet wake. The Hoard lies open at its heart, with Wren, Pip, and Nessa present.
   - Audio transitions to `setpiece-sleepers-lullaby` (heard whole for the first time, solo gothic harp, strictly instrumental).
   - **All four columns are always available** (zero stat/standing gates; earlier choices color the prose):

| Column | Ending | Reconciliation Mark | Who pays / the gold | Barons | Woken children | Pip's mentor |
|---|---|---|---|---|---|---|
| `renew` | *The Honest Tithe* | *The Open Tither* | Willing adults give a season of years each harvest festival; modest gold, no Tithe-Stone naming ever again | Reformed under Thorne, accountable to the open tithe | Adopted by Wyrmsfoot as "the Hill's children" | Mother Ambry (keeper of the open tithe-roll) |
| `break` | *The Waking* | *Hoard-Waker* | Nobody pays; gold ends immediately, harvests turn ordinary and lean | Council collapses; commons & Hedge-Brethren run the lean years | Shared care of the Greenwood and the Shrine | Old Moll & the Hedge-Brethren |
| `seat` | *The Honest Watch* | *Hill-Warden* | Surveyor (and wyrmling, if present) keeps watch for a season while gold eases down gently | Thorne runs a managed wind-down; keep titles, lose the gold | Each wakes into a prepared home | Baroness Thorne (ward and pupil) |
| `merge` | *The Shared Reckoning* | *Year-Sharer* | Everyone who ate golden bread repays a year or two evenly — Surveyor & Nessa included (pays off Gilt-grain flavor) | Age like everyone else; shared cost levels the realm | Welcomed by the families who paid for them | The oldest woken sleeper (becomes her elder sister) |

   - In **every** ending: all sleepers wake unharmed, and **Pip goes home to the Ashby parents** with her ending's mentor.
   - Carryover reactivity notes inside the ending prose: Gaunt's fate (`public_confession` / `thorne_retire` / `shrine_sanctuary`), Trial outcome, Thorne's ledgers, and Ashmere Reconciliation Mark callback.
9. **Book 2 Epilogue & Leap (`Act4B2_Epilogue` → `Act4B2_Leap`)**:
   - **A season passes**:
     - `renew` / `break`: next harvest festival; Wyrmsfoot honestly gilded or plainly lean; Wyrm's Breath gathers at the Scorched Ring.
     - `seat`: watch ends, Hoard releases Surveyor (and wyrmling); Breath rises inside the Hill.
     - `merge`: Surveyor reforms inside the Wyrm's Breath among the returned years.
   - **Wren's Witness handover** (Wren always crosses):
     - **Sworn**: crosses by her own choice; the debt she meant to pay is paid.
     - **Trusting**: Pip sends her, saying there is no place in the Marches for the girl who meant to pay.
     - Either way: goodbye to Pip in front of the ending's mentor, carrying the promise *"if the Ledger can be settled, I come back to her."*
   - **Pet roll-call** (every recruited Book 2 + Ashmere pet inked into the Margin):
     - **Brass falcon**: in `break`, winds down to stillness at the fog-line and wakes again in the Margin; otherwise rides the Surveyor's shoulder.
     - **Chaff-devil**: carries a last wisp of gold into the fog (plain straw in `break`).
     - **Gilt-hare**: never ages — except in `merge`, where its sheen dims to brown, ageing at last and content.
   - **The Tallyman** (`stinger-tallyman-stamp`):
     - Appears at the fog-line, pauses visibly, looks uneasy, and stamps: *"Closed honestly. Foreclosure attempted — not entered."*
     - Quietly slips **Open Account Fragment 2**: the sum owed is ***"one world"*** (rendered in the Surveyor's Calling format — Ex-Warden's writ, Archivist's folio, or Fixer's tally-slip). Explains nothing.
   - **Book 3 Leap Hook (`Act4B2_Leap`)**:
     - Surveyor steps into the Stillness; an unfamiliar voice greets them by a **new title** (**placeholder slot** for the Book 3 wayfinder).
     - Clean Book 2 completion screen: displays Book 2 Final Ledger summary (Ending, Reconciliation Mark, Wren's tier, Recruited Pets, Open Account Fragment 2) + `<<backupNudge>>` + *"Book III coming next"*.

### Encounters

| # | Encounter | Arena | Enemies | Family / weather | Rank | XP | Notes |
|---|---|---|---|---|---|---|---|
| 1 | `wyrmtithe:hill-hollowed-skirmish` | `inside-the-hill` | Hollowed Year Wisp ×2, Baronial Man-at-Arms (or Wisp ×3) | Hollowed Year, **Wyrm's Breath** | 2.15 | 780 | Opening descent skirmish. Fail-forward allowed. |
| 2 | `wyrmtithe:hill-roots-skirmish` | `inside-the-hill` | Harvest-Root ×2, Hollowed Year Wisp ×1 | Harvest-Born, Hollowed Year; **Wyrm's Breath** | 2.25 | 860 | After True Dragon's Bones camp. Fail-forward allowed. |
| 3 | `wyrmtithe:living-hoard-finale` | `living-hoard` | **The Grey Knight** (`invulnerable: true`, staggerable) + **Collection-Line** ×3 (×2 if Wren Sworn) + Hollowed Year Wisp | Hollowed Year, **Wyrm's Breath** | 2.35 | 1,200 | Objective fight: break all active Collection-Lines to win. **Retry on loss.** |

### Guardrails (pre-spec audit, 2026-12-13 — all 8 kept, zero vetoes)

1. No hub return once inside the Hill (True Dragon's Bones full-rest camp handles healing and squad/trinket swaps).
2. Wyrmling `seat` beat plays only if the wyrmling is in the roster (always true for *Begin at Book II* starts).
3. The Grey Knight cannot be harmed (`0` damage; staggerable/stunnable only); break Collection-Line targets to win.
4. Sworn Wren unlocks Pip's free 1st Collection-Line break (`1/3` at start); Trusting breaks all 3.
5. Losing the Living Hoard finale is a standard Retry (via Team Select), never fail-forward.
6. All four Reconciliation endings (`renew` / `break` / `seat` / `merge`) are always available with zero stat or standing gates.
7. Bible content guardrails hold (sleepers unharmed, Pip returns to the Ashby parents in every ending, no living dragons, golden bread stays flavor-only until paid off in `merge`).
8. Zero auth/tokens/accounts (static GitHub Pages); Ashmere-epilogue save import stays deferred to a standalone pass.

---

## Part 3: Asset and audio prompt pack

Full detail, including every ready-to-paste prompt, lives in [01-asset-pack-draft.md](../book2-act4-wayfinder/issues/01-asset-pack-draft.md). Summary:

### New art needed (4 pieces)
- **Backdrops** (2 panoramic `1280×720` WebP, open flat lower middle for combat):
  - `assets/art/wyrmtithe/districts/inside-the-hill.webp` (*The True Dragon's Bones*)
  - `assets/art/wyrmtithe/districts/living-hoard.webp` (*The Living Hoard* — golden drifts & rising threads; **zero children shown**)
- **Standees** (2 combat-only `512×512`):
  - `harvest-root` (`art-raw/wyrmtithe/harvest-root.png` → `assets/art/wyrmtithe/units/harvest-root.webp`)
  - `collection-line` (`art-raw/wyrmtithe/collection-line.png` → `assets/art/wyrmtithe/units/collection-line.webp`)

### New audio needed (4 tracks)
- `bed-inside-the-hill` (`beds/`, Stillness Choral-Wash Override)
- `cue-living-hoard-finale` (`cues/`, Stillness Choral-Wash Override)
- `setpiece-sleepers-lullaby` (`setpieces/`, strictly instrumental — never sung)
- `stinger-tallyman-stamp` (`stingers/`, 6.5s)
