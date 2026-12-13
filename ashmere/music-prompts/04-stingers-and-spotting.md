# Ashmere — Narrative Stingers & Act I Passage Spotting Sheet (04)

> **Count**: **5 Narrative Stingers** (`lyria-3-clip-preview`, fixed 30s MP3 trimmed in post to 4–8s decay tail; text-only) + **Complete 55-Passage Act I Spotting Sheet** + **6 Canonical Silence/Duck Pivots**  
> **Target folder**: `ashmere/assets/audio/stingers/`  
> **Stinger Trim Rule**: `lyria-3-clip-preview` always outputs 30 seconds. Each prompt front-loads a single 3–5 second musical gesture followed by a long natural reverb decay. Trim the raw MP3 at the end of its natural tail (typically 5–8s) with `ffmpeg -i raw.mp3 -ss 0 -t 6.5 -af "afade=t=out:st=4.8:d=1.7" final.ogg` (or regenerate on `lyria-3.5` WAV if MP3 tail artifacts appear).

---

## Part A — Narrative Stingers (5 Clips)

### 22. Clue / Ledger Discovery
- **Asset ID**: `stinger-clue-discovery`
- **Target file**: `ashmere/assets/audio/stingers/stinger-clue-discovery.ogg` *(raw: `stinger-clue-discovery-raw.mp3`)*
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Vocals Policy**: Strictly instrumental
- **Fires On**: `Act1_Audit_Signature` (`ledger-extract`), `Act1_Watch_Lockbox` (`sluice-map`), `Act1_Archive_Translate`, `Act1_Calling_SeawallEnd`, `Act1_Calling_CensusEnd`, `Act1_Calling_PinchersEnd`.

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Short dark chamber musical stinger in D minor:
[0:00 - 0:04] A single decisive quiet flourish: a crisp distant solo muted clarinet lifting from D minor onto a clear, haunting open fifth over a soft warm bowed-cello harmonic swell.
[0:04 - 0:30] Long, natural acoustic stone-hall reverb tail decaying smoothly into quiet stillness with no new notes, no second phrase, and no return of sound.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3-clip-preview -f prompt.txt \
  --out ashmere/assets/audio/stingers/stinger-clue-discovery-raw.mp3
```

---

### 23. Dread Reveal
- **Asset ID**: `stinger-dread-reveal`
- **Target file**: `ashmere/assets/audio/stingers/stinger-dread-reveal.ogg` *(raw: `stinger-dread-reveal-raw.mp3`)*
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Vocals Policy**: Strictly instrumental
- **Fires On**: `Act1_Watch_Lining` & `Act1_Watch_Knife` (paupers'-ward receipt), `Act1_Refinery_Casks` (bread-warm ash-casks — sole stinger so two stingers never stack), `Act1_Docks_Garrick` (stone-plink omen).

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Short ominous dark chamber musical stinger in D minor with a cold Phrygian flat-second shadow:
[0:00 - 0:05] A single chilling gesture: a cold bowed-metal harmonic sustain paired with a sudden, deep bowed contrabass sub-bass drop settling onto an unsettled D minor flat-second interval.
[0:05 - 0:30] Long, hollow natural reverb tail decaying smoothly into cold stillness with no new notes, no second phrase, and no return of sound.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3-clip-preview -f prompt.txt \
  --out ashmere/assets/audio/stingers/stinger-dread-reveal-raw.mp3
```

---

### 24. Stillness Exposure (`$stillness + 1`)
- **Asset ID**: `stinger-stillness-exposure`
- **Target file**: `ashmere/assets/audio/stingers/stinger-stillness-exposure.ogg` *(raw: `stinger-stillness-exposure-raw.mp3`)*
- **Acoustic Space**: **Cavernous** (vast stone cathedral reverb)
- **Vocals Policy**: **Wordless choral wash**
- **Fires On**: All 3 Act I `$stillness + 1` triggers — `Act1_Archive_Listen` (fail), `Act1_Cloister_Tend` (fail), `Act1_P2_Rite` (unconditional).

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: vast, distant cavernous stone cathedral reverberation with immense ghostly decay tails, everything wet, hollow, and recessed in the far distance. Short uncanny musical stinger in cold D minor:
[0:00 - 0:05] A single eerie memory-weight swell: a hollow, slightly detuned downward pitch-drop in deep cistern contrabass blooming into an extremely distant, heavily reverbed ghostly wordless choral wash.
[0:05 - 0:30] Immense, wet cavernous cathedral reverb tail decaying smoothly into ghostly stillness with no new notes, no second phrase, and no return of sound.
An extremely distant, heavily reverbed ghostly wordless choral wash buried deep in the background haze like a misty cathedral resonance — very quiet, wet, and far away, never upfront, never dry, no solo singer, no lead vocal, no lyrics, no intelligible words. Strictly beatless, unmeasured, free-time ambient drone. No drums, no percussion, no beat, no rhythm section.
```

```bash
gemini-api music -m lyria-3-clip-preview -f prompt.txt \
  --out ashmere/assets/audio/stingers/stinger-stillness-exposure-raw.mp3
```

---

### 25. Pillar Choice Weight (`P1` Lock)
- **Asset ID**: `stinger-pillar-weight`
- **Target file**: `ashmere/assets/audio/stingers/stinger-pillar-weight.ogg` *(raw: `stinger-pillar-weight-raw.mp3`)*
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Vocals Policy**: Strictly instrumental
- **Fires On**: Locking `P1` — `Act1_P1_Maren`, `Act1_P1_Tamsin`, `Act1_P1_Sealed`.

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Short solemn dark chamber musical stinger in D minor:
[0:00 - 0:05] A single grave, resolute gesture: a low distant muted French horn and bass brass fifth swelling beneath one deep, warm distant bronze bell toll over bowed contrabass sustain.
[0:05 - 0:30] Long, dignified natural reverb tail decaying smoothly into quiet stillness with no new notes, no second phrase, and no return of sound.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3-clip-preview -f prompt.txt \
  --out ashmere/assets/audio/stingers/stinger-pillar-weight-raw.mp3
```

---

### 26. Breakwater Bell & Sputtering Gutter
- **Asset ID**: `stinger-breakwater-gutter`
- **Target file**: `ashmere/assets/audio/stingers/stinger-breakwater-gutter.ogg` *(raw: `stinger-breakwater-gutter-raw.mp3`)*
- **Acoustic Space**: Baseline (distant misty stone-and-timber hall)
- **Vocals Policy**: Strictly instrumental
- **Fires On**: `Hub_LanternSquare` (`_coreCount === 3` pre-climax alarm) and `Act1_P2_Surge` (*"The lantern gutters. Everyone looks at you."*).

```text
Beatless ambient drone and dark chamber music, distant and deeply reverberant, built on slowly evolving misty harmonic clouds, drifting modal chords, and shifting spectral overtones, with sparse solo acoustic instruments far back in the mix, washed in long atmospheric reverb and dissolved inside the harmonic haze — never close-miked, never dry, never upfront. Acoustic space: distant, misty stone-and-timber hall with deep atmospheric reverb, recessed far-field perspective, and soft high-frequency roll-off so every element sits gently in the background. Short stark dark ambient musical stinger in D minor:
[0:00 - 0:05] A single flat, distant iron breakwater bell toll striking through wet sea-fog while a warm amber low harmonic pad sags and gutters downward like a dying lamp flame.
[0:05 - 0:30] Long, cold metallic reverb tail decaying smoothly into quiet mist with no new notes, no second phrase, and no return of sound.
Strictly beatless, unmeasured, free-time ambient drone with continuous unbroken sustain. No drums, no percussion, no beat, no rhythm section. Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3-clip-preview -f prompt.txt \
  --out ashmere/assets/audio/stingers/stinger-breakwater-gutter-raw.mp3
```

---

### 28. Boiler Overpressure Rupture (Act II Boss Phase 2 Stinger)
- **Asset ID**: `stinger-overpressure`
- **Target file**: `ashmere/assets/audio/stingers/stinger-overpressure.ogg` *(raw: `stinger-overpressure-raw.mp3`)*
- **Acoustic Space**: Claustrophobic Refinery Boiler Vault (heavy iron-and-brick reverb)
- **Vocals Policy**: Strictly instrumental
- **Fires On**: *The Bunker Governor* Phase 2 transition (*"OVERPRESSURE — BOILER RUPTURE!"*).

```text
Dark industrial chamber musical stinger in D minor inside a resonant cast-iron and damp brick boiler vault:
[0:00 - 0:05] A sharp, tense cast-iron steam-valve shriek and muted brass dissonance resolving immediately into one massive, deep resonant cast-iron boiler-bell toll over a dark bowed contrabass drop.
[0:05 - 0:30] Long, heavy metallic iron reverb tail decaying cleanly into quiet furnace stillness with no new notes, no second phrase, and no return of sound.
Instrumental only, no vocals, no singing, no lyrics, no spoken words.
```

```bash
gemini-api music -m lyria-3-clip-preview -f prompt.txt \
  --out ashmere/assets/audio/stingers/stinger-overpressure-raw.mp3
```

---

## Part B — The 6 Canonical Silence & Duck Pivots

Smooth crossfades are the default across all passages. Hard silence drops and steep ducks are reserved **exclusively** for these 6 dramatic moments so they hit with maximum weight:

| Pivot # | Passage(s) | Exact Narrative Trigger | Audio Engine Action |
| :--- | :--- | :--- | :--- |
| **#1** | `Act1_Audit_Press` (pass) | Maren: *"Because he could add."* | Drop `cue-maren-audit` cleanly to bare dry `bed-high-terrace`; re-enter low on *"Ask the man who makes it."* |
| **#2** | `Act1_Watch_Lining` / `Act1_Watch_Knife` | Discovering `deputy-note` (*"paupers' ward of the Cloister, forty weight of ash"*) / Brand wiping her knife | Hard cut `cue-greaves-investigation` to cold silence over `bed-watchtower` + fire `stinger-dread-reveal`. |
| **#3** | `Act1_Refinery_Figures` | Surveyor reading numbers flatly (*"Voss keeps a clean book. Cleaner than she should."*) | Duck `cue-hale-refinery` sharply (`-10 dB` + low-pass) to taut `pp` sub-bass quiet. |
| **#4** | `Act1_Nessa_Truth` | Nessa tapping the cracked hearthstone (*"Don't make me wrong."*) | Duck/strip `cue-nessa-hearth` to bare warm `bed-lantern-square` hearth stillness. |
| **#5** | `Act1_P1_Maren` | Maren burning the receipt in the dry hearth | Drop `cue-maren-audit` to bare `bed-high-terrace` room stillness + fire `stinger-pillar-weight`. |
| **#6** | `Act1_P2_Surge` | *"The lantern gutters. Everyone looks at you."* | Hard cut/duck `setpiece-p2-surge` + fire `stinger-breakwater-gutter`, holding near-silence while the player chooses `P2`. |

---

## Part C — Complete Act I Passage-by-Passage Spotting Sheet (All 55 Passages)

> **Core Layering Rules**:
> - **District Hubs (`$inScene === false`)**: Play the district's **Atmosphere Bed solo** (plus `bed-ward-fog-surge` overlay or replacement per [02-atmospheres.md](02-atmospheres.md)). No Score Cue on hub navigation.
> - **Scenes (`$inScene === true`)**: Layer the scene's **Score Cue** cleanly over the active Atmosphere Bed.
> - **No Stinger Stacking**: Never fire two stingers on the same beat (e.g., on `Act1_Refinery_Casks`, prioritize `stinger-dread-reveal` as sole punctuation).

### 1. Title & Prologue (`00-title-and-prologue.twee` — 4 passages)

| Passage | Atmosphere Bed | Score Cue / Set-Piece | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Title` | *(embedded in set-piece)* | `setpiece-title-prologue` `[0:00-0:45]` | Slow estuarine fog drone + *Ashmere* open-fifth muted violin. |
| `PrologueSetup` | *(embedded in set-piece)* | `setpiece-title-prologue` `[0:45-1:30]` | Dip to `pp` damp-timber cabin stillness under form choices. |
| `PrologueBarge` | *(embedded in set-piece)* | `setpiece-title-prologue` `[1:30-2:15]` | Wind + weathered violin swell → flat breakwater bell on Tamsin's closing question. |
| `PrologueArrival` | `bed-lantern-square` | `cue-nessa-hearth` | Crossfade from estuary cold into amber *Tallow & Tin* warmth; subtle chill on *"Greaves had the same room."* |

### 2. District Hubs (`01-hubs-skeleton.twee` — 7 hubs, Bed Solo)

| Passage | Atmosphere Bed | Score Cue | Dynamic / Ward Shift Notes |
| :--- | :--- | :--- | :--- |
| `Hub_LanternSquare` | `bed-lantern-square` | *(none)* | When `_coreCount === 3`: layer `bed-ward-fog-surge` (`pp`) + fire `stinger-breakwater-gutter` (market goes dead quiet). |
| `Hub_Watchtower` | `bed-watchtower` | *(none)* | Exposed estuary wind + distant beacon-cage resonance. |
| `Hub_SunkenArchive` | `bed-sunken-archive` | *(none)* | Cavernous cistern silence; strictly instrumental. |
| `Hub_SaltRefinery` | `bed-salt-refinery` | *(none)* | Claustrophobic brick-room furnace hum & steady steam hiss. |
| `Hub_SiltDocks` | `bed-silt-docks` | *(none)* | Starts `Rationed`. Post-`P2_Divert` (`Lit`): warm steady pad; Post-`P2_Hold` (`Dark`): replace with `bed-ward-fog-surge` solo. |
| `Hub_CloisterOfAsh` | `bed-cloister-of-ash` | *(none)* | First wordless choral wash appearance (Pell singing faintly inside). |
| `Hub_HighTerrace` | `bed-high-terrace` | *(none)* | Driest room in Act I. Post-`P2_Divert` (`Rationed`): layer `bed-ward-fog-surge` (`pp`). |

### 3. Core Lead 1: Guild Hall Audit (`act1/10-lead-audit.twee` — 4 passages)

| Passage | Atmosphere Bed | Score Cue | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_Audit_Start` | `bed-high-terrace` | `cue-maren-audit` | Smooth entry on pen click; crisp exhausted guard. |
| `Act1_Audit_Weights` | `bed-high-terrace` | `cue-maren-audit` | Smooth hold; gentle open-fifth soften on pass (*"her shoulders come down half an inch"*). |
| `Act1_Audit_Press` | `bed-high-terrace` | `cue-maren-audit` | **PIVOT #1 (Silence Drop on Pass)**: Drop `cue-maren-audit` to bare dry Terrace stillness on *"Because he could add"*; re-enter low on *"Ask the man who makes it."* |
| `Act1_Audit_Signature` | `bed-high-terrace` | `cue-maren-audit` | Fire `stinger-clue-discovery` on receiving `ledger-extract` (Greaves's blank line + heavy stamp). |

### 4. Core Lead 2: Watchtower Lockbox (`act1/20-lead-watchtower.twee` — 7 passages)

| Passage | Atmosphere Bed | Score Cue | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_Watch_Start` | `bed-watchtower` | `cue-greaves-investigation` | Smooth entry; dice stop clattering under beacon-cage air. |
| `Act1_Watch_Lean` | `bed-watchtower` | `cue-greaves-investigation` | Smooth hold (Ex-Warden camaraderie or standoff). |
| `Act1_Watch_Talk` | `bed-watchtower` | `cue-greaves-investigation` | Smooth hold; subtle eerie swell on *"It hums at night."* |
| `Act1_Watch_Writ` | `bed-watchtower` | `cue-greaves-investigation` | Smooth hold; cool institutional tension. |
| `Act1_Watch_Lockbox` | `bed-watchtower` | `cue-greaves-investigation` | Fire `stinger-clue-discovery` on opening box & taking `sluice-map` (*"ask the burner"*). |
| `Act1_Watch_Lining` | `bed-watchtower` | *(cut to silence)* | **PIVOT #2 (Hard Silence + Dread)**: Cut `cue-greaves-investigation` to cold silence + fire `stinger-dread-reveal` on discovering `deputy-note` (*"paupers' ward of the Cloister, forty weight of ash"*). |
| `Act1_Watch_Knife` | `bed-watchtower` | *(cut to silence)* | **PIVOT #2 (Hard Silence + Dread)**: Same cut + `stinger-dread-reveal` as Brand wipes her knife (*"Funny thing to burn in a lantern"*). |

### 5. Core Lead 3: Salt-Refinery (`act1/30-lead-refinery.twee` — 5 passages)

| Passage | Atmosphere Bed | Score Cue | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_Refinery_Start` | `bed-salt-refinery` | `cue-hale-refinery` | Smooth heavy entry with Corvin Hale. |
| `Act1_Refinery_Standoff` | `bed-salt-refinery` | `cue-hale-refinery` | Smooth hold; furnace-heat tension. |
| `Act1_Refinery_Carters` | `bed-salt-refinery` | `cue-hale-refinery` | Smooth hold (Fixer cap slip-in or standoff). |
| `Act1_Refinery_Figures` | `bed-salt-refinery` | `cue-hale-refinery` *(ducked)* | **PIVOT #3 (Duck to Taut Sub-Bass)**: Duck sharply to taut `pp` sub-bass quiet as Surveyor reads numbers flatly (*"Voss keeps a clean book. Cleaner than she should."*). |
| `Act1_Refinery_Casks` | `bed-salt-refinery` | `cue-hale-refinery` | Fire `stinger-dread-reveal` as sole punctuation on the bread-warm ash-casks (`P. ward — vol.`). |

### 6. Optional Storylets & Calling Beats (`act1/40-optional-storylets.twee` — 19 passages)

| Passage | Atmosphere Bed | Score Cue | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_Docks_Barge` | `bed-silt-docks` | `cue-tamsin-docks` | Smooth entry in *Patience*'s hold. |
| `Act1_Docks_Haul` | `bed-silt-docks` | `cue-tamsin-docks` | Smooth hold (camaraderie on pass; brief cold dip on fail dunk). |
| `Act1_Docks_Hull` | `bed-silt-docks` | `cue-tamsin-docks` | Smooth quiet hold (*"makes them forget how to hold"*). |
| `Act1_Docks_Garrick` | `bed-silt-docks` | `cue-tamsin-docks` | Fire `stinger-dread-reveal` on Garrick's stone-plink omen (*"Try to last longer"*). |
| `Act1_Archive_Vane` | `bed-sunken-archive` | `cue-vane-stillness` | Crossfade into cavernous ghostly choral wash as cistern water ripples. |
| `Act1_Archive_Translate` | `bed-sunken-archive` | `cue-vane-stillness` | Fire `stinger-clue-discovery` on *"the ash is still owed its remembering."* |
| `Act1_Archive_Listen` | `bed-sunken-archive` | `cue-vane-stillness` | On fail (`resolve < 3`, `$stillness + 1`): fire `stinger-stillness-exposure` (forgets own name). |
| `Act1_Cloister_Vigil` | `bed-cloister-of-ash` | `cue-olenna-cloister` | Smooth intimate entry with Pell's two-line work song echo. |
| `Act1_Cloister_Tend` | `bed-cloister-of-ash` | `cue-olenna-cloister` | Warm lift on Pell's laugh (pass); on fail (`resolve < 3`, `$stillness + 1`): fire `stinger-stillness-exposure`. |
| `Act1_Cloister_Lore` | `bed-cloister-of-ash` | `cue-olenna-cloister` | Quiet reverent hold on Olenna's thesis (*"it's trying to hand some back"*). |
| `Act1_Nessa_Tea` | `bed-lantern-square` | `cue-nessa-hearth` | Warm hearth crossfade. |
| `Act1_Nessa_Truth` | `bed-lantern-square` | `cue-nessa-hearth` *(stripped)* | **PIVOT #4 (Strip to Warm Stillness)**: Strip solo oboe down to bare warm hearth stillness when Nessa taps the cracked hearthstone (*"Don't make me wrong."*). |
| `Act1_Nessa_Gossip` | `bed-lantern-square` | `cue-nessa-hearth` | Smooth warm banter hold. |
| `Act1_Calling_Seawall` | `bed-watchtower` | `cue-greaves-investigation` | Ex-Warden stoic patrol. |
| `Act1_Calling_SeawallEnd` | `bed-silt-docks` | `cue-greaves-investigation` | Quiet heavy realization (*"robbing the town's wall"*); fire `stinger-clue-discovery`. |
| `Act1_Calling_Census` | `bed-sunken-archive` | `cue-vane-stillness` | Archivist drowned-ledger examination. |
| `Act1_Calling_CensusEnd` | `bed-sunken-archive` | `cue-vane-stillness` | Vast historical chill; fire `stinger-clue-discovery`. |
| `Act1_Calling_Pinchers` | `bed-silt-docks` | `cue-tamsin-docks` | Fixer nocturnal surveillance. |
| `Act1_Calling_PinchersEnd` | `bed-silt-docks` | `cue-tamsin-docks` | Cool underworld poise; fire `stinger-clue-discovery`. |

### 7. Pillars (`P1`, `P2`) & Act II Handoff (`act1/50-pillars-and-handoff.twee` — 9 passages)

| Passage | Atmosphere Bed | Score Cue / Set-Piece | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_P1_DeputyNote` | `bed-watchtower` | `cue-greaves-investigation` | Suspended moral stillness on top step; beacon-cage air behind. |
| `Act1_P1_Maren` | `bed-high-terrace` | `cue-maren-audit` → *(silence)* | **PIVOT #5 (Drop to Dry Stillness)**: Drop `cue-maren-audit` to dry room stillness as Maren burns the receipt + fire `stinger-pillar-weight`. |
| `Act1_P1_Tamsin` | `bed-silt-docks` | `cue-tamsin-docks` | Raw grief hardening into steel + fire `stinger-pillar-weight`. |
| `Act1_P1_Sealed` | `bed-watchtower` | `cue-greaves-investigation` | Lonely institutional resolve + fire `stinger-pillar-weight`. |
| `Act1_P2_Surge` | `bed-silt-docks` + `bed-ward-fog-surge` | `setpiece-p2-surge` *(loop)* | **PIVOT #6 (Hard Cut/Duck)**: Full Act I crisis build (with Pell's work-song callback) → hard cut/duck + fire `stinger-breakwater-gutter` on *"The lantern gutters. Everyone looks at you."* |
| `Act1_P2_Divert` | `bed-silt-docks` | `setpiece-p2-divert` `[0:00-2:00]` | Bucket brigade → 10s breath-hold → sole Act I `f` amber flare → cold Terrace coda. |
| `Act1_P2_Hold` | `bed-ward-fog-surge` | `setpiece-p2-hold` `[0:00-2:00]` | Small tired click → desolate violin in the grey → ironic Great Lantern kettle-hum coda. |
| `Act1_P2_Rite` | `bed-ward-fog-surge` | `setpiece-p2-rite` `[0:00-2:00]` | Third pier chorus → Olenna's alto flute bargain → hollow memory cost + fire `stinger-stillness-exposure` (`$stillness + 1`). |
| `Act2_Start` | `bed-lantern-square` + `bed-ward-fog-surge` | `setpiece-act2-handoff` `[0:00-1:45]` | Fog-locked morning + Guild crier handbell → thinning *Ashmere* motif → *"The last barge is long gone."* |
