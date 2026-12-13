# Map: Ashmere Fighting Fantasy Combat System

## Destination

Produce a locked **Ashmere Combat Spec** (`ashmere/docs/combat-spec.md`) and updated [GLOSSARY.md](../GLOSSARY.md), validated by a playable SugarCube 2 prototype fight on iPhone Safari (`390×844`), ready to implement across **Acts I–IV** (including retrofitting plentiful skirmishes and a Final Boss into Act I).

## Notes

- **Platform (locked)**: SugarCube 2 (v2.37.3) + multi-file Twee 3 + Tweego inside `ashmere/` (leaving the parent project untouched).
- **Combat direction (locked during charting)**:
  - **Resolution**: Classic Fighting Fantasy `2d6 + Grit` dice rolls with **Undo locked** during active combat.
  - **Health & Defeat**: Dedicated **Stamina** track (alongside **Stillness Exposure**) with **fail-forward defeat** in normal skirmishes (and optional Retry on lethal Act IV bosses).
  - **Mobile UX**: Inline bookish combat card inside the passage (`390×844` iPhone Safari, one-handed thumb-zone buttons).
  - **Cadence**: **Plentiful combat** — frequent small skirmish interjections woven into the story arc (e.g., a desk-clerk / ledger-room scuffle to establish signing the book, guards, burners, dock toughs) **plus** a **Final Boss battle at the end of each Act (Acts I–IV)**.
- **Skills to consult**: `grilling`, `domain-modeling` (and `prototype` for the prototype ticket).
- **Standing design rule**: Restrict HITL grilling to product behavior, UX, UI, and user-visible edge cases; route internal plumbing (SugarCube state shape, pure JS combat module seams) to the flattest working implementation.

## Decisions so far

- [Design core Fighting Fantasy combat rules, Stamina, actions, and fail-forward defeat](issues/01-combat-rules-and-actions.md): Classic `2d6 + Grit` Strikes (flat `2` dmg, `0` on ties), `8 + Grit` Stamina (`+2` win breather, free full refill at *The Tallow & Tin*, half-max floor on defeat), 2×2 actions (*Strike*, *Guard* via Resolve, 1-round-cooldown *Calling Edge*, single-tap *Burn Cinder-Salt*) plus *Break Off / Yield*, double-edged Stillness Exposure tells, encounter-specific Key Item edges, active-combat Undo lock, and fail-forward skirmish defeat with Act Final Boss Retry.
- [Map plentiful Act I skirmish interjections and the Act I Final Boss](issues/02-act1-skirmishes-and-boss.md): Bookish Fighting Fantasy tone with 5 Act I skirmishes (3 guaranteed core leads: Guild Beadle, Watchtower Dice-Man, Refinery Ash-Burner; 2 optional Stillness-touched: Pier-Fog Stalker, Cistern Echo-Lurker), lightweight check/Key-Item opening edges, never-blocking fail-forward outcomes, combat-free *Tallow & Tin* / *Cloister* / Calling beats, and **The Hull-Peeler** as the post-Pillar-2 Act I Final Boss with distinct *Divert / Hold / Rite* twists and Retry-or-scarred-fail-forward defeat.
- [Design inline mobile combat card UX, Sheet Stamina display, and combat audio](issues/03-combat-card-mobile-ux-and-audio.md): Compact scroll-free Variant A combat card (optional small portrait thumbnail, slim pulsing Stamina bars, single shared strip for Key Item edges/buffs/telegraphs, instant `2d6` equation + 2-line exchange, fixed-slot two-line 2×2 action grid, in-place end-of-fight outcome buttons), Stamina always in Sheet Block 2 and in the topbar pill only when bruised, `🔒 Undo` + disabled `Map` with `Saves` kept open mid-fight, and existing-cue audio reuse for the prototype with a lean dedicated combat audio set (2 loops + 3 stingers) graduated to Ticket 06.

## Open tickets

- **Frontier (unblocked, takeable now):**
  - [Build a playable 1-fight SugarCube 2 prototype in ashmere](issues/04-playable-combat-prototype.md) (`wayfinder:prototype`)
  - [Define encounter cadence and Final Boss roster for Acts II–IV](issues/05-acts-2-to-4-bosses-and-encounter-cadence.md) (`wayfinder:grilling`)
  - [Specify dedicated combat audio loops, stingers, and spotting rules](issues/06-combat-audio-cues-and-spotting.md) (`wayfinder:grilling`)

## Not yet specified

- **Pre-spec guardrail audit & final spec assembly**: Listing every guardrail/friction point (Undo lock during combat, defeat/retry flow) for user veto before assembling `ashmere/docs/combat-spec.md`.

## Out of scope

- **Tactical grid / D&D 5e combat math**: Dropped — Ashmere stays lightweight Fighting Fantasy, not tactical positioning or initiative tracking.
- **Currency, weapon/armor shops, and XP grinding**: Dropped — preserves Ashmere's Key Items & Cinder-Salt economy.
- **Random travel encounters on the Region Map**: Dropped — all fights are authored skirmish interjections or Act Final Bosses tied to the story arc.
