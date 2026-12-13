# Design Act I's locations, storylets and side quests

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-13)
- **Map**: [Book 2 Act I (*The Named Child*) — Handoff Spec](../map.md)
- **Blocked by**: 
  - None (frontier)

## Question

Decide:
- how Wyrmsfoot looks and reacts in its "festival turning sour" state;
- which spokes open in Act I;
- the Core Leads that trigger the Flashpoint;
- the side quests, each with its stat reward and unique Field Trinket;
- where storylets surface (map pips and "Next step" notes).

## Resolution (2026-12-13)

- **Wyrmsfoot's souring**: Two-stage hub text. Bright festival-day flavour from Arrival through the early beats, then the hub's ambient text and chatter sour visibly right after the Flashpoint (the stocks) fires — the souring is keyed to that scene being public, not to which Pillar Choice the player made.
- **Which spokes open in Act I**: All six spokes show as nodes on the region map throughout Act I (Ashmere's existing convention always shows every node). **Greenwood**, **Tithe-Stone Shrine**, and **Old Harrow Manor** are travelable. **Gaunt's Keep** is locked with *"The Knight has no cause to let you in — not yet."* **Tourney Ground** and **Granary-Mill** show the engine's generic lock line, *"Way barred."*
- **Core Leads that trigger the Flashpoint**: A hard gate, not a menu. Three Core Leads — Wren's ambush, the brass falcon (mend or return), and the Shrine's anomaly scene — each visited once, in any order (tagged with the existing `choice-tag is-bottleneck` styling). Once all three are done, the hub's "Next step" rumor text points at the Flashpoint, which fires on the next hub visit.
- **Side quests**: Two, both optional, both non-combat (Act I's 4-encounter budget is fully spent on the main thread), both free-standing (no ordering constraint against the main-thread beats at their spoke):
  - **Shrine — *The Keeper's Doubt***: Ambry privately asks the Surveyor to check a tithe-roll entry, unrelated to the anomaly. Reward: +1 Insight, **Tithe-Scale Coin** Field Trinket (bonus to detecting rigged/false info — foreshadows the Act II ledger's second column).
  - **Greenwood — *Old Debts***: A Hedge-Brethren smallholder needs a snared pig recovered before the hunt finds it and blames the family. Reward: +1 Guile, **Poacher's Twine** Field Trinket (bonus to evasion/stealth checks — mirrors Wren's skillset before she joins).
- **Storylet surfacing**: Settled by Ashmere's existing conventions, no new UI needed — the amber map-node "lead pip," the `rumor` field surfaced as hub flavour text and the map inspector's "Next step: …" line, and the `choice-tag is-bottleneck` badge for Core Leads. Book 2 supplies new pip triggers and rumor strings only.
