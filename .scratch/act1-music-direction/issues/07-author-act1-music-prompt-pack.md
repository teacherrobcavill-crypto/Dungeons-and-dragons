# Author the final Act I Music & Atmosphere Direction Pack (`ashmere/music-prompts/*.md`)

Type: task
Status: resolved
Blocked-by: 04-specify-district-atmosphere-beds-and-ward-shifts.md, 05-map-act1-spotting-sheet-set-pieces-and-stingers.md, 06-prototype-lyria-35-prompt-calibration.md

## Question

Using the calibrated Slot 1 / Slot 4 Lyria 3.5 prompts from `06-prototype-lyria-35-prompt-calibration.md`, the Sonic Style Bible & Leitmotif Matrix (`03`), the 8 Atmosphere Beds (`04`), and the 26-asset Spotting Map, Set-Piece Timelines, and 5 Narrative Stingers (`05`), author the 4 production-ready Markdown prompt sheets under `ashmere/music-prompts/` (mirroring `ashmere/art-prompts/`):
1. `ashmere/music-prompts/01-sonic-style-bible.md` — Canonical musical grammar, verbatim Slot 1/Slot 4 prefixes, Core Motifs, 4 Diegetic Anchors, Faction/Cast Leitmotif Matrix, and canonical audio glossary.
2. `ashmere/music-prompts/02-atmospheres.md` — Copy-paste `lyria-3.5` prompts, optional `gemini-api music` CLI snippets, and verified `districts/*.webp` image-to-music hooks for all 8 Atmosphere Beds + Ward-State shift rules.
3. `ashmere/music-prompts/03-themes-and-cues.md` — Copy-paste `lyria-3.5` prompts, CLI snippets, and verified portrait/plate image-to-music hooks for all 7 Loopable Score Cues and 6 Set-Pieces (including exact `[m:ss - m:ss]` timelines).
4. `ashmere/music-prompts/04-stingers-and-spotting.md` — Copy-paste `lyria-3-clip-preview` prompts for all 5 Narrative Stingers + the complete 54-passage Act I Spotting Sheet and 6 canonical silence/duck pivots.

## Answer

Authored and verified all 4 production-ready Markdown prompt sheets under `ashmere/music-prompts/` (mirroring `ashmere/art-prompts/`), incorporating the calibrated beatless Slot 1 / Slot 1b / Slot 4 Lyria 3.5 prompt grammar from Ticket 06:

1. [`ashmere/music-prompts/01-sonic-style-bible.md`](../../../ashmere/music-prompts/01-sonic-style-bible.md) — Calibrated musical grammar, verbatim Slot 1 / Slot 1b / Slot 4 blocks, empirical calibration guardrails, 3 Core Thematic Motifs (*Ashmere*, *The Stillness*, *Greaves*), 4 Canonical Diegetic Anchors, full Faction/Cast Leitmotif Matrix, `gemini-api music` & Python SDK image-to-music + `ffmpeg` loop/trim/LUFS workflow, Canonical Audio Glossary, and 26-asset checklist.
2. [`ashmere/music-prompts/02-atmospheres.md`](../../../ashmere/music-prompts/02-atmospheres.md) — Copy-paste `lyria-3.5` WAV prompts, CLI commands, and verified `districts/*.webp` optional image-to-music hooks for all 8 loopable Atmosphere Beds (`bed-lantern-square` through `bed-ward-fog-surge`), plus `Lit` → `Rationed` → `Dark` ward-shift engine rules.
3. [`ashmere/music-prompts/03-themes-and-cues.md`](../../../ashmere/music-prompts/03-themes-and-cues.md) — Copy-paste `lyria-3.5` WAV prompts, CLI commands, and verified portrait/plate image-to-music hooks for all 7 Loopable Score Cues and 6 Set-Pieces (including exact `[m:ss - m:ss]` timelines for `Title/Prologue`, `P2` `Divert`/`Hold`/`Rite`, and `Act2_Start`, plus looping `P2 Surge`).
4. [`ashmere/music-prompts/04-stingers-and-spotting.md`](../../../ashmere/music-prompts/04-stingers-and-spotting.md) — Copy-paste `lyria-3-clip-preview` front-loaded decay prompts and CLI commands for all 5 Narrative Stingers, quick-reference table of the 6 Canonical Silence & Duck Pivots, and the complete passage-by-passage spotting sheet verified 1:1 against all **55 playable Act I passages** across the 7 `.twee` files *(correcting Ticket 05's off-by-one label on `40-optional-storylets.twee`, which has 19 passages)*.

### Automated Verification Passed
- **26/26 prompts** start with the exact verbatim Slot 1 prefix and end with either the exact verbatim Strictly Instrumental Guard or Choral-Wash Override.
- **0 banned calibration triggers** (`electronica`, `polyphonic`, `modular`, `BPM`, `kick`, `snare`, `808`, `ticking beat`, `wordless unison vocalise`) in any prompt block.
- **17/17 referenced artwork `.webp` hooks** verified present on disk under `ashmere/assets/art/`.
- **55/55 playable Act I passages** verified 1:1 against `ashmere/src/03-passages/`.
