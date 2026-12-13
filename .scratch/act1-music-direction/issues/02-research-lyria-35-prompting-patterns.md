# Research Lyria 3.5 prompting patterns for loopable beds, leitmotifs, and set-pieces

Type: research
Status: resolved
Blocked-by: none

## Question

Against official Google Gemini API documentation (`lyria-3.5`, `lyria-3-clip-preview`, and the `gemini-api music` CLI), establish concrete, verified prompting patterns for *Ashmere*’s Act I music & atmosphere pack:
1. **Instrumental & wordless-vocal control**: Exact prompt phrasing that reliably prevents unwanted sung lyrics on instrumental tracks, and how to prompt distant wordless humming/chant for Quiet Congregation / Stillness cues without triggering lyrics.
2. **Loopable steady beds vs. timestamped set-pieces**: How `lyria-3.5` handles duration guidance, steady/non-climaxing ambience beds, and `[mm:ss - mm:ss]` structural timing for narrative progressions.
3. **Cohesion & shared style prefix**: Best practices for maintaining consistent sonic identity across ~22–26 separately generated tracks (instrumentation order, BPM/key/acoustic-space descriptors, negative constraints).
4. **Multimodal image-to-music & CLI syntax**: Exact `gemini-api music` CLI invocation (and API note) for attaching an image reference from `ashmere/assets/art/` alongside a text prompt, and any limitations on `lyria-3.5` vs. `lyria-3-clip-preview`.
5. **Short stingers on `lyria-3-clip-preview`**: Practical guidance for generating usable short narrative stingers (or musical flourishes with clean decay) within `lyria-3-clip-preview`’s fixed 30-second output.

Capture findings with primary-source citations in `.scratch/act1-music-direction/research/lyria-35-prompting-guide.md`.

## Answer

Full citation-backed guide written to [lyria-35-prompting-guide.md](../research/lyria-35-prompting-guide.md).

Key verified findings:
- **Instrumental & wordless vocals**: `lyria-3.5` generates lyrics by default with no boolean `instrumental` parameter; suppress vocals via prompt (`"Instrumental only, no vocals, no singing, no lyrics."`) and inspect `interaction.output_text` for lyric leakage. For Quiet Congregation / Stillness cues, use documented `"distant, reverb-soaked"` + `"wordless vocalise"` phrasing with explicit `"no lyrics, no intelligible words"` guards.
- **Steady beds vs. set-pieces**: `lyria-3.5` runs an internal song-structure rewriter and supports prompt-level duration hints plus `[m:ss - m:ss]` section timestamps and WAV output (`response_format.mime_type: "audio/wav"`). Steady loopable beds should explicitly forbid intro/chorus/climax/fade-out, generate as WAV to avoid MP3 priming silence, and apply a 2–4s `ffmpeg` crossfade loop seam in post.
- **Cohesion across 22–26 tracks**: Because Lyria is non-deterministic, single-turn only, and does not accept audio references or seeds, maintain sonic identity via a verbatim 4-slot **Shared Sonic Palette Prefix** (genre hybrid lead, acoustic space, core anchor instruments + per-district swap, tight key/BPM bands, negative constraints), prototype on `lyria-3-clip-preview` first, and loudness-normalize all renders.
- **Image-to-music & CLI syntax**: Both models accept image inputs (`lyria-3.5` supports up to 10 images), **but `gemini-api music` does NOT accept `-i`/`--input`** (and `gemini-api` is not currently installed on `PATH`). Pass multimodal `input` arrays (including `ashmere/assets/art/*.webp` as `image/webp`) either via `gemini-api music --body @payload.json` (omitting positional prompt) or directly via the `google-genai` SDK / REST `v1beta/interactions` (recommended for batching).
- **Short stingers**: `lyria-3-clip-preview` always outputs a fixed 30-second MP3. Prompt a front-loaded 3–6s musical flourish followed by a long natural reverb decay into stillness (`[0:00 - 0:04]` gesture + `[0:04 - 0:30]` decay), then trim and fade cleanly with `ffmpeg` (or render final stingers on `lyria-3.5` WAV if MP3 tail artifacts appear).
