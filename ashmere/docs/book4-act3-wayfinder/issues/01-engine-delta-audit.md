# Audit what Act III needs beyond the Acts I–II build

- **Label**: `wayfinder:research`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act III map](../map.md)
- **Blocked by**: none

## Question

Find out, AFK, what the **built** engine, data and passages (Acts I–II, now live in code) already support for Act III, and what's missing:
- **Fixed-sequence descent**: can the hub be closed for a run of scenes (no map, no Lodge rest) and reopened at the Bottleneck? Does a mid-descent defeat need a different retry path when there's no hub to retreat to?
- **Mid-fight reinforcements**: the engine caps an encounter at 3 enemies and can't spawn mid-fight. Act I's *Merrow Lark* reveal and Act II's boarding wave were staged as banners. Is that still enough for the unmasked Commodore, or is a reinforcement mechanic worth building?
- **Drag-Tide weather** and the **Sky-Beast** family (the cloud-ray): what the existing weather and family slots need.
- **"Beaten, never killed"**: Act II's `yieldsBattle` phase already ends a fight early as a win. Can the unmasked Commodore reuse it?
- **Spare / Expose**: the expose route runs through the brass gull if it was taken, or else by hand topside. This is a flag read, with nothing new needed.
- **Every topside district drops a tier** at the Bottleneck: is a single domain helper enough, with a floor at Becalmed?
- **The descent warning** that ends unfinished side quests: is act-scoping the storylets enough, or do the Act I–II side quests need an explicit `descentWarned` gate? (The flag already exists.)
- **The storm-kite shortcut**: one fewer descent fight with the kite.

## Resolution (2026-12-15)

Checked against the built code (`battlefield/src/engine/`, `assets/data/`, `src/00-config/`, `src/03-passages/book4-act*`). Most of Act III needs no new mechanics.

**Already supported; reuse as-is:**
- **Closing the hub for the descent**: the region map already refuses travel while `$inScene` is true (`02-region-map.js`). Descent passages simply keep `$inScene = true`, leave out `<<mapTrigger>>` and hub links, and the Bottleneck clears it. No new code.
- **"Beaten, never killed"**: Act II's `yieldsBattle` boss phase ends a fight as a win at an HP threshold. The unmasked Commodore reuses it with standard retry (just leave out `noRetry`).
- **Defeat with no hub to retreat to**: the Book 4 defeat passages already offer only "go again". A heal on retry is one `setup.battle.restAll` call in the defeat passage if ticket 04 wants it.
- **Spare / Expose**: flags only. The brass-gull route reads the existing `recruitedBrassGull` flag.
- **The storm-kite shortcut**: read `recruitedStormKite` and skip one descent encounter passage.
- **The descent warning**: the `descentWarned` flag already exists. Side quests are act-scoped storylets, so Act I–II side quests vanish once `$act` becomes 3. Ticket 04 only decides whether the warning lists them.
- **Drag-Tide weather**: a plain `core.json` weather entry, as Squall-Line and Becalm were.
- **Sky-Beast family**: the same four-file pattern used for Drag-Wrought and Wind-Born (`types.ts` canonical list and name, `families.ts` matchups, colour and passive label, `validate-data.mjs`, HUD brief).

**Small helpers to add (plumbing, flattest option):**
- **Every topside district drops a tier, floor Becalmed**: one domain helper `applyB4Act3Bottleneck(v)` (Singing → Listing → Becalmed), plus setting Gannet Reach to Becalmed and closing the Undercloud.
- **The Act III hub stage**: the Chainhead needs a third text stage (listing, with the Becalm at the rails) keyed to `$act >= 3`.
- **Grey-lead seal-strikes**: new abilities and statuses in `core.json`. The kind of effect is decided in ticket 02.

**The one real limit:**
- **Mid-fight reinforcements**: an encounter holds at most 3 enemies (enforced by `validate-data.mjs`), and nothing spawns mid-fight. The *Merrow Lark* reveal and the Deck Duel's boarding wave were staged with phase banners, sprite swaps and weather changes. **Recommendation: stay with that staging for the unmasked Commodore.** A reinforcement mechanic would touch the engine core, the HUD, the swap rules and the AI. Ticket 06 should design within 3 enemies.

**Gaps from the Acts I–II build that Act III inherits:**
- **Weather visuals**: Sky-Clear, Becalm and Squall-Line have no entry in `stage/weather.ts` `EXTRA_WEATHER_VISUALS`, so they fall back to clear-sky visuals. The rules work, but the Becalm and Squall-Line *look* clear. Drag-Tide would hit the same gap. **Fixed 2026-12-15**: presets added for `sky_clear`, `becalm`, `squall_line` and `drag_tide` (ready for when Drag-Tide's rules land).
- **No Book 4 music**: no Book 4 passage has a music cue yet (lint warns 92 times), so whatever was last playing carries on.
- **Stand-in art**: the squall-spirit, hardliner, vault-automaton and boarding-automaton use stand-in sprites, and the Yards, Exchange and Gantries fights use district art as backdrops.
