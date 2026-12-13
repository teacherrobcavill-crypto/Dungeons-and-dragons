# Draft Act I's asset and audio prompt pack

- **Label**: `wayfinder:research`
- **Status**: Closed (Resolved 2026-12-13)
- **Map**: [Book 2 Act I (*The Named Child*) — Handoff Spec](../map.md)
- **Blocked by**: 
  - [Design Wren's and the brass falcon's combat kits](04-wren-and-brass-falcon-kits.md) (closed)
  - [Design Act I's four encounters and the Greyman boss fight](07-act1-encounters-and-greyman.md) (closed)

## Question

AFK. Write ready-to-paste standee and portrait prompts for every new Act I unit and cast member, matched to `prep-sprites.mjs` and the [Book 2 style bible](../../../art-prompts/book2/01-style-bible.md). Map Act I's music onto the [Book 2 sonic bible](../../../music-prompts/book2/01-sonic-style-bible.md), and check which first-batch assets already exist.

## Resolution (2026-12-13)

Full prompt pack drafted at [08-asset-pack-draft.md](08-asset-pack-draft.md): 6 new ready-to-paste prompts (Gaunt and Ambry portraits; Greyman, Hedge-Brethren Scout, Harrow Grounds-keeper, Woodland Cur standees), confirmation of what already exists (Wren/falcon/Grey Knight art, all carried-over Ashmere art, the 4 first-batch audio tracks), and a music/stinger need map for Act I (7 new tracks: `bed-wyrmsfoot`, `bed-greenwood`, `bed-tithe-stone-shrine`, `bed-old-harrow`, `cue-greyman`, `stinger-greyman-reseed`, `stinger-flashpoint-stocks`).

Open questions resolved:
- **Woodland Cur**: reuse Ashmere's existing `pier-mastiff` asset — a low-rank mob doesn't need new art.
- **The Ashby parents**: no art, following Pip Ashby's precedent — unnamed, one non-violent scene, the prose carries them.
- **Gaunt/Ambry leitmotifs**: stay deferred to the sonic bible's "factions and barons" placeholder — out of this ticket's scope.
- **Hub souring and the fields-choice transition**: one audio file each, not two. The hub's souring is a mood-shift (detune/low-pass) on `bed-wyrmsfoot`, matching the sonic bible's existing description of "Greying." The fields-choice screen continues `bed-old-harrow`/`cue-greyman` straight through — no seam for a new stinger, since it's one tight sequence with no hub return (ticket 06).

**Flagged for ticket 09's audit**: the art/audio folders use slug `wyrmtithe`; ticket 01 resolved the game-data `bookId` as `book2`. Two different IDs for two different purposes — needs a human sanity check before `assets/data/book2.json` is created, but nothing here depends on them matching.
