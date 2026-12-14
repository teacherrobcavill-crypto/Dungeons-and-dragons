# Map: Book 2 Act IV (*The Living Hoard*) — Handoff Spec

- **Label**: `wayfinder:map`
- **Status**: Closed (2026-12-13)

## Destination

A build-ready **Book 2 Act IV Handoff Spec** at `ashmere/docs/book2/act4-handoff-spec.md`, in three parts matching Acts I–III:
1. **Engineering milestones**: `levelCap: 14` (Mastery Rank VII–VIII), invulnerable/staggerable Grey Knight + targetable Collection-Line objective-win plumbing, Act IV state fields (Reconciliation ending, Reconciliation Mark, Open Account Fragment 2, Margin roll-call), and Act IV unit/encounter/arena data.
2. **A narrative blueprint for Opus**, prose-free: linear descent beat sheet, True Dragon's Bones full-rest camp, Living Hoard objective fight, Grey Knight withdrawal, 4 Reconciliation endings (`renew` / `break` / `seat` / `merge`), Season-Passes epilogue, Wren's handover, pet roll-call, Tallyman stamp + Fragment 2, and Book 3 placeholder Leap hook.
3. **An asset and audio prompt pack**: 4 new art pieces (2 battle/scene backdrops, 2 standees) and 4 new Lyria audio tracks.

## Notes

- **Canon**: The [Book 2 Story Bible](../book2/book2-bible.md) (§13 Act IV, §14 Reconciliation choices, §15 Epilogue and Leap) and tickets [12](../book2-wayfinder/issues/12-act4-beat-outline.md)–[14](../book2-wayfinder/issues/14-epilogue-and-leap.md) are locked. Not re-litigated here.
- **Writer**: Opus writes all finished prose; everything produced here stays prose-free.
- **Deployment**: Static GitHub Pages, zero auth, zero tokens, zero accounts (inherited from Acts I–III).

## Locked Decisions

- **Objective fight (3 Collection-Lines)**: Targetable Collection-Line units on the opposing field alongside the invulnerable (staggerable) Grey Knight and rising Hollowed Years under **Wyrm's Breath**. Breaking the 3rd Collection-Line triggers immediate victory (zero portrait-HUD bloat; never need to defeat the Grey Knight). If Wren is **Sworn**, Pip steps away and breaks 1 line for free at battle start (`1/3` already broken). Defeat is a standard **Retry** (via Team Select).
- **Level cap & Mastery**: Raise `book2.json`'s `levelCap` from `12` to `14` (Mastery Rank VII at Lv 13, `rank: 1.7`; Mastery Rank VIII at Lv 14, `rank: 1.8`). No new move unlocks — Act III's Lv 11 kits shine in the finale.
- **Descent recovery**: Full-rest camp beat at **the True Dragon's Bones** (between Skirmish 1 and Skirmish 2) that refills HP, allows squad/loadout/trinket swaps, and gives a final check-in with Wren and Nessa before the Hoard.
- **Save import scope**: Keep Book 1 → Book 2 Ashmere-epilogue save import **out of scope** for Act IV (defer to a small standalone pass).
- **Pre-spec guardrail audit**: 8 guardrails audited on 2026-12-13, zero vetoes. [act4-handoff-spec.md](../book2/act4-handoff-spec.md) and [01-asset-pack-draft.md](issues/01-asset-pack-draft.md) assembled. **This closes the Book 2 Act IV wayfinder.**

## Out of scope

- **Ashmere-epilogue → Book 2 save import** (deferred to a standalone pass).
- **Book 3 world details** (Book 3 Leap hook remains a placeholder slot for the Book 3 wayfinder).
- **Finished prose** (handed to Opus).
