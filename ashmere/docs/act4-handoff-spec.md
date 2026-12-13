# Ashmere Act IV (*The Drowned Vaults*) — Build-Ready Handoff Spec

> **Status**: Locked & Guardrail-Audited (Ready for Implementation)
> **Baseline**: Preserves Acts I–III's SugarCube 2 + mobile-first iPhone Safari UX (`Variant A — Book & Drawer`, Combat v2 4-button portrait dock, fail-forward defeats, Normal/Hard toggle, `levelCap: 6`, local `./serve.sh` LAN workflow, zero auth).

---

## Part 1 — Combat & Data Extensions (`core.json`, `ashmere.json`, `battlefield/`)

### 1.1 New Boss-Only Ability (`ashmere/assets/data/core.json`)
1. **`final_audit`** (`magic`, `priority: 0`, `accuracy: 100`, `cooldown: 3`, `isBossOnly: true`):
   - Effects: `[{ "kind": "damage", "base": 42 }, { "kind": "applyStatus", "statusId": "howl_amp", "target": "enemy", "duration": 2 }]` (heavy Magic reckoning + 2-round *Shattered Guard*; triggered on the turn following a `TELEGRAPH` wind-up in *The Drowned Auditor* Phase 2; interruptible by `concuss` stun or mitigated by swapping into `Braced`).

### 1.2 New Arena, Units & Encounters (`ashmere/assets/data/ashmere.json`)
- **1 New Arena**:
  - `"drowned-vaults"`: `{ id: "drowned-vaults", name: "The Drowned Vaults", backdrop: "assets/art/districts/drowned-vaults.webp" }`

- **5 New Enemy Units** (sprites at `assets/art/ashmere/units/<slug>.webp`):
  - `ashmere:vault-legionary` (`undead`, `9/9/7`, `["shadow_slash", "darkness", "nocturnal_strike"]`)
  - `ashmere:gate-engine` (`mechanical`, `10/9/6`, `["zap", "deflection", "concuss"]`)
  - `ashmere:stillness-eddy` (`magic`, `8/10/9`, `["arcane_bolt", "arcane_surge", "sandstorm"]`)
  - `ashmere:ash-revenant` (`elemental`, `9/10/8`, `["ember_lash", "immolate", "conflagrate"]`)
  - `ashmere:drowned-auditor` (`magic`, `13/11/8`, `scale: 1.45`, `isBoss: true`, `["arcane_bolt", "arcane_surge", "arcane_winds"]`)

- **3 Act IV Encounters** (XP math lands a 3-unit squad cleanly at `levelCap: 6` — 2,070 cumulative per-unit XP on full clear, 1,580 on minimum path):

| Encounter ID | Arena | AI & XP | Enemies (Level / Rank) | Notes |
|---|---|---|---|---|
| `ashmere:vault-sluicegate` | `drowned-vaults` | `tactical` / `300 XP` | `vault-legionary` (Lv 5, 1.15), `gate-engine` (Lv 5, 1.15), `drowned-mariner` (Lv 5, 1.1) | Chamber 1. Supports `startHpPct: 0.90` if Surveyor uses `$stillness >= 2` weak-link tell. |
| `ashmere:memory-tide` | `drowned-vaults` | `tactical` / `330 XP` | `stillness-eddy` (Lv 5, 1.15), `ash-revenant` (Lv 5, 1.15), `urn-wisp` (Lv 5, 1.1) | Chamber 2; starts under `sandstorm` (*Salt-Squall*). Supports `startHpPct: 0.90` if Side Quest `act3_side_names` (*The Uncounted Names*) was completed. |
| `ashmere:drowned-auditor-boss` | `drowned-vaults` | `scripted` / `1350 XP` | `drowned-auditor` (Lv 6, `rank: 1.45`, `isBoss: true`, `bossDamageReduction: 0.5`) | Campaign Final Boss; 2-phase scripted fight. |

- **The Drowned Auditor Script & Phase 2**:
  - Phase 1 (*The Regency Seal*): Keeps `arcane_winds` (*Lantern Gale*) up; casts `arcane_surge` on even turns; defaults to `arcane_bolt`.
  - Phase 2 (`hpBelowPct: 50`, banner `"THE FINAL LEDGER — SEA-FOG RECKONING!"`, `purgeDebuffs: true`, `ensureWeather: "darkness"`): Shifts weather to `darkness` (*Sea-Fog Surge*), telegraphs `final_audit` (`"Final Audit"`) every 3rd turn, and weaves `arcane_surge` / `arcane_bolt`.

---

## Part 2 — Act IV Narrative & Reactivity Blueprint

### 2.1 State & Flags (`01-domain.js`)
- **New Flags**:
  - `$flags.vaultSluicegate`: `false | "won" | "lost"`
  - `$flags.memoryTide`: `false | "won" | "lost"`
  - `$flags.drownedAuditor`: `false | "won" | "lost"`
- **New Pillar**:
  - `$pillars.P8`: `false | "renew" | "break" | "seat" | "merge"` (*The Master Seal* — Core Ending)
- **Cleanup**:
  - Move `:: Act4_Start` out of `src/03-passages/act3/50-climax.twee` into `src/03-passages/act4/10-descent.twee`.
  - Remove the legacy Act IV stubs (`:: Act4_DrownedVaults` and `:: Ending_FinalLedger`) from `src/03-passages/01-hubs-skeleton.twee`, replacing `:: Ending_FinalLedger` in `src/03-passages/act4/50-ending-ledger.twee`.
  - Update `DISTRICTS["drowned-vaults"].passage` in `src/00-config/01-domain.js` (and `Hub_LanternSquare` + `region-map.test.mjs`) from `"Act4_DrownedVaults"` to `"Act4_Start"` when removing the legacy `:: Act4_DrownedVaults` stub.
  - Add audio spotting for all Act IV passages in `src/00-config/04-audio-resolver.js` when creating the `act4/*.twee` files (note: `lint-twee.mjs` rejects `DEAD_SPOTTING_PASSAGE` if spotting entries are added before their passages exist).

### 2.2 Cross-Act Carryover & Double-Edged Stillness Reactivity
- **`$pillars.P7`** (`square` / `docks` / `gutter`): Colors the `Act4_Start` entry reflection and the surface-world half of each ending epilogue.
- **`$pillars.P3` & `$pillars.P5`**: Voices in *The Memory-Tide* recognize whether you freed the tithe-cellars, published the intake books, suppressed them, or gave them to the Congregation.
- **`$leadsDone.act3_side_names`**: Completing *The Uncounted Names* calms the outer eddy in Chamber 2 (`startHpPct: 0.90`).
- **`$flags.recruitedWyrmling` / `$flags.wyrmFate`**: Gets a dedicated beat at the Plinth Camp and a recognition line from Greaves before the Final Audit.
- **`$npcs["nessa-kestrel"].trust`**: Drives trust-tiered `<<nessaLine>>` beats at Plinth Camp, before Greaves, and determines Nessa's epilogue in `Ending_FinalLedger`.
- **Double-Edged Stillness (`$stillness >= 2`, *Frayed* / *Hollowed*)**:
  - Unlocks a free tactical tell before Chamber 1 (`vault-sluicegate` starts at `90% HP`).
  - Unlocks an uncanny pre-boss exchange with Greaves.
  - Unlocks the 4th Core Ending option (**`merge` — *Step Into the Stillness***) at `P8`.

### 2.3 Act IV Pacing & Passage Map (`ashmere/src/03-passages/act4/`)

Act IV is a focused, linear 3-chamber endgame descent (no town free-roam; Ashmere's surface state is locked at the end of Act III).

#### File 1 — `10-descent.twee` (Entry & Plinth Camp)
- `:: Act4_Start`: Sets `$act = 4`, `$vaultsUnlocked = true`, `$location = "drowned-vaults"`, renders `plates/act-4-drowned-vaults.webp` (already generated), pays off `$pillars.P7`, and opens the first conversation with Alistair Greaves on the plinth.
- `:: Act4_PlinthCamp`: Quiet breather before the two sealed approaches. Restores squad HP via `setup.battle.restAll()` (same as resting at *The Tallow & Tin*), lets the player open Team Select / Sheet drawer to tune their Lv 5–6 loadout and Field Trinkets, includes a final trust-tiered `<<nessaLine>>`, and an optional `$flags.recruitedWyrmling` beat.

#### File 2 — `20-chambers.twee` (Chamber 1 & Chamber 2)
- **Chamber 1 — The Imperial Sluicegate**:
  - `:: Act4_Sluicegate_Start` → optional `$stillness >= 2` weak-link tell (`Act4_Sluicegate_Echo`) or direct advance → `:: Act4_Sluicegate_Battle` (`ashmere:vault-sluicegate`, 300 XP, `0.90` if Echo used).
  - `:: Act4_Sluicegate_Won`: Unlocks the first seal-chain, awards `+1 Cinder-Salt` (capped at 5).
  - `:: Act4_Sluicegate_Lost`: Fail-forward (`+1 Stillness`), Nessa jams the chain with her hearth-bar so you slip through.
- **Chamber 2 — The Memory-Tide**:
  - `:: Act4_MemoryTide_Start`: Pays off `P3`, `P5`, and `act3_side_names` → `:: Act4_MemoryTide_Battle` (`ashmere:memory-tide`, 330 XP, `startWeather: "sandstorm"`, `0.90` if `act3_side_names` complete — pass `<<battleEncounter "ashmere:memory-tide" "Act4_MemoryTide_Won" "Act4_MemoryTide_Lost" 0.90 "sandstorm">>` when complete or `1 "sandstorm"` otherwise).
  - `:: Act4_MemoryTide_Won`: The tide parts, exposing the inner causeway to Greaves's plinth.
  - `:: Act4_MemoryTide_Lost`: Fail-forward (`+1 Stillness`), you haul yourself onto the far causeway.

#### File 3 — `30-final-boss.twee` (The Drowned Auditor)
- `:: Act4_Auditor_Intro`: Returning to the central plinth with both approaches open. Greaves rises from the stone, half-ink, half-fog, holding the Master Seal. Pays off `$flags.recruitedWyrmling`, `$stillness >= 2`, and `<<nessaLine>>`.
- `:: Act4_Auditor_Battle`: `<<battleEncounter "ashmere:drowned-auditor-boss" "Act4_Auditor_Won" "Act4_Auditor_Lost">>` (1,350 XP).
- `:: Act4_Auditor_Won`: Greaves kneels, the fog receding around the plinth, and lays the Master Seal between you → `Act4_P8_Seal`.
- `:: Act4_Auditor_Lost`: Fail-forward defeat (`+1 Stillness`, `$flags.drownedAuditor = "lost"`); Greaves's grip weakens anyway as the Seal cracks — you may retry via Team Select or stagger forward to `Act4_P8_Seal`.

#### File 4 — `40-endings.twee` (Pillar Choice `P8` & 4 Core Endings)
- `:: Act4_P8_Seal`: The final choice over the Master Seal:
  1. `[[Renew the Compact with your writ and Olenna's sigil|Act4_End_Renew]]` → `$pillars.P8 = "renew"`
  2. `[[Shatter the Master Seal and free the drowned dead|Act4_End_Break]]` → `$pillars.P8 = "break"`
  3. `[[Relieve Greaves and take his seat on the plinth|Act4_End_Seat]]` → `$pillars.P8 = "seat"`
  4. `<<if $stillness >= 2>>[[Step into the Stillness and rewrite the compact in your own memory|Act4_End_Merge]] <<ctag "Stillness Ending">><</if>>` → `$pillars.P8 = "merge"`
- Four dedicated epilogue passages (`Act4_End_Renew`, `Act4_End_Break`, `Act4_End_Seat`, `Act4_End_Merge`), each reactive to `P7` (surface state), `nessa-kestrel` trust, and `wyrmFate`, all converging on `:: Ending_FinalLedger`.

#### File 5 — `50-ending-ledger.twee` (`:: Ending_FinalLedger`)
- **The Surveyor's Final Ledger**:
  - Core Ending title & summary (`P8`)
  - Ashmere's Ward Toll (counts of `Lit` / `Rationed` / `Dark` districts across the 6 spokes + Lantern Square)
  - Final Faction Standings (Guild, Silt-Breakers, Quiet Congregation qualitative tiers)
  - Surveyor's Record (Name, Calling, Final Stillness tier, Nessa Kestrel epilogue, Wyrmling/Scale fate)
  - Compact Pillar Summary (`P1` through `P8`)
  - `<<backupNudge>>` + `[[Begin a New Survey|Title]]`

---

## Part 3 — Act IV Art Prompts (5 Standees + 1 Arena Backdrop)

### 3.1 Standee Sprites (`ashmere/art-raw/ashmere/<slug>.png` → `prep-sprites.mjs --book ashmere`)

Shared `[STYLE SUFFIX]`:
> `dark fantasy painterly game art style, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp silhouette edges.`

1. **`vault-legionary.png`** (`512×512`): Full-body creature illustration of a drowned imperial legionary undead soldier in corroded bronze scale armor encrusted with pale barnacles and wet black silt, tattered salt-bleached cloak, gripping a rusted gladius and cracked round imperial shield, faint pale-amber eyes beneath a crested helm, `[STYLE SUFFIX]`
2. **`gate-engine.png`** (`512×512`): Full-body creature illustration of a squat, heavy brass-and-iron imperial sluice-gate automaton on four splayed clawed piston legs, a glowing amber tide-lantern caged inside its ribbed chest boiler, heavy chained winch-arms raised to strike, verdigris patina, `[STYLE SUFFIX]`
3. **`stillness-eddy.png`** (`512×512`): Full-body creature illustration of a swirling spectral vortex of pale sea-fog, drifting silver memory-threads, and floating wax-sealed parchment scraps coalescing into a hooded faceless torso with glowing ice-blue and warm amber motes at its core, `[STYLE SUFFIX]`
4. **`ash-revenant.png`** (`512×512`): Full-body creature illustration of a tall, gaunt elemental figure formed from cracked charcoal-black cinder-salt and glowing orange-amber hearth-embers leaking from fissures across its chest and outstretched clawed hands, wisps of grey ash trailing upward, `[STYLE SUFFIX]`
5. **`drowned-auditor.png`** (`768×768`, `isBoss: true`, `scale: 1.45`): Full-body boss monster illustration of a tall, tragic spectral Regency auditor half-dissolved into swirling pale sea-fog and dripping black ledger-ink, wearing a tattered salt-stained dark wool greatcoat with tarnished brass buttons, one hand clutching a heavy glowing iron-and-amber Master Seal and the other raised with swirling arcane lantern-light and drifting ledger pages, hollow sorrowful luminous eyes, `[STYLE SUFFIX]`

### 3.2 Arena Backdrop (`ashmere/assets/art/districts/drowned-vaults.webp`)
- Widescreen landscape ink-and-watercolor dark fantasy battle backdrop matching existing `assets/art/districts/*.webp`: vast subterranean drowned imperial cathedral vault, fluted stone pillars rising from mirror-black water, tiered memory-niches receding into drifting sea-fog, warm amber lantern-glow reflected on the dark water, no characters in foreground.

---

## Appendix — Approved Pre-Spec Guardrail Audit

All 4 user-facing gates and caps were reviewed and approved with zero vetoes:
1. **No town return in Act IV**: Once you enter the Drowned Vaults, you cannot travel back to Ashmere's surface hubs (prevents soft-breaking the locked Act III surface state; squad healing via `setup.battle.restAll()` and loadout/trinket tuning remain available at `Act4_PlinthCamp`).
2. **Stillness-gated 4th ending (`merge`)**: The *Step Into the Stillness* ending only appears if `$stillness >= 2` (*Frayed* or *Hollowed*); the other 3 endings (`renew`, `break`, `seat`) are always open regardless of stats or Stillness.
3. **Fail-forward on all 3 Act IV battles**: Losing any chamber skirmish or *The Drowned Auditor* still lets you continue (at `+1 Stillness` cost), with the standard Team Select retry option on the final boss.
4. **Carried-forward caps**: `levelCap: 6`, `cinderSalt` max `5`, 1 Field Trinket slot per companion, `<<backupNudge>>` at `Ending_FinalLedger`.
