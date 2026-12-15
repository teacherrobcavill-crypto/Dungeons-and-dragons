# Audit the engine and data for Book 4 support

- **Label**: `wayfinder:research`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Claude (AFK)
- **Map**: [Book 4 Act I (*Your Chain, Your Fall*) — Handoff Spec](../map.md)
- **Blocked by**:
  - None (frontier)

## Question

AFK research. Gather the live facts from `ashmere/` before any design is locked, building on [Book 2's audit](../../book2-act1-wayfinder/issues/01-engine-and-data-audit.md):
1. **What Book 3 has already landed**: What does `book3.json`, the `book3-act*` passages and any engine changes already provide (level band, Mastery Ranks, families, weathers, ledger-page state fields, the "Begin at Book III" flow)? What can Book 4 reuse as-is?
2. **Levels**: What does a Lv 19–24 band (cap 14 Core Stats) touch? Confirm it fits under the engine's `MAX_LEVEL`.
3. **Families and weather**: How do **Islander / Wind-Kin** (reusing Humanoid), **Brass Rigging** and **Drag-Wrought** fit the family matrix as it stands after Books 2–3? Could Brass Rigging reuse Book 2's Brass Automaton? Are **Sky-Clear** and **Becalm** plain weather data?
4. **Fresh-start seams**: Which ledger values for Books I–III exist as state already, and which are new (Book 3 ending, Seren's tier, the Book 3 Mark, Fragment 3)?
5. **Title screen**: Where does "Begin at Book IV" hook in?

## Resolution (2026-12-15)

Read-only audit; paths relative to `ashmere/`.

1. **What Book 3 has landed (reusable as-is)**:
   - The book-pack mechanism. `book3.json` has `levelCap: 20`, renames families per book, and **re-includes every carried unit**; Book 4's pack follows the same pattern.
   - The "Begin at Book III" flow: `00-book3-start.twee` (`PrologueSetup_Book3` → `B3_Ledger` → `B3_Stamp`), plus `applyBook3Start`, `CALLING_STAT_PRESETS_BOOK3`, `getStatCap`, `createBook3FreshStartCampaign` and the `06-battle.js` book branch. Book 4 copies these and extends the ledger to three blocks.
   - Helpers: `readAshmereCompletion`, `readBook2Completion`, the Mark-name helpers (`book3MarkName`: renew → *Crown-Restorer*), `serenTrustTier`, and Fragments 1–3 as items.
   - Families `humanoid`, `beast`, `brass_automaton`; Book 3's weathers and families.
   - **Correction to the Book 2 audit**: `FAMILY_MATRIX` is no longer a closed cycle. It's the original 10-node cycle plus 6 attacker-only families, so a new family no longer means rewiring the cycle.
2. **Levels**: Lv 19–24 fits under `MAX_LEVEL = 25`; `book4.json` sets `levelCap: 24`. It touches `getStatCap` (book4 → 14), a new `CALLING_STAT_PRESETS_BOOK4`, a `BOOK4_FRESH_START_LEVEL = 19` and fresh-start campaign. **No carried unit has any move unlocking at Lv 19–24** (the highest `unlockLevel` is 11; Seren's 13). **Mastery Rank stops at VIII** (Lv 14); Book 3 left it there. No existing test breaks from a new pack.
3. **Families and weather**:
   - **Islander / Wind-Kin** = `humanoid` renamed via `familyDisplayNames`.
   - **Brass Rigging** = `brass_automaton` reused as-is (Wound-Spring passive), renamed for Book 4. Book 2 never renamed it.
   - **Drag-Wrought** is new. Flattest recipe: append to the family id/name lists, give it attacker-only strong/weak targets from the original 10 (as Hollowed Year and Unnamed Echo did), add colour/brief/validator entries, optional passive, rebuild. `wind_born` later is the same recipe.
   - **Display-name catch**: renames are per book and per family, so renaming `beast` to "Sky-Beast" also relabels the carried gilt-hare, and renaming `humanoid` relabels the Witnesses and the Surveyor. Book 3 accepted the same trade-off.
   - **Sky-Clear and Becalm** don't exist yet; both are pure `core.json` data (visual optional; falls back to clear).
4. **Fresh-start state**:
   - **Exists**: Book 1 ending, Mark and Fragment 1; Nessa's ledger tier; Book 2 ending and Wren's tier; in-run Book 2/3 ending flags; pet and Seren recruit flags. Book 2/3 Marks are derived from the ending. Fragments 2–3 are items only.
   - **New for Book 4**: `ledgerBook3Ending`, `ledgerSeren` (with a tier-score map); Pell's NPC entry and the brass gull unit; a `book4Newcomer` flag; `skylight`, a `chainStatus` map and Book 4 district order; the three Book 4 factions; the Book 4 start/campaign functions and battle branch; `book4` branches everywhere code checks `v.book === "book3"`.
   - **No Book 3 completion record exists** (Book 3's ending passage never stores the result), so the Book 4 ledger can only show defaults, never pre-fill from a finished Book 3 run on the device.
   - The Book 3 fresh start doesn't seed the songbird; Book 4's starter list must include wyrmling, gilt-hare and songbird.
5. **Title screen**: Links live in `src/03-passages/00-title-and-prologue.twee:9-14`. Add `[[Begin at Book IV|PrologueSetup_Book4]]` after "Begin at Book III", with new passages in `src/03-passages/book4-act1/00-book4-start.twee`.

### Routed to later tickets
- **Ticket 02 (player-visible)**: the Lv 19 Calling stat spread under cap 14; the default Trinket kit; the ledger shows defaults only (no Book 3 pre-fill); the ledger needs Book 3 ending titles alongside the derived Marks.
- **Ticket 03 (player-visible)**: whether Mastery Rank grows past VIII; new Lv 19–24 moves for carried units; Drag-Wrought's matchups and passive; Becalm's combat effect; the display-name trade-off.
- **Plumbing (AFK, flattest option)**: everything else listed above.
- **Outside this map**: storing a Book 3 completion record means editing Book 3's ending passage, which this map doesn't touch (Book 3 files are hands-off). Flag it to whoever builds Book 3.
