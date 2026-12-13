# Design core Fighting Fantasy combat rules, Stamina, actions, and fail-forward defeat

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved)
- **Map**: [Ashmere Fighting Fantasy Combat System](../map.md)

## Question

Lock the exact player-facing rules for Ashmere's lightweight Fighting Fantasy combat:

1. **Dice & damage math**: Exact `2d6 + Grit` (or Calling bonus) vs. enemy Skill/Attack roll, tie handling, and damage per exchange.
2. **Stamina pool & recovery**: Starting/max Stamina (e.g., `8–12`), whether it refills automatically between scenes or requires resting at *The Tallow & Tin* / spending **Cinder-Salt**, and how **Stillness Exposure** interacts with combat.
3. **Round actions**: The 3–4 actions available each round (e.g., *Strike*, *Guard / Parry*, *Burn Cinder-Salt* for an empowered blow or ward, *Flee / Parley*) and how **Callings** (*Ex-Warden*, *Archivist*, *Fixer*) and **Key Items** give tactical edges.
4. **Defeat & Undo rules**: Exact behavior when Stamina hits `0` in normal skirmishes (fail-forward consequences) vs. Act Final Bosses (retry option vs. fail-forward), plus how the Undo lock behaves during an active fight.

## Resolution

### 1. Core Dice & Exchange Math
- **Standard Exchange**: Player rolls `2d6 + action stat + modifiers`; enemy rolls `2d6 + enemy Skill + modifiers`.
- **Damage**: Flat **2 Stamina** damage to the loser of the exchange; **0 damage** on a tie (clash/parry). Higher damage (`3–4`) is reserved for **Burn Cinder-Salt** or telegraphed boss heavy moves.

### 2. Stamina Pool & Recovery
- **Max Stamina**: `8 + Grit` (`9–12` across the campaign).
- **Persistence & Recovery**: Stamina persists across a district visit, recovers **`+2` Stamina** automatically after winning a skirmish (capped at max), and refills to **full** automatically whenever resting at *The Tallow & Tin* (free).
- **Post-Defeat Floor**: After hitting `0` Stamina in a fail-forward skirmish, Stamina recovers to **half max Stamina (rounded down, minimum `4`)** so the Surveyor is visibly battered without ever being soft-locked at `0`.

### 3. Round Actions (2×2 Mobile Thumb Grid + Secondary Link)
1. **Strike** (`2d6 + Grit`): Standard exchange; deals `2` dmg on win, `0` on tie, takes enemy dmg on loss.
2. **Guard** (`2d6 + Resolve`): Defensive counter-stance.
   - **Win**: Deals `1` dmg and grants **`+1` to your next roll**.
   - **Tie**: `0` dmg and grants **`+1` to your next roll**.
   - **Loss**: Reduces incoming damage by `1` (minimum `1`) and still grants **`+1` to your next roll**.
3. **Calling Edge** (**1-round cooldown** — cannot be used two rounds in a row):
   - **Ex-Warden — *Press the Line*** (`2d6 + Grit + 1`): `2` dmg on win and **staggers** the foe (`-1` to their next roll).
   - **Archivist — *Read the Tell*** (`2d6 + Insight`): `1` dmg on win and **exposes** the foe (`+2` to your next roll).
   - **Fixer — *Dirty Feint*** (`2d6 + Guile`): `2` dmg on win and **off-balances** the foe (`-1` to their damage if they win the next round).
4. **Burn Cinder-Salt** (costs `1` Cinder-Salt; disabled at `0`; single-tap, no sub-menu):
   - Rolls `2d6 + max(Grit, Resolve) + 3` vs enemy Skill.
   - **Win**: Deals **`3` dmg** (**`4` dmg** + strips Stillness aura on Stillness-touched foes).
   - **Tie or Loss**: `0` dmg taken (the salt flare forces the foe back).
- **Secondary Action (below grid) — Break Off / Yield** (skirmishes only; disabled on Act Final Bosses):
  - Exits immediately without an escape roll into the encounter's **fail-forward** outcome, keeping remaining Stamina and avoiding the defeat Stillness Exposure penalty.

### 4. Key Items & Stillness Exposure
- **Key Items & Clues**: No weapon/armor slots. Specific encounters check carried Key Items/clues and automatically trigger a one-line narrative callout at fight start granting a tangible edge (e.g., `+1` to rolls, foe starts `-2` Stamina, or disabling a boss trick).
- **Stillness Exposure**: Double-edged, never a roll penalty (no death spiral). Defeats or Stillness-touched foes can inflict `+1` Stillness Exposure; higher Exposure (`Frayed` / `Hollowed`) grants eerie combat tells (e.g., telegraphing enemy heavy moves or hidden intent).

### 5. Enemy Bands & Telegraphs
- **Skirmishes** (3–5 rounds): Enemy Skill `1–2` in Act I (scaling to `3–4` by Act IV), Stamina `4–8`.
- **Act Final Bosses** (5–8 rounds): Enemy Skill `3–5`, Stamina `10–14`, with **telegraphed heavy moves** (visible warning on the combat card before a `3`-dmg strike so **Guard** or **Burn Cinder-Salt** shines).

### 6. Defeat Flow & Undo Lock
- **Active-Combat Undo Lock**: SugarCube's Back/Undo button is locked while a fight is active (preventing mid-fight die re-rolls) and unlocks automatically once the fight resolves.
- **Skirmish Defeat (`0` Stamina)**: Always **fail-forward** (forced back, bruised, +1 Stillness Exposure or lost leverage/standing, story continues).
- **Act Final Boss Defeat (`0` Stamina)**: Offers **Retry Fight** (resets Stamina to full and restores pre-fight Cinder-Salt) alongside a fail-forward option in Acts I–III, and **Retry Fight** (or tragic branch) in Act IV.
