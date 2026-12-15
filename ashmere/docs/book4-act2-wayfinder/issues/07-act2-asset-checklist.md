# Check Act II's art and music against what exists

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act II map](../map.md)
- **Blocked by**:
  - [Design Act II's locations, storylets and side quests](04-act2-locations-and-side-quests.md) (closed)
  - [Design Act II's encounters and the Deck Duel](06-act2-encounters-and-deck-duel.md) (closed)

## Question

Rob makes Book 4's art and music in Gemini. Check Act II's needs against `art-prompts/book4/`, `assets/art/book4/` and `assets/audio/book4/`, and record a checklist of gaps with target paths. No prompts unless Rob asks.

## Resolution (2026-12-15)

No prompts drafted; Rob is making Book 4's art and music in Gemini. Checked against the folders on 2026-12-15. Tick items off against the folders, since files keep landing.

### Already in `assets/art/book4/`, covering Act II
- **Districts**: `chainhead` (+ `-listing`, `-becalmed`), `gannet-reach` (+ `-becalmed`), `admiralty-yards`, `ballast-exchange`, `chain-wright-gantries`, `salvage-fleet`, `signal-loft`, `undercloud`.
- **Portraits**: `maren-crane`, `hesketh-rowe`, `brannoc-stell`, `odile-fairweather`, `silas-quell`, `agathe-linn`, `tobin-rake`, `pell-halyard`, `ione`. Wren's and Seren's portraits exist in their own Book folders.
- **Units**:
  - `storm-kite` (idle, `-attack`, `-cast`);
  - `commodore-maren-crane` (the Deck Duel; `-unmasked` is Act III's);
  - `deck-gunner` and `ballast-guard`, reused from Act I.
  - Wren's and Seren's standees exist in their own Book folders.
- **Arenas**: `long-reckoning-battle` (the Deck Duel).
- **Plates**: `act2-deck-duel`.
- **Act I's art is now complete as well**: the Act I checklists are ticked, and only Act I's music is still outstanding.

### Checklist: still needed for Act II

**Units** ([ticket 06](06-act2-encounters-and-deck-duel.md)'s roster) — wired in `book4.json`
- [x] `units/squall-spirit` (Wind-Born)
- [x] `units/vault-automaton` (Brass Rigging)
- [x] `units/chain-wright-hardliner` (Mortal / Wind-Kin, chain-axe)
- [x] `units/boarding-automaton` (Brass Rigging)

**Arenas** — wired in `book4.json`
- [x] `arenas/admiralty-yards-battle` (*Squall at the Yards*, in a Squall-Line)
- [x] `arenas/ballast-exchange-vaults-battle` (*The Lower Vaults*)
- [x] `arenas/chain-wright-gantries-battle` (*Rake's Cutters*)

**District variants** (Chain Status changes Act II can cause)
- [x] `districts/chain-wright-gantries-becalmed` (if the warning lantern is sent at Pillar Choice 2)
- [x] `districts/admiralty-yards-becalmed` (optional: the Becalm settling after the squall, for the storm-kite scene)

**Plates** (optional; the style bible lists only `act2-deck-duel` for Act II)
- [x] `plates/act2-extra-place` (the extra place set "for below" at the Halyards' perch)
- [x] `plates/act2-lantern-answers` (the drag-tide spike and a lantern answering from far below, as the Undercloud opens)

**Music — complete** (`music-prompts/book4/02-act2-batch.md`, `assets/audio/book4/`, registered in `03-audio-tracks.js` and `deploy.sh`):
- [x] `beds/bed-admiralty-yards`
- [x] `beds/bed-salvage-fleet`
- [x] `beds/bed-signal-loft`
- [x] `cues/cue-the-heirs` (Caldra's theme, first heard when the heirs speak)
- [x] `cues/cue-deck-duel` (could build on `cue-commodore-crane`)
- [x] `stingers/stinger-rakes-war` (the Flashpoint)
- [x] `stingers/stinger-lantern-answers` (the Act II ending)
- The Chainhead's occupation and seizure stages are mood shifts on `bed-chainhead`, not new files.

### No new art
- The press-ganged boy (*Pressed Hands*), the apprentice (*Father's Shift*) and the crews in *Signed in the Log*: the prose carries them.
