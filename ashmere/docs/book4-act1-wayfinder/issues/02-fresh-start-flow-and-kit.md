# Design the "Begin at Book IV" flow and the Lv 19 starting kit

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act I (*Your Chain, Your Fall*) — Handoff Spec](../map.md)
- **Blocked by**:
  - [Audit the engine and data for Book 4 support](01-engine-and-data-audit.md) (closed)

## Question

Decide the player-visible flow from the title screen through the **3-book Tallyman ledger page** (bible §12) to the anchor-pier: layout, the one-tap "Stamp as written" default, any no-save fallback, the Calling stat spreads at cap 14, the default Trinket kit, and the Lv 19 moves for Nessa and the three starting pets.

## Resolution (2026-12-15)

- **Title-screen entry**: `[[Begin at Book IV|PrologueSetup_Book4]]` after "Begin at Book III" in the `Title` passage. Same Calling-selection flow, then the ledger page, then the anchor-pier.
- **Ledger page**: Book 3's page (`B3_Ledger`) copied and extended to three blocks.
  - **Books I and II** pre-fill from this device if their completion records exist (`readAshmereCompletion`, `readBook2Completion`).
  - **Book III always shows the default** (`renew` + Seren Trusting): Book 3 doesn't save a completion record ([ticket 01](01-engine-and-data-audit.md)).
  - **"Stamp as written"** accepts everything in one tap; an **"Amend"** disclosure opens manual choices, then **"Stamp with my amendments"**.
  - *Friction*: a player who finished Book 3 differently has to open "Amend" and set their Book III ending by hand. Fixing this means changing Book 3, which is outside this map.
- **Calling stat spreads at Lv 19 (cap 14)** (primary 3 below cap, Resolve 1 above the other two):
  - **Ex-Warden**: Grit 11 / Insight 8 / Guile 8 / Resolve 9.
  - **Archivist**: Insight 11 / Grit 8 / Guile 8 / Resolve 9.
  - **Fixer**: Guile 11 / Grit 8 / Insight 8 / Resolve 9.
- **Starting Trinkets**: the **Tallyman's Chalk-Mark** and **Solstice Bell-Charm** (as Book 3's fresh start), plus one new free Book 4 starter, the **Warden's Sounding-Line**: a small bonus to spotting strain, hidden hazards and unsafe footing.
- **Starting party**: Lv 19 Surveyor and Nessa (active); Wren and Seren in the Margin; the wyrmling, gilt-hare and clockwork songbird.
- **Confirmation box** on the ledger page: *Lv 19 start: Surveyor, Nessa, Wren and Seren (in the Margin), Silt-Wyrmling, Gilt-Hare and Clockwork Songbird. Trinkets: Chalk-Mark, Bell-Charm and Sounding-Line.*
- **Fix to ticket 03**: Nessa's Lv 19 *Galley Tonic* duplicated her Book 2 *Measured Dose* (heal + clear a debuff). It is now a **party-wide heal-over-time lasting 3 turns** ([ticket 03](03-book4-combat-slice.md) updated).
- **Plumbing (AFK)**: `getStatCap` book4 → 14, `CALLING_STAT_PRESETS_BOOK4`, `ledgerBook3Ending` / `ledgerSeren`, the Book 4 start and campaign functions, and seeding all three pets, per ticket 01.
