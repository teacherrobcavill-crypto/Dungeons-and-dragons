# Design the "Begin at Book V" flow and Lv 25 starting kit

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: antigravity
- **Map**: [Book 5 Act I (*The Weighing of Ashmere*) — Handoff Spec](../map.md)
- **Blocked by**:
  - [Audit the engine and Books 1–3 art pipeline for Book 5 support](01-engine-and-art-pipeline-audit.md)

## Question

Decide the player-facing **"Begin at Book V"** entry flow and starting kit:
- Title-screen hook and single-page **4-book Tallyman ledger** UX (with one-click **"Stamp as written"** default and editable toggles for Books I–IV endings, Witness Trust tiers, Bailiff **Spare / Expose**, and `[Book 4 Mark]` placeholder);
- Calling stat spreads at Lv 25 (preset to 14, cap 17) and default Field Trinket loadout (including any new Book 5 Act I starting Trinket);
- Starting **True-Ink**, Fragments 1–4, all 4 Reconciliation Marks, and 4 signature pets (**wyrmling**, **gilt-hare**, **clockwork songbird**, **brass gull**);
- Newcomer-only orientation lines from Nessa at arrival and from Wren, Seren, and Pell on their first speaking beats.

## Resolution (2026-12-15)

1. **Title hook & 4-Book Tallyman Ledger UX**:
   - Title screen adds `Begin at Book V` directly beneath `Begin at Book III`, entering `PrologueSetup_Book5` (Name + Calling) → `B5_Ledger` (single-page 4-book summary callout + collapsible `<details>` **"Amend any Book's entry"** drawer + one-click **"Stamp as written"** and **"Stamp with my amendments"**) → `B5_Stamp`.
   - Default **"Stamp as written"** values: Book I `renew` + Nessa **Warm**; Book II `renew` + Wren **Trusting**; Book III `renew` + Seren **Trusting**; Book IV `renew` + Pell **Trusting** + Bailiff **Spare** + Pell stance **Sky**.
   - Editable toggles inside the Amend drawer:
     - Books I–III endings (named) and Book IV ending (`Renew` / `Break` / `Seat` / `Merge`, with `[Book 4 Mark]` placeholder until Book 4 ticket 13 closes);
     - All 3 Trust tiers for every Witness: Nessa (`Warm` / `Guarded` / `Strained`) and Wren, Seren, Pell (`Sworn` / `Trusting` / `Wary`);
     - Bailiff outcome (`Spare` / `Expose`) and Pell's Book 4 stance (`Sky` / `Ground`).
2. **Lv 25 Calling Stat Spreads (cap 17)**:
   - Continues the `+3` per book progression (`Primary 14, Resolve 12, other two 11`):
     - **Ex-Warden**: Grit 14, Resolve 12, Insight 11, Guile 11
     - **Archivist**: Insight 14, Resolve 12, Grit 11, Guile 11
     - **Fixer**: Guile 14, Resolve 12, Grit 11, Insight 11
3. **Starting Field Trinkets (2 unlocked at start)**:
   - **Tallyman's Chalk-Mark** (`+10% dmg vs debuffed/DoT`) — universal saga trinket.
   - **Collector's Ink-Seal** (`+15% dmg vs Assessor-Clerk & Ledger-Construct`) — net-new Book 5 Act I starting Field Trinket.
   - `Tithe-Scale Coin` and `Poacher's Twine` remain available in the pool as Act I optional/side-quest unlocks rather than cluttering Team Select at start.
4. **Starting True-Ink, Inventory, Roster & Active Squad**:
   - **True-Ink**: `1` vial at stamp.
   - **Inventory & Sheet**: Open Account **Fragments 1–4** and all **4 Reconciliation Marks** (Book IV displayed with `[Book 4 Mark]` placeholder) at stamp; **Fragment 5** added during the Crossing beat right after stamping; **Collector's Foreclosure Writ** (Cover item) added on arrival at Ashmere's pier.
   - **Roster**: All 4 Witnesses (**Nessa Kestrel**, **Wren Ashby**, **Seren of the Frost-Bell**, **Pell Halyard**) and all 4 signature pets (**Silt-Wyrmling**, **Gilt-Hare**, **Clockwork Songbird**, **Brass Gull**) unlocked at **Lv 25** from the start.
   - **Default active 3-unit squad**: **Surveyor + Nessa Kestrel + Silt-Wyrmling** (Ashmere homecoming trio; all others freely swappable in Team Select).
5. **Newcomer-Only Orientation Lines (Guardrail 4 aligned)**:
   - Auto-detected with zero extra UI toggle (`book5Newcomer = true` when no local Book 1–3 completion is found).
   - **Nessa**: guaranteed orientation line at Act I arrival.
   - **Wren**: guaranteed orientation line at her Act I Margin step-out.
   - **Seren & Pell**: one-time newcomer orientation flags fired on whichever speaking beat comes first (active-squad/post-battle bark in Act I, or their guaranteed Act III Margin step-outs).
