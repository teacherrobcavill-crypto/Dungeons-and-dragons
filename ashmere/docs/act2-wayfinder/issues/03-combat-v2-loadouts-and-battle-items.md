# Design Combat v2 swappable ability loadouts and battle-usable side-quest enhancements

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved — HITL)
- **Map**: [Ashmere Act II (*The Rationing*) & Combat v2](../map.md)

## Question

Define the two player-facing mechanical upgrades for **Combat v2** while keeping the portrait iPhone 4-button HUD clean:

1. **Swappable Ability Loadouts**:
   - How many total abilities does each companion have in their pool (e.g., 4–6 moves across Levels 1–6), and at which levels do new moves unlock so Act II (Lv 3 → Lv 4) feels immediately rewarding?
   - Where does the player swap a companion's active 3 moves (e.g., directly inside the pre-battle Team Select overlay, inside the Sheet drawer, or both)?
2. **Battle-Usable Side-Quest Enhancements**:
   - What form do side-quest battle rewards take: **consumable battle items** (e.g., one-use salt-flasks/ward-charms), **equippable passive trinkets/gear** (1 slot per companion, swapped outside combat), or a mix of both?
   - If usable *during* battle, how are they triggered on iPhone without cluttering the 4-button dock (e.g., via a compact item tray, replacing/upgrading Field Draught, or pre-battle equip)?
   - How do enhancements interact with **Normal vs. Hard Mode** and **Retry Battle** (e.g., consumables refunded on Retry)?

---

## Resolution (Locked via HITL Grilling)

### 1. Swappable Ability Loadouts
- **Pool Size & Unlock Pace (Lv 1–6)**: **5-move pool** per companion — **3 starter moves at Lv 1**, move **#4 unlocked at Lv 3** (immediate Act II payoff for Act I companions), and move **#5 unlocked at Lv 5** (Act III cap).
- **Swap Surfaces & Persistence**: Players can swap a companion's 3 active moves in **both** the pre-battle **Team Select** overlay (compact expand/toggle on each companion card while viewing the enemy matchup) **and** the **Sheet** drawer between battles. Loadout choices persist across fights in `$campaign`.
- **Slot Freedom (No Lock)**: Free pick of **any 3 unlocked moves** from the companion's pool — no Slot 1 basic-attack lock. Pools naturally include a 0-CD default in Slot 1, and players who deliberately equip 3 cooldown moves can still Swap or Pass.
- **Unlock Callouts & Late-Recruit Defaults**:
  - Reaching **Lv 3** or **Lv 5** on the post-battle Victory overlay explicitly calls out **"New Move Unlocked: [Move Name]"** with a 1-line summary, without overwriting the player's currently equipped 3 moves.
  - Late recruits joining at **Lv 3+** (via `median - 1` scaling, e.g., Nessa Kestrel, *Tallow-Moth*, *Pier-Mastiff*) arrive with their default 3 moves equipped and move #4 already unlocked on the bench.

### 2. Side-Quest Battle Enhancements — Field Trinkets
- **Form Factor**: **Equippable passive Field Trinkets** (**1 slot per companion**, swapped outside combat in Team Select or the Sheet drawer). No active consumables and **zero changes to the portrait iPhone battle dock** (3 abilities + Swap + Field Draught stay untouched).
- **Uniqueness & 1-Tap Reassignment**: Each Field Trinket earned from a side quest is a **unique single copy**. Equipping a trinket already worn by another companion moves it over in 1 tap with a brief *"Moved from [Unit]"* notice (no separate un-equip step).
- **In-Battle Visibility & Feedback**: Equipped trinkets appear inside the existing **inspect (`?`) / unit detail view** (no new stage widget), and any triggered passive fires a standard **floating callout + Tactical Log entry** (e.g., *"Brine-Salt Locket — Braced!"*).

### 3. Retry Battle & Hard Mode
- **Retry Opens Team Select**: Tapping **Retry Battle** after a defeat routes back through **Team Select** first so the player can adjust their squad, active abilities, and Field Trinkets before trying again.
- **Hard Mode**: Allows all swappable ability loadouts and Field Trinkets freely as the intended tactical answer to tougher encounters.

### 4. Implementation Plumbing (Flattest Path — Deferred to Engineering Spec)
- Extend `UnitDef` in `ashmere.json` with optional `abilityPool: [{ id, unlockLevel }]` and add a `trinkets` table; extend `CampaignState` with `unlockedTrinkets: string[]` and per-unit `loadout?: [string, string, string]` + `trinketId?: string | null`.
- Keep `BattleAction` unchanged; evaluate trinket passive hooks inside `engine/battle.ts` (battle start, damage calc, Field Draught heal, etc.).
- Updated `ashmere/docs/GLOSSARY.md` inline (`Ability Loadout` updated to 5-move pool; `Field Trinket` added).
