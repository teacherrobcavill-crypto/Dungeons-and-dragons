# Lock Act I's pacing, carry-over reactivity and Flashpoint trigger

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act I (*Your Chain, Your Fall*) — Handoff Spec](../map.md)
- **Blocked by**:
  - [Design Act I's locations, storylets and side quests](05-act1-location-depth-and-side-quests.md) (closed)

## Question

Lock the full Act I beat sheet (free-roam windows, tight sequences, the Act II title card), and give each ledger value a concrete Act I payoff: the three earlier endings and Marks, Nessa's tier, Wren's and Seren's tiers (felt without them speaking before Act II), and the carried-over pets. Also: how the Commodore's arrival at the Bottleneck sets up her hub pressure scenes.

## Resolution (2026-12-15)

### Act I beat sheet (structure only, no prose)
1. **Arrival** (cutscene): Out of the Becalm onto the anchor-pier. A captain blames the Surveyor on sight; Nessa's Trust-tiered line follows (plus newcomer lines).
2. **Scripted run to Gannet Reach** (no free roam yet): the screaming chain, the first Warden's call, the lantern, and Pell joins at Wary.
3. **Free roam opens**: the 3 Core Leads and 2 side quests, any order ([ticket 05](05-act1-location-depth-and-side-quests.md)).
4. Once all 3 Core Leads are done, the **Flashpoint becomes available** (lead pip + "Next step" note). Free roam continues until the player triggers it.
5. **Flashpoint fires**: the drag-tide at Gannet Reach, then **Pillar Choice 1**. The hub switches to its public-blame text.
6. Free roam continues until the player boards the stranded ***Merrow Lark*** from the Chainhead pier.
7. **Boss** → immediately → **Pillar Choice 2** (the cargo) → immediately → **Bottleneck** (the salvage fleet). No hub return in between.
8. **Title card**: *"Act II: Two Seals"* (full-bleed text, no art dependency). The hub reconfigures: the Salvage Fleet spoke appears and the Admiralty Yards unlock.

### Payoffs from Books I–III (flavour only, no mechanical effect)
- **Nessa's tier** → her arrival tone (bible §8).
- **Book I ending** → shades the persuasion lines in *Last One Off* (the widow refusing to leave her sliding house rhymes with how Ashmere ended).
- **Book II Mark** → one aside in *Short Weight* (Fairweather has heard of the Surveyor's tithe reputation).
- **Book III Mark** → Pell's wind-kin true-sight reads it on the Surveyor's Cover when he joins.
- **Book III ending** → shades the Commodore's Bottleneck line. She was the Uninvited Auditor in Thornwinter, so she teases what the Surveyor did there without giving herself away (e.g. *"I hear you're good with crowns."*). It pays off at the Act III unmasking.

### Wren and Seren in Act I
Silent until their Act II step-outs. At the **first rest at the Warden's Lodge**, one wordless Margin impression each, shaded by tier:
- **Sworn**: something of theirs turns up in the Lodge (Wren: a poacher's snare-knot on the bunk; Seren: a faint bell-chime in the stove-pipe).
- **Trusting**: only their name, glowing in the Companion Log.

### Carried-over pets in Act I
One adaptive line each, at a fixed beat:
- **Wyrmling**: at arrival, straining toward the open sky.
- **Clockwork songbird**: at the screaming chain, harmonising with the chain-song.
- **Gilt-hare**: at Gannet Reach, scrabbling on the sliding deck.

### Plumbing (AFK, flattest option)
Core Lead completion, Flashpoint fired and both Pillar picks are plain entries in the existing `flags` bag. Payoff lines read straight off the ledger state ticket 02 creates (`ledgerBook3Ending`, `ledgerSeren`, etc., per [ticket 01](01-engine-and-data-audit.md)).
