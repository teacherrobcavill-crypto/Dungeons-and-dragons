# The Wyrmtithe Marches — Act III Batch: Scorched Ring, Collection, Smoke-Engine & Stingers (Book 2, 05)

> **Count**: 5 tracks: 1 atmosphere bed and 2 cues (`lyria-3.5`, `audio/wav`), and 2 narrative stingers (`lyria-3-clip-preview`, trimmed to 6.5s `.ogg`).
> **Rules**: See [01-sonic-style-bible.md](01-sonic-style-bible.md). Strictly beatless; strictly instrumental except `cue-collection-aftermath` (Stillness Choral-Wash Override).
> **Source**: The track list and musical brief come from the [Act III asset pack](../../docs/book2-act3-wayfinder/issues/01-asset-pack-draft.md) §4.

---

## 19. The Scorched Ring — *Dry Wind and Bellows* (atmosphere bed, loop)
- **Asset ID**: `bed-scorched-ring`
- **Target file**: `ashmere/assets/audio/wyrmtithe/beds/bed-scorched-ring.wav`
- **Acoustic space**: Open air (edging into Stillness)
- **Tonal anchor**: Bleak, dry G Mixolydian stripped of warmth, zero G Lydian Gold shimmer
- **Vocals Policy**: Strictly instrumental

```text
Beatless luminous early-music chamber ambience, distant and gently reverberant, built on slowly evolving sunlit modal harmonies, sustained viola da gamba consort drones and a soft bright harmonic shimmer, with sparse solo period instruments far back in the mix, washed in warm reverb and dissolved inside the harmony — never close-miked, never dry, never upfront. Acoustic space: warm, open sunlit air over wide fields with a soft long outdoor reverb tail, recessed far-field perspective, gentle airy high end, every element sitting softly in the distance. Steady-state pp to p atmosphere bed in bleak, dry G Mixolydian completely stripped of warmth and with zero Lydian gold shimmer, for a charred ring of ash around a barrow-hill. A thin, hollow viola da gamba drone hangs in cold open wind, under a low hollow wind-drone and distant forced-air breath like a vast horn or hidden bellows exhaling slowly and receding into silence. Bleak, scorched, exposed, faintly hollow. No melody, no shimmer, no pulse. Continuous 2-minute steady-state bed with uniform quiet energy from 0:00 to 2:00; no intro build, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/beds/bed-scorched-ring.wav -f prompt.txt
```

---

## 20. Collection Aftermath — *Dust in the Great Hall* (score cue, loop)
- **Asset ID**: `cue-collection-aftermath`
- **Target file**: `ashmere/assets/audio/wyrmtithe/cues/cue-collection-aftermath.wav`
- **Acoustic space**: Stillness (Ashmere's Cavernous space verbatim)
- **Tonal anchor**: Cold Ashmere D Phrygian cistern drone bleeding through Gaunt's Keep's D major hall
- **Vocals Policy**: Choral-Wash Override

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Steady-state pp to p aftermath cue: a cold Ashmere D Phrygian cistern drone bleeds straight through the hollow remnant of a tall D major stone hall, draining all warmth out of the air. Once in a long while, a single fragile gothic harp chord sounds far back and is left hanging unanswered in the immense reverb, slowly dissolving into cold mist. Shattered, quiet, grief-heavy, eerie. No melody. Continuous 2-minute steady-state cue with uniform quiet energy from 0:00 to 2:00; no intro build, no climax, no fade-out, designed for seamless looping. An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/cues/cue-collection-aftermath.wav -f prompt.txt
```

---

## 21. The Smoke-Engine — *Brass and Bellows* (score cue, loop)
- **Asset ID**: `cue-smoke-engine`
- **Target file**: `ashmere/assets/audio/wyrmtithe/cues/cue-smoke-engine.wav`
- **Acoustic space**: Open air
- **Tonal anchor**: Strained D major / G Mixolydian cracking into hollow brass drone
- **Vocals Policy**: Strictly instrumental

```text
Beatless luminous early-music chamber ambience, distant and gently reverberant, built on slowly evolving sunlit modal harmonies, sustained viola da gamba consort drones and a soft bright harmonic shimmer, with sparse solo period instruments far back in the mix, washed in warm reverb and dissolved inside the harmony — never close-miked, never dry, never upfront. Acoustic space: warm, open sunlit air over wide fields with a soft long outdoor reverb tail, recessed far-field perspective, gentle airy high end, every element sitting softly in the distance. A loopable p to mf boss cue for a massive baronial brass dragon-puppet furnace engine, with zero percussion. Heavy low sackbut and bowed contrabass drones rumble steadily beneath wheezing, sustained natural-horn blasts that deliberately sound mechanical, overblown and strained — heraldic grandeur cracking apart into forced air, brass and leather bellows. Tense, grinding, monumental yet hollow and counterfeit. Continuous 2-minute cue with steady restrained energy from 0:00 to 2:00; no big build, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/cues/cue-smoke-engine.wav -f prompt.txt
```

---

### 22. The Dragon Was Staged (narrative stinger)
- **Asset ID**: `stinger-dragon-staged`
- **Target file**: `ashmere/assets/audio/wyrmtithe/stingers/stinger-dragon-staged.ogg` *(raw: `stinger-dragon-staged-raw.mp3`)*
- **Acoustic space**: Great hall
- **Tonal anchor**: D major fifth collapsing into hollow breath
- **Vocals Policy**: Strictly instrumental

```text
Beatless luminous early-music chamber ambience, distant and gently reverberant, built on slowly evolving sunlit modal harmonies, sustained viola da gamba consort drones and a soft bright harmonic shimmer, with sparse solo period instruments far back in the mix, washed in warm reverb and dissolved inside the harmony — never close-miked, never dry, never upfront. Acoustic space: tall warm stone great hall with bright early reflections and a long golden reverb tail, recessed far-field perspective. Short revelation stinger as a centuries-old illusion breaks:
[0:00 - 0:04] A heraldic D major natural-horn open fifth sounds proudly, then abruptly thins, sags in pitch, and collapses into a dry, hollow exhaling breath drone.
[0:04 - 0:30] Long stone-hall reverb tail decaying smoothly into empty silence with no new notes, no second phrase, and no return of sound.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3-clip-preview -f prompt.txt \
  --out ashmere/assets/audio/wyrmtithe/stingers/stinger-dragon-staged-raw.mp3
```

---

### 23. Pip Into the Hill (narrative stinger)
- **Asset ID**: `stinger-pip-into-the-hill`
- **Target file**: `ashmere/assets/audio/wyrmtithe/stingers/stinger-pip-into-the-hill.ogg` *(raw: `stinger-pip-into-the-hill-raw.mp3`)*
- **Acoustic space**: Open air
- **Tonal anchor**: Four-note descending Sleepers' Lullaby fragment on solo gothic harp
- **Vocals Policy**: Strictly instrumental

```text
Beatless luminous early-music chamber ambience, distant and gently reverberant, built on slowly evolving sunlit modal harmonies, sustained viola da gamba consort drones and a soft bright harmonic shimmer, with sparse solo period instruments far back in the mix, washed in warm reverb and dissolved inside the harmony — never close-miked, never dry, never upfront. Acoustic space: warm, open sunlit air over wide fields with a soft long outdoor reverb tail, recessed far-field perspective, gentle airy high end, every element sitting softly in the distance. Short tender, devastating Act Bottleneck stinger:
[0:00 - 0:05] A simple four-note descending lullaby fragment played very slowly, almost to stillness, on a distant solo gothic harp over a soft low viola da gamba hum.
[0:05 - 0:30] Long outdoor reverb tail decaying gently into quiet air with no new notes, no second phrase, and no return of sound.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3-clip-preview -f prompt.txt \
  --out ashmere/assets/audio/wyrmtithe/stingers/stinger-pip-into-the-hill-raw.mp3
```
