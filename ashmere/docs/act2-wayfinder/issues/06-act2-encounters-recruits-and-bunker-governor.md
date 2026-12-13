# Design Act II's 4 encounters, new recruit kits, and The Bunker Governor boss fight

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved — HITL)
- **Blocked by**:
  - [Audit Act I live state flags, carryover hooks, and Combat v1 engine schema](01-act1-state-and-combat-v1-audit.md)
  - [Design the Act II human companion (identity, story role, and squad fit)](02-human-companion-design.md)
  - [Design Combat v2 swappable ability loadouts and battle-usable side-quest enhancements](03-combat-v2-loadouts-and-battle-items.md)
- **Map**: [Ashmere Act II (*The Rationing*) & Combat v2](../map.md)

## Question

Lock the combat encounter designs, enemy rosters, and new companion kits for Act II:

1. **Three Act II Skirmishes**: Finalize enemy lineups, arenas, AI profiles, XP awards, and story-woven fail-forward stakes for:
   - `ashmere:curfew-patrol` (`lantern-square`)
   - `ashmere:peeler-spawn` (`silt-docks`, if `hullPeeler === "lost"`) **vs.** its alternate Silt-Breaker bunker raid skirmish (if `hullPeeler === "won"`)
   - `ashmere:terrace-cellars` (`high-terrace`)
2. **Act II Boss — *The Bunker Governor* (`ashmere:bunker-governor-boss`)**: Design its multi-phase transition(s), *Furnace Ash* (`scorched_earth`) / environmental mechanics, telegraphed threats, and fail-forward defeat vs. Retry behavior inside the Salt-Refinery climax.
3. **New Recruit Kits & Join-Level Scaling**: Finalize families, base stats, ability pools, and recruitment beats for *Tallow-Moth* (Elemental), *Pier-Mastiff* (Beast), and the Act II human companion (if playable), plus `median - 1` join-level scaling.


---

## Resolution (Locked via HITL Grilling)

### 1. Three Act II Skirmishes (Lv 2–4 Curve, 4 New Enemy Standees)
All skirmishes preserve Act I's fail-forward rule (defeat or tactical yield advances the story with concrete narrative/resource stakes).

| Encounter ID | Arena & Story Hook | Enemy Lineup (Family, Level) | AI & XP | Fail-Forward Defeat Stakes |
|---|---|---|---|---|
| **`ashmere:curfew-patrol`** | `lantern-square` (Opening Curfew Catalyst right as Nessa joins) | **Curfew Warden** (`Humanoid`, Lv 2, *new*), **Cinder-Burner** (`Elemental`, Lv 2), **Clockwork Bell-Ringer** (`Mechanical`, Lv 3, *new* — stun/disrupt support) | `tactical` / `320 XP` | Wardens scatter *The Tallow & Tin*'s shelter boarders (`Guild` suspicion / bruised town mood); Nessa still pulls the Surveyor into the alley and joins the squad. |
| **`ashmere:peeler-spawn`** *(if `$flags.hullPeeler === "lost"`)* | `silt-docks` (Branching Encounter 2 inside `act2_lead_sabotage_plot`) | **Peeler-Spawn** (`Undead`, Lv 3, *new* — fast Sea-Fog striker), **Drowned Mariner** (`Undead`, Lv 3), **Brine-Ooze** (`Aquatic`, Lv 3) | `tactical` / `400 XP` | Squad breaks free from the flooded slipway with **`+1 Stillness`**, still recovering Garrick's valve-key trail. |
| **`ashmere:bunker-ambush`** *(if `$flags.hullPeeler === "won"`)* | `silt-docks` (Alternate Encounter 2 inside `act2_lead_sabotage_plot`) | **Curfew Warden** (`Humanoid`, Lv 3), **Cinder-Burner** (`Elemental`, Lv 3), **Dredge-Automaton** (`Mechanical`, Lv 3) | `tactical` / `400 XP` | Guild patrol seizes part of Garrick's stolen bunker stash, raising tension for `P4` without blocking the lead. |
| **`ashmere:terrace-cellars`** | `high-terrace` (Mid-Act Flashpoint `P3` *The Pauper Tithe Raid*) | **Tithe-Collector** (`Humanoid`, Lv 3, *new* — guard-breaker/buffs), **Cinder-Burner** (`Elemental`, Lv 3), **Vault-Sentinel** (`Magic`, Lv 4, *new* — high-threat anchor) | `tactical` / `460 XP` | Driven back out of the cellars (`+1 Stillness`); cleanly shutting down `P3` now costs **1 Cinder-Salt** (or requires the sealed `$pillars.P1 === "sealed"` Deputy Note). |

### 2. Act II Boss — *The Bunker Governor* (`ashmere:bunker-governor-boss`, `salt-refinery`)
- **Identity & Stats**: Solo heavy `Mechanical` furnace-warden construct (`scale: 1.4`, `isBoss: true`, `bossDamageReduction: 0.5`, Lv 4, `rank: 1.35`, `xpReward: 650`), **1 new boss standee** (`assets/art/ashmere/units/bunker-governor.webp`).
- **2-Phase Threshold Design (50% HP)**:
  - **Phase 1 (*Boiler Seal*)**: Alternates heavy `Mechanical` blows with **Furnace Ash** (`scorched_earth` weather — end-of-round burn + all units count as Burning) and **Conflagrate** spikes — rewarding weather-flipping (Brine-Hound's *Estuary Deluge*), *Deflection*, or *Braced* swaps.
  - **Phase 2 (*Overpressure — ≤ 50% HP*)**: Fires a mid-battle phase banner (*"OVERPRESSURE — BOILER RUPTURE!"*), purges active debuffs once, locks in *Furnace Ash* if weather is clear, and adds a **telegraphed 1-round wind-up nuke** (**Steam-Furnace Discharge**, displayed via a clear next-turn warning badge on the boss so the player can answer with *Deflection*, *Swap-Brace*, or stun/burst).
- **`P4` (*Garrick's Sabotage*) Carryover Twist**:
  - **Let Garrick blow the main furnace**: *The Bunker Governor* starts **at 85% HP** (damaged by the blast) **with *Furnace Ash* already raging on Round 1** (faster, hotter fight).
  - **Surgical shutoff / turned Garrick in**: Starts at **100% HP in clear air** with a slower Phase 1 ramp.
- **Defeat Handling (Retry vs. Fail-Forward)**:
  - Preserves Act I's choice: **Retry Battle** (routes through **Team Select** per Ticket 03 so the player can swap squad, ability loadouts, and Field Trinkets) **or Continue Story (Fail-Forward)**.
  - **Fail-Forward Stakes**: Forced smoking retreat through a ruptured steam-vent (`+1 Stillness`, bruised standing), entering `P5` (*The Fuel Truth*) under Corvin Hale's lockdown pressure rather than holding the inner ledger room cleanly, and setting `$flags.bunkerGovernor = "lost"` as an Act III carryover flag.

### 3. New Act II Recruit Kits (3 New Playable Units, 5-Move Pools)
- **Join-Level Scaling (Act II Floor)**: **`Math.max(2, medianLevel - 1)`** — guarantees Act II recruits arrive battle-ready at Lv 2+ (letting Nessa hit Lv 3 and unlock Move #4 right after her opening fight, and letting Lv 4 squads recruit *Tallow-Moth* / *Pier-Mastiff* at Lv 3 with Move #4 already unlocked on the bench).
- **2 New Player Abilities** added to `core.json`:
  - **`apotheca_poultice`** (`humanoid`, `buff`, 3-CD, `targetAlly: true`): Restores `28%` max HP to any living ally and clears 1 debuff/DoT (distinct from Brine-Hound's multi-round HoT).
  - **`salt_vial`** (`humanoid`, `spell`, 2-CD): Deals light Humanoid damage (`base: 14`) and inflicts **Burning** for 2 rounds (synergizes with *Lantern-Jack* / *Tallow-Moth* *Conflagrate* and the *Archive Reading-Lens* Field Trinket).
- **Recruit Roster (3 new companion standees)**:
  1. **Nessa Kestrel** (`ashmere:nessa-kestrel`, `Humanoid`, `HP 7 / Power 8 / Speed 9`, *Agile Apotheca Support / Disruptor*, joins in Curfew Catalyst):
     - **Lv 1**: `strike` (*Hearth-Bar Strike*), `apotheca_poultice`, `salt_vial`
     - **Lv 3**: `deflection` | **Lv 5**: `concuss`
  2. **Tallow-Moth** (`ashmere:tallow-moth`, `Elemental`, `HP 6 / Power 10 / Speed 9`, *Glass-Cannon Burn / Weather Sweeper*, recruited in *The Dark-Ward Vigil*):
     - **Lv 1**: `ember_lash`, `immolate`, `conflagrate`
     - **Lv 3**: `scorched_earth` (*Furnace Ash*) | **Lv 5**: `arcane_winds` (*Lantern Gale*)
  3. **Pier-Mastiff** (`ashmere:pier-mastiff`, `Beast`, `HP 10 / Power 9 / Speed 6`, *Frontline Bleed / Guard-Breaker*, recruited in *The Condemned Hulls*):
     - **Lv 1**: `bite`, `rend`, `howl`
     - **Lv 3**: `deflection` | **Lv 5**: `flurry`
- **Act I Companion Pools**: The Lv 3 (#4) and Lv 5 (#5) unlock moves for the 5 existing Act I units (*The Surveyor*, *Lantern-Jack*, *Ash-Wisp*, *Brine-Hound*, *Sluice-Crow*) will be drafted directly into the Combat v2 Handoff Spec using existing `core.json` abilities to match the same pool balance.

### 4. Implementation Plumbing (Flattest Path — Deferred to Engineering Spec)
- Add `high-terrace` arena entry to `ashmere.json` (reusing `assets/art/districts/high-terrace.webp`).
- Extend `EncounterEnemySpec` with optional `phases` (HP threshold trigger, one-time banner/purge/weather, phase-2 script rules) and a `telegraph` action hint rendered as a next-turn warning badge on the enemy HUD.
- Total new Act II combat standees locked at **9**: 3 companions (*Nessa Kestrel*, *Tallow-Moth*, *Pier-Mastiff*) + 5 skirmish enemies (*Curfew Warden*, *Clockwork Bell-Ringer*, *Peeler-Spawn*, *Tithe-Collector*, *Vault-Sentinel*) + 1 boss (*The Bunker Governor*), all handed to [Draft Act II Asset & Audio Prompt Pack (Nano Banana standees + audio spotting)](07-act2-asset-and-audio-prompt-pack.md).
