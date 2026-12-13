# The Wyrmtithe Marches — First Batch: Title, Arrival, Wren & the Grey Knight (Book 2, 02)

> **Count**: 4 tracks (`lyria-3.5`, `audio/wav`).
> **Rules**: See [01-sonic-style-bible.md](01-sonic-style-bible.md). Post-process with Ashmere's loop-trim and `loudnorm` steps.
> **Image-to-music**: Once `title-wyrmtithe.webp` exists, attach it to #1 and #2 using the `--body @payload.json` pattern in [Ashmere's sonic bible](../01-sonic-style-bible.md).

---

## 1. Title — *The Marches and the Gold* (set-piece)
- **Asset ID**: `setpiece-wyrmtithe-title`
- **Target file**: `ashmere/assets/audio/wyrmtithe/setpieces/setpiece-wyrmtithe-title.wav`
- **Acoustic space**: Open air
- **Tonal anchor**: G Mixolydian, with a G Lydian Gold shimmer
- **Optional image**: `ashmere/assets/art/wyrmtithe/plates/title-wyrmtithe.webp`

```text
Beatless luminous early-music chamber ambience, distant and gently reverberant, built on slowly evolving sunlit modal harmonies, sustained viola da gamba consort drones and a soft bright harmonic shimmer, with sparse solo period instruments far back in the mix, washed in warm reverb and dissolved inside the harmony — never close-miked, never dry, never upfront. Acoustic space: warm, open sunlit air over wide fields with a soft long outdoor reverb tail, recessed far-field perspective, gentle airy high end, every element sitting softly in the distance. A 2-minute title piece in G Mixolydian. It opens at pp on a warm sustained gamba consort drone. A distant natural horn sounds a slow heraldic call rising a fifth, held a little too long, answered by gentle gothic harp. Around 0:45, high harp harmonics and violin flageolet harmonics begin to shimmer in G Lydian, too sweet and glowing, like sunlight on gold, swelling gently to mf by 1:20. Far in the distance, three slow, widely spaced bronze bells ring out and decay. The piece settles back to a single held horn tone over the drone, unresolved, fading into warm air. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/setpieces/setpiece-wyrmtithe-title.wav -f prompt.txt
```

---

## 2. The Wyrm's Breath — *Arrival* (atmosphere bed, loop)
- **Asset ID**: `bed-wyrms-breath`
- **Target file**: `ashmere/assets/audio/wyrmtithe/beds/bed-wyrms-breath.wav`
- **Acoustic space**: Stillness (Ashmere's Cavernous space verbatim)
- **Tonal anchor**: Ashmere's D minor and Phrygian Stillness, with a faint G Mixolydian warmth bleeding in from outside
- **Vocals**: Choral-Wash Override

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Steady-state pp to p atmosphere bed: a cold, slightly detuned D minor and Phrygian hollow-fifth drone, the fog between worlds. Very faintly, as if heard through the fog from somewhere sunlit outside, a warm G Mixolydian viola da gamba chord glows and fades, never fully arriving. Once in a long while, far beneath everything, a vast low hollow breath like wind forced through a great horn swells and recedes. No melody. Continuous 2-minute steady-state bed with uniform quiet energy from 0:00 to 2:00; no intro build, no climax, no fade-out, designed for seamless looping. An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/beds/bed-wyrms-breath.wav -f prompt.txt
```

> This one uses **Ashmere's** Slot 1 prefix on purpose: the fog sounds like Ashmere in every world.

---

## 3. Wren Ashby — *Witness theme* (score cue, loop)
- **Asset ID**: `cue-wren-ashby`
- **Target file**: `ashmere/assets/audio/wyrmtithe/cues/cue-wren-ashby.wav`
- **Acoustic space**: Open air (woodland edge)
- **Tonal anchor**: G Mixolydian, light

```text
Beatless luminous early-music chamber ambience, distant and gently reverberant, built on slowly evolving sunlit modal harmonies, sustained viola da gamba consort drones and a soft bright harmonic shimmer, with sparse solo period instruments far back in the mix, washed in warm reverb and dissolved inside the harmony — never close-miked, never dry, never upfront. Acoustic space: warm, open sunlit air over wide fields with a soft long outdoor reverb tail, recessed far-field perspective, gentle airy high end, every element sitting softly in the distance. A loopable p to mf character cue in G Mixolydian for a wary young poacher at the edge of the woods. Over a light, airy sustained gamba drone and soft gothic harp chords, a distant solo alto recorder plays agile, darting, ornamented phrases in free time, breaking off suddenly as if listening, then resuming somewhere else. Watchful, quick-witted, guarded, with a thread of tenderness underneath. Continuous 2-minute cue with steady energy from 0:00 to 2:00; no big build, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/cues/cue-wren-ashby.wav -f prompt.txt
```

---

## 4. The Grey Knight — *The Bailiff's motif* (score cue, loop)
- **Asset ID**: `cue-grey-knight`
- **Target file**: `ashmere/assets/audio/wyrmtithe/cues/cue-grey-knight.wav`
- **Acoustic space**: Great hall
- **Tonal anchor**: D Phrygian, draining a G Mixolydian warmth
- **Saga note**: This is the Bailiff's motif in **every Book**. Later Books reuse the three-note contrabass descent unchanged; only the warmth being drained changes.

```text
Beatless luminous early-music chamber ambience, distant and gently reverberant, built on slowly evolving sunlit modal harmonies, sustained viola da gamba consort drones and a soft bright harmonic shimmer, with sparse solo period instruments far back in the mix, washed in warm reverb and dissolved inside the harmony — never close-miked, never dry, never upfront. Acoustic space: tall warm stone great hall with bright early reflections and a long golden reverb tail, recessed far-field perspective. A loopable p to mf menace cue. It begins on a warm G Mixolydian gamba consort chord, which slowly loses its warmth, thinning and turning cold and grey as a low, cold D Phrygian bowed contrabass drone rises beneath it. Over this, a solo low bowed contrabass plays a slow, patient three-note descending figure, unhurried and final, like a ledger being closed. The figure repeats with long silences between, each time a little closer. Cold, controlled, inevitable, never frantic, never horror. Continuous 2-minute cue with steady restrained energy from 0:00 to 2:00; no big build, no climax, no fade-out, designed for seamless looping. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/wyrmtithe/cues/cue-grey-knight.wav -f prompt.txt
```
