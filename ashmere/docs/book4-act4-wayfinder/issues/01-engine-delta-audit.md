# Audit what Act IV needs beyond the Acts I–III build

- **Label**: `wayfinder:research`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act IV map](../map.md)
- **Blocked by**: none

## Question

List what Act IV needs that the built code doesn't have yet. Look at the **three tension-locks objective** (the engine is one-on-one and wins on KOs; is there an objective or turn-count win, or must locks become phases or banners?); **Cloud-Surge** weather and a mid-fight weather change (Drag-Tide → Cloud-Surge); the **Anchor-Wrought** as a colossal Drag-Wrought boss; the **Lv 24** cap; an **endgame node** with no hub (the Master-Anchor in Caldra); the **Reconciliation choice**, ending Marks and the **completion record** Book 5 will read (how Books 1–3 store theirs); the epilogue's pet roll-call and Margin inking; and **Fragment 4**. Mark each item reuse, small extension or new, and flag anything that affects what the player sees.

## Resolution (2026-12-15)

Act IV is mostly **reuse**. Books 2 and 3 already ended on the same kind of finale, so the tension-locks need no new mechanic.

| Need | Verdict | How |
|---|---|---|
| **Three tension-locks** | **Reuse** | The objective-finale pattern from `book2` and `book3:solstice-dais-finale`: `objectiveCount: 3` with an `objectiveLabel` (e.g. "Locks set"); the lock is the `isObjectiveTarget` unit, which comes back at full HP after each break; the Anchor-Wrought is the `invulnerable` guardian that swaps in. The HUD already shows the counter. Breaking the third wins. |
| **Pell Sworn sets one lock free** | **Reuse** | `startObjectivesBroken`, already the 6th argument of `<<battleEncounter>>` (Book 2 used it for Wren Sworn). The counter starts at 1 / 3. |
| **The Lamplighter's lanterns pin the Anchor-Wrought for a round** | **Reuse** | A second encounter id whose guardian script opens with a `PASS` the first time it acts. No engine change; the passage picks the id from `b4A3Pillar1`. |
| **Drag-Tide → Cloud-Surge mid-finale** | **Small extension** | Boss phases trigger only on the unit's own HP, and the guardian is invulnerable. Add an optional `objectivesBrokenAtLeast` trigger to `BossPhaseDef` (about 10 lines in `engine/battle.ts`), so a banner, `ensureWeather: "cloud_surge"` and the existing `master-anchor-surge-battle` backdrop crossfade fire when a lock is set. |
| **Cloud-Surge weather** | **New (data, plus a visual)** | A `core.json` weather (numbers in ticket 02), plus a preset in `stage/weather.ts`, which falls back to clear sky today. |
| **The Anchor-Wrought** | **Reuse** | A Drag-Wrought unit (Undertow) with `isBoss`, `scale` and `invulnerable` in the finale. The art exists (`units/anchor-wrought`). |
| **Abandoned cutter-automata** | **Reuse** | Brass Rigging enemies; the Boarding-Automaton or Net-Automaton can stand in. |
| **Lv 24** | **Reuse** | `levelCap: 24` is already set; `raiseLevelFloor` (built for Act III) can lift the squad if ticket 02 wants a floor. |
| **The Master-Anchor endgame with no hub** | **Reuse** | Book 3's Act IV is a fixed passage run with no hub (Approach → fights → Convergence → Finale → Reconciliation → epilogue → Leap). `$inScene` blocks the map. A `master-anchor` district entry is needed only for its banner art. |
| **The Reconciliation choice and Marks** | **Reuse** | Book 3's four `B3A4_End_*` passages set `$flags.book3Ending`, and `book3MarkName()` maps the column to its Mark. Book 4 copies this with `book4Ending` and `book4MarkName()`. |
| **Completion record for Book 5** | **Small extension** | Book 2 saves `ashmere.book2.completion` to this browser (`recordBook2Completion`). Book 3 doesn't save one, which is why Book 4's start asks through the ledger. Add `recordBook4Completion` saving the ending, Pell's tier, `commodoreFate` and Fragment 4. |
| **Fragment 4** | **Small (data)** | A new `open-account-fragment-4` item beside fragments 1–3; `gainItem` at the Tallyman. |
| **Epilogue, pet roll-call, Margin, the Leap** | **Reuse** | Prose passages, as in Book 3 (`B3A4_Season`, `_Pets`, `_Tallyman`, `_Leap`); pets are named only if their recruit flags are set. The Leap ends on the title-screen link. |

**Player-visible effects to grill:**
- The finale shows a "Locks set 0 / 3" counter; Pell Sworn makes it start at 1 / 3 (ticket 03).
- The weather switch is a mid-fight banner and a backdrop change (tickets 02, 03).
- The completion record lives only in this browser; a player on another device re-enters it through Book 5's own ledger (ticket 06).

**Plumbing, flattest option, no grilling:** the `objectivesBrokenAtLeast` trigger, the two finale encounter ids, `book4Ending` / `book4MarkName` / `recordBook4Completion`, and Fragment 4.

**Art already on disk:** `arenas/master-anchor-battle`, `arenas/master-anchor-surge-battle`, `districts/master-anchor`, `units/anchor-wrought`, `portraits/ione`, `plates/act4-caldra-dive`, `plates/act4-wardens-sounding`. No Book 4 audio exists yet.
