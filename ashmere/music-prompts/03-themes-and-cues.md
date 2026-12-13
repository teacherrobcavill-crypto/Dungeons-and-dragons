# Ashmere — Act I Score Cues & Narrative Set-Pieces (03)

> **Count**: 13 tracks (`lyria-3.5`, `audio/wav`) — **7 Loopable Score Cues** (`p`–`mf`) + **6 Set-Pieces** (1 looping crisis track + 5 timestamped `[m:ss - m:ss]` narrative arcs)  
> **Target folders**: `ashmere/assets/audio/cues/` and `ashmere/assets/audio/setpieces/`  
> **Layering Rule**: Loopable Score Cues layer over the active Atmosphere Bed during scenes (`$inScene === true`). Set-Pieces carry Act I's milestone beats (`Title/Prologue`, `P2` *The Sputtering Wharf* + 3 outcomes, and `Act2_Start`).  
> **Image-to-Music**: Portrait and plate `.webp` hooks are optional enhancers (pass via `--body @payload.json` or Python SDK per [01-sonic-style-bible.md](01-sonic-style-bible.md)). `P2` set-pieces are **text-only**.

---

## Part A — Loopable Score Cues (7 Tracks)

### 9. Nessa Kestrel / *The Tallow & Tin*
- **Asset ID**: `cue-nessa-hearth`
- **Target file**: `ashmere/assets/audio/cues/cue-nessa-hearth.wav`
- **Acoustic Space**: Baseline (warm misty stone-and-timber hall)
- **Modal Home & Lead**: **D Dorian** — warm amber harmonic cloud + soft distant **solo oboe**
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/portraits/nessa-kestrel.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Quiet p to mp chamber underscore in warm amber D Dorian (drifting Dm9, G/D, Am7/D, Cmaj7/D clouds) over lush bowed low cello sustain and soft warm felt-pad resonance, evoking a sheltering dusk tavern hearth. Far back in the harmonic haze, a soft, dry-humored solo oboe (occasionally shadowed by warm low clarinet) plays sparse, unhurried, gently wry phrases that melt back into the chords. Continuous 2-minute loopable underscore maintaining steady hearthside warmth from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/cues/cue-nessa-hearth.wav -f prompt.txt
```

---

### 10. Maren Voss / Guild Hall Audit
- **Asset ID**: `cue-maren-audit`
- **Target file**: `ashmere/assets/audio/cues/cue-maren-audit.wav`
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Modal Home & Lead**: **D minor** (somber from second `0:00`, faint open-fifth restraint) — bowed low strings + distant **muted French horn**
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/portraits/maren-voss.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Brooding p to mp chamber underscore in somber D minor from second zero, evoking exhausted institutional duty and quiet ledger scrutiny. Built on deep, dark bowed contrabass and cello sustained drones beneath cool, austere drifting minor chord clouds. Far back in the misty distance, a sparse solo muted French horn enters with terse, restrained, weary long tones and occasional solemn open fifths that dissolve completely into the reverb tail. Never warm, never heroic, never bright. Continuous 2-minute loopable underscore maintaining steady pressurized restraint from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/cues/cue-maren-audit.wav -f prompt.txt
```

---

### 11. Alistair Greaves / Watchtower & Investigation
- **Asset ID**: `cue-greaves-investigation`
- **Target file**: `ashmere/assets/audio/cues/cue-greaves-investigation.wav`
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Modal Home & Lead**: **D minor** — drifting tape-echo misty pad + unfinished 3-note distant **muted clarinet**
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/plates/act-1-missing-ledger.webp` *(alternate: `ashmere/assets/art/portraits/alistair-greaves.webp`)*

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Haunting p to mp investigative chamber underscore in somber D minor, evoking a vanished predecessor's blank signature line and cold estuarine mystery. Built on layered bowed cello and contrabass sustained open-fifth drones under drifting, tape-weathered misty harmonic clouds with faint ghostly delay tails. Far back in the reverb, a sparse solo muted clarinet breathes an unfinished, questioning three-note motif that hangs suspended and never resolves onto the tonic. Continuous 2-minute loopable underscore maintaining steady quiet intrigue from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/cues/cue-greaves-investigation.wav -f prompt.txt
```

---

### 12. Corvin Hale / Salt-Refinery
- **Asset ID**: `cue-hale-refinery`
- **Target file**: `ashmere/assets/audio/cues/cue-hale-refinery.wav`
- **Acoustic Space**: Baseline (heavy enclosed stone-and-brick hall)
- **Modal Home & Lead**: **A minor** — deep low-pass furnace sub-bass + low distant **muted trombone / bass brass**
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/portraits/corvin-hale.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Heavy, unsentimental p to mf dark chamber underscore in A minor, evoking an industrial salt-refinery and a hard-eyed burner who weighs survival in casks. Anchored on a dense, low-passed sub-bass furnace drone and dark bowed contrabass sustain beneath shadowy minor harmonic clouds. Far back in the gloom, a low solo muted trombone and bass brass voice breathes heavy, stark, deliberate long tones that sink back into the furnace hum. Zero warmth, zero sentimentality. Continuous 2-minute loopable underscore maintaining steady pressurized weight from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/cues/cue-hale-refinery.wav -f prompt.txt
```

---

### 13. Tamsin Rook / Silt-Breakers
- **Asset ID**: `cue-tamsin-docks`
- **Target file**: `ashmere/assets/audio/cues/cue-tamsin-docks.wav`
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Modal Home & Lead**: **G minor / D minor** — rolling tidal cello swell + distant **weathered solo violin**
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/portraits/tamsin-rook.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Salt-weathered p to mf dark chamber underscore in G minor and D minor, evoking quiet dockside resilience, blunt loyalty, and rising tidewater pressure. Built on slow, rolling tidal swells of bowed cello and contrabass beneath drifting dark modal chord clouds. Far back in the mist, a sparse solo weathered violin plays firm, grounded, aching long bowed lines — never folk, never bright — dissolving smoothly into the low strings. Continuous 2-minute loopable underscore maintaining steady coiled endurance from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out. Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/cues/cue-tamsin-docks.wav -f prompt.txt
```

---

### 14. Preceptor Julian Vane / Archive & Stillness
- **Asset ID**: `cue-vane-stillness`
- **Target file**: `ashmere/assets/audio/cues/cue-vane-stillness.wav`
- **Acoustic Space**: **Cavernous** (vast stone cathedral reverb)
- **Modal Home & Lead**: **D minor / Phrygian** — detuned cistern drone + distant **hollow bass clarinet** + ghostly choral wash
- **Vocals Policy**: **Wordless choral wash**
- **Optional Image-to-Music Hook**: `ashmere/assets/art/portraits/julian-vane.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Eerily serene, hypnotic p to mp dark chamber underscore in D minor with a cold Phrygian flat-second shadow, evoking subterranean cisterns and the heavy memory-weight of The Stillness. Built on a deep, slightly detuned hollow-fifth contrabass cistern drone and shimmering, water-warped spectral overtones. Far back in the cathedral haze, a sparse solo hollow bass clarinet drifts through slow, unnervingly calm low phrases that dissolve into immense reverb tails. Continuous 2-minute loopable underscore maintaining steady uncanny stillness from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out. An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/cues/cue-vane-stillness.wav -f prompt.txt
```

---

### 15. Sister Olenna Marrow & Pell / Cloister Vigil
- **Asset ID**: `cue-olenna-cloister`
- **Target file**: `ashmere/assets/audio/cues/cue-olenna-cloister.wav`
- **Acoustic Space**: **Cavernous** (soft, warm stone-hall cathedral reverb)
- **Modal Home & Lead**: **D Dorian / D minor** — soft stone-hall pad + distant **warm solo alto flute** + fragile breathy choral wash
- **Vocals Policy**: **Wordless choral wash**
- **Optional Image-to-Music Hook**: `ashmere/assets/art/portraits/olenna-marrow.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Tender, unsentimental p to mp chamber underscore in a gentle D Dorian and D minor blend, evoking quiet compassion and a seaside vigil lit by clay oil-lamps. Built on warm, soft-edged bowed cello sustained harmonies and drifting cathedral pad clouds. Far back in the vault, a sparse solo warm alto flute traces a fragile, unhurried two-phrase lullaby contour — gentle and human, never folk — dissolving smoothly into the stone reverb. Continuous 2-minute loopable underscore maintaining steady reverent calm from 0:00 to 2:00; no intro build, no chorus, no climax, no fade-out. An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/cues/cue-olenna-cloister.wav -f prompt.txt
```

---

## Part B — Act I Narrative Set-Pieces (6 Tracks)

### 16. Title Screen & Prologue (*The Last Autumn Barge*)
- **Asset ID**: `setpiece-title-prologue`
- **Target file**: `ashmere/assets/audio/setpieces/setpiece-title-prologue.wav`
- **Duration & Passages**: ~2:15 (`Title` → `PrologueSetup` → `PrologueBarge`)
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/plates/title-ashmere.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. A 2-minute 15-second narrative underscore in D Dorian and D minor following an autumn river barge approaching a fog-bound estuary town:
[0:00 - 0:45] Estuary Approach: Quiet pp to p slow tidal contrabass drone and warm amber D Dorian harmonic clouds drifting through sea-fog; far in the mist, a sparse solo muted violin traces Ashmere's gentle open-fifth rise and downward settle.
[0:45 - 1:30] Barge Cabin: Energy dips to hushed pp damp-timber stillness, soft bowed low-string sustain, and faint muted hull-creak texture leaving clean breathing space beneath quiet reading.
[1:30 - 2:15] Estuary Bar: Swells gently to mp and mf with open sea-mist wind, rolling tidal cello harmonies, and a firm, salt-weathered distant solo violin line, closing on a single flat, distant iron breakwater bell toll decaying into the fog.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/setpieces/setpiece-title-prologue.wav -f prompt.txt
```

---

### 17. `P2` Bottleneck — *The Sputtering Wharf* (Looping Crisis Track)
- **Asset ID**: `setpiece-p2-surge`
- **Target file**: `ashmere/assets/audio/setpieces/setpiece-p2-surge.wav`
- **Duration & Passage**: ~1:45 looping crisis underscore (`Act1_P2_Surge`)
- **Acoustic Space**: Baseline darkening into cavernous fog
- **Vocals Policy**: **Wordless choral wash** *(water-warped echo of Pell's work song bleeding through the fog)*
- **Image-to-Music Hook**: Text-only

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Pressurized mp to f crisis underscore in dark G minor and D minor, capturing a failing wharf-lantern as sea-fog surges over the Silt Docks. Built on heavy, surging bowed cello and contrabass swells, occasional uneasy harmonic dips mimicking a sputtering lantern flame, urgent strained distant solo violin pressure, and taut low muted Guild brass sustains. Woven faintly through the storm-mist, a water-warped distant alto flute echoes a fragile two-line lullaby fragment before dissolving back into the dark swell. Continuous 1-minute 45-second loopable crisis tension holding breathless dread with no resolution and no fade-out. An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/setpieces/setpiece-p2-surge.wav -f prompt.txt
```

---

### 18. `P2` Outcome A — *Divert the High Terrace Cinder-Salt* (`Act1_P2_Divert`)
- **Asset ID**: `setpiece-p2-divert`
- **Target file**: `ashmere/assets/audio/setpieces/setpiece-p2-divert.wav`
- **Duration & Passage**: ~2:00 (`Act1_P2_Divert`)
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Vocals Policy**: Strictly instrumental
- **Image-to-Music Hook**: Text-only

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. A 2-minute dramatic chamber set-piece in G minor, D Dorian, and A minor:
[0:00 - 0:40] Bucket-Brigade Surge: Urgent mf swelling dark G minor bowed cello and contrabass clouds with firm, straining distant solo violin lines pushing against encroaching fog.
[0:40 - 0:50] The Breath-Hold: Sudden drop to hushed pp near-silence — only a faint wet-ember hiss and a single breathless low sub-bass sustain hanging in empty air.
[0:50 - 1:30] Amber Flare: Act I's sole radiant f emotional peak — lush, glowing D Dorian warm harmonic swell with soaring distant solo violin and resonant warm muted French horn blossoming in full cathedral warmth as the fog flinches back.
[1:30 - 2:00] High Terrace Cold Coda: Warmth drains steadily down to p — high-passed, cool dry A minor muted brass sustain settles into austere chill as uphill lamps dim one by one.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/setpieces/setpiece-p2-divert.wav -f prompt.txt
```

---

### 19. `P2` Outcome B — *Hold the Great Lantern* (`Act1_P2_Hold`)
- **Asset ID**: `setpiece-p2-hold`
- **Target file**: `ashmere/assets/audio/setpieces/setpiece-p2-hold.wav`
- **Duration & Passage**: ~2:00 (`Act1_P2_Hold`)
- **Acoustic Space**: Cavernous fog settling under indifferent stone
- **Vocals Policy**: **Wordless choral wash** *(encroaching fog over the darkened docks)*
- **Image-to-Music Hook**: Text-only

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. A 2-minute tragic chamber set-piece in G minor and cold D Dorian:
[0:00 - 0:25] The Tired Click: Quiet p sputtering harmonic glow dims and dies cleanly to pp empty damp-timber stillness, leaving only faint cold harbour air.
[0:25 - 1:15] Shouting Into the Grey: Swells to mournful mp — a desolate, distant solo weathered violin in G minor cries long, aching lines over an encroaching hollow-fifth fog drone and submerged ghostly choral wash as the wharf goes dark.
[1:15 - 2:00] Ironic Great Lantern Coda: Violin fades into the mist; a cold, indifferent p D Dorian low kettle-hum resonance and stark, dry muted Guild brass sustain rises overhead — intact, steady, and merciless.
An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/setpieces/setpiece-p2-hold.wav -f prompt.txt
```

---

### 20. `P2` Outcome C — *Unseal the Third Pier Rite* (`Act1_P2_Rite`)
- **Asset ID**: `setpiece-p2-rite`
- **Target file**: `ashmere/assets/audio/setpieces/setpiece-p2-rite.wav`
- **Duration & Passage**: ~2:00 (`Act1_P2_Rite`)
- **Acoustic Space**: **Cavernous** (vast stone cathedral reverb)
- **Vocals Policy**: **Wordless choral wash** *(the fog answering politely)*
- **Image-to-Music Hook**: Text-only

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. A 2-minute uncanny, reverent chamber set-piece in D minor, Phrygian, and soft D Dorian:
[0:00 - 0:45] Stepping Into the Grey: Quiet p to mp — vast cavernous reverb opens around a deep, slightly detuned cistern-water contrabass drone as a distant ghostly wordless choral wash swells softly from the dark tide.
[0:45 - 1:30] Olenna's Bargain: Rises to serene mp and mf — a warm, unhurried distant solo alto flute weaves calmly inside the misty choral haze, gently parting the Phrygian tension into soft D Dorian light as the fog retreats politely.
[1:30 - 2:00] Hollow Memory Cost: Drops to pp — a brief, stark dry muted brass chill enters and immediately collapses into a hollow, slightly detuned Stillness sustain lingering in vast silence.
An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/setpieces/setpiece-p2-rite.wav -f prompt.txt
```

---

### 21. Act I → Act II Handoff (*The Rationing Begins*)
- **Asset ID**: `setpiece-act2-handoff`
- **Target file**: `ashmere/assets/audio/setpieces/setpiece-act2-handoff.wav`
- **Duration & Passage**: ~1:45 (`Act2_Start`)
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/plates/act-2-the-rationing.webp`

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. A 1-minute 45-second solemn transition set-piece in somber D minor closing Act I and ushering in winter curfew:
[0:00 - 0:35] Fog-Locked Morning: Quiet pp to p heavy D minor mist pad and bowed low-string drone, pierced twice by a sparse, far-distant iron handbell tolling morning curfew through wet air.
[0:35 - 1:15] The Rationing Settles: Gentle p to mp — Ashmere's distant solo muted violin returns with its open-fifth motif, now slower, thinner, and darkening gradually under a closing warm low-pass haze.
[1:15 - 1:45] The Last Barge Is Long Gone: Drops to pp — solo violin dissolves into Greaves's unfinished three-note distant muted clarinet echo suspended over deep tidal sub-bass, fading cleanly into winter stillness.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/setpieces/setpiece-act2-handoff.wav -f prompt.txt
```

---

### 27. The Bunker Governor (Act II Boss Set-Piece — Loopable)
- **Asset ID**: `setpiece-bunker-governor`
- **Target file**: `ashmere/assets/audio/setpieces/setpiece-bunker-governor.wav`
- **Duration & Passage**: Loopable (`Act2_Boss_Battle`)
- **Acoustic Space**: Claustrophobic Refinery Boiler Vault (heavy damp brick-and-iron resonance)
- **Vocals Policy**: Strictly instrumental
- **Optional Image-to-Music Hook**: `ashmere/assets/art/districts/salt-refinery.webp`

```text
Dark industrial chamber score in D minor, 108 BPM mechanical dread, deeply resonant inside a cavernous damp brick-and-iron salt-refinery boiler vault. Heavy muted low brass and cast-iron piston ostinato locking into a relentless clockwork pulse, underpinned by grinding bowed contrabass drones, muffled furnace percussion, and tense metallic steam-valve overtones. Dark, weighty, and oppressive — never bright, never heroic, never synth-EDM. Consistent intensity suitable for seamless boss-battle looping. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3.5 --body '{"response_format":{"type":"audio","mime_type":"audio/wav"}}' \
  --out ashmere/assets/audio/setpieces/setpiece-bunker-governor.wav -f prompt.txt
```
