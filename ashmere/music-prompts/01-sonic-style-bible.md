# Ashmere — Gemini Music & Atmosphere Style Bible (01)

> **Purpose**: Master sonic anchor for all **26 Act I audio assets** in *Ashmere* (Title & Prologue through the `P2` Bottleneck *The Sputtering Wharf* and Act II handoff). Targets Gemini **`lyria-3.5`** (full-length `audio/wav` loops and timestamped set-pieces) and **`lyria-3-clip-preview`** (30-second stinger clips). Mirrors `ashmere/art-prompts/01-style-bible.md`.

---

## Sonic Direction (Calibrated Palette)

- **Genre & Mix Balance**: **Beatless, distant, deeply reverberant dark ambient drone and dark chamber music** — slowly evolving misty harmonic clouds, drifting modal chords, bowed low-string drones (cello/contrabass), and sparse solo traditional instruments (**violins, brass, woodwinds**) recessed far back in the mix, dissolved inside the harmonic haze. Never upfront, never dry, never close-miked, never folk music, never synth-pop, and zero electronic drum beats or BPMs.
- **Acoustic Space (Two-Tier Toggle)**:
  1. **Baseline (Town / Guild / Docks / Hearth)**: Distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently behind reading prose.
  2. **Cavernous (Sunken Archive / Cloister of Ash / Stillness)**: Vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails — noticeably hollower and wetter on entry.
- **Harmonic Home & Modal Color**:
  - Centered on **D minor / D Dorian** (with closely related **A minor** and **G minor** for faction contrast).
  - **Warm amber / D Dorian** (raised 6th) is reserved **strictly** for warm hearth and lantern-comfort cues (*Lantern Square*, *Nessa / Tallow & Tin*, *Olenna / Cloister*).
  - Dark, tense, or investigative cues stay somber **D minor, A minor, G minor, or Phrygian flat-2nd** from second `0:00` so they never open too bright.
- **Dynamic Ceiling (Reading-First Restraint)**:
  - **Atmosphere Beds**: `pp`–`p`, melody-free sustained modal pedals and environmental texture.
  - **Score Cues**: `p`–`mf`, chamber-scale restraint.
  - **Set-Pieces**: Peaks at `f` **only** during `P2` (*The Sputtering Wharf* surge and `Divert` amber flare). Drama is carried by bow pressure, filter darkening, metallic resonance, and hard drops to near-silence — never epic orchestral brass walls or trailer drums.
- **Vocals Policy**:
  - **Strictly instrumental** across all Town, Guild, Silt-Breaker, Refinery, Watchtower, and Sunken Archive tracks.
  - An **extremely distant, heavily reverbed ghostly wordless choral wash** is reserved **exclusively** for **Quiet Congregation** and **Stillness** cues (`bed-cloister-of-ash`, `bed-ward-fog-surge`, `cue-vane-stillness`, `cue-olenna-cloister`, `setpiece-p2-surge`, `setpiece-p2-hold`, `setpiece-p2-rite`, `stinger-stillness-exposure`). Zero lyrics, zero intelligible words, zero solo lead singer.

---

## Calibrated Verbatim Prompt Grammar (4-Slot Architecture)

Every prompt in `02-atmospheres.md`, `03-themes-and-cues.md`, and `04-stingers-and-spotting.md` bakes in these exact calibrated blocks so all 26 tracks sound like one cohesive world without audio-reference or seed support.

### Slot 1 — Shared Sonic Palette Prefix (Baked Into Every Track)

> `Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront.`

### Slot 1b — Acoustic Space Toggle (Pick Exactly One Per Track)

- **Baseline (Town / Guild / Docks / Hearth)**:
  > `Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background.`
- **Cavernous (Sunken Archive / Cloister of Ash / Stillness)**:
  > `Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance.`

### Slot 4 — Closing Constraints (Pick One Per Track)

- **Strictly Instrumental Guard**:
  > `Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.`
- **Quiet Congregation & Stillness Choral-Wash Override**:
  > `An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.`

### Empirical Calibration Guardrails (Learned From Live Lyria 3.5 Auditions)

1. **Never use `"electronica"`, `"polyphonic synth chords"`, `"modular pulse"`, `"ticking beat"`, or numeric `BPM`s** in ambient beds or score cues — they prime Lyria's synth-pop and electronic drum-kit priors.
2. **Never name specific drum pieces even in negative constraints** (e.g., avoid `"kick"`, `"snare"`, `"808"`, `"hi-hat"`, `"modular clicks"`), as naming them still primes percussion.
3. **Always pair every solo acoustic instrument with lush sustained harmonic support** (layered bowed cello/contrabass drones + misty modal ambient pad chords) so no solo instrument is ever thin, dry, or exposed.
4. **Never use `"wordless unison vocalise"` alone** — it triggers an upfront solo singer (`Ooh / Aah`). Always use the full **Choral-Wash Override** above.
5. **Prefer `lyria-3.5` WAV** for final beds, score cues, and set-pieces: it obeys beatless dark ambient more reliably than the 30s clip model and avoids MP3 encoder loop-padding clicks.

---

## Core Thematic Motifs

1. ***Ashmere* (Town Motif — Amber Warmth vs. Salt-Damp Decay)**:
   - Lush, slow-breathing **D Dorian** harmonic cloud (`Dm9`, `G/D`, `Am7/D`) resting over a low salt-damp estuary drone, with a distant **solo muted violin** tracing a gentle open-fifth rise that settles downward. Warmest at *Lantern Square* and *The Tallow & Tin*; thins out under a closing low-pass filter as wards ration or darken.
2. ***The Stillness* (Memory-Weight, Not Monster-Horror)**:
   - Cold, slightly detuned **D minor / Phrygian** hollow-fifth cistern drone + **distant ghostly wordless choral wash** + water-warped, slowed fragments of a **solo woodwind or violin** phrase (echoing Pell's work song without lyrics). Never dissonant horror screeches or industrial monster stabs.
3. ***Surveyor Alistair Greaves* (Ghost-Echo Motif)**:
   - An **unfinished, questioning 3-note solo woodwind phrase** (far-distant muted clarinet or alto flute) suspended over a quiet, drifting tape-echo harmonic haze that never resolves onto the tonic — mirroring his blank signature line (*"blank and patient, like a held-open door"*).

---

## Four Canonical Diegetic Anchors (Prose-Native Recurring Sounds)

1. **The Great Lantern's low kettle-hum**: Warm low resonant hum grounding *Lantern Square* and returning as an ironic, indifferent coda in `Act1_P2_Hold`.
2. **The breakwater bell**: Flat, distant iron estuary bell heard on `PrologueBarge`, returning as the `_coreCount === 3` pre-climax alarm (`Hub_LanternSquare`) and the `P2_Surge` guttering pivot.
3. **The Watchtower beacon-cage metallic creak/pendulum**: Slow, cold iron-cage resonance in `Hub_Watchtower` and `P1` moral suspension *(described as slow distant iron-cage resonance rather than a beat or ticking rhythm so Lyria never adds drums)*.
4. **Pell's two-line work song**: Fragile, unhurried wordless alto-flute and distant breathy choral fragment in `Hub_CloisterOfAsh` and `Act1_Cloister_Vigil`, returning water-warped through the fog during `Act1_P2_Surge`.

---

## Faction & Cast Leitmotif Matrix

Each faction owns one traditional solo instrument family suspended inside a signature harmonic drone bed; its **Pragmatist** carries the warmer/human phrasing while its **Hardliner** carries the starker/hard-edged phrasing. **Nessa Kestrel** and **Alistair Greaves** hold independent neutral voices.

| Group / Cast | Solo Acoustic Voice (Far Back in Mix) | Harmonic Drone & Bed Texture | Modal Home | Act I Arc Expression |
| :--- | :--- | :--- | :--- | :--- |
| **Lamplighters' Guild** | **Solo Brass** | Somber bowed low-string drone + cool, disciplined dark ambient pad | D minor / A minor | Order, ledger precision, pressurized control |
| — **Maren Voss** *(Pragmatist)* | Distant **muted French horn** | Somber D minor bowed contrabass/cello drone + cool misty pad | D minor → faint D Dorian soften | Crisp, exhausted guard; softens slightly to open fifth when she trusts you (`Audit_Weights`, `P1_Maren`) |
| — **Corvin Hale** *(Hardliner)* | Low distant **muted trombone / bass brass** | Heavy low-pass sub-bass furnace drone + muted steam hiss | A minor / D minor | Industrial, unsentimental weight; strips down to taut sub-bass during `Refinery_Figures` |
| **Silt-Breakers** | **Solo Bowed Strings** | Rolling, salt-weathered tidal sub-bass & dark modal pad | G minor / D minor | Salt-weathered resilience, rising pressure |
| — **Tamsin Rook** *(Pragmatist)* | Distant **weathered solo violin** (firm, grounded bowing) | Rolling tidal cello/sub-bass swell + drifting dark chord cloud | G minor / D minor | Blunt, protective warmth; opens into raw grief on `P1_Tamsin` and surges at `P2_Surge` / `Divert` |
| — **Garrick Fenner** *(Hardliner)* | Sparse **taut violin** (glassy *sul ponticello* harmonics) | Coiled, restless low string & dark sub-bass swell | G minor | Sardonic, coiled tension *(reuses `cue-tamsin-docks` + `stinger-dread-reveal` in Act I)* |
| **Quiet Congregation** | **Solo Woodwinds** | Cavernous cathedral reverb + cistern drone + ghostly wordless choral wash | D minor / Phrygian tint | Memory-weight, quiet reverence, uncanny stillness |
| — **Sister Olenna Marrow** *(Pragmatist)* | Distant **warm alto flute / low clarinet** | Soft stone-hall D Dorian pad + fragile breathy choral wash | D Dorian / D minor | Grounded, unsentimental compassion; holds calm center during `P2_Rite` |
| — **Preceptor Julian Vane** *(Hardliner)* | Distant **hollow bass clarinet** | Deep slightly detuned cistern-water drone + submerged ghostly choral wash | D minor / Phrygian | Eerily serene, hypnotic, unnervingly still |
| **Neutral / Local Cast** | | | | |
| — **Nessa Kestrel** *(Tallow & Tin)* | Soft distant **solo oboe** (or warm clarinet) | Lush, amber-warm **D Dorian** felt/pad cloud (`Dm9`, `G/D`) | D Dorian | Dry-humored hearth intimacy; strips to bare warm stillness on `Nessa_Truth` |
| — **Alistair Greaves** *(Ghost-Echo)* | Unfinished 3-note **muted clarinet** | Quiet tape-echo misty pad + subtle Watchtower cold wind | D minor | Unresolved institutional mystery across all 3 Core Leads and `P1` |
| — **Sergeant Ilse Brand** | *(Shared with `cue-greaves-investigation`)* | Watchtower wind + beacon-cage resonance | D minor | Guarded composure → cold silence on `Watch_Lining` / `Watch_Knife` |
| — **Pell** | Fragile **alto flute** + faint breathy choral echo | Soft Cloister stone-hall pad | D Dorian / D minor | Unhurried work-song comfort → tragic fog callback in `P2_Surge` |

- **Acts II–IV Evolution Room**: As wards fail across later acts, warm pads darken via closing low-pass filters, solo acoustic phrases detune/fragment deeper into cavernous reverb, and the ghostly wordless choral wash gradually bleeds into previously instrumental faction beds.

---

## Generation, Post-Processing & Drop-In Workflow

### 1. Target Directory Layout

Save generated and post-processed audio under `ashmere/assets/audio/`:
- `ashmere/assets/audio/beds/` — 8 Atmosphere Beds (`lyria-3.5` WAV → loop-trimmed OGG/Opus or WAV)
- `ashmere/assets/audio/cues/` — 7 Loopable Score Cues (`lyria-3.5` WAV → loop-trimmed)
- `ashmere/assets/audio/setpieces/` — 6 Set-Pieces (`lyria-3.5` WAV)
- `ashmere/assets/audio/stingers/` — 5 Narrative Stingers (`lyria-3-clip-preview` 30s MP3 → trimmed 4–8s decay tail)

### 2. Text-Only CLI Generation (`gemini-api music`)

```bash
# Full-length WAV bed, score cue, or set-piece (lyria-3.5)
gemini-api music -f prompt.txt \
  -m lyria-3.5 \
  --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/beds/bed-lantern-square.wav

# 30-second stinger clip (lyria-3-clip-preview)
gemini-api music -f prompt.txt \
  -m lyria-3-clip-preview \
  --out ashmere/assets/audio/stingers/stinger-clue-discovery-raw.mp3
```

### 3. Multimodal Image-to-Music (`--body @payload.json` or Python SDK)

> **Important CLI Fact**: `gemini-api music` does **not** support `-i` / `--input`. To attach an artwork image from `ashmere/assets/art/` (all `.webp`, `mime_type: "image/webp"`), either pass the Interactions API `input` array via `--body @payload.json` (omitting `-f` and positional prompt text) or use the Python `google-genai` SDK (`>= 3.5.0`). Always keep the full 4-slot text prompt alongside the image so the image nudges atmosphere without causing genre drift.

```bash
# Option A — gemini-api music with --body @payload.json
IMG_B64=$(base64 < ashmere/assets/art/districts/lantern-square.webp | tr -d '\n')
cat > /tmp/lyria-payload.json <<EOF
{
  "input": [
    { "type": "text", "text": "<PASTE FULL PROMPT HERE>" },
    { "type": "image", "mime_type": "image/webp", "data": "${IMG_B64}" }
  ],
  "response_format": { "type": "audio", "mime_type": "audio/wav" }
}
EOF
gemini-api music -m lyria-3.5 --body @/tmp/lyria-payload.json --out ashmere/assets/audio/beds/bed-lantern-square.wav
```

```python
# Option B — Python SDK (recommended for batching all 26 tracks)
import base64
from pathlib import Path
from google import genai

client = genai.Client()
img_b64 = base64.b64encode(Path("ashmere/assets/art/districts/lantern-square.webp").read_bytes()).decode()

res = client.interactions.create(
    model="lyria-3.5",
    input=[
        {"type": "text", "text": "<PASTE FULL PROMPT HERE>"},
        {"type": "image", "mime_type": "image/webp", "data": img_b64},
    ],
    response_format={"type": "audio", "mime_type": "audio/wav"},
)
Path("ashmere/assets/audio/beds/bed-lantern-square.wav").write_bytes(base64.b64decode(res.output_audio.data))
print(res.output_text)  # QA check: expect <instrumental> or [[A0]]/[[B1]] markers, zero lyrics
```

### 4. Audition QA & `ffmpeg` Post-Processing

1. **Lyric / Recitation QA**: Inspect `interaction.output_text`. Instrumental tracks should return `<instrumental>` or pure section markers (`[[A0]] / [[B1]]`); if sung lyrics appear, regenerate. If a transient `HTTP 400 recitation` error occurs, retry or lightly rephrase a descriptive clause.
2. **Seamless Loop Trim (Beds & Loopable Cues)**: Trim the first ~3s (to skip any gentle fade-in) and apply a 3s equal-power crossfade from tail back into head:
   ```bash
   # Example for a ~150s WAV -> seamless ~140s loop
   ffmpeg -i raw.wav -filter_complex \
     "[0:a]atrim=start=3:end=143,asetpts=PTS-STARTPTS[main]; \
      [0:a]atrim=start=143:end=146,asetpts=PTS-STARTPTS[tail]; \
      [main]atrim=start=0:end=3,asetpts=PTS-STARTPTS[head]; \
      [main]atrim=start=3,asetpts=PTS-STARTPTS[body]; \
      [tail][head]acrossfade=d=3:c1=tri:c2=tri[seam]; \
      [seam][body]concat=n=2:v=0:a=1[out]" \
     -map "[out]" loop-ready.wav
   ```
3. **Stinger Trim (30s Clip → 4–8s Decay Tail)**: Inspect waveform to locate the end of natural decay and apply a smooth exponential fade-out:
   ```bash
   ffmpeg -i raw-stinger.mp3 -ss 0 -t 6.5 -af "afade=t=out:st=4.8:d=1.7" stinger-final.ogg
   ```
4. **Loudness Normalization**: Normalize all 26 final assets with `ffmpeg -af loudnorm=I=-16:TP=-1.5:LRA=11` (keeping Atmosphere Beds ~4–6 dB quieter in engine mix than Score Cues) so district travel never jumps in volume.

---

## Canonical Audio Glossary

- **Atmosphere Bed**: A continuous, melody-free `pp`–`p` loopable soundscape anchored to a single modal pedal and district environmental texture; plays solo on District Hubs and sits underneath Score Cues during scenes.
- **Score Cue**: A loopable `p`–`mf` thematic or character piece built on sustained harmonic clouds and a recessed solo acoustic instrument; layers over the active Atmosphere Bed during dialogue and investigative scenes.
- **Leitmotif**: A recurring musical signature (solo instrument + modal color + phrasing contour) tied to a faction, character, or world force (*Ashmere*, *The Stillness*, *Greaves*) designed to evolve across Acts I–IV.
- **Diegetic Anchor**: A prose-native recurring world sound (Great Lantern kettle-hum, breakwater bell, Watchtower beacon-cage resonance, Pell's work song) woven into beds, set-pieces, and stingers to tie audio directly to the text.
- **Narrative Stinger**: A short, front-loaded 3–6s musical punctuation with a long natural reverb decay (generated on `lyria-3-clip-preview` and trimmed) marking major clues, dread reveals, Stillness exposure, or pillar locks.
- **Shared Sonic Palette Prefix**: The verbatim Slot 1 + Slot 1b + Slot 4 prompt frame baked into every *Ashmere* prompt so all 26 independently generated Lyria tracks inhabit one unified sonic world.

---

## Act I Master Asset Checklist (26 Total)

- **Atmosphere Beds (`02-atmospheres.md`)**: 8 files — 7 District Beds + 1 `bed-ward-fog-surge` (`Lit` → `Rationed` → `Dark` shift layer)
- **Loopable Score Cues (`03-themes-and-cues.md`)**: 7 files — Nessa, Maren, Greaves/Investigation, Corvin Hale, Tamsin/Docks, Julian Vane/Stillness, Sister Olenna/Cloister
- **Set-Pieces (`03-themes-and-cues.md`)**: 6 files — `Title/Prologue`, `P2 Surge` (loop), `P2 Divert`, `P2 Hold`, `P2 Rite`, `Act II Handoff`
- **Narrative Stingers (`04-stingers-and-spotting.md`)**: 5 files — Clue Discovery, Dread Reveal, Stillness Exposure, Pillar Weight, Breakwater Gutter + complete 55-passage Spotting Sheet
