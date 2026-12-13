# Design inline mobile combat card UX, Sheet Stamina display, and combat audio

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved)
- **Map**: [Ashmere Fighting Fantasy Combat System](../map.md)

## Question

Lock the mobile-first (`390×844` iPhone Safari) presentation and audio feedback for combat:

1. **Inline combat card layout**: How enemy name/portrait, player & enemy Stamina bars, `2d6` dice result readout, 2-line exchange log, and thumb-zone action buttons sit inside the Variant A dark bookish reader.
2. **HUD & Sheet integration**: Where Stamina appears in `HudTop` (topbar summary pill and/or Sheet Block 2 beside Cinder-Salt) and how the locked `Undo` button signals that rewind is disabled mid-fight.
3. **Combat audio**: Whether skirmishes and Act Final Bosses reuse existing tension cues (`setpiece-p2-surge`, stingers) or warrant new dedicated battle loops and hit/parry stingers.

## Resolution

### 1. Inline Mobile Combat Card (`390×844` Variant A Dark Bookish Reader)
- **Compact Header & Optional Portrait**: Top header row shows enemy name + concise tag (e.g. *Skirmish · Skill 2* or *Act I Boss · Skill 3*) and a small thumbnail portrait **only** when the foe has art (omitted cleanly for generic skirmish foes so the entire fight fits on screen without mid-round scrolling).
- **Stamina Bars**: Slim player vs. foe Stamina bars with explicit numeric readouts (`8 / 10`), pulsing briefly (~250ms crimson/amber highlight) when damaged.
- **Shared Callout & Status Strip**: A single compact banner strip between the Stamina bars and exchange log surfaces only the highest-priority active context:
  - Round-1 **Key Item edge** callouts (amber).
  - Active combat modifiers (`+1 next roll`, `Staggered`, `Exposed`, `Off-Balance`) as subtle inline pills.
  - **Boss heavy-move** and **Stillness Exposure** (`Frayed`/`Hollowed`) telegraphs (crimson/fog alert).
- **Instant Dice & Exchange Readout**: Tapping an action resolves immediately in place (no artificial dice-tumble delay) with a crisp `2d6` equation line (e.g. `You [4+3] + 2 = 9 vs Beadle [5+1] + 1 = 7 · Hit (-2)`) above a 1–2 line bookish exchange description.
- **2×2 Thumb Grid & Fixed Slots**: Two-line compact buttons — bold action name on line 1 (`Strike`, `Guard`, Calling Edge name, `Burn Salt`), muted mechanical/status sub-label on line 2 (`2d6+Grit`, `2d6+Res · +1 next`, `Ready` / `Cooldown`, `2 left` / `No Salt`). Unavailable buttons dim/disable **in-place** in their fixed slot so thumb positions never shift. Secondary *Break Off / Yield* link sits cleanly below the grid (skirmishes only).
- **End-of-Fight Transition**: When either Stamina hits `0` or the player yields, the combat card remains visible showing the final `2d6` roll and exchange line, replacing the 2×2 action grid **in-place** with the outcome button(s) (`Continue`, or Boss `Retry Fight` + `Bear the Scar`).

### 2. Topbar, Sheet, and Bottom HUD Integration
- **Sheet Block 2 (*Capabilities & Cinder-Salt*)**: Always displays `Stamina` (`10 / 10` with slim bar/readout) alongside `Cinder-Salt Vials`.
- **Topbar Sheet Pill (`HudTop`)**: Remains concise (`Salt 2 · Clear`) at full Stamina to protect `390px` horizontal space; surfaces a compact bruised indicator (`Stam 6/10`) in the pill **only when Stamina is below max**.
- **Bottom HUD (`HudBottom`) During Active Combat**:
  - `Undo` is disabled with a lock cue (`🔒 Undo`, aria-label *"Locked during combat"*).
  - `◎ Map` is disabled mid-fight (preventing mid-brawl map warps outside *Break Off / Yield*).
  - `★ Saves` remains enabled so players can save/quit mid-boss.
  - `Undo` and `Map` unlock automatically once the player leaves the resolved fight.

### 3. Combat Audio Strategy
- **Prototype / Initial Rollout (Reuse)**: Skirmishes keep the active district bed (or crossfade to `bed-ward-fog-surge` for Stillness-touched foes), Act Final Bosses crossfade to `setpiece-p2-surge`, and key beats reuse `stinger-dread-reveal` / `stinger-stillness-exposure`, returning cleanly to the district bed on fight end while respecting the topbar mute toggle and Sheet volume slider.
- **Dedicated Combat Audio Set (Graduated to Ticket 06)**: Generate a lean dedicated suite via `music-prompts/generate_audio.py`: **2 battle loops** (1 gritty skirmish loop + 1 Act Boss loop) and **3 subtle bookish stingers** (strike/clash, cinder-salt flare, victory/defeat).
