# Lock the descent: warning, hub closure and the scenes inside it

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act III map](../map.md)
- **Blocked by**: 
  - [Audit what Act III needs beyond the Acts I–II build](01-engine-delta-audit.md) (closed)

## Question

Decide how the Act III descent plays from the player's side:
- **Topside opening**: what's still doable before the warning, and how the lost-duel branch rejoins (Admiralty Hostile, Yards locked).
- **The warning prompt**: wording is bible-locked (*"Once you go down, there's no coming back up until it's done."*). Does it list the side quests about to be lost?
- **Inside the descent**: the order of the cloud-ray net, *The Long Drop*, the Lamplighter's lamp-house, and the writ; which are optional; whether there's any rest or healing between fights.
- **The storm-kite shortcut**: what the skipped stretch is, and how the player is told they skipped it.
- **Defeat inside the descent**: retry only, or retry plus a heal?

## Resolution (2026-12-15)

**Topside opening**: Act III opens at the Chainhead in its third stage (listing, with the Becalm creeping in at the rails). Free roam is open: hub, map, Lodge rest and any unfinished side quests. Act I–II side quests stay available topside in Act III until the warning (plumbing: they need Act III storylet entries or a `descentWarned` gate). A new **"Go down into the Undercloud"** storylet at the Undercloud starts the descent. On the lost-duel branch the Admiralty Yards show *"Way barred"* with a closed-gates line; nothing else differs.

**The warning prompt**: the locked line *"Once you go down, there's no coming back up until it's done."* If any side quests are unfinished, it also lists them by name as what you'll lose. Buttons: **Go down** / **Not yet**. Choosing Go down sets `descentWarned` and closes the hub.

**The order inside the descent** (one-way; no map, hub or shop):
1. **The upper chain**: a fight. Skipped with the storm-kite.
2. **The salvage nets**: free the cloud-ray or leave it.
3. **The ledge**: *The Long Drop*.
4. **The Lamplighter's lamp-house**: history, the Greaves hint, the writ. **One full heal**, the only rest in the descent.
5. **The writ and the unmasking.**
6. **The Flashpoint**: the Commodore's cutters, then Pillar Choice 2.
7. **The boss**: the unmasked Commodore, then Spare / Expose.
8. **The Bottleneck**: she escapes, the route closes, the party goes back up, and the hub reopens.

Ticket 06 places Act III's other fights inside this order.

***The Long Drop***: on the ledge Pell freezes in a drag-tide. **Stay with him** makes him Sworn (a short scene). **Keep moving** leaves him Trusting; nothing is lost now, but Act IV loses his free tension-lock. It can't fail, and it's offered once. Pell is always Trusting by this point.

**The storm-kite shortcut**: a prose beat (the kite finds a wind-path past the upper chain) and a one-line callout: *"Shortcut: the storm-kite's wind-path skips the upper chain."*

**Defeat in the descent**: retry restarts the fight at the HP the squad went in with. There's no free heal; the lamp-house rest sits right before the boss.
