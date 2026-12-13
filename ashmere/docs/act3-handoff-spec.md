# Ashmere Act III (*The Long Dark*) — Build-Ready Handoff Spec

> **Status**: Locked & Guardrail-Audited (Ready for Implementation)
> **Baseline**: Preserves Act I & II's SugarCube 2 + mobile-first iPhone Safari UX (`Variant A — Book & Drawer`, Combat v2 4-button portrait dock, fail-forward defeats, Normal/Hard toggle, local `./serve.sh` LAN workflow, zero auth).

---

## Part 1 — Combat & Data Extensions (`core.json`, `ashmere.json`, `battlefield/`)

### 1.1 New Boss-Only Ability (`ashmere/assets/data/core.json`)
1. **`tidal_undertow`** (`dragonkin`, `spell`, `priority: 0`, `accuracy: 100`, `cooldown: 3`, `isBossOnly: true`):
   - Effects: `[{ "kind": "damage", "base": 38 }, { "kind": "applyStatus", "statusId": "howl_amp", "target": "enemy", "duration": 2 }]` (heavy Dragonkin torrent + 2-round *Shattered Guard*; triggered on the turn following a `TELEGRAPH` wind-up in *The Silt-Wyrm* Phase 2; interruptible by `concuss` stun or mitigated by swapping into `Braced`).

### 1.2 New Field Trinkets (`ashmere/assets/data/ashmere.json` + `engine/battle.ts` / `engine/damage.ts`)
Three new unique single-copy Field Trinkets (1 slot per companion, out-of-combat 1-tap swap):

| Trinket ID | Display Name | Passive Effect (Engine Hook) | Source |
|---|---|---|---|
| `sluice-bell-clapper` | **Sluice-Bell Clapper** | `+15%` damage dealt while any Weather is active (fires `TRINKET_TRIGGERED` log tag on hit). | Side Quest: *The Signal Reef* |
| `urn-keepers-band` | **Urn-Keeper's Band** | Takes `-20%` damage from attacks while at or below `50%` max HP (fires `TRINKET_TRIGGERED` log tag when triggered). | Side Quest: *The Uncounted Names* |
| `silt-wyrm-scale` | **Silt-Wyrm Scale** | `+15%` damage dealt against Bosses, Dragonkin, or Undead targets (fires `TRINKET_TRIGGERED` log tag on hit). | Post-Boss choice (*Claim the Imperial Scale*) |

### 1.3 New Arenas, Units & Encounters (`ashmere/assets/data/ashmere.json`)
- **2 New Arenas**:
  - `"sunken-archive"`: `{ id: "sunken-archive", name: "The Sunken Archive", backdrop: "assets/art/districts/sunken-archive.webp" }`
  - `"cloister-of-ash"`: `{ id: "cloister-of-ash", name: "The Cloister of Ash", backdrop: "assets/art/districts/cloister-of-ash.webp" }`

- **1 New Playable Companion** (joins at `Math.max(3, medianLevel - 1)`):
  - **`ashmere:wyrmling`** (**Silt-Wyrmling**, `dragonkin`, `8 / 10 / 8`):
    - Lv 1 Starters: `["breath", "cleansing_rain", "rend"]`
    - Lv 3 Unlock (#4): `scorched_earth`
    - Lv 5 Unlock (#5): `howl`

- **5 New Enemy Units** (sprites at `assets/art/ashmere/units/<slug>.webp`):
  - `ashmere:ink-wraith` (`undead`, `8/9/9`, `["shadow_slash", "darkness", "nocturnal_strike"]`)
  - `ashmere:sluice-reaver` (`aquatic`, `9/9/7`, `["water_jet", "whirlpool", "cleansing_rain"]`)
  - `ashmere:urn-wisp` (`magic`, `7/10/8`, `["arcane_bolt", "arcane_surge", "arcane_winds"]`)
  - `ashmere:grave-mouse` (`critter`, `7/8/10`, `["scratch", "flurry", "rend"]`)
  - `ashmere:silt-wyrm` (`dragonkin`, `12/10/6`, `scale: 1.45`, `isBoss: true`, `["breath", "cleansing_rain", "whirlpool"]`)

- **3 Act III Encounters**:

| Encounter ID | Arena | AI & XP | Enemies (Level / Rank) | Notes |
|---|---|---|---|---|
| `ashmere:archive-flood` | `sunken-archive` | `tactical` / `360 XP` | `ink-wraith` (Lv 4, 1.1), `brine-ooze` (Lv 4, 1.1), `sluice-reaver` (Lv 4, 1.15) | Core Lead 1 (`act3_lead_archive_flood`). |
| `ashmere:cloister-urns` | `cloister-of-ash` | `tactical` / `420 XP` | `urn-wisp` (Lv 4, 1.15), `grave-mouse` (Lv 4, 1.1), `vault-sentinel` (Lv 4, 1.15) | Core Lead 2 (`act3_lead_cloister_urns`). |
| `ashmere:silt-wyrm-boss` | `sunken-archive` | `scripted` / `1050 XP` | `silt-wyrm` (Lv 5, `rank: 1.4`, `isBoss: true`, `bossDamageReduction: 0.5`) | Solo 2-phase boss; supports `P6`/`P7` `startHpPct` override (`0.85` if `P7 === "gutter"`, `0.90` if `P6 === "vane"`). |

- **Silt-Wyrm Script & Phase 2**:
  - Phase 1 (*Sluice Guardian*): Keeps `cleansing_rain` (*Estuary Deluge*) up; casts `whirlpool` on even turns; defaults to `breath`.
  - Phase 2 (`hpBelowPct: 50`, banner `"IMPERIAL COMPACT — TIDAL UNDERTOW!"`, `purgeDebuffs: true`, `ensureWeather: "cleansing_rain"`): Every 3rd turn telegraphs `tidal_undertow` (`"Tidal Undertow"`), maintains `cleansing_rain`, and weaves `whirlpool`.

---

## Part 2 — Act III Narrative & Reactivity Blueprint

### 2.1 State & Flags (`01-domain.js`)
- **New Items**:
  - `"compact-rubbing"`: *Imperial Compact Rubbing* — wax rubbing of the drowned treaty carved into the Archive sluice-lintel.
  - `"ash-urn-sigil"`: *Cloister Urn-Sigil* — blackened lead seal from Sister Olenna's oldest ash-urn.
- **New Flags**:
  - `$flags.archiveFlood`: `false | "won" | "lost"`
  - `$flags.cloisterUrns`: `false | "won" | "lost"`
  - `$flags.siltWyrm`: `false | "won" | "lost"`
  - `$flags.recruitedWyrmling`: `boolean`
  - `$flags.wyrmFate`: `false | "spared" | "slain" | "slipped"`
  - `$flags.act3Climax`: `boolean`
- **New Pillars**:
  - `$pillars.P6`: `false | "olenna" | "vane" | "seal"` (*The Congregation Schism*)
  - `$pillars.P7`: `false | "square" | "docks" | "gutter"` (*The Lantern's Last Burn*)

### 2.2 Act II Carryover & Double-Edged Stillness Reactivity
- **`$pillars.P5`** (`publish` / `suppress` / `congregation`): Shapes Act III Lantern Square & district mood, NPC opening reactions, and ward lighting.
- **`$flags.garrickFate`** (`free` / `detained` / `fugitive`): Branches who helps you rig the Sluice passage-skiff in `act3_lead_greaves_signal`.
- **`$flags.bunkerGovernor`** (`won` / `lost`): Colors Corvin Hale's / Maren's tone on the Terrace and Refinery during the Long Dark.
- **Double-Edged Stillness (`$stillness >= 2`, *Frayed* / *Hollowed*)**:
  - Unlocks uncanny sensory tells in Archive, Cloister, and Lantern Square prose.
  - Grants a **Fog-Echo Shortcut** in `act3_lead_greaves_signal` (reading Greaves's signal directly without paying a Cinder-Salt or stat-check toll) and an uncanny dialogue option before *The Silt-Wyrm*.

### 2.3 Act III Pacing & Storylet Map

#### Phase A — Opening (`:: Act3_Start` → Free-Roam)
- `:: Act3_Start` (replaces Act II's vertical-slice stub): Great Lantern cracks under `$pillars.P5` aftermath; Greaves's Regency signal blinks from the Sealed Sluice (*"G. Alive. Bring the writ."*). Direct link into `Act3_LanternCrack` (establishing Act III free-roam and updating ward conditions) → `Hub_LanternSquare`.

#### Phase B — Free-Order Core Leads (3) + Side Quests (2) + Utility Beats (2)
- **3 Core Leads (`ACT3_CORE_LEADS`)**:
  1. `act3_lead_archive_flood` (`sunken-archive`): Preceptor Vane opens the lower sluice grates → skirmish **`ashmere:archive-flood`** (fail-forward: `+1 Stillness`, rubbing still recovered) → gains `"compact-rubbing"`.
  2. `act3_lead_cloister_urns` (`cloister-of-ash`): Stillness ruptures the Cloister ossuary → skirmish **`ashmere:cloister-urns`** (fail-forward: `+1 Stillness`, urns dimmed) → gains `"ash-urn-sigil"`.
  3. `act3_lead_greaves_signal` (`watchtower` → `silt-docks`): Triangulate Greaves's signal-lamp from the Watchtower (`$stillness >= 2` unlocks the Fog-Echo shortcut), then rig a passage-skiff at the Silt Docks (pays off `$flags.garrickFate`).
- **2 Two-Step Side Quests (retire at Act III Climax)**:
  1. **The Signal Reef** (`watchtower` → `silt-docks`): Re-hang the harbour fog-bell so Tamsin's crews can navigate the Long Dark → **`+1 Grit`** (`+1 Cinder-Salt` if 5) + **`sluice-bell-clapper`** Field Trinket.
  2. **The Uncounted Names** (`high-terrace` → `cloister-of-ash`): Smuggle Maren Voss's hidden pauper-roll down to Olenna's ossuary → **`+1 Resolve`** (`+1 Cinder-Salt` if 5) + **`urn-keepers-band`** Field Trinket.
- **2 Utility Beats (retire at Act III Climax)**:
  - **Nessa's Last Watch** (`lantern-square`, after ≥1 Act III Core Lead): Trust-tiered hearth beat with Nessa before the Vaults.
  - **Cloister Sanctuary** (`cloister-of-ash`, if `$stillness > 0`): Shed `1` Stillness tier for `1 Cinder-Salt` or Congregation favor.

#### Phase C — Mid-Act Flashpoint: `P6` (*The Congregation Schism*)
- **Auto-Trigger**: Fires on returning to `Hub_LanternSquare` after completing **any 2 of the 3 Act III Core Leads**.
- **Choices**:
  - `olenna`: Back Sister Olenna's careful compact (`Congregation +1`, `Nessa +1`).
  - `vane`: Back Preceptor Vane's forced unsealing (`Congregation +1`, `Guild -1`, `+1 Stillness`; weakens the Silt-Wyrm's ward → boss starts at `90% HP`).
  - `seal`: Bring Watchtower & Docks crews to seal both sides out (`Guild +1`, `Silt-Breakers +1`, `Congregation -2`, `Nessa -1`).
- **World Escalation**: Nudges 1 remaining `Lit` or `Rationed` outer spoke one step darker.

#### Phase D — Sunken Archive Climax (`P7` → Boss → Wyrmling/Scale → `:: Act4_Start`)
- **Gate (`act3_climax_gate`, `sunken-archive`)**: Requires all **3 Core Leads + `P6`**. Displays explicit Point-of-No-Return warning retiring unfinished Act III Side Quests & Cloister Sanctuary.
- **Pillar Choice `P7` (*The Lantern's Last Burn*)**:
  - `square`: Hold the last fuel for Lantern Square & Inner Wards (`Guild +1`, `Silt-Breakers -1`, `Nessa +1`).
  - `docks`: Divert the last burn to light the Silt Docks for Tamsin's evacuation barges (`Silt-Breakers +2`, `Guild -2`, `silt-docks → lit`, `Nessa +1`).
  - `gutter`: Let the Great Lantern gutter into the Stillness (`Congregation +2`, `Guild -2`, `Nessa -1`, `+1 Stillness`; weakens the Silt-Wyrm's ward → boss starts at `85% HP`).
- **Act III Boss — *The Silt-Wyrm* (`ashmere:silt-wyrm-boss`, `sunken-archive`, 1050 XP)**:
  - *Win*: **The Hatchling in the Sluice** — choose **Spare & Recruit Wyrmling** (`ashmere:wyrmling`, Dragonkin, `Math.max(3, medianLevel - 1)`, `wyrmFate: "spared"`) OR **Claim the Imperial Scale** (`silt-wyrm-scale` Field Trinket + `+1 Cinder-Salt`, `wyrmFate: "slain"`).
  - *Lose (Fail-Forward)*: Retry via Team Select, or slip past through the side culvert (`+1 Stillness`, `siltWyrm: "lost"`, `wyrmFate: "slipped"`).
- **`:: Act4_Start` Handoff Seam**:
  - Sets `$act = 4`, `$vaultsUnlocked = true`, renders `plates/act-4-drowned-vaults.webp`, shows reactive summary of `P6`, `P7`, and the Sluice crossing, `<<backupNudge>>`, and clean vertical-slice end screen (*"Act IV — The Drowned Vaults continues in the next update."*).

---

## Part 3 — Act III Standee Art Prompts (6 New Units)

Save raw `#FFFFFF`-background PNGs to `ashmere/art-raw/ashmere/<slug>.png` and run `cd ashmere && node battlefield/scripts/prep-sprites.mjs --book ashmere`.

Shared `[STYLE SUFFIX]`:
> `dark fantasy painterly game art style, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp silhouette edges.`

1. **`wyrmling.png`** (`512×512`): Full-body creature illustration of a sleek, coiled estuary dragonkin hatchling with iridescent slate-blue and tarnished brass scales, translucent sea-mist fin-crests along its spine, amber glowing eyes, and delicate webbed foreclaws poised mid-lunge, `[STYLE SUFFIX]`
2. **`ink-wraith.png`** (`512×512`): Full-body creature illustration of a floating spectral archive revenant woven from dripping black ledger-ink and sodden vellum parchment scrolls, hollow glowing pale-amber eyes beneath a tattered archivist hood, long ink-dripping claws reaching forward, `[STYLE SUFFIX]`
3. **`sluice-reaver.png`** (`512×512`): Full-body creature illustration of an armored amphibious estuary hunter draped in barnacle-encrusted copper sluice-plates and wet kelp-shrouds, gripping a serrated iron tide-harpoon in clawed webbed hands, `[STYLE SUFFIX]`
4. **`urn-wisp.png`** (`512×512`): Full-body creature illustration of a hovering spectral cluster of cracked grey clay ash-urn fragments bound by glowing pale-blue and warm amber memory-filaments, swirling cinder-ash orbiting its core, `[STYLE SUFFIX]`
5. **`grave-mouse.png`** (`512×512`): Full-body creature illustration of an oversized, gaunt cloister ossuary rodent with ash-grey patchy fur, pale bone-like ribs faintly visible, tiny glowing ember eyes, hunched ready to pounce with sharp claws, `[STYLE SUFFIX]`
6. **`silt-wyrm.png`** (`768×768`, `isBoss: true`, `scale: 1.45`): Full-body boss monster illustration of an ancient colossal imperial estuary wyrm with heavy barnacle-crusted bronze-and-obsidian scales, tarnished golden imperial collar-rings fused around its thick serpentine neck, luminous amber tide-runes glowing between its gill-fins, jaw parted with swirling sea-mist and brine, `[STYLE SUFFIX]`

---

## Appendix — Approved Pre-Spec Guardrail Audit
All 6 user-facing gates and caps were reviewed and approved with zero vetoes:
1. Mid-Act Flashpoint (`P6` — *The Congregation Schism*) auto-trigger after 2 Act III Core Leads.
2. Climax gate (3 Core Leads + `P6`) & Point-of-No-Return confirmation retiring unfinished Act III Side Quests & Cloister Sanctuary.
3. Two-step Side Quest Step 2 ordering.
4. Dark Ward entry toll (`1 Cinder-Salt` or `+1 Stillness`, with Cloister Sanctuary cure and high-Stillness uncanny shortcuts).
5. Silt-Wyrm win requirement for Wyrmling recruit / Silt-Wyrm Scale choice (fail-forward slips past with `+1 Stillness`).
6. Carried-forward Act II caps (`levelCap: 6`, Core Stat cap `5`, 1 Field Trinket slot, `<<backupNudge>>` at `Act4_Start`).
