# Map: Ashmere Act II (*The Rationing*) & Combat v2

## Destination

Produce a build-ready **Act II (*The Rationing*) & Combat v2 Handoff Spec** — splitting cleanly into:
1. **Combat v2 Engineering Milestones** (swappable ability loadouts, side-quest battle enhancements, and multi-phase/environmental encounter mechanics for `ashmere/battlefield/`),
2. **Opus-Ready Act II Narrative & Reactivity Blueprint** (prose-free beat sheets, Act I carryover tables, deeper district side quests with off-Calling stat rewards, a new human companion, a mid-Act flashpoint, and 4 story-woven encounters), and
3. **Act II Asset & Audio Prompt Pack** (Nano Banana standee/portrait prompts and Act II music/SFX hooks).

## Notes

- **Main script writer (locked)**: **Opus** writes all finished narrative prose. Every narrative artifact produced by this map must stay **prose-free** — structured beat sheets, state flags, reactivity matrices, and combat-entry/exit hooks (matching `campaign-bible.md` and `act1-combat-story-beats.md`).
- **Act I baseline (locked)**: Keep Act I's core SugarCube 2 + mobile-first iPhone Safari UX (`Variant A — Book & Drawer`, 4-button portrait combat dock, fail-forward defeats, Normal/Hard toggle, local `./serve.sh` LAN workflow) intact.
- **Combat v2 scope (locked)**: Light **swappable ability loadouts** as companions level up + **side-quest battle enhancements** + **multi-phase/environmental Act II encounter twists** (especially *The Bunker Governor*), without adding extra buttons to the mobile HUD.
- **Encounter & recruit budget (locked)**: **4 encounters** (3 skirmishes — one branching on Act I's Hull-Peeler outcome — plus *The Bunker Governor* boss, Lv 3 → Lv 4 curve) + **2 creature recruits** (*Tallow-Moth* [Elemental] and *Pier-Mastiff* [Beast]) + **1 human companion** joining our side in Act II.
- **Plot spine (locked)**: Preserve the [Campaign Bible](../../../.scratch/long-form-adventure/campaign-bible.md) Act II spine (3 core leads, `P3` Pauper Tithe List, `P4` Garrick's Sabotage, `P5` The Fuel Truth), elevating it with deeper district exploration, Act I carryover reactivity, and a **mid-Act flashpoint** ahead of the Refinery climax.
- **Skills to consult**: `grilling`, `domain-modeling` (plus `research` / `prototype` per ticket type).
- **Standing design rule**: Restrict HITL grilling to product behavior, UX, UI, and user-visible edge cases; route internal plumbing to AFK tickets using the flattest working implementation; run a plain-English pre-spec guardrail audit before final spec handoff.

## Decisions so far

<!-- One line per resolved ticket: [Ticket Title](issues/NN-slug.md): one-line gist -->

- [Audit Act I live state flags, carryover hooks, and Combat v1 engine schema](issues/01-act1-state-and-combat-v1-audit.md): Verified all live Act I carryover state (`$pillars.P1/P2`, `$flags.hullPeeler`, `$wards`, `$factions`, `$campaign`), confirmed `:: Act2_Start` seam + `Hub_LanternSquare` `$act === 1` gating gotcha, mapped exact Combat v2 extension points (`abilityPool`/`loadout`, battle items/trinkets, boss phases/hazards, `median - 1` recruit scaling, `levelCap: 6`), and logged 5 `GLOSSARY.md` drift items (including orphaned `$stamina` and empty `protoCombat` Bestiary).
- [Design the Act II human companion (identity, story role, and squad fit)](issues/02-human-companion-design.md): **Nessa Kestrel** joins early in Act II (curfew catalyst) as a guaranteed playable **Humanoid** unit (`ashmere:nessa-kestrel`, agile Apotheca Support / Disruptor, reuses existing portrait + 1 new standee), stays through Act II with townsfolk-first `Warm/Guarded/Strained` trust commentary on Core Leads/`P3`–`P5`/flashpoint/combat wraps + 1 Lantern Square check-in, and reveals Greaves's notebook early if Act I trust is positive (or mid-Act fallback).
- [Design Combat v2 swappable ability loadouts and battle-usable side-quest enhancements](issues/03-combat-v2-loadouts-and-battle-items.md): **5-move pools** per companion (3 at Lv 1, #4 at Lv 3, #5 at Lv 5), free-pick swapping in **both** Team Select and Sheet (Victory unlock callouts, no auto-overwrite), **unique equippable passive Field Trinkets** (1 slot per companion, 1-tap reassignment, zero in-battle dock changes, inspect detail + floating callout/log triggers), and **Retry opens Team Select** with full loadout/trinket access in Hard Mode.
- [Design Act II location depth, side-quest structure, and off-Calling stat rewards](issues/04-act2-location-depth-and-side-quest-economy.md): Reactive curfew/ward-status hub prose + **4 two-step cross-district Side Quests** (*The Condemned Hulls*, *The Drowned Census*, *The Quiet Ledger*, *The Dark-Ward Vigil*) surfaced via existing Map pips & Sheet "Next step" notes (retiring at Act III), each awarding **+1** to one of the 4 Core Stats (`+1 Cinder-Salt` if already 5) + **1 unique Field Trinket** (*Breakwater Rivet*, *Archive Reading-Lens*, *Tarnished Tally-Pin*, *Cloister Ash-Beads*), with *Pier-Mastiff* and *Tallow-Moth* recruited inside two of the quests.
- [Lock Act II pacing, Act I carryover reactivity, and mid-Act flashpoint (Opus beat sheet)](issues/05-act2-pacing-reactivity-and-flashpoint.md): Opens directly into **Curfew Catalyst** (`ashmere:curfew-patrol` + Nessa joins), then free-order **3 Core Leads** & 4 Side Quests with **5 high-visibility Act I carryover payoffs** (`P1`, `P2`, `hullPeeler`, Nessa trust, standings/Stillness); **Mid-Act Flashpoint** fuses **`P3` (*The Pauper Tithe Raid*)** + `ashmere:terrace-cellars` after any 2 Core Leads (tightening curfew & nudging a `Lit` spoke to `Rationed`); single Point-of-No-Return chains **`P4` (*Garrick's Sabotage*) → *The Bunker Governor* → `P5` (*The Fuel Truth*) → `:: Act3_Start`** handoff plate.
- [Design Act II's 4 encounters, new recruit kits, and The Bunker Governor boss fight](issues/06-act2-encounters-recruits-and-bunker-governor.md): Locked 3 skirmishes (`curfew-patrol`, branching `peeler-spawn` vs. `bunker-ambush`, `terrace-cellars` with 5 new enemy standees), solo 2-phase ***The Bunker Governor*** (50% HP *Overpressure* purge + *Furnace Ash* + telegraphed 1-round *Steam-Furnace Discharge*, `P4` blast starts at 85% HP in *Furnace Ash*, Retry via Team Select or fail-forward), and 5-move kits + `Math.max(2, medianLevel - 1)` scaling for **Nessa Kestrel**, ***Tallow-Moth***, and ***Pier-Mastiff*** (adding `apotheca_poultice` and `salt_vial`).
- [Draft Act II Asset & Audio Prompt Pack (Nano Banana standees + audio spotting)](issues/07-act2-asset-and-audio-prompt-pack.md): Authored 9 ready-to-paste Nano Banana 3 standee prompts (3 companions, 5 skirmish enemies, 1 `768×768` boss) matching `prep-sprites.mjs`, mapped full Act II audio spotting onto the existing 26-track soundscape (+2 optional boss/overpressure polish cues), and confirmed 7/7 district backdrops, 8/8 portraits, and `act-2-the-rationing.webp` exist (`act-3-the-long-dark.webp` prompt ready in `02-plates.md`).
- [Run Pre-Spec Guardrail Audit and assemble the Act II & Combat v2 Handoff Spec](issues/08-pre-spec-guardrail-audit-and-handoff-spec.md): Approved all 11 player-facing guardrails with zero vetoes and assembled the build-ready 3-part deliverable at [act2-handoff-spec.md](../act2-handoff-spec.md) (Combat v2 M1–M3 engineering spec with all 8 companion 5-move pools, Opus-ready prose-free Act II blueprint, and Nano Banana/audio prompt pack).

## Not yet specified

*(Destination reached — all 8 tickets closed and [act2-handoff-spec.md](../act2-handoff-spec.md) is ready for engineering and Opus handoff.)*

## Out of scope

- **Calling-specific combat perks & Cinder-Salt in-battle spending**: Deferred to **Act III** to keep Combat v2 focused and the HUD uncluttered.
- **Finished Act II prose authoring**: Handed off to **Opus** after this spec is complete.
- **New district backdrops & existing NPC portrait redraws**: Reuse existing `Lit` district backdrops with `Rationed`/`Dark` CSS mood shifts and existing cast portraits.
- **Act III–IV content & Levels 7+**: Reserved for later Act maps and future books.
