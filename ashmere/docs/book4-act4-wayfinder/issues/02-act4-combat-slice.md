# Design Book 4's Act IV combat slice

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act IV map](../map.md)
- **Blocked by**: [01](01-engine-delta-audit.md) (closed)

## Question

Decide Act IV's level (Act III reaches Lv 23; the cap is 24) and whether there's a last round of new moves or none. Define **Cloud-Surge** weather in one plain sentence (bible: *the cloud-sea floods up over the decks*), and say how the switch from Drag-Tide to Cloud-Surge in the finale is shown to the player.

## Resolution (2026-12-15)

- **Level**: the dive raises the whole squad to **Lv 24** (`raiseLevelFloor(24)`), with Act III's style of callout: *"Your companions have grown to Lv 24."* Lv 24 is the cap, so Act IV's fights give no further levels.
- **No new moves** in Act IV. The Lv 22 round from Act III is the last.
- **Cloud-Surge**: *the cloud-sea floods over the deck. Everyone's accuracy drops 10%, and Sky-Beasts and Wind-Born deal 15% more damage.* It has the same shape as Squall-Line (`accuracyMod: -0.1`, `familyDamageBonus: { sky_beast: 0.15, wind_born: 0.15 }`), plus a visual preset in `stage/weather.ts`.
- **The switch in the finale**: when the **second** lock is set, a banner (*"The cloud-sea floods up over the anchor!"*), a backdrop crossfade to `master-anchor-surge-battle` and a change of weather chip. Cloud-Surge then holds to the end. With Pell Sworn starting at 1 / 3, one more lock triggers it.
- **Plumbing (AFK)**: the finale's Cloud-Surge must not run out mid-fight (re-apply it with `ensureWeather` or give the phase a long duration), using ticket 01's `objectivesBrokenAtLeast` phase trigger.
