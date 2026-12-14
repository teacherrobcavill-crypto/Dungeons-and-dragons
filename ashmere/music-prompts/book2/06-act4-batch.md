# The Wyrmtithe Marches — Act IV Batch: Inside the Hill, Finale, Lullaby & Tallyman (Book 2, 06)

> **Count**: 4 tracks: 1 atmosphere bed, 1 finale cue, 1 Reconciliation set-piece (`lyria-3.5`, `audio/wav`), and 1 epilogue stinger (`lyria-3-clip-preview`, trimmed to 6.5s `.ogg`).
> **Rules**: See [01-sonic-style-bible.md](01-sonic-style-bible.md). Strictly beatless; `setpiece-sleepers-lullaby` and `stinger-tallyman-stamp` are strictly instrumental (the Sleepers' Lullaby is never sung); `bed-inside-the-hill` and `cue-living-hoard-finale` use Ashmere's Stillness Choral-Wash Override.
> **Source**: [Act IV asset pack](../../docs/book2-act4-wayfinder/issues/01-asset-pack-draft.md) §4.

---

## 24. Inside the Hill — *Beneath the Barrow* (atmosphere bed, loop)
- **Asset ID**: `bed-inside-the-hill`
- **Target file**: `ashmere/assets/audio/wyrmtithe/beds/bed-inside-the-hill.wav`
- **Acoustic space**: Stillness (Ashmere's Cavernous space verbatim)
- **Tonal anchor**: Cold Ashmere D Phrygian cistern drone intertwined with faint G Lydian high-harp shimmer
- **Vocals Policy**: Choral-Wash Override

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Steady-state pp to p subterranean cavern bed deep beneath a barrow-hill. A cold Ashmere D Phrygian cistern drone breathes quietly through immense stone vaults, intertwined with a very faint, fragile G Lydian shimmer of high gothic harp harmonics vibrating far overhead like golden threads reaching up through rock. Ancient, hushed, reverent, hollow. No melody, no pulse. Continuous 2-minute steady-state bed with uniform quiet energy from 0:00 to 2:00; no intro build, no climax, no fade-out, designed for seamless looping. An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/beds/bed-inside-the-hill.wav -f prompt.txt
```

---

## 25. The Living Hoard — *Break the Collection* (finale score cue, loop)
- **Asset ID**: `cue-living-hoard-finale`
- **Target file**: `ashmere/assets/audio/wyrmtithe/cues/cue-living-hoard-finale.wav`
- **Acoustic space**: Stillness (Ashmere's Cavernous space verbatim)
- **Tonal anchor**: D Phrygian contrabass descent pressing against G Mixolydian horn fifth and Sleepers' Lullaby harp fragments
- **Vocals Policy**: Choral-Wash Override

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. A loopable p to mf finale confrontation cue with zero percussion, set in a vast golden cavern under creeping fog. A slow, inexorable low bowed contrabass plays a patient three-note D Phrygian descent over a cold cistern drone, pressing against a distant warm G Mixolydian natural-horn open fifth and fragile scattered gothic harp notes from a slow four-note descending lullaby. Solemn, immense, tense and deeply moving rather than frantic. Continuous 2-minute cue with steady restrained energy from 0:00 to 2:00; no big build, no climax, no fade-out, designed for seamless looping. An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/cues/cue-living-hoard-finale.wav -f prompt.txt
```

---

## 26. The Sleepers' Lullaby — *Reconciliation & Waking* (set-piece)
- **Asset ID**: `setpiece-sleepers-lullaby`
- **Target file**: `ashmere/assets/audio/wyrmtithe/setpieces/setpiece-sleepers-lullaby.wav`
- **Acoustic space**: Great hall
- **Tonal anchor**: G Lydian gently resolving home into plain sunlit G major
- **Vocals Policy**: Strictly instrumental (the Sleepers' Lullaby is never sung)

```text
Beatless luminous early-music chamber ambience, distant and gently reverberant, built on slowly evolving sunlit modal harmonies, sustained viola da gamba consort drones and a soft bright harmonic shimmer, with sparse solo period instruments far back in the mix, washed in warm reverb and dissolved inside the harmony — never close-miked, never dry, never upfront. Acoustic space: tall warm stone great hall with bright early reflections and a long golden reverb tail, recessed far-field perspective. A 2-minute tender, cathartic Reconciliation set-piece, pp blooming gently to mf and settling back to pp. A distant solo gothic harp plays a simple, unhurried four-note descending lullaby whole and unbroken in free time, echoed softly over warm unfolding viola da gamba consort chords. The uncanny G Lydian shimmer slowly softens and resolves home into plain, honest, sunlit G major, with a faint warm alto recorder sustaining a single peaceful tone far in the distance. Gentle, releasing, bittersweet, luminous. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/setpieces/setpiece-sleepers-lullaby.wav -f prompt.txt
```

---

### 27. The Tallyman's Stamp (narrative stinger)
- **Asset ID**: `stinger-tallyman-stamp`
- **Target file**: `ashmere/assets/audio/wyrmtithe/stingers/stinger-tallyman-stamp.ogg` *(raw: `stinger-tallyman-stamp-raw.mp3`)*
- **Acoustic space**: Stillness
- **Tonal anchor**: Cold unresolved D Phrygian contrabass harmonic
- **Vocals Policy**: Strictly instrumental

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Short eerie epilogue revelation stinger:
[0:00 - 0:04] A single quiet, deliberate dry wooden-and-slate resonance like an official ledger seal being stamped, immediately answered by a cold, unresolved low bowed contrabass harmonic in D Phrygian.
[0:04 - 0:30] Long cavernous reverb tail decaying smoothly into cold misty silence with no new notes, no second phrase, and no return of sound.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3-clip-preview -f prompt.txt \
  --out ashmere/assets/audio/wyrmtithe/stingers/stinger-tallyman-stamp-raw.mp3
```
