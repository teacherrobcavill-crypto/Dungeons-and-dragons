# Draft Act I's asset and audio prompt pack

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act I (*Your Chain, Your Fall*) — Handoff Spec](../map.md)
- **Blocked by**:
  - [Design Act I's locations, storylets and side quests](05-act1-location-depth-and-side-quests.md) (closed)
  - [Design Act I's encounters and the *Merrow Lark* boss fight](07-act1-encounters-and-merrow-lark.md) (closed)

## Question

Draft the art and music prompts Act I needs (Rob makes them in Gemini): standees and portraits (Pell, the brass gull, the Commodore, Act I enemies), plates (the anchor-pier, the Chainhead, Gannet Reach, the *Merrow Lark*), and music (the Becalm, the Chainhead, the boss). Decide what reuses existing assets.

## Resolution (2026-12-15)

**No prompts drafted here.** Rob is producing Book 4's art and music in Gemini, from his own style bible at [art-prompts/book4/01-style-bible.md](../../../art-prompts/book4/01-style-bible.md) (`book4` slug for art, and for audio too). This ticket records what Act I needs against what exists, as checked on 2026-12-15. Files were landing during the check, so tick items off against the folders rather than this list.

### Already in `assets/art/book4/`
- **Districts**: `chainhead` (+ `-listing`, `-becalmed`), `gannet-reach` (+ `-becalmed`), `ballast-exchange`, `chain-wright-gantries`, `admiralty-yards`, `salvage-fleet`, `undercloud`.
- **Portraits**: `pell-halyard`, `maren-crane`, `agathe-linn`, `odile-fairweather`, `silas-quell`, `hesketh-rowe`, `brannoc-stell`.
- **Arenas**: `gannet-reach-battle`, `merrow-lark-battle`.
- **Plates**: `title-book4`.
- **Carried-over units** already have art in their own Book folders: Surveyor, Nessa, wyrmling (`ashmere`), gilt-hare (`wyrmtithe`), clockwork songbird (`thornwinter`).

### Checklist: still needed for Act I

> **Art status 2026-12-15 (later)**: every Act I art item below now exists in `assets/art/book4/`, the Chainhead pier arena and the drag-tide plate included. **Music is still all outstanding.**

**On the style bible's list, now in the folders**
- [x] `units/pell-halyard.webp`, `-attack.webp`, `-cast.webp` (via `art-raw/book4/` → `prep-sprites.mjs --book book4 --size 1024`)
- [x] `units/brass-gull.webp`, `-attack.webp`, `-cast.webp`
- [x] `units/merrow-lark-hulk.webp` (boss standee)
- [x] `plates/act1-becalm-arrival.webp`
- [x] `plates/act1-lit-lantern.webp`
- [x] `plates/act1-salvage-fleet.webp`

**Needed by Act I ([ticket 07](07-act1-encounters-and-merrow-lark.md)'s roster) — now in the folders**
- [x] `units/chain-crawler.webp` (Brass Rigging)
- [x] `units/ballast-guard.webp` (Mortal / Wind-Kin)
- [x] `units/dock-brawler.webp` (Mortal / Wind-Kin)
- [x] `units/deck-gunner.webp` (Mortal / Wind-Kin)
- [x] `units/cargo-automaton.webp` (Brass Rigging; one image for both the Cargo-Loader and the Seized Cargo-Automaton)
- [x] `units/drag-wrought-hauler.webp` (Drag-Wrought)
- [x] `units/merrow-lark-hulk-phase2.webp` (the hulk swarmed with Drag-Wrought chains; the bible's `-phase2` convention)
- [x] `arenas/chainhead-pier-battle.webp` for the dockside brawl
- [x] `plates/act1-drag-tide.webp` for the Flashpoint

**Music — complete** (`music-prompts/book4/01-act1-batch.md`, `assets/audio/book4/`, registered in `03-audio-tracks.js` and `deploy.sh`)
- [x] `setpieces/setpiece-book4-title`
- [x] `beds/bed-becalm`
- [x] `beds/bed-chainhead` (the post-Flashpoint blame stage is a mood shift on this file, not a second file, as Book 2 did)
- [x] `beds/bed-gannet-reach`
- [x] `beds/bed-ballast-exchange`
- [x] `beds/bed-chain-wright-gantries`
- [x] `cues/cue-pell-halyard`
- [x] `cues/cue-commodore-crane` (a variation on the existing `wyrmtithe/cues/cue-grey-knight` Bailiff motif, so the link is audible before the unmasking)
- [x] `cues/cue-merrow-lark`
- [x] `stingers/stinger-drag-tide`
- [x] `stingers/stinger-drag-wrought-reveal`

### No art
- The Gannet Reach widow (*Last One Off*) and the captain who blames the Warden on arrival: the prose carries them, following Book 2's Ashby-parents precedent.
