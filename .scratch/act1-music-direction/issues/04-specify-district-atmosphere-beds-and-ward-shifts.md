# Specify Act I District Atmosphere Beds and Ward-State Sonic Shifts

Type: grilling
Status: resolved
Blocked-by: 01-audit-act1-passages-and-dialogue-arcs.md, 03-design-sonic-style-bible-and-leitmotif-matrix.md

## Question

Using the Act I passage inventory (`01-audit-act1-passages-and-dialogue-arcs.md`) and locked Sonic Style Bible (`03-design-sonic-style-bible-and-leitmotif-matrix.md`), define the ~8 loopable **Atmosphere Beds** for Act I:
1. **Lantern Square (Hub)** + **6 Spoke Districts** (*The Watchtower*, *The Sunken Archive*, *The Salt-Refinery*, *The Silt Docks*, *The Cloister of Ash*, *The High Terrace*): exact environmental soundscape layers, acoustic space, subtle tonal anchor (if any), and how each district contrasts clearly when the player travels on the Region Map.
2. **Ward Lantern Status shifts (`Lit` → `Rationed` → `Dark` / Fog Surge)**: How the **Silt Docks** (starting `Rationed` in Act I) and the `Rationed/Dark Fog Surge` overlay bed sonically signal dimming safety and rising Stillness without fatiguing the reader.
3. **Image-to-music hooks**: Which district banners in `ashmere/assets/art/districts/` pair cleanly with each bed.

## Answer

Locked the **8 loopable Act I Atmosphere Beds** (7 District Beds + 1 dual-purpose `Ward Shift: Rationed / Dark Fog Surge` bed), designed for seamless `lyria-3.5` WAV looping at `pp`–`p` dynamic ceiling.

### 1. Core Design Rules for Atmosphere Beds

- **Harmonic-Drone First, Melody-Free**: Every Atmosphere Bed is anchored to a single sustained modal pedal or open fifth (mostly **D**, with **A** or **G** where faction-aligned), built from tape-weathered analog synth pads + district environmental/diegetic textures + at most ultra-sparse, non-melodic solo instrument *breaths/sustains*. No melodies or chord progressions, so every bed reads richly alone on the Region Map and sits cleanly beneath any D-minor/Dorian Score Cue without harmonic clashes.
- **Exact 8-Asset Budget**: **7 District Beds** (one per hub, with *The Silt Docks* starting in its Act I `Rationed` state) + **1 `Ward Shift: Rationed / Dark Fog Surge` bed**. Dynamic pre-climax states (such as `Hub_LanternSquare` at `_coreCount === 3`) are handled by crossfading/layering the `Fog Surge` bed with a Breakwater Bell cue in Ticket 05 rather than minting a 9th bed.
- **Looping & Anti-Fatigue Discipline**: Steady, non-climaxing energy (no intro, chorus, crescendo, or fade-out), generated as `lyria-3.5` WAV (~1.5–2.5 min) with zero harsh high-frequency hiss or jarring transients so long reading sessions stay comfortable.

### 2. The 8 Act I Atmosphere Beds

| # | Asset ID | District / State | Acoustic Space | Tonal Anchor | Environmental / Diegetic & Solo Layers | Vocals Policy | Image-to-Music Hook (Optional) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `bed-lantern-square` | **Lantern Square** (`Lit` Hub) | Intimate damp stone-and-timber | **D Dorian** warm pedal | Warm amber analog pad + **Great Lantern low kettle-hum** + muffled dusk market & wet cobbles murmur + faint felt-warmth nod to *The Tallow & Tin*. | Strictly instrumental | `ashmere/assets/art/districts/lantern-square.webp` |
| 2 | `bed-high-terrace` | **The High Terrace** (`Lit`) | **Driest, closest** room in Act I (zero fog/water) | **A minor / D Dorian** airy pedal | High-passed, insulated analog bed + crisp dry night stillness + sparse distant muted brass sustain; abruptly separated from the damp town below. | Strictly instrumental | `ashmere/assets/art/districts/high-terrace.webp` |
| 3 | `bed-watchtower` | **The Watchtower** (`Lit`) | Intimate stone guardroom w/ exposed wind | **D minor** dry pulsing drone | Exposed estuary wind & sea against the old seawall + rhythmic metallic **beacon-cage ticking** (canonical anchor) + dry pulsing low analog drone + subtle cold brass air. | Strictly instrumental | `ashmere/assets/art/districts/watchtower.webp` |
| 4 | `bed-salt-refinery` | **The Salt-Refinery** (`Lit`) | Claustrophobic, hot brick-room | **A minor** heavy low-pass sub-bass | Deep furnace throb + **steady steam/ash hiss** (*"trying to keep a secret through its teeth"*) + distant heavy iron/handcart clanks. | Strictly instrumental | `ashmere/assets/art/districts/salt-refinery.webp` |
| 5 | `bed-silt-docks` | **The Silt Docks** (starts `Rationed`) | Open damp timber wharf over black tide | **G minor / D minor** tidal sub-bass | Gritty tidal sub-bass + black water slapping pilings + creaking iron hulls + **irregular sputtering wharf-lantern dip** (subtle warm-pad sag on flicker) + sparse weathered violin harmonic breath. | Strictly instrumental | `ashmere/assets/art/districts/silt-docks.webp` |
| 6 | `bed-sunken-archive` | **The Sunken Archive** (`Lit`) | **Cavernous stone-hall reverb** | **D minor** hollow-fifth cistern sub-bass | Near-silent cistern water drone + sparse resonant water drips + subtle uncanny water-swell (*"moves when nothing has touched it"*) + faint hollow bass-clarinet air. | **Strictly instrumental** *(saves wordless vocalise for Cloister & Stillness)* | `ashmere/assets/art/districts/sunken-archive.webp` |
| 7 | `bed-cloister-of-ash` | **The Cloister of Ash** (`Lit`) | **Cavernous stone-hall reverb** (softer/warmer than Archive) | **D Dorian / D minor** blend | Low soft tide-mist + tiny clay oil-lamp stillness + **distant, fragile wordless breathy vocalise & solo alto flute** echoing Pell’s unhurried singing from inside without lyrics. | **Wordless vocalise** *(first vocalise appearance)* | `ashmere/assets/art/districts/cloister-of-ash.webp` |
| 8 | `bed-ward-fog-surge` | **Ward Shift: Rationed / Dark Fog Surge** | **Cavernous, cold mist-wash** | **D minor / Phrygian** detuned hollow fifth | Slow-breathing, slightly detuned hollow-fifth fog synth drone + muted cold wind-wash + **distant reverb-soaked wordless unison vocalise** (`pp`–`p`, zero harsh static or high-frequency hiss). | **Wordless vocalise** *(Stillness weight)* | Text-only preferred *(optional curfew mood ref: `ashmere/assets/art/plates/act-2-the-rationing.webp`)* |

### 3. Ward Lantern Status Shift Behavior (`Lit` → `Rationed` → `Dark`)

- **`Lit` (Baseline)**: Plays the district’s native Atmosphere Bed alone.
- **`Rationed`**:
  - *The Silt Docks* starts `Rationed` in Act I with its sputtering wharf-lantern dip baked directly into `bed-silt-docks` so the player immediately feels its precariousness.
  - Any other district shifting to `Rationed` (e.g., *The High Terrace* after `Act1_P2_Divert`, or `Hub_LanternSquare` when `_coreCount === 3` alongside the Breakwater Bell cue) layers `bed-ward-fog-surge` softly underneath at `pp` while gently low-passing/ducking the native warm layer.
- **`Dark` (Lantern Dead)**: Replaces the native district bed with `bed-ward-fog-surge` solo (e.g., `Hub_SiltDocks` after `Act1_P2_Hold`, *"The wharf-lantern is dead glass"*), immediately signaling lost safety and encroaching Stillness memory-weight without listener fatigue.
