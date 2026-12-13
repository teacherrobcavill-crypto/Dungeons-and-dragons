# Design the Sonic Style Bible and Character/Faction Leitmotif Matrix

Type: grilling
Status: resolved
Blocked-by: 01-audit-act1-passages-and-dialogue-arcs.md, 02-research-lyria-35-prompting-patterns.md

## Question

Using the Act I passage/dialogue inventory (`01-audit-act1-passages-and-dialogue-arcs.md`) and Lyria 3.5 prompting patterns (`02-research-lyria-35-prompting-patterns.md`), lock *Ashmere*’s canonical musical grammar:
1. **Shared Lyria 3.5 Style Prefix** (the sonic equivalent of `ashmere/art-prompts/01-style-bible.md`): acoustic space, recording texture, harmonic language, dynamic ceiling, and anti-cliché negative constraints.
2. **Core Thematic Motifs**: Musical DNA for *Ashmere* (amber warmth vs. salt-damp decay), *The Stillness* (memory-weight, not generic horror), and *Surveyor Alistair Greaves* (ghost-echo motif).
3. **Faction & Cast Leitmotif Matrix**: Distinct lead instrument, register, tempo feel, harmonic color, and Act I arc expression for all 3 Factions (*Lamplighters' Guild*, *Silt-Breakers*, *Quiet Congregation*) and all 7 living NPCs (**Maren Voss**, **Corvin Hale**, **Tamsin Rook**, **Garrick Fenner**, **Sister Olenna Marrow**, **Preceptor Julian Vane**, **Nessa Kestrel**) so their themes interlock without clashing and have room to darken across Acts II–IV.
4. **Glossary alignment**: Record any new canonical audio/music terms in `GLOSSARY.md` if needed.

## Answer

Locked *Ashmere*’s canonical musical grammar, pivoting the overall sonic palette to **dark ambient electronica with solo traditional instruments (violins, brass, woodwinds) tucked inside a warm, tape-weathered synthesized bed**—for both music cues and atmospheres, with **strictly no folk music**.

### 1. Core Sonic Pillars & Verbatim Shared Lyria 3.5 Style Prefix

- **Palette & Mix Balance**: Warm, tape-weathered analog ambient electronica (slow-breathing analog synth pads, deep tidal sub-bass drones, subtle modular pulses/textures, faint tape warmth) with solo **violins, brass, and woodwinds** woven *inside* and *under* the synthesized bed rather than front-and-center classical concertos. Strictly no folk music, EDM beats, or synthwave arpeggios.
- **Acoustic Space & Recording Texture**: Intimate, close-miked damp stone-and-timber room with natural dry-to-medium decay as the baseline across all tracks. Cavernous stone-hall reverberation is reserved *exclusively* for The Sunken Archive, The Cloister of Ash, and Stillness moments so those spaces feel noticeably hollower on entry.
- **Harmonic Home & Modal Color**: Centered on **D minor / D Dorian** (with closely related **A minor** and **G minor** for contrast). Uses open fifths and modal harmony: **D Dorian** (warm raised 6th) for amber lantern/hearthlight moments, and stark hollow fifths / **Phrygian flat-2nd** tension for salt-damp dread and *The Stillness*.
- **Dynamic Ceiling (Reading-First Restraint)**: Chamber-scale ceiling (`pp` to `mf` across all hubs and dialogues, peaking at `f` *only* on the `P2` *Sputtering Wharf* surge and `Divert` flare). Drama is carried by bow pressure, filter/tempo tightening, metallic resonance, and hard drops to near-silence—never epic brass walls or trailer drums.
- **Slot 1 — Verbatim Shared Sonic Palette Prefix**:
  > `Atmospheric dark ambient electronica underscore with warm tape-weathered analog synth pads, deep sub-bass drones, and sparse solo traditional instruments tucked inside the mix, recorded in an intimate damp stone-and-timber acoustic space with natural decay and chamber-scale restraint.`
- **Slot 4 — Negative Constraints (Strictly Instrumental tracks)**:
  > `No folk music, no acoustic guitar, no banjo, no fiddle jigs, no EDM beats, no synthwave arpeggios, no epic orchestral brass walls, no trailer drums. Instrumental only, no vocals, no singing, no lyrics, no spoken words.`
- **Slot 4 — Wordless-Vocal Override (Quiet Congregation & Stillness tracks only)**:
  > `Distant, reverb-soaked wordless unison vocalise blended deep in the stone-hall synth pad like an atmospheric instrument. Strictly wordless vocalise only — no lyrics, no intelligible words, no lead singer. No folk music, no acoustic guitar, no EDM beats, no epic brass walls.`

### 2. Core Thematic Motifs

- ***Ashmere* (Town Motif — Amber Warmth vs. Salt-Damp Decay)**: Warm, slow-breathing analog pad in **D Dorian** (amber lantern glow) resting over a low, salt-damp sub-bass estuary drone, with a sparse **solo muted violin** tracing an open-fifth rise that settles gently downward—warm at *The Tallow & Tin*, thinning out as wards ration or darken.
- ***The Stillness* (Memory-Weight, Not Monster-Horror)**: Cold, slightly detuned hollow-fifth synth drone in **D minor / Phrygian tint** + **distant, reverb-soaked wordless unison vocalise** + water-warped, slowed fragments of a **solo woodwind/violin** phrase (echoing Pell’s two-line motif without lyrics). Never dissonant horror screeches or industrial monster drones.
- ***Surveyor Alistair Greaves* (Ghost-Echo Motif)**: An **unfinished, questioning 3-note solo woodwind phrase** (muted clarinet or alto flute) suspended over a quiet, pulsing tape-delay synth echo that never resolves onto the tonic—mirroring his blank signature line (*"blank and patient, like a held-open door"*).

### 3. Canonical Diegetic Anchors (Prose-Native Recurring Sounds)

All four prose-native sounds are canonized in the Style Bible for consistent use across Atmosphere Beds (Ticket 04) and Set-Pieces/Spotting (Ticket 05):
1. **The Great Lantern’s low kettle-hum** (Lantern Square warmth + ironic `P2_Hold` coda)
2. **The breakwater bell** (Prologue estuary arrival + `_coreCount === 3` pre-climax alarm rhythm)
3. **The Watchtower beacon ticking** (`Hub_Watchtower` + `P1` moral suspension)
4. **Pell’s two-line work song** (`Cloister_Vigil` intimacy → tragic callback in `P2_Surge`)

### 4. Faction & Cast Leitmotif Matrix (Faction-Family + Pragmatist/Hardliner Split)

Each Faction owns one traditional instrument family over a signature synthesized bed; its Pragmatist plays the warmer/human face while its Hardliner plays the starker/hard-edged face. **Nessa Kestrel** and **Alistair Greaves** hold independent solo voices.

| Group / Cast | Lead Solo Instrument | Synthesized Bed | Key / Tempo Feel | Act I Arc Expression |
| :--- | :--- | :--- | :--- | :--- |
| **Lamplighters' Guild** | **Solo Brass** | Dry, disciplined ticking/pulsing analog bed | D minor / A minor, 70–78 BPM | Order, ledger precision, pressurized control |
| — **Maren Voss** *(Pragmatist)* | Solo **muted French horn / flugelhorn** | Tight, dry, quietly ticking analog pulse | D minor → D Dorian soften, 72–76 BPM | Crisp, exhausted guard; softens to warm open fifth when she trusts you (`Audit_Weights`, `P1_Maren`) |
| — **Corvin Hale** *(Hardliner)* | Low solo **muted trombone / bass brass** | Heavy low-pass sub-bass furnace drone + metallic hiss | A minor / D minor, 68–72 BPM | Industrial, unsentimental weight; strips percussion to taut sub-bass during `Refinery_Figures` |
| **Silt-Breakers** | **Solo Bowed Strings** | Rolling, gritty tidal analog synth & sub-bass | G minor / D minor, 74–84 BPM | Salt-weathered resilience, rising pressure |
| — **Tamsin Rook** *(Pragmatist)* | Solo **weathered violin** (firm, grounded bowing) | Rolling tidal analog pad + steady low pulse | G minor / D Dorian, 74–80 BPM | Blunt, protective warmth; opens into raw grief on `P1_Tamsin` and surges at `P2_Surge`/`Divert` |
| — **Garrick Fenner** *(Hardliner)* | Solo **taut violin** (dry harmonics, *sul ponticello* edge) | Restless, syncopated dark modular bass pulse | G minor, 78–84 BPM | Sardonic, coiled tension; locks into stark driven rhythm after `P1_Tamsin` |
| **Quiet Congregation** | **Solo Woodwinds** | Cavernous, stone-hall ambient pad + distant wordless vocalise | D minor / Phrygian tint, 58–66 BPM | Memory-weight, quiet reverence, uncanny stillness |
| — **Sister Olenna Marrow** *(Pragmatist)* | Solo **warm alto flute / low clarinet** | Gentle resonant stone-hall pad + faint breathy hum | D Dorian / D minor, 60–64 BPM | Grounded, unsentimental compassion; holds calm center during `P2_Rite` |
| — **Preceptor Julian Vane** *(Hardliner)* | Solo **hollow bass clarinet** | Deep, slightly detuned cistern-water synth drone + distant unison vocalise | D minor / Phrygian, 56–62 BPM | Eerily serene, hypnotic, unnervingly still |
| **Neutral Anchor** | | | | |
| — **Nessa Kestrel** *(Tallow & Tin)* | Subtle dry **solo oboe** (or warm clarinet) | Cozy, amber-warm analog pad (soft felt/Rhodes-like texture) | D Dorian, 66–72 BPM | Dry-humored hearth intimacy; strips to bare warm stillness when she taps the cracked hearthstone |

- **Local Act I Cast**: **Sergeant Ilse Brand** (Watchtower) uses the Guild’s dry ticking bed + sparse muted horn minimalism; **Pell** uses a fragile solo woodwind / wordless-vocalise two-line phrase over cold mist pad.
- **Acts II–IV Evolution Room**: Warm analog pads darken via closing low-pass filters, solo traditional instruments detune/fragment or sink deeper into cavernous reverb, and the Stillness wordless vocalise gradually creeps into faction beds as wards fail.

### 5. Glossary Alignment

Keep `.scratch/long-form-adventure/GLOSSARY.md` pure narrative/world lore; define canonical audio production terms (**Atmosphere Bed**, **Score Cue**, **Leitmotif**, **Diegetic Anchor**, **Narrative Stinger**, **Shared Sonic Palette Prefix**) inside `ashmere/music-prompts/01-sonic-style-bible.md`.
