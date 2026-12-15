# Design Act II's encounters and the Deck Duel

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act II map](../map.md)
- **Blocked by**:
  - [Design Book 4's Act II combat slice](02-act2-combat-slice.md) (closed)
  - [Design the storm-kite's combat kit](03-storm-kite-kit.md) (closed)
  - [Design Act II's locations, storylets and side quests](04-act2-locations-and-side-quests.md) (closed)

## Question

Decide Act II's fight list and the **Deck Duel** aboard the *Long Reckoning*: the Commodore and her boarding-automata in a Squall-Line, **losable and failing forward**. What winning and losing look like on screen, and how the loss consequences (hostile Admiralty Yards, one district a tier lower) are shown to the player.

## Resolution (2026-12-15)

Act II has four fights. The first three are retry on loss; the Deck Duel is Book 4's one losable, fail-forward fight.

1. ***Squall at the Yards*** (first visit to the Admiralty Yards, during the summons, **Squall-Line**):
   - **Squall-spirits** (Wind-Born) tear at the Admiralty rigging, and the Warden helps Rowe's crews. This introduces Wind-Born and Squall-Line before the Duel.
   - Afterwards the squall dies, the Becalm settles over the Yards, and the storm-kite is left dying in the rigging. That sets up its shelter-or-let-go storylet ([ticket 03](03-storm-kite-kit.md)).
2. ***The Lower Vaults*** (the audit, at the Ballast Exchange, **Sky-Clear**): Quell's **vault-automata** (Brass Rigging) and **ballast-guards** (reusing Act I's unit) try to stop the Warden carrying off the ledgers.
3. ***Rake's Cutters*** (the Flashpoint, at the Gantries, **Sky-Clear**):
   - Rake's **hardline chain-crews** (Mortal / Wind-Kin, with chain-axes) and **squall-spirits** loosed where they've cut the drag-lines.
   - Pillar Choice 2 comes after the fight. "Stop Rake yourself" is a story choice, not a second fight.
4. **The Deck Duel** (the *Long Reckoning*, **Squall-Line**):
   - **Phase 1**: the Commodore in Admiralty duelling rig (rapier, pistol, boarding-line), with two **boarding-automata** (Brass Rigging) and Act I's **deck-gunners** as crew.
   - **The break**: at half HP she draws her Admiralty letters, and a second wave of boarding-automata swings over from a cutter. This is a boss phase with a TELEGRAPH beat.
   - **She never falls.** At about a quarter HP she yields with a smile and lowers her blade, and the fight ends as a win.
   - **Guardrail**: no grey-lead or Bailiff powers in Act II; those wait for the Act III unmasking. She fights like an excellent naval officer and nothing stranger.
   - **Losing**: a normal HP fight with **Retry hidden for this fight only**, plus neutral loss text (`noRetry` encounter flag, [ticket 01](01-engine-delta-audit.md) §1).
     - The loss text names the cost: the Admiralty turns Hostile and the Ballast Exchange becomes Becalmed ([ticket 05](05-act2-pacing-and-reactivity.md)).
     - Either way the scene carries on into the drag-tide spike.
     - *Friction*: a loss sticks.
   - **Boarding warning**: one confirmation before boarding: "This duel can't be retried. Win or lose, the story goes on." It offers *Board her* / *Not yet*; *Not yet* returns to the hub.
     - *Friction*: one extra tap before the Duel.

**Enemy roster and difficulty**
- New: **Squall-Spirit** (Wind-Born), **Vault-Automaton** (Brass Rigging), **Chain-Wright Hardliner** (Mortal / Wind-Kin), **Boarding-Automaton** (Brass Rigging), and the **Commodore Maren Crane** boss.
- Reused from Act I: **Ballast-Guard** and **Deck-Gunner**.
- `rank` climbs **1.3 → 1.35 → 1.4 → 1.5**.
- Numbers are deferred to balance.
