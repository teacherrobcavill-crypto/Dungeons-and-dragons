# Gemini handoff: Book 2 Act II art and music

- **For**: Gemini (Nano Banana for art, Lyria for music).
- **Status**: Ready (2026-12-13). Act II's passages and combat are committed on `book2-act1-wayfinder/map`. Every asset below is already referenced by the game and degrades gracefully until it exists.
- **Done means**: every file in the checklist exists, the wiring in §3 is done, and `(cd ashmere && ./build.sh)` passes with no `MISSING_ART_ASSET` or `MISSING_AUDIO_ASSET` warnings for Act II.

Work in the repo root. Don't edit any `.twee` passage, and don't draw Pip Ashby anywhere: he deliberately has no art.

---

## 1. Art (10 pieces)

Prompts, references and sizes: [`ashmere/art-prompts/book2/04-act2-pack.md`](../../../art-prompts/book2/04-act2-pack.md). Paste each prompt whole.

| # | Piece | Save to |
|---|---|---|
| 1 | Baroness Aveline Thorne | `ashmere/assets/art/wyrmtithe/portraits/aveline-thorne.webp` |
| 2 | Lector Cassian Dray | `ashmere/assets/art/wyrmtithe/portraits/cassian-dray.webp` |
| 3 | Old Moll Tanner | `ashmere/assets/art/wyrmtithe/portraits/old-moll-tanner.webp` |
| 4 | Ned Corrigan | `ashmere/assets/art/wyrmtithe/portraits/ned-corrigan.webp` |
| 5 | Baronial Man-at-Arms (standee) | `ashmere/art-raw/wyrmtithe/baronial-man-at-arms.png` |
| 6 | Lists Automaton (standee) | `ashmere/art-raw/wyrmtithe/lists-automaton.png` |
| 7 | Gaunt's Keep banner | `ashmere/assets/art/wyrmtithe/districts/gaunts-keep.webp` |
| 8 | The Tourney Ground banner | `ashmere/assets/art/wyrmtithe/districts/tourney-ground.webp` |
| 9 | The Granary-Mill banner | `ashmere/assets/art/wyrmtithe/districts/granary-mill.webp` |
| 10 | Pip's Hideout banner | `ashmere/assets/art/wyrmtithe/districts/pips-hideout.webp` |

Then turn the two standee PNGs into transparent sprites:

```bash
cd ashmere && node battlefield/scripts/prep-sprites.mjs --book wyrmtithe --slug baronial-man-at-arms,lists-automaton
```

This writes `ashmere/assets/art/wyrmtithe/units/baronial-man-at-arms.webp` and `lists-automaton.webp`. The unit data already points at those paths.

**Check before keeping a piece**: no legible text or lettering; gold leaf only on harvest and hoard-magic (none at all on Pip's Hideout); banners keep the landmark in the middle band; the Tourney Ground and Granary-Mill banners keep the lower middle open, because they're also battle backdrops.

## 2. Music (7 tracks)

Prompts: [`ashmere/music-prompts/book2/04-act2-batch.md`](../../../music-prompts/book2/04-act2-batch.md), already registered in `generate_audio.py` as tracks #12–18. Generate them with the existing script (it reads `GEMINI_API_KEY` from the environment or `.env.local`):

```bash
python3 ashmere/music-prompts/generate_audio.py --only bed-gaunts-keep bed-tourney-ground bed-granary-mill bed-pips-hideout cue-trial-of-two-knights stinger-second-column stinger-flashpoint-second-naming
```

The track registry (`ashmere/src/00-config/03-audio-tracks.js`) already lists all seven, so there's nothing to regenerate. Nothing plays them until the wiring in §3.

Audition them in `ashmere/assets/audio/audition.html`. Regenerate any track that has a beat, percussion, vocals, or an audible start/end in a loop.

## 3. Wiring once the files exist

These are small data edits; do them in the same change as the assets.

### 3a. Battle backdrops (`ashmere/assets/data/book2.json`)

The Act II arenas borrow Act I backdrops until their banners exist. Point them at the new banners:

- `arenas["granary-mill"].backdrop` → `assets/art/wyrmtithe/districts/granary-mill.webp` (currently `old-harrow-manor.webp`)
- `arenas["tourney-ground"].backdrop` → `assets/art/wyrmtithe/districts/tourney-ground.webp` (currently `wyrmsfoot.webp`)

### 3b. District beds (`ashmere/src/00-config/01-domain.js`, `DISTRICTS`)

| District | `bed` now | Change to |
|---|---|---|
| `gaunts-keep` | `bed-wyrms-breath` | `bed-gaunts-keep` |
| `tourney-ground` | `bed-wyrms-breath` | `bed-tourney-ground` |
| `granary-mill` | `bed-wyrms-breath` | `bed-granary-mill` |
| `pips-hideout` | `bed-greenwood` | `bed-pips-hideout` |

### 3c. Passage spotting (`ashmere/src/00-config/04-audio-resolver.js`, `SPOTTING`)

The Act II block (under the comment "Book 2 Act II: spotted on delivered tracks…") uses stand-in tracks. Swap them, and delete that comment once done:

| Passages | Field | Change to |
|---|---|---|
| `Hub_GauntsKeep`, every `B2A2_Audit_*`, `B2A2_Ledgers_Choice`, `B2A2_Ledgers_Thorne`, `B2A2_Ledgers_Keep` | `bed` | `bed-gaunts-keep` |
| `Hub_TourneyGround`, every `B2A2_Prelims_*`, every `B2A2_TiltYard_*` | `bed` | `bed-tourney-ground` |
| `Hub_GranaryMill`, every `B2A2_Chaff_*`, every `B2A2_Bushel_*` | `bed` | `bed-granary-mill` |
| `Hub_PipsHideout`, `B2A2_BackPaths_Pip` | `bed` | `bed-pips-hideout` |
| `B2A2_Opening` | `bed` | `bed-tourney-ground` |
| `B2A2_Trial_Approach`, `B2A2_Trial`, `B2A2_Trial_Won`, `B2A2_Trial_Lost` | `cue` | `cue-trial-of-two-knights` (bed becomes `bed-tourney-ground`) |
| `B2A2_Audit_Ledgers` | `stinger` | `stinger-second-column` |
| `B2A2_Audit_Rhyme` | `stinger` | remove it (the Ledgers stinger already lands the turn) |
| `B2A2_Naming` | `stinger` | `stinger-flashpoint-second-naming` |

### 3d. Wyrmsfoot in Act II (`resolvePassageAudio` in the same file)

`Hub_Wyrmsfoot` is one passage across every Act, so it needs a dynamic rule, next to the existing Hub_LanternSquare one:

- Book 2, Act 2 or later: `bed-tourney-ground` at a lower `bedGain` than usual (about `0.35`), so the tourney town sounds distant.
- If `fieldStatus.wyrmsfoot === "ashen"` (the ledgers were read aloud): `bed-wyrms-breath` instead.

Add a Node test in `ashmere/audio-resolver.test.mjs` for both cases.

## 4. Verify and commit

```bash
(cd ashmere && ./build.sh)
```

It must pass, and the Act II `MISSING_ART_ASSET` / `MISSING_AUDIO_ASSET` warnings should be gone (the Act I district banners and older warnings are out of scope). Commit on `book2-act1-wayfinder/map` with a message in the style of `dc40773` ("Book 2 Act II: add portraits, standees, district banners, and Lyria audio"). Commit the raw PNGs in `art-raw/wyrmtithe/` too, as Act I did.
