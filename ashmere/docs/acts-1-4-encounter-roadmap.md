# Ashmere — Acts I–IV Encounter Roadmap

**Rules:** `xpToNextLevel(L) = 100 × L`. Encounter XP is split evenly across up to 3 deployed units, so **per-unit XP = encounter XP ÷ 3**. Reaching Lv 6 takes **1,500 XP** cumulative per unit. Levels 7+ are kept for later books.
**Legend:** ✅ = canonical in `ashmere.json` · 🆕 = proposed. Proposed IDs need to be added to the JSON and pass `validate-data.mjs` before use.

---

## Act I — *The Missing Ledger* (Lantern Square → Silt Docks)

| Type | Encounter | Arena | AI | Enemies (family) | XP |
|---|---|---|---|---|---|
| Skirmish | ✅ `ashmere:refinery-skirmish` | salt-refinery | wild | Cinder-Burner (Elemental), Brine-Ooze (Aquatic), Salt-Rat (Critter) | 180 |
| Skirmish | ✅ `ashmere:dock-rivals` | silt-docks | tactical | Dock-Enforcer (Humanoid), Dredge-Automaton (Mech), Drowned Mariner (Undead) | 270 |
| **Boss** | ✅ `ashmere:hull-peeler-boss` | silt-docks | scripted | **The Hull-Peeler**: **Undead** · weather **Sea-Fog** · *the thing peeling hulls; a drowned Guild diver wearing stolen ships.* Climax of the P2 Surge bottleneck. | 450 |

**Recruits:** Sluice-Crow (Flying), Lantern-Jack (Mechanical), Brine-Hound (Aquatic), Ash-Wisp (Magic), plus The Surveyor (Humanoid), who starts in the Compendium.

## Act II — *The Rationing* (curfew, dark outer wards)

| Type | Encounter | Arena | Enemies / hook | XP |
|---|---|---|---|---|
| Skirmish | 🆕 `ashmere:curfew-patrol` | lantern-square ✅ | Guild ration-wardens + Lantern-Jack gone feral (Mech); fight on a ration-chit raid | 240 |
| Skirmish | 🆕 `ashmere:peeler-spawn` | silt-docks | Hull-Peeler fragments (Undead/Aquatic). **Only if `$flags.hullPeeler === "lost"`**; otherwise swap in a Silt-Breaker bunker raid | 270 |
| Skirmish | 🆕 `ashmere:terrace-cellars` | high-terrace 🆕 | Terrace salt-hoarders' guard-hounds (Beast) + footmen | 300 |
| **Boss** | 🆕 `ashmere:bunker-governor-boss` | salt-refinery | **The Bunker Governor**: **Mechanical** · weather **Furnace Ash** (`scorched_earth`) · *the Guild's clockwork reserve-vault engine, rationing by force; Hale's last line before the inner vats.* | 900 |

**Late recruits (Act II):**
- 🆕 `ashmere:tallow-moth` (**Elemental**): a cinder moth fed on Nessa's candle ends; joins at The Tallow & Tin.
- 🆕 `ashmere:pier-mastiff` (**Beast**): a Terrace guard-hound you win over after the cellars, instead of putting it down.

## Act III — *The Unsealing* (Archive / Cloister schism)

| Type | Encounter | Arena | Enemies / hook | XP |
|---|---|---|---|---|
| Skirmish | 🆕 `ashmere:archive-flood` | sunken-archive 🆕 | Ink-wraiths + Brine-Ooze (Undead/Aquatic) as Vane opens the grates | 270 |
| Skirmish | 🆕 `ashmere:cloister-urns` | cloister-of-ash 🆕 | Tithe-urn wisps (Magic) + grave-mice (Critter) | 300 |
| **Boss** | 🆕 `ashmere:silt-wyrm-boss` | sunken-archive 🆕 | **The Silt-Wyrm**: **Dragonkin** · weather **Estuary Deluge** (`cleansing_rain`) · *imperial guardian of the vault approach. Woken by the unsealing, it decides whose compact is honored.* | 1,050 |

**Late recruit (Act III):**
- 🆕 `ashmere:wyrmling` (**Dragonkin**): the Silt-Wyrm's hatchling. You can spare it after the boss.

## Act IV — *The Drowned Vaults* (endgame node)

| Type | Encounter | Arena | Enemies / hook | XP |
|---|---|---|---|---|
| Skirmish | 🆕 `ashmere:vault-sluicegate` | drowned-vaults 🆕 | Drowned imperial legionaries (Undead) + gate engines (Mech) | 300 |
| Skirmish | 🆕 `ashmere:memory-tide` | drowned-vaults 🆕 | Stillness eddies (Magic/Elemental) under a **Salt-Squall** | 330 |
| **Boss** | 🆕 `ashmere:drowned-auditor-boss` | drowned-vaults 🆕 | **The Drowned Auditor (Greaves)**: **Magic** · weather **Lantern Gale** (`arcane_winds`), recast to **Sea-Fog** at half HP · *your predecessor, half-dissolved into the Stillness, holding the master seal. The fight is the Final Ledger audit.* | 1,350 |

**Family coverage across the campaign.** Recruitable: Humanoid, Mechanical, Magic, Aquatic, Flying, Elemental, Beast, Dragonkin (8 of 10). Undead and Critter appear only as enemies; Undead fits Ashmere's lore about the drowned dead.

---

## XP Math Check (3 deployed, per-unit = XP ÷ 3)

| Act | Skirmishes (per unit) | Boss (per unit) | Act total | Cumulative | Level at Act end |
|---|---|---|---|---|---|
| I | 60 + 90 | 150 | 300 | **300** | **Lv 3** (0 / 300) |
| II | 80 + 90 + 100 | 300 | 570 | **870** | **Lv 4** (270 / 400) |
| III | 90 + 100 | 350 | 540 | **1,410** | **Lv 5** (410 / 500) |
| IV | 100 + 110 | 450 | 660 | **2,070** | **Lv 6** (570 / 600) ✅ |

Level thresholds (cumulative): Lv 2 = 100 · Lv 3 = 300 · Lv 4 = 600 · Lv 5 = 1,000 · **Lv 6 = 1,500** · Lv 7 = 2,100.

- **Full clear** reaches Lv 6 during the first Act IV skirmish (1,510) and ends at 2,070, 30 XP short of Lv 7. That respects the spec's "Levels 7–25 for future books".
- **Minimum path** (every boss + one skirmish per Act): 60+150 + 80+300 + 90+350 + 100+450 = **1,580 ≥ 1,500** ✅. Lv 6 still lands at the final boss.
- **Bosses are worth about one level each,** as the spec requires. Each boss's per-unit XP roughly matches the level gap the squad faces at that point: 150 → Lv 2–3, 300 → Lv 3–4, 350 → Lv 4–5, 450 → Lv 5–6.
- **Squad rotation caveat:** XP only goes to deployed units. Benched recruits fall behind. Late recruits (Acts II–III) should **join at the squad's current median level minus 1**, so fielding them isn't punishing.
- **Fewer than 3 deployed:** per-unit XP rises (÷2 or ÷1). Soloing can overshoot Lv 7. Acceptable, or clamp the level at 6 with an `ashmere.json` `levelCap: 6`.
