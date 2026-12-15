# Design the three tension-locks finale

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act IV map](../map.md)
- **Blocked by**: [01](01-engine-delta-audit.md) (closed)

## Question

Decide how **setting three tension-locks while holding off the Anchor-Wrought** plays in a one-on-one battle: what the player does to set a lock, how they see progress, what a lost fight costs (bible: standard retry), and how the two carry-overs land: **Pell Sworn sets one lock for free**; **the Lamplighter's lanterns pin the Anchor-Wrought for one round** if the writ was left with them.

## Resolution (2026-12-15)

- **Setting a lock**: each **Tension-Lock** is a target with its own HP bar, a great iron winch-clamp the squad drives home. At zero it's set (*"Lock set!"*) and the next lock swings into place. It uses the objective finale from Books 2–3: `objectiveCount: 3`, `objectiveLabel: "Locks set"`, with the lock as the `isObjectiveTarget`. Ione's and Linn's crews haul in the prose and banners.
- **The Anchor-Wrought**: invulnerable; it swaps in every other round and slams, with an Undertow root on hit (2 rounds in Drag-Tide). Its biggest blow is always telegraphed a round ahead, so the player can Deflect or swap. After each lock is set it rears back, a free turn for the player.
- **Progress**: the counter reads **"Locks set 1 / 3"**; each lock set gets a banner naming who's hauling (*"Ione's heirs haul — lock one holds!"*). If Pell is Sworn, the battle log opens with *"Pell drives the first lock home before you've drawn breath — Locks set: 1 / 3"* (`startObjectivesBroken: 1`). The Cloud-Surge switch comes at the second lock (ticket 02).
- **Losing**: a standard retry **restarts the fight from scratch**, as in Books 2–3, with Pell's free lock and the lantern pin applied again.
- **The lantern pin** (writ left with the Lamplighter): the battle log opens by saying the lanterns are ready; the first time the Anchor-Wrought swaps in, a banner shows lantern-light pinning it and it loses that turn. Without it there are no lanterns in the scene and no penalty.
- **Plumbing (AFK)**:
  - Two finale encounter ids, with and without the pin (the pinned one's guardian script opens with a `PASS`).
  - A Book 4 branch for the opening log line in `bridge/session.ts`, which today names only Seren or Pip.
  - The banner-per-lock and "rears back" beats ride on ticket 01's `objectivesBrokenAtLeast` phase trigger, or on the existing `OBJECTIVE_PROGRESS` event.
