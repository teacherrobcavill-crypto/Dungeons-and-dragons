# Design Act II location depth, side-quest structure, and off-Calling stat rewards

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved — HITL)
- **Map**: [Ashmere Act II (*The Rationing*) & Combat v2](../map.md)

## Question

Make Act II's districts feel deeper and more rewarding to explore than Act I:

1. **Location Depth**: How do Act II's districts (`lantern-square`, `watchtower`, `sunken-archive`, `salt-refinery`, `silt-docks`, `cloister-of-ash`, `high-terrace`) gain richer texture — e.g., multi-step local side quests, curfew/rationing world-state layers, or interactive district corners beyond a single storylet?
2. **Side-Quest Roster & Structure**: How many dedicated Act II side quests should we budget (beyond the 3 core leads), how are they surfaced on the Map/district without needing a bloated quest log, and which ones retire when Act II turns to Act III?
3. **Off-Calling Stat Boosts**: How do side quests award **+1 Core Stat** in stats outside a player's initial Calling strengths (e.g., letting an *Archivist* earn `Grit` or a *Warden* earn `Insight`/`Guile`) while respecting the 1–5 stat scale and keeping Callings distinct?
4. **Battle Enhancement Rewards**: Which side quests award battle items/enhancements (from [Design Combat v2 swappable ability loadouts and battle-usable side-quest enhancements](03-combat-v2-loadouts-and-battle-items.md)), and how are they balanced so skipping side quests never soft-locks the Act II boss?

---

## Resolution (Locked via HITL Grilling)

### 1. District Depth Model
- **Reactive Hub State + 2-Step Cross-District Side Quests**: Every Act II district hub gets updated curfew/rationing hub prose reacting to Ward Lantern status (`Lit` / `Rationed` / `Dark`) and Act II progression, paired with **2-step cross-district Side Quests** that start in one district and resolve in another so districts feel interconnected.
- **No Filler Buttons**: Keep mobile hub screens crisp — no generic "look around" ambient corner buttons; every hub link is a meaningful story beat, side-quest step, or travel/rest action.

### 2. Act II Side-Quest Roster, Surfacing & Retirement
- **Budget**: **4 dedicated 2-step Side Quests** across all 7 districts, plus **2 compact 1-beat utility scenes** (**Nessa's Lantern Square check-in** from Ticket 02, and **Sister Olenna's Cloister Sanctuary** to shed 1 Stillness tier for 1 Cinder-Salt or Congregation favor).
- **Surfacing**: Uses the existing **SVG Map pip + 1-line rumor note** (distinguishing `Core Lead` vs. `Side Quest` badge) and adds a **1-line *"Next step"* note** in the Sheet drawer's Active Leads section when mid-quest (zero separate quest-log screen).
- **Retirement**: All 4 Act II Side Quests and utility beats retire cleanly when Act II turns to Act III, with an explicit **point-of-no-return warning** before `P5` (*The Fuel Truth*), matching Act I's breakwater-bell discipline.

### 3. Concrete 4-Quest Roster, Off-Calling Stat Boosts & Field Trinkets
Each dedicated Side Quest awards a fixed **`+1` Core Stat** (covering all 4 stats on the `1–5` scale so any Calling can raise off-Calling weak spots from `1 → 2` while retaining Calling-exclusive lenses and `4–5` primary identity) **and** **1 unique passive Field Trinket** (balanced as tactical build-shapers so **Normal Mode *The Bunker Governor* is cleanly beatable with 0 trinkets**, while **Hard Mode** rewards earning and pairing them):

| Side Quest | Districts (Step 1 → Step 2) | Core Stat | Field Trinket (Unique Passive) | Bonus / Recruit Hook |
|---|---|---|---|---|
| **The Condemned Hulls** | `silt-docks` → `watchtower` | **`+1 Grit`** | **Breakwater Rivet** — *Once per battle, endure a lethal hit at 1 HP.* | Recruits **Pier-Mastiff** (`Beast`) during the salvage run; ties into Tamsin Rook's breakout barges. |
| **The Drowned Census** | `sunken-archive` → `salt-refinery` | **`+1 Insight`** | **Archive Reading-Lens** — *+20% damage against targets with any active debuff or DoT.* | Traces Julian Vane's cistern glyph into Refinery imperial records (uncovering Corvin Hale's lost sister). |
| **The Quiet Ledger** | `high-terrace` → `lantern-square` | **`+1 Guile`** | **Tarnished Tally-Pin** — *+2 Speed on Round 1 and on any round this unit swaps in.* | Follows Maren Voss's cracked conscience over pauper tithes to alter a rigged ration-tally under curfew. |
| **The Dark-Ward Vigil** | `cloister-of-ash` → dynamic `Dark`/`Rationed` spoke (`P2`) | **`+1 Resolve`** | **Cloister Ash-Beads** — *+25% healing dealt & received; Field Draught also clears 1 debuff.* | Recruits **Tallow-Moth** (`Elemental`); showcases Cinder-Salt warding vs. Stillness Exposure with Sister Olenna. |

### 4. Stat-Cap Overflow Edge Case
- **Already-at-5 Fallback**: If a player completes a Side Quest whose themed Core Stat is already at `5` (e.g., an *Archivist* or *Fixer* who stacked their primary stat in Prologue + Act I), the overflow cleanly awards **`+1 Cinder-Salt`** with a clear callout instead of spilling into an unrelated stat.

### 5. Implementation Plumbing (Flattest Path — Deferred to Engineering Spec)
- Represent each 2-step Side Quest as two linked entries in `STORYLETS` (`kind: "side"`, `act: 2`, with Step 2 gated on Step 1's completion flag in `$leadsDone`) so `getAvailableStorylets()` and the existing SVG Map pips handle surfacing with minimal new code.
- Added **Side Quest** term to `ashmere/docs/GLOSSARY.md` inline.
