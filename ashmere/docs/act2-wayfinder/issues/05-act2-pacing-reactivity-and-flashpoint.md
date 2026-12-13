# Lock Act II pacing, Act I carryover reactivity, and mid-Act flashpoint (Opus beat sheet)

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved — HITL)
- **Blocked by**:
  - [Audit Act I live state flags, carryover hooks, and Combat v1 engine schema](01-act1-state-and-combat-v1-audit.md)
  - [Design the Act II human companion (identity, story role, and squad fit)](02-human-companion-design.md)
  - [Design Act II location depth, side-quest structure, and off-Calling stat rewards](04-act2-location-depth-and-side-quest-economy.md)
- **Map**: [Ashmere Act II (*The Rationing*) & Combat v2](../map.md)

## Question

Turn Act II (*The Rationing*) into a tighter, higher-tempo, Opus-ready beat sheet:

1. **Act I Carryover Matrix**: Map every concrete Act I outcome (`P1`, `P2`, `hullPeeler` win/loss, faction standings, Stillness tier) to visible Act II opening differences (Ward Lantern states, curfew patrols, NPC attitudes, and the branching `peeler-spawn` vs. Silt-Breaker skirmish).
2. **Mid-Act Flashpoint**: Design Act II's mid-Act escalation peak (e.g., curfew raid or Garrick's early sabotage strike) — what triggers it, what stakes/choices it forces, and how it raises tension before the Refinery climax.
3. **Opus Beat Sheet & Pillar Flow (`P3`–`P5`)**: Sequence the 3 core leads, the human companion's arc, the Act II side quests, the 4 combat hooks, and Pillar Choices `P3` (Pauper Tithe List), `P4` (Garrick's Sabotage), and `P5` (The Fuel Truth) — including guaranteed core-clue fallbacks and the Act II → III transition.


---

## Resolution (Locked via HITL Grilling)

### 1. Act I Carryover Reactivity Matrix (5 High-Visibility Payoffs)

| Act I State | Concrete Act II Visible Effect (Opus Hook) |
|---|---|
| **`$pillars.P1`** (*Greaves's Deputy Note*) | `"maren"`: Maren Voss softens High Terrace resistance and unlocks an easier quiet-compromise path on `P3`. `"tamsin"`: Tamsin Rook & Garrick Fenner grant early leverage on `act2_lead_sabotage_plot`. `"sealed"`: Keeps `"deputy-note"` in `$items` as Regency Audit leverage to shut down `P3` cleanly (even after a fail-forward loss in `terrace-cellars`). |
| **`$pillars.P2`** (*Sputtering Wharf*) | Sets Act II starting Ward Lantern states (`"divert"` → `silt-docks: Lit`, `high-terrace: Rationed`; `"hold"` → `silt-docks: Dark`; `"rite"` → `silt-docks: Rationed` with fog-bleed), shapes opening curfew mood, and dynamically places *The Dark-Ward Vigil* Step 2 in whichever outer spoke is `Dark` or `Rationed`. |
| **`$flags.hullPeeler`** (`"won"` / `"lost"`) | Branches the Silt Docks skirmish inside `act2_lead_sabotage_plot`: `"lost"` triggers **`ashmere:peeler-spawn`** bursting from the flooded slipway; `"won"` triggers the alternate **Guild / Silt-Breaker bunker ambush** over Garrick's stolen stash. |
| **`$npcs["nessa-kestrel"].trust`** (`> 0` vs. `<= 0`) | `> 0`: Nessa reveals Greaves's hidden hearthstone notebook early at Lantern Square right after the opening curfew beat. `<= 0`: She holds it back until the Surveyor completes **1 other Act II Core Lead**, proving they aren't a Guild rubber-stamp (guaranteed fallback before the 2-lead flashpoint / bottleneck). |
| **`$factions` & `$stillness`** | Surface as targeted 1–2 line NPC attitude shifts and uncanny Stillness sensory/dialogue tells during the 3 Core Leads, `P3`–`P5`, and hub greetings (no redundant full-passage forks). |

---

### 2. Act II Opening Tempo & Free-Roam Spine

1. **Opening Sequence (`:: Act2_Start` → Curfew Catalyst → Free-Roam)**:
   - `:: Act2_Start` displays the Act II title plate (`plates/act-2-the-rationing.webp`), `$pillars.P2`-reactive opening beat, and `<<backupNudge>>`, then leads directly into the **Curfew Catalyst** outside *The Tallow & Tin*.
   - Guild wardens shake down Nessa's shelter boarders; **Nessa Kestrel** leaves a kitchen-hand on the hearth, grabs her apotheca satchel & iron hearth-bar, joins `campaign.compendium` (`ashmere:nessa-kestrel`), and **`ashmere:curfew-patrol`** (`lantern-square`) fires immediately (letting the player try Nessa + Combat v2 loadouts right away; fail-forward on defeat with bruised town mood / Guild suspicion).
   - After combat wrap, Act II free-roam opens on **Lantern Square** (fixing the Act I `$act === 1` hub-gating gotcha).
2. **Free-Order Core Leads (3) + Optional Content (4 Side Quests + 2 Utility Beats)**:
   - Players may tackle the **3 Core Leads** in any order alongside the **4 two-step Side Quests** (from Ticket 04), **Nessa's Lantern Square check-in**, and **Sister Olenna's Cloister Sanctuary**:
     1. **`act2_lead_tithe_ledger`** (`salt-refinery`): Audit/infiltrate the inner distillation floor; confirm cinder-salt is distilled from harvested human memories (first imperial dead, now Ashmere's dying and indebted).
     2. **`act2_lead_greaves_notebook`** (`lantern-square` → `sunken-archive`): Recover Greaves's Ciphered Field Notebook from Nessa (early if trust `> 0`, guaranteed after 1 other Core Lead if `<= 0`) and decode it via Julian Vane or `Insight`/`Archivist` — revealing Greaves took the **Master Seal** into the Sealed Sluice.
     3. **`act2_lead_sabotage_plot`** (`silt-docks` → `watchtower`): Track Garrick Fenner's stolen valve-key and sabotage plan on the Docks; weaves in **Encounter 2** (`ashmere:peeler-spawn` if `hullPeeler === "lost"`, else alternate Silt-Breaker / Guild bunker ambush).

---

### 3. Mid-Act Flashpoint — `P3` (*The Pauper Tithe Raid*)

- **Trigger**: Fires automatically upon returning to **Lantern Square** after completing **any 2 of the 3 Core Leads**.
- **Set-Piece**: Curfew bells toll across Ashmere as Corvin Hale's burner-wardens sweep the lower wards and haul indebted locals up to **The High Terrace** tithe-cellars.
- **Combat Hook (`ashmere:terrace-cellars`, `high-terrace`)**:
  - **Win**: You corner Hale's burner-wardens cleanly and choose freely among all three `P3` verdicts.
  - **Lose (fail-forward)**: Driven back out of the cellars (`+1 Stillness` or bruised standing). Shutting the list down cleanly now costs **1 Cinder-Salt** (or requires your sealed `$pillars.P1 === "sealed"` Deputy Note), while brokering a reduced quota or smuggling remain open.
- **Pillar Choice `P3` Verdicts**:
  1. **Shut down the tithe list with Regency authority** (Guild `-1`, Silt-Breakers `+1`, Nessa warms).
  2. **Broker Hale's reduced quota** (easier if `$pillars.P1 === "maren"`; Guild `+1`, Nessa strains).
  3. **Smuggle the listed families to Olenna / Tamsin** (Congregation/Silt-Breakers `+1`, Guild `-1`, Nessa warms).
- **Back-Half World Escalation**: Resolving `P3` visibly shifts Lantern Square's hub prose to tightened mid-Act curfew tension and nudges **one remaining `Lit` outer spoke to `Rationed`** so the player feels the squeeze ahead of the Refinery climax.

---

### 4. Salt-Refinery Climax (`P4` → Boss → `P5`) & Act II → III Handoff

- **Point-of-No-Return Warning**: Once all **3 Core Leads** and **`P3`** are complete, entering the **Salt-Refinery Climax** displays an explicit Point-of-No-Return warning (retiring any unfinished Act II Side Quests and utility beats upon entry).
- **Continuous Climax Chain (`P4` → *The Bunker Governor* → `P5`)**:
  1. **Pillar Choice `P4` (*Garrick's Sabotage*)** — shapes the Refinery hall and boss setup:
     - **Surgical valve-shutoff (talk Garrick down)**: Clean pressure venting (`Tamsin +1`, `Garrick +1`, `Nessa +1`); Garrick stays free for Act III. Hale activates *The Bunker Governor* to block you from the inner tithe-vats.
     - **Turn Garrick over to Watchtower enforcers**: Garrick detained for Act III (`Guild +1`, `Silt-Breakers -2`); Hale still deploys *The Bunker Governor* to seal the inner audit floor against your Regency writ.
     - **Let Garrick blow the main furnace**: Ruptured casing (`Silt-Breakers +1`, `Guild -2`, `Nessa -1`, `salt-refinery` → `Dark`); *The Bunker Governor* lurches out of the wreckage already wreathed in *Furnace Ash* (environmental/phase hook for Ticket 06).
  2. **Act II Boss — *The Bunker Governor* (`ashmere:bunker-governor-boss`, `salt-refinery`)**: Multi-phase boss encounter (exact kit, phases, and Retry/fail-forward details locked in [Ticket 06](06-act2-encounters-recruits-and-bunker-governor.md)).
  3. **Pillar Choice `P5` (*The Fuel Truth*)** — decides the fate of the memory-harvesting proof and advances `$act = 3`:
     - **Publish across Lantern Square**: Silt-Breakers `+2`, Guild `-2`, Nessa `+1`, `high-terrace` barricades (`Rationed`).
     - **Suppress under martial rationing**: Guild `+2`, Silt-Breakers `-2`, Nessa `-1`, curfew martial lockdown.
     - **Hand to the Quiet Congregation**: Congregation `+2`, Guild `-1`, Nessa `+1`, Cloister fog-rites spread (`+1 Stillness` town tension).
- **Act II → III Handoff Seam (`:: Act3_Start`)**:
  - Transitions to `:: Act3_Start` showing the Great Lantern cracking under the `$pillars.P5` aftermath, updated Ward Lantern states, Greaves's Regent signal-beacon revealing the Sealed Sluice (guaranteed Act III fallback), an iOS `<<backupNudge>>`, and a clean end-of-vertical-slice handoff screen ("Act III coming next").

### 5. Domain Glossary Update
- Added **Mid-Act Flashpoint** to `ashmere/docs/GLOSSARY.md` inline.
