# Design the "Begin at Book II" flow and the Lv 7 starting kit

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-13)
- **Map**: [Book 2 Act I (*The Named Child*) — Handoff Spec](../map.md)
- **Blocked by**: 
  - [Audit the engine and data for Book 2 support](01-engine-and-data-audit.md) (closed)

## Question

Settle the player-visible details of the fresh start:
- the title-screen entry;
- the Tallyman's ledger page UI on mobile;
- the preset Lv 7 stat spread for each Calling;
- the contents of the default Trinket kit;
- Nessa and the wyrmling at Lv 7: their loadouts and any Mastery Ranks.

## Resolution (2026-12-13)

- **Title-screen entry**: `[[Begin at Book II|PrologueSetup_Book2]]`, same position in the `Title` passage's `.choices` div as Ashmere's `Begin the Survey`. Leads into the same Calling-selection flow as Book 1, then the ledger page.
- **Ledger page (mobile)**: a single-column card — Ashmere's ending and Nessa's Trust tier each shown pre-selected to the detected value, a one-tap "Stamp as written" button, and a "Choose differently" disclosure that expands into manual radio groups. No completed save → same page, skips straight to the manual radio groups with `renew` + Warm pre-selected.
- **Calling stat spreads at Lv 7**: primary stat 5, the other three Core Stats at 3 each. Ex-Warden: grit 5 / insight 3 / guile 3 / resolve 3. Archivist: insight 5 / grit 3 / guile 3 / resolve 3. Fixer: guile 5 / grit 3 / insight 3 / resolve 3.
- **Default Trinket kit**: one new Book 2 trinket, the **Tallyman's Chalk-Mark** — a passive bonus to detecting rigged/false information (same effect family as ticket 05's Tithe-Scale Coin, but the free starting version).
- **Nessa's and the wyrmling's Lv 7 moves** (per ticket 03's one-new-move-at-7 policy, on top of their existing Ashmere kits, which both max at unlockLevel 5): **Nessa — "Measured Dose"** (upgraded heal that also clears one negative status). **Wyrmling — "Dragon's Sign"** (a rallying roar, squad-wide Power buff for a turn). Both get the same Mastery Rank I/II treatment as every other unit (ticket 03) — nothing unit-specific there.
