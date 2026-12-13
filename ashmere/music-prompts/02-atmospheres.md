# Ashmere — Act I District Atmosphere Beds & Ward Shifts (02)

> **Count**: 8 loopable tracks (`lyria-3.5`, `audio/wav`, ~2:00–2:30 steady-state, `pp`–`p` dynamic ceiling)  
> **Target folder**: `ashmere/assets/audio/beds/`  
> **Design Rule**: Melody-free, beatless sustained modal pedals + district environmental texture. Plays **solo** on District Hubs (`$inScene === false`) and sits cleanly underneath any Score Cue during scenes without harmonic clashes.  
> **Image-to-Music**: Optional `districts/*.webp` hooks are listed per track. Because `gemini-api music` does not accept `-i`, use `--body @payload.json` or the Python SDK pattern in [01-sonic-style-bible.md](01-sonic-style-bible.md) when attaching images.

---

## 1. Lantern Square (`Lit` Hub — *Warm Amber Baseline*)
- **Asset ID**: `bed-lantern-square`
- **Target file**: `ashmere/assets/audio/beds/bed-lantern-square.wav`
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Tonal Anchor**: **D Dorian** warm amber pedal (`Dm9`, `G/D`, `Am7/D`)
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/districts/lantern-square.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Steady-state pp to p district atmosphere bed in D Dorian, anchored on a warm amber sustained modal pedal (Dm9, G/D, Am7/D) over layered bowed low cello and contrabass drones. Woven softly into the haze: the Great Lantern's low, steady resonant kettle-hum, a faint muffled murmur of dusk rain on wet cobbles, and a soft warm felt-pad glow hinting at an estuary tavern hearth. Ultra-sparse, non-melodic distant muted violin sustained breaths dissolved into the chords; no melody, no chord-progression hook. Continuous 2-minute steady-state ambient bed maintaining uniform quiet energy from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/beds/bed-lantern-square.wav -f prompt.txt
```

---

## 2. The High Terrace (`Lit` — *Driest, Insulated Stone*)
- **Asset ID**: `bed-high-terrace`
- **Target file**: `ashmere/assets/audio/beds/bed-high-terrace.wav`
- **Acoustic Space**: Baseline (insulated high stone room, zero sea-fog or water)
- **Tonal Anchor**: **A minor / D minor** cool airy pedal
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/districts/high-terrace.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Steady-state pp to p district atmosphere bed in A minor and D minor, evoking an insulated, elevated stone terrace above the fog — crisp cool night stillness with zero water or harbour noise, abruptly separated from the damp town below. Built on a high-passed, cool austere ambient harmonic cloud over subdued bowed low strings, with ultra-sparse, very distant muted French horn long sustained tones dissolving into the room air. No melody, no warm hearth glow. Continuous 2-minute steady-state ambient bed maintaining uniform quiet, restrained energy from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/beds/bed-high-terrace.wav -f prompt.txt
```

---

## 3. The Watchtower (`Lit` — *Exposed Seawall Wind & Beacon Cage*)
- **Asset ID**: `bed-watchtower`
- **Target file**: `ashmere/assets/audio/beds/bed-watchtower.wav`
- **Acoustic Space**: Baseline (stone guardroom with exposed estuary wind)
- **Tonal Anchor**: **D minor** somber wind-swept drone
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/districts/watchtower.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Steady-state pp to p district atmosphere bed in somber D minor, evoking a cold stone watchtower overlooking a dark seawall. Layered bowed contrabass and cello open-fifth drone blended with exposed, hushed estuary wind washing against wet stone, subtle cold muted brass air, and occasional very faint, unmeasured metallic iron beacon-cage creaks and ghostly overtone resonance far in the background. No melody, no warm tones. Continuous 2-minute steady-state ambient bed maintaining uniform vigilant quiet from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/beds/bed-watchtower.wav -f prompt.txt
```

---

## 4. The Salt-Refinery (`Lit` — *Claustrophobic Furnace & Steam Hiss*)
- **Asset ID**: `bed-salt-refinery`
- **Target file**: `ashmere/assets/audio/beds/bed-salt-refinery.wav`
- **Acoustic Space**: Baseline (heavy, enclosed hot brick-and-iron hall)
- **Tonal Anchor**: **A minor** heavy low-pass sub-bass drone
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/districts/salt-refinery.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Steady-state pp to p district atmosphere bed in dark A minor, evoking a heavy, claustrophobic brick salt-refinery. Anchored on a deep low-pass sub-bass furnace hum and bowed contrabass drone, layered with a soft, continuous restrained steam and ash hiss — quiet and smooth with zero harsh high-frequency static — and far-distant muted bass trombone sustained low tones blending with faint hollow iron resonance. No melody, no bright harmonics. Continuous 2-minute steady-state ambient bed maintaining uniform heavy industrial stillness from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/beds/bed-salt-refinery.wav -f prompt.txt
```

---

## 5. The Silt Docks (`Rationed` at Act I Start — *Sputtering Wharf*)
- **Asset ID**: `bed-silt-docks`
- **Target file**: `ashmere/assets/audio/beds/bed-silt-docks.wav`
- **Acoustic Space**: Baseline (open damp timber wharf over black tide)
- **Tonal Anchor**: **G minor / D minor** dark tidal sub-bass
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/districts/silt-docks.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Steady-state pp to p district atmosphere bed in dark G minor and D minor, evoking a damp timber wharf under a rationing fog. Anchored on a slow, rolling tidal sub-bass and bowed cello swell, blended with faint dark estuary water lapping wet pilings, distant slow iron-hull groans, and an occasional gentle, irregular dimness sag in the harmonic cloud like a sputtering wharf-lantern flickering in mist. Ultra-sparse, distant weathered solo violin sustained harmonic breaths dissolved into the fog; no melody. Continuous 2-minute steady-state ambient bed maintaining uniform precarious dusk tension from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/beds/bed-silt-docks.wav -f prompt.txt
```

---

## 6. The Sunken Archive (`Lit` — *Cavernous Cistern, Strictly Instrumental*)
- **Asset ID**: `bed-sunken-archive`
- **Target file**: `ashmere/assets/audio/beds/bed-sunken-archive.wav`
- **Acoustic Space**: **Cavernous** (vast stone cathedral reverb)
- **Tonal Anchor**: **D minor** hollow-fifth cistern sub-bass
- **Vocals Policy**: **Strictly instrumental** *(saves wordless choral wash for Cloister & Stillness)*
- **Optional Image-to-Music Hook**: `ashmere/assets/art/districts/sunken-archive.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Steady-state pp to p subterranean atmosphere bed in D minor, evoking a half-drowned imperial stone archive. Anchored on a near-silent, hollow open-fifth cistern sub-bass drone and hushed bowed contrabass sustain, punctuated only by rare, distant resonant water drops and a slow, uncanny subterranean water-swell. Ultra-sparse, far-distant hollow bass clarinet long low breaths dissolved into the cavernous echoes; no melody. Continuous 2-minute steady-state ambient bed maintaining uniform hushed awe from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/beds/bed-sunken-archive.wav -f prompt.txt
```

---

## 7. The Cloister of Ash (`Lit` — *First Wordless Choral Wash*)
- **Asset ID**: `bed-cloister-of-ash`
- **Target file**: `ashmere/assets/audio/beds/bed-cloister-of-ash.wav`
- **Acoustic Space**: **Cavernous** (softer, warmer cathedral haze than Archive)
- **Tonal Anchor**: **D Dorian / D minor** gentle blend
- **Vocals Policy**: **Wordless choral wash** *(first choral appearance in Act I, echoing Pell faintly from inside)*
- **Optional Image-to-Music Hook**: `ashmere/assets/art/districts/cloister-of-ash.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Steady-state pp to p sanctuary atmosphere bed in a gentle, solemn D Dorian and D minor blend, evoking a quiet seaside cloister lit by tiny clay oil-lamps. Anchored on soft, warm-edged bowed low strings, muted tide-mist resonance, and ultra-sparse, fragile distant solo alto flute sustained breaths drifting through the stone vault. Continuous 2-minute steady-state ambient bed maintaining uniform tender, reverent stillness from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out, designed for seamless looping. An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/beds/bed-cloister-of-ash.wav -f prompt.txt
```

---

## 8. Ward Shift: Rationed / Dark Fog Surge (`Overlay & Dark Replacement`)
- **Asset ID**: `bed-ward-fog-surge`
- **Target file**: `ashmere/assets/audio/beds/bed-ward-fog-surge.wav`
- **Acoustic Space**: **Cavernous** (cold mist-wash)
- **Tonal Anchor**: **D minor / Phrygian** slightly detuned hollow fifth
- **Vocals Policy**: **Wordless choral wash** *(encroaching Stillness memory-weight)*
- **Optional Image-to-Music Hook**: Text-only preferred *(optional curfew mood ref: `ashmere/assets/art/plates/act-2-the-rationing.webp`)*

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Steady-state pp to p encroaching fog atmosphere bed in cold D minor with a subtle Phrygian flat-second shadow. Anchored on a slow-breathing, slightly detuned hollow-fifth bowed contrabass and ambient fog drone, wrapped in a muted cold sea-mist wash with smooth low-pass warmth and zero harsh static or high-frequency hiss. No melody, no abrupt jumps, comfortable for extended reading. Continuous 2-minute steady-state ambient bed maintaining uniform eerie, heavy stillness from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out, designed for seamless looping. An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/beds/bed-ward-fog-surge.wav -f prompt.txt
```

---

## Ward Lantern Status Shift Rules (`Lit` → `Rationed` → `Dark`)

| Ward Lantern Status | Audio Engine Behavior | Act I Examples |
| :--- | :--- | :--- |
| **`Lit` (Baseline)** | Play the district's native Atmosphere Bed solo at nominal bed level. | All districts at Act I start except Silt Docks; Silt Docks after `Act1_P2_Divert`. |
| **`Rationed` (Dimming)** | **Silt Docks**: uses `bed-silt-docks` natively (sputtering wharf-lantern dip already baked in). **Any other district**: layer `bed-ward-fog-surge` softly underneath at `pp` (`-8 dB` relative) while gently low-passing/ducking the native district bed by `-2 dB`. | `Hub_LanternSquare` when `_coreCount === 3` (paired with `stinger-breakwater-gutter`); `Hub_HighTerrace` after `Act1_P2_Divert`. |
| **`Dark` (Lantern Dead)** | Replace the native district bed completely with `bed-ward-fog-surge` solo. | `Hub_SiltDocks` after `Act1_P2_Hold` (*"The wharf-lantern is dead glass"*). |
