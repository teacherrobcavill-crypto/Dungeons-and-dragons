# Prototype & Calibrate Lyria 3.5 Prompts Against the Locked Sonic Style Bible

Type: prototype
Status: resolved
Blocked-by: 03-design-sonic-style-bible-and-leitmotif-matrix.md

## Question

Using the locked **Shared Sonic Palette Prefix**, negative constraints, and Faction/Motif rules from `03-design-sonic-style-bible-and-leitmotif-matrix.md` and the verified API patterns from `02-research-lyria-35-prompting-patterns.md`, generate and audition **2–3 calibration test clips** (on `lyria-3-clip-preview` and/or `lyria-3.5` WAV) covering contrasting lanes:
1. A **strictly instrumental steady-state ambient electronica bed** with a solo traditional instrument tucked inside the mix (e.g., Lantern Square / Ashmere amber warmth or Guild Hall muted horn) to verify:
   - zero folk-music drift and zero vocal/lyric leakage (`interaction.output_text` check),
   - proper mix balance (solo instrument sitting *inside* the tape-weathered analog synth bed),
   - flat, non-climaxing energy suitable for seamless looping.
2. A **Quiet Congregation / Stillness cue** using the wordless-vocalise override (e.g., Sunken Archive / Julian Vane bass clarinet + distant reverb-soaked unison vocalise) to verify atmospheric wordless humming with zero intelligible lyrics.

Refine the verbatim Slot 1 / Slot 4 prompt wording if auditioning reveals any model drift before authoring the full ~22–26 final prompts.

## Answer

Live auditioning across 7 calibration rounds on `lyria-3-clip-preview` (30s MP3) and `lyria-3.5` (full ~2m 50s WAV) using the throwaway prototype runner ([calibrate_lyria.py](../prototype/calibrate_lyria.py) + [audition.html](../prototype/audition.html)) uncovered major Lyria 3 model-prior traps and locked the **calibrated verbatim Slot 1 / Slot 1b / Slot 4 prompt grammar** for Ticket 07.

### 1. Key Empirical Findings (What Broke vs. What Passed)

- **Why Round 1–6 drifted into synth-pop / rock drums**:
  - `"electronica"`, `"modular pulse"`, `"polyphonic synth chords"`, and explicit `BPM`s (`66 BPM`, `74 BPM`) reliably triggered synth-pop leads, 80s chords, and pop/electronic drum beats.
  - Naming specific drum/beat words even in *negative* constraints (`"zero kick drum, zero snare, zero 808s"`, `"modular clicks"`, `"subtle rhythm"`) primed Lyria's drum-kit/soft-rock prior.
  - `"intimate, close-miked damp room"` made tracks too dry and upfront for reading-first IF and clashed with cavernous reverb overrides.
  - `"wordless unison vocalise"` triggered a dry, upfront solo lead vocal (`[4.0:12.0] (Ooh...) [16.0:24.0] (Aah...)`).
  - `"no melody"` / thin drones left solo acoustic instruments naked and exposed without harmonic cushion.
  - Putting `"warm"` in the shared prefix kept dark/brooding cues too bright until the end.
- **What Passed Live Audition**:
  - **Lane 1 — Warm Dusk Bed (`r3-01-lantern-square-bed.mp3`, `<instrumental>`)**: Lush, evolving D Dorian harmonic chord clouds (`Dm9, G/D, Am7/D, Cmaj7/D`) with reverb-washed muted violin blended inside the chords; zero beats, zero folk drift.
  - **Lane 2 — Dark Brooding Faction Cue (`r7-02-maren-audit-cue.wav` on `lyria-3.5` WAV, `[[A0]] / [[B1]] / [[C2]]`)**: Leading with **`Beatless ambient drone and dark chamber music, distant and deeply reverberant`** + bowed cello/contrabass drones + misty ambient pad chords + far-distant muted French horn killed all electronic drums and landed dark, recessed, and brooding from second 0.
  - **Lane 3 — Quiet Congregation / Stillness (`r2-03-vane-stillness-cue.mp3`, `[0.0:30.0] (Aah...)`)**: Vast cavernous cathedral reverb + detuned cistern sub-bass drone + shimmering tape-echo overtones + hollow bass clarinet + submerged ghostly choral wash — continuous 30s atmospheric wash with zero intelligible lyrics.
- **Verified Technical & Model Behavior**:
  - `lyria-3-clip-preview`: `44.1 kHz stereo, 192 kbps MP3, ~30.75s`, returns `<instrumental>` in `output_text` when instrumental.
  - `lyria-3.5` (`response_format: {"type": "audio", "mime_type": "audio/wav"}`): `44.1 kHz stereo WAV` (~2m 50s, ~30 MB), returns pure structural markers (`[[A0]] / [[B1]] / [[C2]]`) and adheres to beatless dark ambient more reliably than the 30s clip model.
  - Transient `HTTP 400 recitation` blocks can occur on specific phrasing and clear on minor rewording/retry.

### 2. Calibrated Verbatim Prompt Grammar (Supersedes Ticket 03 Slot 1 / Slot 4)

- **Slot 1 — Shared Sonic Palette Prefix (Beatless, Distant, Reverberant Evolving Dark Ambient & Chamber)**:
  > `Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront.`
- **Slot 1b — Acoustic Space Toggle (Split out of Slot 1 so spaces never contradict; both recessed & atmospheric)**:
  - **Baseline (Town / Guild / Docks / Hearth)**:
    > `Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background.`
  - **Cavernous (Sunken Archive / Cloister of Ash / Stillness)**:
    > `Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance.`
- **Slot 4 — Strictly Instrumental Guard (Zero Rhythm-Word Priming)**:
  > `Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.`
- **Slot 4 — Quiet Congregation & Stillness Choral-Wash Override**:
  > `An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.`

### 3. Production Prompting Rules Carried Into Ticket 07

1. **Never include `"electronica"`, `"polyphonic synth chords"`, `"modular pulse"`, `"ticking beat"`, or `BPM` numbers** in ambient beds or score cues.
2. **Always specify rich sustained harmonic support** (layered bowed low strings + misty modal ambient pads) underneath every solo traditional instrument so no solo instrument is ever dry or exposed.
3. **Reserve `"warm amber / D Dorian"` strictly for warm hearth/lantern cues** (`Lantern Square`, `Nessa / Tallow & Tin`, `Olenna / Cloister`), keeping dark/tense cues somber D minor / A minor / G minor from second 0.
4. **Generate final beds and score cues on `lyria-3.5` WAV** (more reliable beatless ambient compliance and zero MP3 loop-padding clicks).

### Prototype Assets
- Runner script: [calibrate_lyria.py](../prototype/calibrate_lyria.py)
- Audition player: [audition.html](../prototype/audition.html)
- Passing calibration references: `out/r3-01-lantern-square-bed.mp3`, `out/r7-02-maren-audit-cue.wav`, `out/r2-03-vane-stillness-cue.mp3`
