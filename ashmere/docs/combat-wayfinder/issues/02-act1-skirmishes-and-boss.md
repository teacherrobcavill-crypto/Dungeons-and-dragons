# Map plentiful Act I skirmish interjections and the Act I Final Boss

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved)
- **Map**: [Ashmere Fighting Fantasy Combat System](../map.md)

## Question

Decide where and how plentiful combat enters **Act I** while keeping dialogue anchored to the existing story arc:

1. **Act I skirmish interjections**: Which beats get punchy, slightly heightened skirmishes (e.g., Guild Hall desk-clerk / ledger-guard scuffle to establish signing the book, Watchtower guardroom brawl, Salt-Refinery burner tussle, Silt Docks pinchers/fog-stalker, Sunken Archive cistern creature)?
2. **Tone & pacing**: How much "gamey" interjection energy fits Ashmere's bookish grit without derailing the mystery arc, and how many total skirmishes feel right for Act I (~4–6)?
3. **Act I Final Boss (`Act1_P2_Surge`)**: Who or what is the Act I Final Boss at the sputtering Silt Docks wharf, and how do the 3 Pillar 2 choices (*Divert / Hold / Rite*) interact with the boss fight (before, during, or after)?

## Resolution

### 1. Tone & Trigger Cadence
- **Tone**: **Bookish Fighting Fantasy** — grounded in Ashmere's dry, atmospheric prose with crisp, slightly heightened pulp-adventure escalations (a beadle grabs your wrist over the ledger; a watchman kicks back his stool to test the Regency clerk).
- **Triggering**: Skirmishes in the **3 core Act I leads** are **guaranteed story beats** on every playthrough so combat stays plentiful. Passing preceding investigation/social checks (or carrying relevant Key Items) shapes NPC trust, clues, and grants a lightweight **automatic opening edge** at fight start rather than skipping combat.
- **Combat-Free Spaces**: *The Tallow & Tin* (boarding-house hub & Nessa's tea), *The Cloister of Ash* (Olenna & Pell's vigil), and the **3 Calling-specific optional beats** (*Seawall*, *Census*, *Pinchers*) stay combat-free for clean pacing.

### 2. Act I Skirmish Roster (5 Skirmishes: 3 Guaranteed + 2 Optional)
1. **The High Terrace (`Act1_Audit_Start`, guaranteed warm-up)** — **Guild Beadle / Ledger-Guard** (`Skill 1`, `Stamina 4`, human):
   - *Hook*: Snatches at the manifest folio / tries to shove you toward the certification pen when you refuse to sign blindly.
   - *Opening Edge*: Passed *Weights* (`Insight`) or *Press* (`Guile`) → beadle starts rattled (`+1` to your first roll).
2. **The Watchtower (`Act1_Watch_Start`, guaranteed)** — **Watchtower Dice-Man** (`Skill 1`, `Stamina 6`, human):
   - *Hook*: One of the two watchmen at the dice table steps up to physically bar you from Greaves's lockbox while Sergeant Brand watches.
   - *Opening Edge*: Passed *Lean* (`Grit`), *Talk* (`Guile`), or read the *Regency Writ* → Brand barks at him to keep it clean (`+1` to your first roll).
3. **The Salt-Refinery (`Act1_Refinery_Casks`, guaranteed)** — **Refinery Ash-Burner** (`Skill 2`, `Stamina 6`, human):
   - *Hook*: Corners you in the cask shed with a hot iron skimmer when you crack the Cloister wax seal.
   - *Opening Edge*: Carry **Ledger Extract** or passed *Standoff* / *Carters* → caught flat-footed (starts at `-2` Stamina, i.e., `4`).
   - *Victory Bonus*: Loot **`+1` Cinder-Salt** pinch alongside the clean outcome.
4. **The Silt Docks (`Act1_Docks_Barge`, optional storylet)** — **Pier-Fog Stalker** (`Skill 2`, `Stamina 6`, Stillness-touched):
   - *Hook*: Lunges out of the estuary mist while you haul or inspect *Patience*'s peeled hull.
   - *Opening Edge*: Passed *Haul* or *Hull* → Tamsin tosses you an iron rivet-bar (`+1` to your first roll).
5. **The Sunken Archive (`Act1_Archive_Vane`, optional storylet)** — **Cistern Echo-Lurker** (`Skill 2`, `Stamina 7`, Stillness-touched):
   - *Hook*: Surges up through the iron walkway grate when you translate or listen to the imperial glyph.
   - *Opening Edge*: Passed *Translate* or *Listen* → you know the glyph's cadence (`+1` to your first roll; Stillness aura exposed).

### 3. Skirmish Fail-Forward Rules
- **Never block core Key Items**: On `0` Stamina defeat or *Break Off / Yield* in any of the 3 core leads, the Surveyor still snatches the core Key Item (`Ledger Extract`, `Half-Burned Sluice Map` + `Deputy Note`, `Cracked Cask Seal`), paying a clear narrative/standing penalty (`-1` NPC trust, Watch/Guild alert flag, or `+1` Stillness Exposure on Stillness-touched defeats) instead of dead-ending the mystery.

### 4. Act I Final Boss (`Act1_P2_Surge` — *The Sputtering Wharf*)
- **Boss**: **The Hull-Peeler** (Estuary Dredge-Hulk — Stillness-touched, `Skill 3`, base `Stamina 12`, telegraphed `3`-dmg *Iron-Peel Swipe*). Pays off the *Patience* hull-peeling foreshadowing while keeping all six recurring faction leaders alive and politically active for Acts II–III.
- **Timing**: Triggers **immediately after** the Pillar 2 (*Divert / Hold / Rite*) choice as the interactive climax of Act I before `Act2_Start`.
- **Pillar 2 Tactical Twists**:
  - **Divert** (guarding Tamsin's reserve-salt bucket-brigade): First salt crate flares the wharf-lantern mid-surge → Hull-Peeler starts at **`10` Stamina** (instead of `12`).
  - **Hold** (rearguard as the wharf-lantern dies): Full **`12` Stamina**, and Maren shoves **`+1` Cinder-Salt** from the Guild pouch into your hand before combat starts.
  - **Rite** (shielding Sister Olenna at pier's end): Full **`12` Stamina**, and Olenna's clay lamp blunts its telegraphed heavy swipe from **`3` dmg down to `2` dmg**.
- **Foreshadowing Edge**: If the player completed `Act1_Docks_Barge` (inspected/hauled *Patience*'s peeled hull), an automatic opening callout grants **`+1` to your first roll**.
- **Defeat Flow**: Offers **Retry Fight** (full Stamina + pre-fight Cinder-Salt restored) alongside a **Fail-Forward** option (*"Fall back as the pier splinters"*): allies pull you clear, your Pillar 2 decision stands, you enter `Act2_Start` battered (`+1` Stillness Exposure, half-max Stamina), and `$flags.act1BossScarred = true` records that the Hull-Peeler escaped unbroken for an Act II callback.
