# Lock Act IV's shape: the dive, Caldra and the hub

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act IV map](../map.md)
- **Blocked by**: [01](01-engine-delta-audit.md) (closed)

## Question

Decide how Act IV opens and flows. How does the player start the dive (the cloud-ray, or the back way Pell found)? Is the Chainhead hub still open in Act IV, with rest, shops and any remaining side quests, before a final "point of no return"? Inside Caldra, is it one fixed run (two skirmishes → the extra place from below → convergence → finale), and where is the last rest? What does a player who never freed the cloud-ray see?

## Resolution (2026-12-15)

- **Topside first**: Act IV opens with a short topside stretch: an Act IV Chainhead stage, the Lodge rest and the Sheet for loadouts. There are no side quests; Act III's descent already closed them. A single **"Dive from Gannet Reach"** storylet leads to a one-tap final warning, *"This is the last way down. Once you dive, it ends below."*, with **Dive** / **Not yet**. The squad reaches Lv 24 at the dive (ticket 02).
- **The dive**: one scene in two versions. The cloud-ray (`recruitedCloudRay`) carries the squad down, or Pell leads a held-breath dive down the current he found. Neither is better mechanically; in the cloud-ray version it's shown home again on arrival.
- **Caldra is one fixed, one-way run**:
  1. Arrival (plate `act4-caldra-dive`).
  2. Approach skirmish 1: Drag-Wrought in Cloud-Surge.
  3. Approach skirmish 2: the abandoned cutter-automata in Drag-Tide.
  4. *The extra place from below*: the Caldran Halyards' table, the Raising Stone and the pet touches.
  5. Convergence at the Master-Anchor.
  6. The tension-locks finale.
  7. The Warden's Sounding.
- **The last rest**: a full heal at the Halyards' table (`restAll`, once). Outside Hard Mode HP refills after every fight anyway.
- **No way back**: after the dive the hub stays closed through the ending and epilogue. The game ends at the Leap with "Return to the title screen", as in Book 3.
- **Plumbing (AFK)**:
  - `$inScene` through the whole run.
  - A `descentWarned`-style `b4DiveCommitted` flag.
  - Retry passages reuse Act III's HP snapshot.
  - A `master-anchor` district entry only for banner art.
