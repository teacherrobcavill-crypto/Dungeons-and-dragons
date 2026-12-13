# The Wyrmtithe Marches — Gemini Music & Atmosphere Style Bible (Book 2, 01)

> **Purpose**: This is the master sonic anchor for Book 2. It targets the same models as Ashmere: **`lyria-3.5`** for WAV beds, cues and set-pieces, and **`lyria-3-clip-preview`** for stingers. It mirrors [the Book 2 art bible](../../art-prompts/book2/01-style-bible.md).
> **Status**: This is a draft. Only decided content has tracks so far (see [02-first-batch.md](02-first-batch.md)). Faction, district and act tracks come after their [Book 2 wayfinder](../../docs/book2-wayfinder/map.md) tickets close.
> **Inherits**: Every *Empirical Calibration Guardrail*, the CLI and SDK patterns, and the `ffmpeg` post-processing in [Ashmere's sonic bible](../01-sonic-style-bible.md) apply unchanged. They're facts about how Lyria behaves, not about Ashmere.

---

## Sonic Direction

**The core idea**: Ashmere was beatless dark drone in a misty stone hall. The Marches are **luminous early-music chamber ambience in open sunlight**: warm, bright and heraldic. It's still reading-first and still beatless. The **gold has a sound**, and it's too sweet.

- **Genre**: Beatless, luminous early-music chamber ambience. Use sustained viola da gamba consort drones, gothic harp, recorders, natural horn and distant bronze bells, set in slowly evolving sunlit modal harmonies. Never upfront, never dry, never a dance tune, never a jig, never a tavern band, and never anything with a beat.
  - **Words to avoid**: *folk*, *medieval dance*, *festive*, *jig* and *march*. They prime rhythm and percussion.
- **Acoustic spaces** (choose exactly one per track):
  1. **Open air** (fields, roads, villages, tourney ground): Warm, open sunlit air with a soft, long outdoor reverb tail.
  2. **Great hall** (baronial halls, chapels): A tall, warm stone hall with bright early reflections.
  3. **Stillness** (the Wyrm's Breath, inside the Hill): Use **Ashmere's Cavernous space and Choral-Wash Override verbatim**. The fog is the same fog in every world, so it should sound like the cold D-minor world bleeding into the sunlight. That contrast is deliberate.
- **Harmonic home**:
  - **G Mixolydian / G major** is home: bright, pastoral and open.
  - **D major** is for heraldic and baronial moments.
  - **G Lydian** (raised 4th, C♯) is reserved **only** for the **Gold**. It's an uncanny, too-sweet shimmer wherever drained years are present: the harvest, the hoard, the chaff-devil and the gilt-hare.
  - **Greying** is the same Lydian shimmer slowly detuned, low-passed and losing its raised 4th.
- **Dynamic ceiling**:
  - Beds: `pp`–`p`.
  - Cues: `p`–`mf`.
  - Set-pieces: up to `f`, but **only** for Tithe Day and the tourney. The drama comes from the bloom of the natural horn and the bells, never from trailer brass or drums.
- **Vocals**: Strictly instrumental everywhere **except** Stillness cues, which use Ashmere's full Choral-Wash Override. The sleepers' lullaby is **never sung**.

---

## Prompt Grammar (Ashmere's 4-slot architecture, re-voiced)

### Slot 1 — Shared Sonic Palette Prefix

> `Beatless luminous early-music chamber ambience, distant and gently reverberant, built on slowly evolving sunlit modal harmonies, sustained viola da gamba consort drones and a soft bright harmonic shimmer, with sparse solo period instruments far back in the mix, washed in warm reverb and dissolved inside the harmony — never close-miked, never dry, never upfront.`

### Slot 1b — Acoustic Space (choose exactly one)

- **Open air**:
  > `Acoustic space: warm, open sunlit air over wide fields with a soft long outdoor reverb tail, recessed far-field perspective, gentle airy high end, every element sitting softly in the distance.`
- **Great hall**:
  > `Acoustic space: tall warm stone great hall with bright early reflections and a long golden reverb tail, recessed far-field perspective.`
- **Stillness**: Use Ashmere's Cavernous block verbatim:
  > `Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance.`

### Slot 4 — Closing Constraints

Use Ashmere's two blocks verbatim: the **Strictly Instrumental Guard**, or the **Choral-Wash Override** for Stillness cues only.

### Book 2 Calibration Notes (to be confirmed in auditions)

1. Early-music instruments pull Lyria toward dance rhythms. Always pair every solo instrument with the sustained gamba drone, and keep the Slot 4 guard.
2. Describe the **bells** as *"slow, widely spaced, ringing out and decaying"*, never as a peal pattern or a rhythm.
3. Describe the **Gold shimmer** as *"high harp harmonics and violin flageolet harmonics shimmering in G Lydian"*. Don't name tuned percussion such as glockenspiel or crotales (Ashmere guardrail 2).

---

## Core Motifs

1. **The Marches (home theme)**: A slow natural-horn call rising a fifth over a G Mixolydian gamba drone, answered by gothic harp. It's heraldic and warm, and it holds just a little too long.
2. **The Gold**: Not a melody but a **colour**, the G Lydian shimmer described above. It glows sweetest over the harvest, then tarnishes as the rot spreads in later acts.
3. **The Sleepers' Lullaby**: A simple four-note descending lullaby on solo harp, slowed almost to stillness. It's heard only in fragments until the Living Hoard is revealed, then whole. It's instrumental and never sung.
4. **The Stillness**: **Inherited from Ashmere unchanged** (D minor and Phrygian, cistern drone, distant choral wash). It's the only thing that sounds the same in every world.

## Cast Leitmotifs

| Cast | Solo voice (far back in the mix) | Harmony | Arc |
|---|---|---|---|
| **The Surveyor as Tithe-Knight** (Cover) | Natural horn, a heraldic fifth that **never resolves home** | G Mixolydian over a hollow gamba drone | It's the role's fanfare, and it rings hollow on purpose |
| **Wren Ashby** (Witness) | Alto recorder: agile, darting, ornamented phrases in free time | Light, airy gamba and harp | Furtive at **Wary**, warmer and longer-breathed at **Trusting**, and a single steady held line at **Sworn** |
| **Nessa Kestrel** (returning) | Her Ashmere **oboe**, unchanged | Re-harmonised from D Dorian into G Mixolydian | She sounds like she's from somewhere else, because she is |
| **The Bailiff as the Grey Knight** (saga-wide) | Low bowed contrabass: a slow, patient **three-note descent that closes like a ledger**, the same in every Book | Ashmere's cold D Phrygian, a drone that **drains the warmth** out of whatever is playing | It never changes between Books. In Book 2 the Marches' bright harmony thins and greys wherever it enters |
| **Factions and barons** | *To be set by the local systems ticket.* Natural horn and sackbut are reserved for the barons. | — | — |

Pets get no leitmotifs, as in Ashmere.

## Diegetic Anchors (recurring sounds that come from the prose)

1. **The tithe-bells**: Seven slow, widely spaced bronze bells rung on a tithe-year, ringing out across the fields.
2. **The Hill's roar**: A vast, low, hollow breath, like wind forced through a great horn. Early on it's awe-inspiring. Once the staging is revealed, the same sound is heard closer, and it's plainly bellows.
3. **The reaping-song**: A wordless pastoral line on recorder heard drifting across the fields. It's the commons' song, and it thins as the harvest greys.

---

## Target Folders

Save to `ashmere/assets/audio/wyrmtithe/`:
- `beds/`
- `cues/`
- `setpieces/`
- `stingers/`

This keeps Book 2's files separate from Ashmere's. **Note**: `generate_audio.py` currently batches only Ashmere's three prompt files. For now, generate the Book 2 tracks one at a time with the `gemini-api music` commands in each prompt.

## First-Batch Checklist (4 tracks)

The prompts are in [02-first-batch.md](02-first-batch.md):
- `setpiece-wyrmtithe-title`: The Marches theme with the Gold.
- `bed-wyrms-breath`: The arrival point, Stillness bleeding into sunlight.
- `cue-wren-ashby`: Wren's theme.
- `cue-grey-knight`: The Bailiff's motif, used in every Book.
