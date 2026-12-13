# Design Act I's four encounters and the Greyman boss fight

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-13)
- **Map**: [Book 2 Act I (*The Named Child*) — Handoff Spec](../map.md)
- **Blocked by**: 
  - [Design Book 2's Act I combat slice: Lv 7–8, Mastery Ranks, families, weather](03-book2-combat-slice.md) (closed)
  - [Design Act I's locations, storylets and side quests](05-act1-location-depth-and-side-quests.md) (closed)

## Question

Design:
- the Wren ambush (fails forward);
- the hunt skirmish (Human + Beast);
- the Old Harrow Harvest-Born skirmish;
- **the Greyman of Old Harrow**: phases, telegraphs, Chaff-Gale, and Retry vs. fail-forward;
- the new enemy units, and how difficulty climbs across Lv 7–8.

## Resolution (2026-12-13)

- **Wren's ambush**: she fights alone, in the Greenwood, using the terrain — Back-Path Slip is especially threatening here. A short skirmish (3–4 turns), meant to feel like being outmaneuvered, not outgunned, since the outcome doesn't gate her joining.
- **The hunt skirmish**: Hedge-Brethren scouts (Human) plus a couple of spooked woodland beasts, defending the family's escape route; locals resenting the Surveyor's hunt. Encountered on the path into the Greenwood, before Wren's own ambush. A normal, winnable skirmish — not fail-forward — at the lowest difficulty of the four.
- **The Old Harrow skirmish**: Harrow Grounds-keepers (lesser Harvest-Born), guarding the manor approach, fought immediately before the Greyman on the same visit. One gets a cut-down Reseeding (revives once, at reduced HP) — a small-scale preview of the boss's own trick.
- **The Greyman**: two phases, split by his own Reseeding passive. Phase 1 plays as a normal fight; at 0 HP he Reseeds at 1 HP and phase 2 begins with a dedicated telegraph line/animation, so it reads as a boss mechanic rather than a glitch. **Retry on loss** — a standard boss, not fail-forward (unlike Act II's explicitly-losable Trial of Two Knights).
- **Enemy roster and difficulty climb**: four new entries — **Hedge-Brethren Scout** (Human), **Woodland Cur** (Beast), **Harrow Grounds-keeper** (Harvest-Born, cut-down Reseeding), **the Greyman** (Harvest-Born, full two-phase Reseeding) — plus Wren herself (already kitted, ticket 04) for her own ambush. `rank` (the engine's existing difficulty dial) climbs 1.0 → 1.05 → 1.15 → 1.3 across hunt skirmish → Wren's ambush → Old Harrow skirmish → the Greyman, matching the scaling pattern Ashmere's own encounters already use.
