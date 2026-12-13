# Ashmere Act II (*The Rationing*) & Combat v2 — Build-Ready Handoff Spec

> **Status**: Locked & Guardrail-Audited (Ready for Implementation & Opus Narrative Authoring)
> **Source Map**: [Ashmere Act II (*The Rationing*) & Combat v2](act2-wayfinder/map.md) (Tickets `01`–`08`)
> **Baseline**: Preserves Act I's SugarCube 2 + mobile-first iPhone Safari UX (`Variant A — Book & Drawer`, 4-button portrait combat dock, fail-forward defeats, Normal/Hard toggle, local `./serve.sh` LAN workflow, zero auth).
> **Prose Ownership**: **Opus** writes all finished Act II narrative prose. Part 2 of this spec is intentionally **prose-free** (beat sheets, state flags, reactivity matrices, and combat hooks).

---

## Part 1 — Combat v2 Engineering Milestones

### 1.1 Schema & Data Extensions (`core.json` & `ashmere.json`)

#### A. New Abilities in `ashmere/assets/data/core.json`
Add **3 abilities** (2 player-facing for Nessa Kestrel, 1 boss telegraphed nuke for *The Bunker Governor*):

1. **`apotheca_poultice`** (`humanoid`, `buff`, `priority: 0`, `accuracy: 100`, `cooldown: 3`, `targetAlly: true`):
   - Effects: `[{ "kind": "heal", "base": 28, "healPct": 0.28 }, { "kind": "cleanse", "count": 1 }]` (restores 28% max HP to any living ally—active or benched—and clears 1 active debuff/DoT).
   - Engine note: Add `cleanse` effect handler in `engine/battle.ts` (removes oldest `kind: "debuff" | "dot"` status on the target).
2. **`salt_vial`** (`humanoid`, `spell`, `priority: 0`, `accuracy: 100`, `cooldown: 2`):
   - Effects: `[{ "kind": "damage", "base": 14 }, { "kind": "dot", "base": 10, "duration": 2, "statusId": "burning" }]` (light Humanoid damage + 2-round Burning DoT; synergizes with *Conflagrate* and *Archive Reading-Lens*).
3. **`steam_furnace_discharge`** (`mechanical`, `spell`, `priority: 0`, `accuracy: 100`, `cooldown: 3`, `isBossOnly: true`):
   - Effects: `[{ "kind": "damage", "base": 38 }, { "kind": "dot", "base": 10, "duration": 2, "statusId": "burning" }]` (triggered on the turn following a `TELEGRAPH` wind-up action in *The Bunker Governor* Phase 2).

#### B. Swappable 5-Move Ability Pools (`ashmere.json` + `CampaignState`)
- Extend `UnitDef` with optional `abilityPool: [{ id: string, unlockLevel: number }]` (keeping `abilities: [string, string, string]` as the default Lv 1 starter loadout for backward compatibility and `validate-data.mjs`).
- Unlock cadence (Book 1 `levelCap: 6`): **3 starter moves at Lv 1**, **Move #4 at Lv 3**, **Move #5 at Lv 5**.
- Extend `CampaignUnitRecord` in `bridge/campaign.ts` with `loadout?: [string, string, string]` and `trinketId?: string | null`; extend `CampaignState` with `unlockedTrinkets: string[]` (default `[]`).
- **Slot Freedom**: Players may equip any 3 unlocked moves in any order (no Slot 1 basic-attack lock; Swap and Pass remain available if all 3 are on cooldown).
- In `engine/battle.ts`, initialize each player unit's active moves from `member.loadout ?? def.abilities`.
- Update `validate-data.mjs` to validate `abilityPool`, `trinkets`, `phases`, and allow boss phase scripted abilities outside the base 3-tuple.

**Complete 8-Companion 5-Move Ability Pools:**

| Unit ID | Name (Family) | Base Stats (`HP/Pwr/Spd`) | Lv 1 Starters (Default 3) | Lv 3 Unlock (#4) | Lv 5 Unlock (#5) |
|---|---|---|---|---|---|
| `ashmere:surveyor` | The Surveyor (`humanoid`, `hpMultiplier: 2.0`) | `8 / 8 / 8` | `strike`, `deflection`, `concuss` | `mend` | `howl` |
| `ashmere:lantern-jack` | Lantern-Jack (`mechanical`) | `9 / 9 / 6` | `zap`, `scorched_earth`, `conflagrate` | `immolate` | `deflection` |
| `ashmere:ash-wisp` | Ash-Wisp (`magic`) | `7 / 9 / 8` | `arcane_bolt`, `darkness`, `nocturnal_strike` | `arcane_surge` | `arcane_winds` |
| `ashmere:brine-hound` | Brine-Hound (`aquatic`) | `9 / 8 / 7` | `water_jet`, `cleansing_rain`, `tidal_salve` | `whirlpool` | `regenerate` |
| `ashmere:sluice-crow` | Sluice-Crow (`flying`) | `6 / 8 / 10` | `pecking_strike`, `flurry`, `sandstorm` | `rend` | `nocturnal_strike` |
| **`ashmere:nessa-kestrel`** *(new)* | **Nessa Kestrel** (`humanoid`) | `7 / 8 / 9` | `strike`, `apotheca_poultice`, `salt_vial` | `deflection` | `concuss` |
| **`ashmere:tallow-moth`** *(new)* | **Tallow-Moth** (`elemental`) | `6 / 10 / 9` | `ember_lash`, `immolate`, `conflagrate` | `scorched_earth` | `arcane_winds` |
| **`ashmere:pier-mastiff`** *(new)* | **Pier-Mastiff** (`beast`) | `10 / 9 / 6` | `bite`, `rend`, `howl` | `deflection` | `flurry` |

#### C. Equippable Field Trinkets (`ashmere.json` → `trinkets`)
- **4 unique single-copy passive Field Trinkets** (1 slot per companion, swapped outside combat only; zero changes to the portrait iPhone 4-button battle dock):

| Trinket ID | Display Name | Passive Effect (Engine Hook in `engine/battle.ts`) | Source Side Quest |
|---|---|---|---|
| `breakwater-rivet` | **Breakwater Rivet** | Once per battle, survive a lethal hit at `1 HP` (fires floating callout + Tactical Log: *"Breakwater Rivet — Endured!"*). | *The Condemned Hulls* |
| `archive-reading-lens` | **Archive Reading-Lens** | `+20%` damage dealt against targets with any active `debuff` or `dot` status (fires log tag on hit). | *The Drowned Census* |
| `tarnished-tally-pin` | **Tarnished Tally-Pin** | `+2` effective Speed on Round 1 and on any round this unit swaps in (fires callout on swap-in/Round 1). | *The Quiet Ledger* |
| `cloister-ash-beads` | **Cloister Ash-Beads** | `+25%` healing dealt and received; using **Field Draught** also clears 1 active debuff/DoT (fires callout on cleanse). | *The Dark-Ward Vigil* |

#### D. Level Cap & Late-Recruit Scaling
- Replace hardcoded `MAX_LEVEL = 25` in `engine/stats.ts` with configurable `levelCap` (default `6` for Ashmere Book 1).
- Update `recruitCompanion()` in `bridge/campaign.ts` / `06-battle.js` to accept `{ minLevel?: number, scaleToMedian?: boolean }`. Act II recruits (*Nessa Kestrel*, *Tallow-Moth*, *Pier-Mastiff*) join at **`Math.max(2, medianLevel - 1)`** (computed from current `compendium` levels), arriving with their Lv 1 default 3 equipped and Move #4 already unlocked on the bench if joining at Lv 3+.

#### E. New Arena, Enemy Units & Encounters (`ashmere.json`)
- **New Arena**: `"high-terrace"` (`{ id: "high-terrace", name: "The High Terrace", backdrop: "assets/art/districts/high-terrace.webp" }`).
- **6 New Enemy Units** (all sprites at `assets/art/ashmere/units/<slug>.webp`):
  - `ashmere:curfew-warden` (`humanoid`, `9/8/7`, `["strike", "deflection", "concuss"]`)
  - `ashmere:clockwork-bell-ringer` (`mechanical`, `7/8/9`, `["zap", "concuss", "arcane_winds"]`)
  - `ashmere:peeler-spawn` (`undead`, `7/9/9`, `["shadow_slash", "darkness", "nocturnal_strike"]`)
  - `ashmere:tithe-collector` (`humanoid`, `9/8/7`, `["strike", "howl", "mend"]`)
  - `ashmere:vault-sentinel` (`magic`, `10/9/6`, `["arcane_bolt", "arcane_surge", "deflection"]`)
  - `ashmere:bunker-governor` (`mechanical`, `11/10/5`, `scale: 1.4`, `isBoss: true`, `["zap", "scorched_earth", "conflagrate"]`)

- **4 Act II Encounters**:

| Encounter ID | Arena | AI & XP | Enemies (Level / Rank) | Notes |
|---|---|---|---|---|
| `ashmere:curfew-patrol` | `lantern-square` | `tactical` / `320 XP` | `curfew-warden` (Lv 2, 1.0), `cinder-burner` (Lv 2, 1.0), `clockwork-bell-ringer` (Lv 3, 1.05) | Fires in Curfew Catalyst right after Nessa joins. |
| `ashmere:peeler-spawn` | `silt-docks` | `tactical` / `400 XP` | `peeler-spawn` (Lv 3, 1.1), `drowned-mariner` (Lv 3, 1.05), `brine-ooze` (Lv 3, 1.05) | Branch A of `act2_lead_sabotage_plot` if `$flags.hullPeeler === "lost"`. |
| `ashmere:bunker-ambush` | `silt-docks` | `tactical` / `400 XP` | `curfew-warden` (Lv 3, 1.1), `cinder-burner` (Lv 3, 1.05), `dredge-automaton` (Lv 3, 1.05) | Branch B of `act2_lead_sabotage_plot` if `$flags.hullPeeler === "won"`. |
| `ashmere:terrace-cellars` | `high-terrace` | `tactical` / `460 XP` | `tithe-collector` (Lv 3, 1.1), `cinder-burner` (Lv 3, 1.1), `vault-sentinel` (Lv 4, 1.15) | Mid-Act Flashpoint `P3` (*The Pauper Tithe Raid*). |
| `ashmere:bunker-governor-boss` | `salt-refinery` | `scripted` / `650 XP` | `bunker-governor` (Lv 4, `rank: 1.35`, `isBoss: true`, `bossDamageReduction: 0.5`) | Solo 2-phase boss; supports `P4` start-state override. |

#### F. Multi-Phase Boss & Telegraphed Attack Plumbing (`engine/battle.ts` & `engine/ai.ts`)
- Extend `EncounterEnemySpec` with optional:
  - `startHpPct?: number` and `startWeather?: string` (runtime battle-launch overrides so `P4` *Let Garrick blow the main furnace* launches *The Bunker Governor* at `startHpPct: 0.85` with `startWeather: "scorched_earth"`).
  - `phases?: [{ id, hpBelowPct, banner, purgeDebuffs?: boolean, ensureWeather?: string, script }]`:
    - *The Bunker Governor* Phase 2 (`hpBelowPct: 0.50`): fires mid-battle banner **`"OVERPRESSURE — BOILER RUPTURE!"`**, purges active debuffs/DoTs once, sets `scorched_earth` (*Furnace Ash*) if weather is clear, and switches to Phase 2 script.
  - `ScriptAction` extension: `{ type: "TELEGRAPH", abilityId: "steam_furnace_discharge", label: "Steam-Furnace Discharge" }`:
    - Spends the boss's turn winding up and attaches a visible next-turn warning badge on the boss unit plate (`⚠ Charging: Steam-Furnace Discharge`).
    - Next turn automatically fires `steam_furnace_discharge` (unless stunned by `concuss`, which cancels the discharge and clears the telegraph!).

---

### 1.2 UI & UX Milestones (Mobile-First Portrait iPhone)

1. **Team Select Loadout & Trinket Drawer (`BattleHud.showTeamSelect`)**:
   - Each companion card gains a compact expand/toggle revealing their unlocked moves (tap any 3 to equip) and a 1-tap Field Trinket picker.
   - Equipping a trinket already worn by another unit transfers it in 1 tap with a brief *"Moved from [Unit]"* toast (no separate un-equip step).
2. **Sheet Drawer Sync (`hud-and-map.twee` / `06-battle.js`)**:
   - Mirror the same loadout + Field Trinket picker inside the Sheet drawer's Companions section between fights.
   - Also clean up orphaned `$stamina` and empty `setup.protoCombat.getBestiaryEntries()` remnants logged in Ticket 01.
3. **Victory Unlock Callouts**:
   - On reaching Lv 3 or Lv 5, display **"New Move Unlocked: [Move Name]"** + 1-line summary on the Victory overlay **without** auto-overwriting the player's equipped 3 moves.
4. **In-Battle Visibility**:
   - Keep the 4-button dock (3 moves + Swap + Field Draught) unchanged.
   - Show equipped Field Trinket inside the existing inspect (`?`) / unit detail view.
   - Render boss `TELEGRAPH` badge on the enemy HUD plate and fire floating callouts + Tactical Log entries for trinket procs and Phase 2 *Overpressure*.
5. **Retry Battle → Team Select**:
   - Tapping **Retry Battle** after a defeat re-opens `BattleHud.showTeamSelect()` first (preserving previous squad/loadout selection so 1 tap starts immediately, or the player can re-spec squad, moves, and Field Trinkets—including in Hard Mode).

### 1.3 Suggested Engineering Milestone Sequence
- **M1 — Data & Engine Core**: `core.json` abilities + `cleanse`, `levelCap: 6`, `median - 1` recruit scaling, `loadout`/`trinketId` on `CampaignState`, trinket passive hooks, `validate-data.mjs` updates, unit tests.
- **M2 — Multi-Phase Boss & Telegraphs**: `phases` threshold runner, `TELEGRAPH` action + stun-interrupt, `startHpPct`/`startWeather` launch options, `ashmere.json` Act II units/encounters/`high-terrace` arena, unit tests.
- **M3 — Mobile UI & SugarCube Bridge**: Team Select + Sheet loadout/trinket pickers, 1-tap trinket transfer, Victory move-unlock banner, inspect-view trinket badge, Retry → Team Select flow, Act I hub `$act === 1` gating fix + Act II `STORYLETS` registration + orphaned `$stamina`/Bestiary cleanup.

---

## Part 2 — Opus-Ready Act II Narrative & Reactivity Blueprint (Prose-Free)

### 2.1 State & Seam Contracts (`01-domain.js` & `50-pillars-and-handoff.twee`)
- **Act I Hub Gotcha Fix**: Gate `Hub_LanternSquare`'s `<<elseif _coreCount === 3>>` Act I breakwater-bell surge prose with `$act === 1`. Add Act II curfew/ward-status hub prose branches for all 7 districts (`Lit` / `Rationed` / `Dark`, plus post-`P3` tightened curfew state).
- **New Act II Flags**:
  - `$flags.curfewPatrol`: `false | "won" | "lost"`
  - `$flags.sabotageSkirmish`: `false | "won" | "lost"`
  - `$flags.terraceCellars`: `false | "won" | "lost"`
  - `$flags.bunkerGovernor`: `false | "won" | "lost"`
  - `$flags.garrickFate`: `false | "free" | "detained" | "fugitive"` (set by `P4`)
  - `$flags.act2P3Done`: `boolean` (triggers back-half curfew escalation)
  - `$flags.recruitedNessa`, `$flags.recruitedTallowMoth`, `$flags.recruitedPierMastiff`: `boolean`
  - `$pillars.P3`: `false | "shutdown" | "quota" | "smuggle"`
  - `$pillars.P4`: `false | "surgical" | "detain" | "blast"`
  - `$pillars.P5`: `false | "publish" | "suppress" | "congregation"`

### 2.2 Act I Carryover Reactivity Matrix (5 High-Visibility Payoffs)

| Act I State | Concrete Act II Visible Effect (Opus Hook) |
|---|---|
| **`$pillars.P1`** (*Greaves's Deputy Note*) | `"maren"`: Maren softens High Terrace resistance & eases the quiet-compromise path on `P3`. `"tamsin"`: Tamsin & Garrick grant early leverage on `act2_lead_sabotage_plot`. `"sealed"`: Keeps `"deputy-note"` in `$items` as Regency Audit leverage to shut down `P3` cleanly even after losing `terrace-cellars`. |
| **`$pillars.P2`** (*Sputtering Wharf*) | Sets starting Ward Lantern states (`"divert"` → `silt-docks: Lit`, `high-terrace: Rationed`; `"hold"` → `silt-docks: Dark`; `"rite"` → `silt-docks: Rationed` with fog-bleed), shapes opening curfew mood, and dynamically places *The Dark-Ward Vigil* Step 2 in an active `Dark`/`Rationed` outer spoke. |
| **`$flags.hullPeeler`** (`"won"` / `"lost"`) | Branches Encounter 2 inside `act2_lead_sabotage_plot`: `"lost"` launches `ashmere:peeler-spawn`; `"won"` launches `ashmere:bunker-ambush`. |
| **`$npcs["nessa-kestrel"].trust`** (`> 0` vs. `<= 0`) | `> 0`: Nessa reveals Greaves's hidden hearthstone notebook immediately after the Curfew Catalyst. `<= 0`: Holds it back until the Surveyor finishes **1 other Act II Core Lead** (guaranteed before the 2-lead `P3` flashpoint). |
| **`$factions` & `$stillness`** | Targeted 1–2 line NPC attitude shifts and uncanny Stillness sensory tells in Core Leads, `P3`–`P5`, and hub greetings (no full-passage forks). |

### 2.3 Human Companion Contract — **Nessa Kestrel**
- **Join Beat**: Guaranteed during Act II's opening Curfew Catalyst outside *The Tallow & Tin* (leaves a kitchen-hand on the hearth so *The Tallow & Tin* stays open as Lantern Square's rest/heal hub; joins `campaign.compendium` as `ashmere:nessa-kestrel` at `Math.max(2, medianLevel - 1)`). Never leaves the squad mid-Act.
- **Trust Tiers** (`$npcs["nessa-kestrel"].trust` → `Warm` / `Guarded` / `Strained`):
  - **Warms**: `P3` shutdown/smuggle, `P4` surgical shutoff, `P5` publish/congregation.
  - **Strains** (sharper pushback, stays in squad): `P3` reduced quota, `P4` furnace blast, `P5` suppress.
- **Interjection Budget**: 1–2 short trust-tiered lines during the **3 Core Leads**, **`P3`–`P5`**, the **mid-Act flashpoint**, and **combat wraps**, plus **1 optional Lantern Square check-in** beat at *The Tallow & Tin* (no extra dialogue trees on Side Quests).

### 2.4 Act II Pacing & Storylet Beat Sheet

#### Phase A — Opening Curfew Catalyst (`:: Act2_Start` → Free-Roam)
1. `:: Act2_Start`: Title plate (`plates/act-2-the-rationing.webp`), `$pillars.P2`-reactive opening beat, `<<backupNudge>>`, direct link into **Curfew Catalyst** (`lantern-square`).
2. **Curfew Catalyst**: Guild wardens shake down *The Tallow & Tin*'s shelter boarders → Nessa joins squad → immediate battle **`ashmere:curfew-patrol`** (`lantern-square`, 320 XP).
   - *Win*: Patrol driven back; boarders shelter intact (`Nessa +1`).
   - *Lose (fail-forward)*: Boarders scattered; Guild suspicion/bruised town mood; Nessa still pulls Surveyor into the alley and joins squad.
3. Opens Act II free-roam on `Hub_LanternSquare`.

#### Phase B — Free-Order Core Leads (3) + Side Quests (4) + Utility Beats (2)

**3 Core Leads (`kind: "core"`, `act: 2`, completable in any order):**
1. **`act2_lead_tithe_ledger`** (`salt-refinery`): Infiltrate/audit the inner distillation floor; uncover proof that cinder-salt is distilled from harvested human memories (first imperial dead, now Ashmere's dying and indebted).
2. **`act2_lead_greaves_notebook`** (`lantern-square` → `sunken-archive`): Recover Greaves's Ciphered Field Notebook from Nessa (unlocked immediately if `nessa.trust > 0`, else after 1 other Core Lead) and decode it via Julian Vane or `Insight`/`Archivist` → reveals Greaves carried the **Master Seal** into the Sealed Sluice.
3. **`act2_lead_sabotage_plot`** (`silt-docks` → `watchtower`): Track Garrick Fenner's stolen valve-key and sabotage plan (`$pillars.P1 === "tamsin"` grants early leverage); weaves in **Encounter 2**:
   - If `$flags.hullPeeler === "lost"` → **`ashmere:peeler-spawn`** (`silt-docks`, 400 XP; fail-forward: `+1 Stillness`, trail still recovered).
   - Else → **`ashmere:bunker-ambush`** (`silt-docks`, 400 XP; fail-forward: Guild patrol seizes part of Garrick's stash, raising `P4` tension without blocking the lead).

**4 Two-Step Cross-District Side Quests (`kind: "side"`, `act: 2`, surfaced via Map pips + Sheet *"Next step"* line; Step 2 gated on Step 1; all retire at Act III):**

| Side Quest | Districts (Step 1 → Step 2) | Core Stat Reward (`+1 Cinder-Salt` if already 5) | Unique Field Trinket | Story & Recruit Hook |
|---|---|---|---|---|
| **The Condemned Hulls** | `silt-docks` → `watchtower` | **`+1 Grit`** | **Breakwater Rivet** | Tamsin Rook's breakout barges; recruits **Pier-Mastiff** (`ashmere:pier-mastiff`, `Beast`). |
| **The Drowned Census** | `sunken-archive` → `salt-refinery` | **`+1 Insight`** | **Archive Reading-Lens** | Traces Julian Vane's cistern glyph into Refinery records (uncovers Corvin Hale's lost sister). |
| **The Quiet Ledger** | `high-terrace` → `lantern-square` | **`+1 Guile`** | **Tarnished Tally-Pin** | Follows Maren Voss's cracked conscience over pauper tithes to alter a rigged ration-tally under curfew. |
| **The Dark-Ward Vigil** | `cloister-of-ash` → dynamic `Dark`/`Rationed` spoke (`P2`) | **`+1 Resolve`** | **Cloister Ash-Beads** | Sister Olenna's Cinder-Salt warding vs. Stillness; recruits **Tallow-Moth** (`ashmere:tallow-moth`, `Elemental`). |

**2 Compact 1-Beat Utility Scenes (retire at Act III):**
- **Nessa's Hearth Check-In** (`lantern-square`, *The Tallow & Tin*): Trust-reactive character beat (and early notebook handoff if `trust > 0`).
- **Cloister Sanctuary** (`cloister-of-ash`, Sister Olenna): Shed `1` Stillness tier for `1 Cinder-Salt` or Congregation favor.

#### Phase C — Mid-Act Flashpoint: `P3` (*The Pauper Tithe Raid*)
- **Trigger**: Fires automatically on returning to `Hub_LanternSquare` after completing **any 2 of the 3 Core Leads**.
- **Set-Piece**: Curfew bells toll; Corvin Hale's burner-wardens sweep lower wards and haul indebted locals to **The High Terrace** tithe-cellars → battle **`ashmere:terrace-cellars`** (`high-terrace`, 460 XP).
  - *Win*: Free choice among all 3 `P3` verdicts.
  - *Lose (fail-forward)*: Driven back (`+1 Stillness`); cleanly shutting down `P3` now costs `1 Cinder-Salt` (or requires sealed `$pillars.P1 === "sealed"` `"deputy-note"`), while reduced quota and smuggling remain open.
- **Pillar Choice `P3` Verdicts**:
  1. `shutdown`: Regency authority shuts down list (`Guild -1`, `Silt-Breakers +1`, `Nessa +1`).
  2. `quota`: Broker Hale's reduced quota (eased if `$pillars.P1 === "maren"`; `Guild +1`, `Nessa -1`).
  3. `smuggle`: Smuggle listed families to Olenna/Tamsin (`Congregation/Silt-Breakers +1`, `Guild -1`, `Nessa +1`).
- **World Escalation**: Sets `$flags.act2P3Done = true`, shifts Lantern Square prose to tightened curfew, and nudges **1 remaining `Lit` outer spoke to `Rationed`**.

#### Phase D — Salt-Refinery Climax (`P4` → Boss → `P5`) & `:: Act3_Start`
- **Gate & Point-of-No-Return**: Unlocks after all **3 Core Leads** + **`P3`** are done. Entering displays an explicit Point-of-No-Return warning that permanently retires unfinished Act II Side Quests and utility beats.
- **Continuous Chain**:
  1. **Pillar Choice `P4` (*Garrick's Sabotage*)**:
     - `surgical`: Talk Garrick down (`Tamsin +1`, `Garrick +1`, `Nessa +1`, `garrickFate: "free"`). Boss starts at `100% HP`, clear weather.
     - `detain`: Turn Garrick over to Watchtower (`Guild +1`, `Silt-Breakers -2`, `garrickFate: "detained"`). Boss starts at `100% HP`, clear weather.
     - `blast`: Let Garrick blow main furnace (`Silt-Breakers +1`, `Guild -2`, `Nessa -1`, `salt-refinery → Dark`, `garrickFate: "fugitive"`). Boss starts at **`85% HP` with *Furnace Ash* (`scorched_earth`) active on Round 1**.
  2. **Act II Boss — *The Bunker Governor* (`ashmere:bunker-governor-boss`, `salt-refinery`, 650 XP)**:
     - Phase 1 (*Boiler Seal*) → 50% HP Phase 2 (*Overpressure* banner, debuff purge, *Furnace Ash* + telegraphed *Steam-Furnace Discharge*).
     - Defeat offers **Retry Battle** (routes via Team Select) **or Continue Story (Fail-Forward)**: smoking retreat via ruptured steam-vent (`+1 Stillness`, `$flags.bunkerGovernor = "lost"`), entering `P5` under Hale's lockdown pressure.
  3. **Pillar Choice `P5` (*The Fuel Truth*)** (advances `$act = 3`):
     - `publish`: Publish across Lantern Square (`Silt-Breakers +2`, `Guild -2`, `Nessa +1`, `high-terrace → Rationed`).
     - `suppress`: Suppress under martial rationing (`Guild +2`, `Silt-Breakers -2`, `Nessa -1`, martial lockdown).
     - `congregation`: Hand to Quiet Congregation (`Congregation +2`, `Guild -1`, `Nessa +1`, `+1 Stillness` town tension).
- **`:: Act3_Start` Handoff Seam**:
  - Renders `plates/act-3-the-long-dark.webp` (hides silently until generated), Great Lantern cracking under `$pillars.P5` aftermath, updated Ward Lantern states, Greaves's Regent signal-beacon revealing the Sealed Sluice (guaranteed Act III fallback), `<<backupNudge>>`, and clean vertical-slice end screen (*"Act III coming next"*).

---

## Part 3 — Act II Asset & Audio Prompt Pack

### 3.1 Nano Banana 3 Standee Prompts (9 Units)

**Pipeline**: Save raw `#FFFFFF`-background PNGs to `ashmere/art-raw/ashmere/<slug>.png` and run:
```bash
node battlefield/scripts/prep-sprites.mjs --book ashmere
```
Outputs trimmed, defringed, bottom-center padded WebPs to `ashmere/assets/art/ashmere/units/<slug>.webp` (`512×512` standard; `768×768` auto-detected for `isBoss: true`). Procedural placeholder standees render automatically until art is dropped in.

**Shared Style Suffix (`[STYLE SUFFIX]`, append verbatim to all 9 prompts)**:
> `dark fantasy painterly game art style, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp silhouette edges.`

#### Playable Companions (`512×512`)
1. **`nessa-kestrel.png`** *(Style ref: `portraits/nessa-kestrel.webp` + `units/surveyor.webp`)*
   > Full-body character illustration of a sharp-featured mid-30s boarding-house keeper and apothecary with stray dark curls pinned up loosely with a tarnished copper hair-fork, wearing a practical dark wool blouse with rolled-up sleeves under a heavy brass-buckled canvas apron and leather apotheca belt-satchel, holding a heavy iron hearth-bar in one hand and a small glass tincture vial glowing warm ember-amber in the other, `[STYLE SUFFIX]`
2. **`tallow-moth.png`** *(Style ref: `units/ash-wisp.webp`)*
   > Full-body creature illustration of a hovering dark-fantasy estuary ember-moth with wide soot-dusted parchment wings veined in glowing warm amber tallow-wax, slender charcoal thorax banded with tarnished brass lantern-filigree, trailing faint ember sparks from its lower wingtips, wings spread in a dynamic airborne combat hover, `[STYLE SUFFIX]`
3. **`pier-mastiff.png`** *(Style ref: `units/brine-hound.webp`)*
   > Full-body creature illustration of a heavy-shouldered dockyard guard mastiff with thick salt-matted charcoal grey fur, a scarred muzzle with bared teeth, wearing a weathered riveted leather-and-iron wharf collar with a broken brass chain link, low muscular stance coiled ready to lunge, `[STYLE SUFFIX]`

#### Skirmish Enemies (`512×512`)
4. **`curfew-warden.png`** *(Style ref: `units/dock-enforcer.webp`)*
   > Full-body character illustration of a grim Lamplighters' Guild curfew enforcer in a heavy rain-darkened oilskin patrol coat, battered iron-rimmed watch helmet, and tarnished brass collar badge, gripping an iron-shod curfew pike in one hand and a caged warm-amber shutter-lantern in the other, `[STYLE SUFFIX]`
5. **`clockwork-bell-ringer.png`** *(Style ref: `units/lantern-jack.webp`)*
   > Full-body creature illustration of a spindly riveted iron-and-brass clockwork automaton with a cracked verdigris-stained bronze curfew bell mounted atop its hunched frame, exposed tension springs along its mechanical legs, and a heavy brass striker-mallet arm raised to ring, `[STYLE SUFFIX]`
6. **`peeler-spawn.png`** *(Style ref: `units/hull-peeler.webp`)*
   > Full-body creature illustration of a hunched, gaunt estuary undead crawler stitched from sodden splintered ship-timber, barnacle-crusted bone, and ragged wet sailcloth, with long rusted iron hull-hook claws and faint pale sea-fog seeping from its hollow ribcage, `[STYLE SUFFIX]`
7. **`tithe-collector.png`** *(Style ref: `units/surveyor.webp`)*
   > Full-body character illustration of a severe High Terrace Guild tithe-enforcer in a long ink-black clerk's greatcoat draped with a heavy brass chain-of-office, an iron-bound ledger case strapped to the hip, wielding a weighted brass-headed tally-mace in a rigid guard stance, `[STYLE SUFFIX]`
8. **`vault-sentinel.png`** *(Style ref: `units/ash-wisp.webp`)*
   > Full-body creature illustration of a floating archaic Regency ward-construct built from fractured dark estuary stone plates bound together by tarnished brass seal-bands and glowing warm ember-amber etched sigils, hovering upright with loose stone shards drifting at its base, `[STYLE SUFFIX]`

#### Act II Boss (`768×768`, `scale: 1.4`)
9. **`bunker-governor.png`** *(Style ref: `units/hull-peeler.webp` + `units/lantern-jack.webp`)*
   > Full-body boss monster illustration of a towering, broad-shouldered riveted cast-iron boiler-plate furnace automaton with a barred grate firebox chest glowing fierce ember-amber inside, twin brass pressure-gauges and soot-blackened iron exhaust stacks rising behind its hunched shoulders, massive hydraulic steam-piston gauntlets leaking pale ash wisps, `[STYLE SUFFIX]`

### 3.2 Act II Audio Spotting (Zero-Blocker Reuse + 2 Optional Polish Cues)

| Act II Passage Group / Beat | `bed` | `district` | `cue` | `fogOverlay` / `cueDuck` | `stinger` |
|---|---|---|---|---|---|
| `Act2_Start` *(wired)* | `bed-lantern-square` | `lantern-square` | `setpiece-act2-handoff` | `fogOverlay: true` | — |
| Curfew Catalyst & `curfew-patrol` | `bed-lantern-square` | `lantern-square` | `cue-maren-audit` | `fogOverlay: true` | `stinger-breakwater-gutter` (entry), `stinger-clue-discovery` / `stinger-dread-reveal` (win/loss) |
| Nessa Hearth Check-In | `bed-lantern-square` | `lantern-square` | `cue-nessa-hearth` | `cueDuck: "strip"` on reveal | — |
| Core Lead 1 (`tithe_ledger`) | `bed-salt-refinery` | `salt-refinery` | `cue-hale-refinery` | `cueDuck: "subbass"` on proof | `stinger-dread-reveal` |
| Core Lead 2 (`greaves_notebook`) | `bed-sunken-archive` | `sunken-archive` | `cue-vane-stillness` | — | `stinger-clue-discovery` (decode) |
| Core Lead 3 (`sabotage_plot`) | `bed-silt-docks` / `bed-watchtower` | `silt-docks` / `watchtower` | `cue-tamsin-docks` | `fogOverlay: true` on `peeler-spawn` | `stinger-clue-discovery` / `stinger-dread-reveal` |
| Side Quests (4) | District default bed | Active district | District NPC cue | Auto ward filter (`Lit`/`Rationed`/`Dark`) | `stinger-clue-discovery` on finish/recruit |
| Flashpoint `P3` & `terrace-cellars` | `bed-high-terrace` | `high-terrace` | `setpiece-p2-surge` → `cue-maren-audit` | `fogOverlay: true`, `surgeDuck: true` | `stinger-breakwater-gutter` (bells), `stinger-pillar-weight` (`P3` lock) |
| Climax `P4` (*Garrick's Sabotage*) | `bed-salt-refinery` | `salt-refinery` | `cue-hale-refinery` | `hardCutCue: true` on `blast` | `stinger-pillar-weight` or `stinger-breakwater-gutter` (`blast`) |
| Boss (*The Bunker Governor*) | `bed-salt-refinery` (or `bed-ward-fog-surge` if `blast`) | `salt-refinery` | `setpiece-p2-surge` *(fallback)* | `fogOverlay: true` | `stinger-breakwater-gutter` (Phase 2 *Overpressure*), `stinger-pillar-weight` (win) / `stinger-stillness-exposure` (loss) |
| Climax `P5` (*The Fuel Truth*) | `bed-salt-refinery` | `salt-refinery` | `cue-greaves-investigation` / `cue-hale-refinery` / `cue-olenna-cloister` | `cueDuck: "subbass"` | `stinger-pillar-weight` (`P5` lock) |
| `:: Act3_Start` | `bed-ward-fog-surge` | `lantern-square` | `setpiece-p2-hold` | `fogOverlay: true` | `stinger-dread-reveal` |

- **Optional Additive Polish Tracks (Non-Blocking)**:
  1. **`setpiece-bunker-governor`** (`lyria-3.5`, loopable instrumental): Heavy industrial brass-and-iron piston ostinato, low bowed contrabass, muffled furnace percussion, 108 BPM mechanical dread.
  2. **`stinger-overpressure`** (`lyria-3-clip-preview`, 6.5s instrumental): Sharp cast-iron steam-valve shriek resolving into a deep resonant boiler-bell toll for Phase 2.

### 3.3 Existing Asset Verification
- **District Backdrops**: 7/7 present (`assets/art/districts/*.webp`); CSS `.ward-rationed` / `.ward-dark` mood shifts already active in `theme.css`.
- **NPC Portraits**: 8/8 present (including `nessa-kestrel.webp`).
- **Act Plates**: `plates/act-2-the-rationing.webp` present; `plates/act-3-the-long-dark.webp` prompt ready in `ashmere/art-prompts/02-plates.md` (#4).

---

## Appendix — Approved Pre-Spec Guardrail Audit
All 11 user-facing gates, caps, and confirmation steps were reviewed and approved with zero vetoes:
1. Opening Curfew Catalyst + `curfew-patrol` auto-start (fail-forward).
2. Nessa notebook trust gate (`trust <= 0` waits for 1 other Core Lead).
3. Two-step Side Quest Step 2 ordering.
4. Core Stat cap at `5` (`+1 Cinder-Salt` overflow).
5. Ability unlock levels (Lv 3 / Lv 5) & Book 1 `levelCap: 6`.
6. 1-slot unique Field Trinkets & out-of-combat swap only (1-tap transfer).
7. Retry Battle routes through Team Select.
8. Auto-triggered Mid-Act Flashpoint `P3` after 2 Core Leads + 1 outer spoke `Lit → Rationed`.
9. Fail-forward `1 Cinder-Salt` (or sealed Deputy Note) cost for `P3` clean shutdown if `terrace-cellars` is lost.
10. Cloister Sanctuary Stillness cure cost (`1 Cinder-Salt` or Congregation favor).
11. Salt-Refinery climax gate (3 Core Leads + `P3`) & Point-of-No-Return confirmation retiring unfinished Act II Side Quests.
