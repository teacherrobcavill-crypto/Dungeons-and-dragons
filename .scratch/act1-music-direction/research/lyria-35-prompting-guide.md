# Lyria 3.5 & Lyria 3 Clip Prompting Guide for *Ashmere* (Act I)

> **Scope & Epistemic Standard**
> This guide separates **Verified Official Facts** (cited directly from Google Gemini API documentation and the official `gemini-api` CLI specification) from **Prompting Craft & Production Recommendations** (engineering patterns built on top of those documented capabilities). No undocumented API parameters are assumed or fabricated.

## Primary Sources

| Citation Key | Official Source |
| :--- | :--- |
| `[music-gen]` | Google Gemini API Docs — `gemini-api-guides/music-generation.md` (*Generate music with Lyria 3.5*) |
| `[prompt-guide]` | Google Gemini API Docs — `gemini-api-guides/lyria-prompt-guide.md` (*Lyria prompt guide*) |
| `[model-3.5]` | Google Gemini API Docs — `gemini-api-guides/models/lyria-3.5.md` (*Lyria 3.5* model card) |
| `[model-clip]` | Google Gemini API Docs — `gemini-api-guides/models/lyria-3-clip-preview.md` (*Lyria 3 Clip preview* model card) |
| `[cli-docs]` | Google Gemini API Docs — `gemini-api-guides/cli.md` (*Gemini API CLI*) & `gemini-api-cli` skill |

---

## Model & API Baseline (Verified Facts)

| Capability | `lyria-3.5` | `lyria-3-clip-preview` | Source |
| :--- | :--- | :--- | :--- |
| **Role** | Full-length tracks with complex structure | Fast 30-second clips, loops, previews, prompt iteration | `[music-gen]`, `[model-3.5]`, `[model-clip]` |
| **Duration** | "A couple of minutes"; controllable via prompt text or timestamps | **Fixed 30 seconds** (always) | `[music-gen]#generate-music`, `#full-song`, `#limitations` |
| **Inputs** | Text + up to **10 images** (131,072 input token limit) | Text + Image (131,072 input token limit) | `[music-gen]#image-to-music`, `[model-3.5]`, `[model-clip]` |
| **Output Format** | **MP3** (default) or **WAV** via `response_format` | **MP3** (WAV option is documented for `lyria-3.5` only) | `[music-gen]#output-format` |
| **Sample Rate** | 44.1 kHz stereo | 44.1 kHz (`[music-gen]`) / 48 kHz (`[model-clip]`) stereo *(minor doc discrepancy; verify actual file header on first run)* | `[music-gen]`, `[model-clip]` |
| **Response Payload** | Interleaved `steps` (`model_output` blocks with base64 `audio` + `text` lyrics/structure) | Same (`output_audio` + `output_text`) | `[music-gen]#parse-response` |
| **Multi-turn Editing** | **Not supported** (single-turn only) | **Not supported** (single-turn only) | `[music-gen]#limitations` |
| **Determinism / Seed** | Non-deterministic ("Results may vary between calls, even with the same prompt"); no seed parameter documented | Same | `[music-gen]#limitations` |
| **Audio Reference Input** | **Not supported** (inputs are Text and Image only) | **Not supported** | `[model-3.5]`, `[model-clip]` |
| **Safety & Watermark** | Safety-filtered (blocks artist voices, copyrighted lyrics); SynthID audio watermark embedded | Same | `[music-gen]#limitations` |

---

## 1. Instrumental & Wordless-Vocal Control

### Verified Official Facts
- **Vocals with lyrics are the default**: *"Lyria 3.5 generates vocal tracks with lyrics by default. You can provide your own lyrics, ask the model to generate them, or request an instrumental track."* (`[prompt-guide]#lyrics-and-vocals`)
- **No boolean `instrumental` parameter**: Instrumental-only behavior is controlled strictly through prompt text. Official examples use:
  - `"Instrumental only, no vocals."` (`[music-gen]#instrumental`)
  - `"Instrumental only."` (`[prompt-guide]#example-prompts`)
- **Wordless vocalise & non-lyrical voice textures are supported in prompts**:
  - Official example for wordless singing: `"an ethereal female vocalise swelling during the climax"` (`[prompt-guide]#example-prompts`).
  - Official texture descriptor for recessed voices: `"distant, reverb-soaked vocals"` (`[prompt-guide]#instruments-and-textures`).
  - Official non-lyrical vocal effects: spoken dialogue, whispers, and chopped/looped vocal samples as rhythmic/textural elements (`[prompt-guide]#vocal-effects`).
  - Vocal timbre profiles if specifying voice character: `Female Soprano` (airy, breathy), `Female Alto` (warm, resonant chest voice), `Male Baritone` (deep, velvet-smooth), etc. (`[prompt-guide]#vocal-delivery`).
- **Prompt language dictates lyric language**: `lyria-3.5` generates lyrics in the language of the prompt (`[music-gen]#languages`). Describing a "song about X" in English invites generated English lyrics unless explicitly suppressed.
- **Inspectable text output**: Responses include generated lyrics or song-structure text in `interaction.output_text` / `steps[].content[]` (`[music-gen]#parse-response`).

### Prompting Craft for *Ashmere*
- **Strict Instrumental Cues (district beds, motifs, tension cues)**:
  - Avoid words like `"song"`, `"verse"`, `"chorus"`, or `"ballad"` when you want pure instrumental score; use `"piece"`, `"score"`, `"cue"`, `"ambient bed"`, or `"chamber underscore"`.
  - Append a consistent closing constraint to every instrumental prompt:
    ```text
    Instrumental only, no vocals, no singing, no lyrics, no spoken words.
    ```
  - **Automated QA check**: When running batch scripts via the SDK, log `interaction.output_text`. If the returned text contains multi-line sung lyrics instead of an instrumental structure description, flag the take for regeneration.
- **Quiet Congregation / Stillness Cues (wordless humming & chant)**:
  - Treat the voice explicitly as an atmospheric instrument/pad rather than a lead singer, using the documented `"vocalise"` and `"distant, reverb-soaked"` vocabulary plus an explicit no-lyrics guard:
    ```text
    Distant, reverb-soaked wordless humming and low unison vocalise drone from a small unseen choir, blended deep in the stone-hall acoustic space like an atmospheric pad. Strictly wordless vocalise only — no lyrics, no intelligible words, no lead singer.
    ```
  - Avoid naming a religious liturgy or poetic topic (which nudges the internal prompt rewriter toward generating thematic lyrics). Describe *acoustic texture* (`low breathy unison hum`, `hollow cathedral resonance`, `sustained fifths`) instead.

---

## 2. Loopable Steady Beds vs. Timestamped Set-Pieces

### Verified Official Facts
- **Internal structural rewriter**: Before synthesizing audio, `lyria-3.5` reasons through musical structure (intro, verse, chorus, bridge) internally (`[music-gen]#intelligence`). Left unguided, it defaults to a full song arc.
- **Duration guidance on `lyria-3.5`**: You can influence track length in the prompt—e.g., `"create a 2-minute song"` (`[music-gen]#full-song`), `"A 30-second lofi hip hop beat..."` (`[prompt-guide]#example-prompts`), or by bounding the final timestamp (`[0:50 - 1:00]`).
- **Timestamped structural control (`[m:ss - m:ss]`)**: Officially supported on `lyria-3.5` (`[music-gen]#timing`):
  ```text
  [0:00 - 0:10] Intro: Begin with a soft lo-fi beat and muffled vinyl crackle.
  [0:10 - 0:30] Verse 1: Add a warm Fender Rhodes piano melody and gentle vocals...
  [0:30 - 0:50] Chorus: Full band with upbeat drums and soaring synth leads...
  [0:50 - 1:00] Outro: Fade out with the piano melody alone.
  ```
- **Alternative structural syntax**: Arrow progression (`[Intro] -> [Verse 1] -> [Chorus] -> [Outro]`), prose energy arcs, and single-point markers (`"Build to a beat drop at 12 seconds"`, `"Vocal sample repeats every 4 bars"`) (`[prompt-guide]#structure-and-timing`).
- **WAV output on `lyria-3.5`**: Requesting `audio/wav` via `response_format` avoids MP3 encoder frame padding (`[music-gen]#output-format`).

### Prompting Craft for *Ashmere*
- **Loopable Steady Beds (District & Exploration Ambience)**:
  - **Counteract the song-arc bias**: Explicitly forbid intro builds, choruses, climaxes, breakdowns, and fade-outs:
    ```text
    A continuous 90-second steady-state ambient underscore bed maintaining uniform low energy, consistent instrumentation, and unbroken harmonic texture from 0:00 to 1:30. No intro build, no chorus, no dramatic climax, no sudden silence, no fade-out. Designed for seamless background looping.
    ```
  - **Generate WAV on `lyria-3.5`**, not MP3, whenever the cue will be trimmed/crossfaded into a seamless loop (MP3 adds ~26–50 ms of priming/padding silence that causes audible loop clicks unless decoded and trimmed).
  - **Post-production loop seam**: Do not rely on Lyria to produce a sample-accurate zero-crossing loop natively. Trim the first ~2–3s (in case of a gentle attack) and apply a 2–4s equal-power crossfade (`ffmpeg` `acrossfade`) from the tail back into the head, then encode to the game's delivery format (e.g., OGG/Opus or WebM/MP3 with loop points).
- **Timestamped Narrative Set-Pieces (Act I revelations, confrontations, rituals)**:
  - Use explicit `[0:00 - m:ss]` blocks on `lyria-3.5` to pin dramatic beats, keeping sections 10–25 seconds each so transitions breathe naturally:
    ```text
    [0:00 - 0:15] Opening: Sparse solo cello drone in D minor over faint stone-room resonance, slow 66 BPM pulse.
    [0:15 - 0:35] Rising Tension: Muted viola ensemble enters with tight dissonant intervals and subtle low frame-drum heartbeat.
    [0:35 - 0:55] Revelation: Bow pressure deepens into a mournful, soaring cello motif supported by dark analog sub-pad and distant iron bell resonance.
    [0:55 - 1:10] Resolution: Percussion and violas recede; solo cello holds a final unresolved D-minor fifth fading into quiet room decay.
    ```

---

## 3. Cohesion & Shared Style Prefix Across ~22–26 Tracks

### Verified Official Facts
- **Lead with primary genre/hybrid**: *"Lead your prompt with the primary genre. You can combine genres to create unique hybrids"* — notably, `"Classical chamber music with dark electronic drone elements"` is an official example (`[prompt-guide]#genre-and-style`).
- **Explicit instrumentation + interaction**: Lyria chooses default instruments for a genre unless you declare specific instruments and describe how they interact in the mix (`[prompt-guide]#instruments-and-textures`). Recognized acoustic/dark-fantasy-friendly keywords include `Cello`, `Viola Ensemble`, `Bass Clarinet`, `Harp`, `Dulcimer`, `Harpsichord`, `Clavichord`, `Mellotron`, `Synth Pads`, `Glockenspiel`, `Woodwinds`, `Warm Acoustic Guitar` (`[prompt-guide]#instrument-keywords`).
- **Musical parameters**: Explicit **Tempo (BPM)**, **Key and Scale** (e.g., `in D minor`, `in A minor`), and **Mood/Atmosphere** adjectives (`Ambient, Dark, Ethereal, Melancholic, Ominous`) sharpen consistency (`[prompt-guide]#musical-parameters`, `[music-gen]#best-practices`).
- **Iterate on Clip first**: Official best practice is to prototype prompts on `lyria-3-clip-preview` before committing to full-length `lyria-3.5` runs (`[music-gen]#best-practices`).
- **No seed or audio-style-reference**: Because generations are non-deterministic and audio inputs are unsupported, prompt architecture + post-processing loudness matching are the primary cohesion levers (`[music-gen]#limitations`, `[model-3.5]`).

### Prompting Craft for *Ashmere* (4-Slot Prompt Architecture)
Use a locked **Shared Sonic Palette Prefix** across all ~22–26 cues so every track sounds like it was recorded by the same small ensemble in the same acoustic space, varying only the per-cue slots:

1. **Slot 1 — Shared Genre & Acoustic Space Prefix (verbatim across all tracks)**:
   - Genre hybrid lead + room character + mix restraint (e.g., `"Dark chamber orchestral underscore with subtle analog drone elements, recorded in a damp, resonant stone hall with intimate close-miked strings and warm natural decay."`).
2. **Slot 2 — Cue-Specific Harmonic & Tempo Lock**:
   - Keep Act I within a tight harmonic family (e.g., `D minor`, `A minor`, `G minor`, or `D Dorian`) and narrow BPM bands (e.g., `62–72 BPM` for exploration beds, `78–92 BPM` for tension/pursuit).
3. **Slot 3 — Core Ensemble + District/Leitmotif Swap**:
   - Keep 1–2 anchor timbres constant across the pack (e.g., `solo cello` + `low dark synth pad`), and swap 1–2 district/character color instruments (e.g., `bass clarinet` for Sunken Archive, `dulcimer` or `muted harp` for Cloister of Ash, `metallic percussion` for Salt Refinery).
4. **Slot 4 — Structure & Negative Constraints**:
   - Either the **Steady Loopable Bed** block or the **`[m:ss - m:ss]` Set-Piece** block, followed by the instrumental/wordless-vocal constraint and explicit exclusions (`"No modern pop drums, no electric guitar, no bright brass fanfare."`).

**Production workflow**:
1. Lock Slot 1 by testing 3–4 contrasting Act I cues on `lyria-3-clip-preview` first.
2. Generate final beds/set-pieces on `lyria-3.5` in `audio/wav`.
3. Run loudness normalization (`ffmpeg` `loudnorm`, e.g., `-16 LUFS` integrated for web/IF playback) across all 22–26 tracks so transitions between districts never jump in perceived volume.

---

## 4. Multimodal Image-to-Music & Exact CLI / API Syntax

### Verified Official Facts
- **Model support**: Both `lyria-3.5` and `lyria-3-clip-preview` accept Text + Image inputs (`[model-3.5]`, `[model-clip]`). `lyria-3.5` explicitly supports **up to 10 images** alongside a text prompt in the `input` array (`[music-gen]#image-to-music`).
- **Critical `gemini-api music` CLI limitation**:
  - `gemini-api music` exposes **only** `-m` (`--model`), `-f` (`--file` for prompt text), `--stdin`, `--out`, and `--body` (`[cli-docs]`).
  - **`gemini-api music` does NOT support `-i` / `--input`** (unlike `generate`, `image`, `video`, `analyze`, `transcribe`, and `agent run`). Consistent with this, `[music-gen]#image-to-music` provides Python, JavaScript, Java, Go, and REST examples and omits a CLI tab.
  - Note: `gemini-api` is not currently installed on `PATH` in this workspace (`command not found: gemini-api`); install via `curl -fsSL https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.sh | bash` if CLI workflows are desired (`[cli-docs]#install`).
- **`--body` rules in `gemini-api`**: `--body` accepts a raw Interactions API JSON payload inline or via `@file.json` (`[cli-docs]#custom-bodies`). It merges with CLI flags and exits with code `2` if both set the same key—so when passing `input` in `--body`, **omit** the positional prompt argument and `-f`. Preview offline with `--dry-run -o json`.

### Exact Invocation Patterns (Using Real *Ashmere* Art Assets)

All district/plate art in `ashmere/assets/art/` is stored as `.webp` (e.g., `ashmere/assets/art/districts/cloister-of-ash.webp`). Pass `"mime_type": "image/webp"` (inline payload cap is 14 MB raw / 20 MB base64 per `[cli-docs]#limitations`).

#### Option A — `gemini-api music` (Text-Only, WAV Output)
```bash
# Text prompt from file, WAV output on lyria-3.5
gemini-api music -f prompt.txt \
  -m lyria-3.5 \
  --body '{"response_format":{"mime_type":"audio/wav"}}' \
  --out ./cloister-bed.wav
```

#### Option B — `gemini-api music` with Image Reference via `--body @payload.json`
Because `music` lacks `-i`, pass the multimodal `input` array via `--body @file.json` (and omit the positional prompt):
```bash
IMG_B64=$(base64 < ashmere/assets/art/districts/cloister-of-ash.webp | tr -d '\n')

cat > /tmp/lyria-payload.json <<EOF
{
  "input": [
    {
      "type": "text",
      "text": "Dark chamber orchestral underscore inspired by the damp stone architecture and muted palette of this image. Solo cello and low synth pad in D minor, 66 BPM. Continuous 90-second steady-state ambient bed. Instrumental only, no vocals."
    },
    {
      "type": "image",
      "mime_type": "image/webp",
      "data": "${IMG_B64}"
    }
  ],
  "response_format": {
    "mime_type": "audio/wav"
  }
}
EOF

# Validate request offline first, then run
gemini-api music -m lyria-3.5 --body @/tmp/lyria-payload.json --out ./cloister-bed.wav --dry-run -o json
gemini-api music -m lyria-3.5 --body @/tmp/lyria-payload.json --out ./cloister-bed.wav
```

#### Option C — Python SDK (`google-genai` >= 3.5.0) — Recommended for Batching 22–26 Tracks
```python
import base64
from pathlib import Path
from google import genai

client = genai.Client()

img_b64 = base64.b64encode(
    Path("ashmere/assets/art/districts/cloister-of-ash.webp").read_bytes()
).decode("utf-8")

interaction = client.interactions.create(
    model="lyria-3.5",
    input=[
        {
            "type": "text",
            "text": (
                "Dark chamber orchestral underscore inspired by the mood and "
                "colors of this image. Solo cello and subtle analog drone in "
                "D minor, 66 BPM. Continuous 90-second steady-state ambient bed. "
                "Instrumental only, no vocals."
            ),
        },
        {
            "type": "image",
            "mime_type": "image/webp",
            "data": img_b64,
        },
    ],
    response_format={"type": "audio", "mime_type": "audio/wav"},
)

if interaction.output_audio:
    Path("cloister-bed.wav").write_bytes(base64.b64decode(interaction.output_audio.data))
if interaction.output_text:
    print("Structure/Text:\n", interaction.output_text)
```

*(Note: For REST `curl` directly without SDK or CLI, `POST https://generativelanguage.googleapis.com/v1beta/interactions` with headers `x-goog-api-key: $GEMINI_API_KEY`, `Api-Revision: 2026-05-20`, and `Content-Type: application/json`, sending the same JSON body including `"model": "lyria-3.5"` per `[music-gen]#image-to-music`.)*

### Prompting Craft Note for Image-to-Music
Always keep the full **Shared Sonic Palette Prefix** in the text block alongside the image. Use the image to nudge *atmosphere, harmonic color, and density* (e.g., damp stone vs. salt-crusted industrial docks), never as a replacement for explicit instrumentation—otherwise the model may drift into unrelated genres across districts.

---

## 5. Practical Strategy for Short Stingers on `lyria-3-clip-preview`

### Verified Official Facts
- **Fixed 30-second output**: `lyria-3-clip-preview` **always** generates a 30-second MP3 clip (`[music-gen]#generate-music`, `#limitations`). There is no API parameter to request a 3-second or 6-second clip.
- **Timing cues work in prompts**: Point-in-time structural directions are supported (`[prompt-guide]#structure-and-timing`), and `lyria-3-clip-preview` is designed for fast short-form iteration (`[music-gen]#best-practices`).

### Prompting Craft & Post-Processing Workflow for 2–8s Stingers
Because you cannot shorten the raw 30-second output at generation time, design every stinger prompt as a **front-loaded gesture with a clean reverberant decay**, then trim in post:

1. **Front-loaded flourish + long decay prompt template**:
   ```text
   Dark chamber orchestral musical stinger in D minor, recorded in a resonant stone hall.
   [0:00 - 0:04] A single decisive musical flourish: a low bowed cello swell resolving onto a stark minor chord with one distant iron bell strike.
   [0:04 - 0:30] Long, natural acoustic reverb tail decaying smoothly into quiet stillness with no new notes, no rhythm, and no second phrase.
   Instrumental only, no vocals, no lyrics, no drums.
   ```
2. **Inspect & trim with `ffmpeg`**:
   - Listen/inspect waveform to locate the end of the natural decay (typically 4–8 seconds).
   - Trim cleanly and apply a short exponential fade-out so there is never an abrupt truncation click:
     ```bash
     ffmpeg -i raw-stinger.mp3 -ss 0 -t 6.5 -af "afade=t=out:st=5.0:d=1.5" stinger-final.ogg
     ```
3. **When to use `lyria-3.5` WAV instead of `lyria-3-clip-preview` for stingers**:
   - Use `lyria-3-clip-preview` for rapid auditioning (2–3 takes per stinger to pick the cleanest attack and tail).
   - If MP3 compression artifacts are audible during a quiet reverb tail, generate the final stinger on `lyria-3.5` with `audio/wav` and a short timestamped window (`[0:00 - 0:05]` gesture + `[0:05 - 0:15]` decay), then trim to the exact decay tail.
