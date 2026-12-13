# Map Act I passage spotting sheet, set-piece timelines, and Narrative Stingers

Type: grilling
Status: resolved
Blocked-by: 01-audit-act1-passages-and-dialogue-arcs.md, 03-design-sonic-style-bible-and-leitmotif-matrix.md, 04-specify-district-atmosphere-beds-and-ward-shifts.md

## Question

Using the Act I passage inventory (`01-audit-act1-passages-and-dialogue-arcs.md`), Leitmotif Matrix (`03-design-sonic-style-bible-and-leitmotif-matrix.md`), and Atmosphere Beds (`04-specify-district-atmosphere-beds-and-ward-shifts.md`), lock the complete Act I spotting architecture within our ~22–26 asset budget:
1. **Complete Passage-by-Passage Spotting Map**: Which Atmosphere Bed and Score Cue play on every Act I passage, and which exact dialogue turns/reveals trigger crossfades, ducking, or sudden silence (across the 3 Core Leads, 5 Optional Storylets, and `P1`).
2. **Timestamped Set-Piece Timelines (`lyria-3.5`)**: Exact `[mm:ss - mm:ss]` emotional and instrumental arcs for Act I’s signature set-pieces:
   - Title Screen & Prologue (*The Last Autumn Barge* arrival)
   - `P2` Bottleneck (*The Sputtering Wharf* lantern failure + its 3 branch outcomes: Guild divert, Great Lantern hold, Congregation rite)
   - Act I→II handoff
3. **Narrative Stingers (`lyria-3-clip-preview`)**: The exact 4–6 short stingers (e.g., Pillar Choice weight, Stillness Exposure, Clue/Ledger discovery, Lantern guttering out) and where each fires.

## Answer

Locked the complete **26-asset Act I Spotting Architecture** (8 Atmosphere Beds + 7 Loopable Score Cues + 6 Set-Pieces + 5 Narrative Stingers), covering all **54 playable Act I passages**, 6 signature silence/duck pivots, exact `[m:ss - m:ss]` set-piece timelines, and verified image-to-music hooks.

### 1. Core Spotting Rules & 26-Asset Master Roster

- **Hub vs. Scene Layering Rule**:
  - **District Hubs (`$inScene === false`)**: Play the district’s **Atmosphere Bed solo** (plus `bed-ward-fog-surge` overlay / Breakwater Bell shift when `_coreCount === 3` or when a ward is `Rationed`/`Dark`). No Score Cue on map navigation.
  - **Scenes (`$inScene === true`)**: Layer the scene’s **Score Cue** cleanly over the active Atmosphere Bed (smooth crossfades by default; hard silence/duck drops reserved exclusively for the 6 canonical pivots below).
  - **Calling & Secondary Cast Reuse**: **Garrick Fenner** (`Act1_Docks_Garrick`) and the **3 Calling-exclusive storylets** (`Seawall`, `Census`, `Pinchers`) map onto the nearest faction/investigative cue + stingers rather than spending extra asset slots on single-scene tracks.

#### Asset Allocation (26 Total)
1. **8 Atmosphere Beds** *(locked in Ticket 04, `lyria-3.5` WAV loops)*: `bed-lantern-square`, `bed-high-terrace`, `bed-watchtower`, `bed-salt-refinery`, `bed-silt-docks`, `bed-sunken-archive`, `bed-cloister-of-ash`, `bed-ward-fog-surge`.
2. **7 Loopable Score Cues** *(`lyria-3.5` WAV loops, `p`–`mf`)*:

| # | Asset ID | Character / Arc | Key / Solo Lead & Bed | Vocals Policy | Optional Image-to-Music Hook |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 9 | `cue-nessa-hearth` | **Nessa Kestrel / *The Tallow & Tin*** | D Dorian — warm amber analog pad + dry solo oboe | Strictly instrumental | `ashmere/assets/art/portraits/nessa-kestrel.webp` |
| 10 | `cue-maren-audit` | **Maren Voss / Guild Audit** | D minor → D Dorian — dry ticking analog pulse + muted French horn | Strictly instrumental | `ashmere/assets/art/portraits/maren-voss.webp` |
| 11 | `cue-greaves-investigation` | **Greaves / Watchtower & Investigation** | D minor — quiet tape-delay synth echo + unfinished 3-note muted clarinet | Strictly instrumental | `ashmere/assets/art/plates/act-1-missing-ledger.webp` |
| 12 | `cue-hale-refinery` | **Corvin Hale / Salt-Refinery** | A minor — heavy furnace sub-bass + muted trombone / bass brass | Strictly instrumental | `ashmere/assets/art/portraits/corvin-hale.webp` |
| 13 | `cue-tamsin-docks` | **Tamsin Rook / Silt-Breakers** | G minor / D Dorian — rolling tidal synth + weathered solo violin | Strictly instrumental | `ashmere/assets/art/portraits/tamsin-rook.webp` |
| 14 | `cue-vane-stillness` | **Julian Vane / Archive & Stillness** | D minor / Phrygian — cistern-water drone + hollow bass clarinet + distant unison vocalise | **Wordless vocalise** | `ashmere/assets/art/portraits/julian-vane.webp` |
| 15 | `cue-olenna-cloister` | **Sister Olenna & Pell / Cloister Vigil** | D Dorian / D minor — soft stone-hall pad + warm alto flute + fragile breathy hum | **Wordless vocalise** | `ashmere/assets/art/portraits/olenna-marrow.webp` |

3. **6 Set-Pieces** *(`lyria-3.5` WAV, 1 looping crisis track + 5 timestamped `[m:ss - m:ss]` progressions)*:
   - **#16 `setpiece-title-prologue`** *(hook: `ashmere/assets/art/plates/title-ashmere.webp`)*
   - **#17 `setpiece-p2-surge`** *(looping crisis track; text-only)*
   - **#18 `setpiece-p2-divert`** *(text-only)*
   - **#19 `setpiece-p2-hold`** *(text-only)*
   - **#20 `setpiece-p2-rite`** *(text-only)*
   - **#21 `setpiece-act2-handoff`** *(hook: `ashmere/assets/art/plates/act-2-the-rationing.webp`)*
4. **5 Narrative Stingers** *(`lyria-3-clip-preview`, 30s clips with front-loaded 3–6s flourish + natural decay; text-only)*:
   - **#22 `stinger-clue-discovery`**
   - **#23 `stinger-dread-reveal`**
   - **#24 `stinger-stillness-exposure`**
   - **#25 `stinger-pillar-weight`**
   - **#26 `stinger-breakwater-gutter`**

---

### 2. Complete Passage-by-Passage Spotting Map (All 54 Act I Passages)

#### 2.1 Title & Prologue (`00-title-and-prologue.twee` — 4 passages)
| Passage | Atmosphere Bed | Score Cue / Set-Piece | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Title` | *(embedded in set-piece)* | `setpiece-title-prologue` `[0:00-0:45]` | Enter slow estuarine fog drone + *Ashmere* open-fifth muted violin. |
| `PrologueSetup` | *(embedded in set-piece)* | `setpiece-title-prologue` `[0:45-1:30]` | Hold / dip to `pp` damp-timber cabin stillness under form choices. |
| `PrologueBarge` | *(embedded in set-piece)* | `setpiece-title-prologue` `[1:30-2:15]` | Wind + weathered violin swell -> flat breakwater bell on Tamsin's closing question. |
| `PrologueArrival` | `bed-lantern-square` | `cue-nessa-hearth` | Crossfade from estuary cold into amber *Tallow & Tin* warmth; subtle chill on *"Greaves had the same room."* |

#### 2.2 District Hubs (`01-hubs-skeleton.twee` — 7 hubs, Bed Solo)
| Passage | Atmosphere Bed | Score Cue | Dynamic / Ward Shift Notes |
| :--- | :--- | :--- | :--- |
| `Hub_LanternSquare` | `bed-lantern-square` | *(none)* | When `_coreCount === 3`: layer `bed-ward-fog-surge` (`pp`) + fire `stinger-breakwater-gutter` (market goes dead quiet). |
| `Hub_Watchtower` | `bed-watchtower` | *(none)* | Beacon-cage ticking baseline. |
| `Hub_SunkenArchive` | `bed-sunken-archive` | *(none)* | Cavernous cistern silence; strictly instrumental. |
| `Hub_SaltRefinery` | `bed-salt-refinery` | *(none)* | Claustrophobic brick-room furnace throb & steady hiss. |
| `Hub_SiltDocks` | `bed-silt-docks` | *(none)* | Starts `Rationed`. Post-`P2_Divert` (`Lit`): warm steady pad; Post-`P2_Hold` (`Dark`): replace with `bed-ward-fog-surge` solo. |
| `Hub_CloisterOfAsh` | `bed-cloister-of-ash` | *(none)* | First wordless vocalise appearance (Pell singing faintly inside). |
| `Hub_HighTerrace` | `bed-high-terrace` | *(none)* | Driest room in Act I. Post-`P2_Divert` (`Rationed`): layer `bed-ward-fog-surge` (`pp`). |

#### 2.3 Core Lead 1: Guild Hall Audit (`act1/10-lead-audit.twee` — 4 passages)
| Passage | Atmosphere Bed | Score Cue | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_Audit_Start` | `bed-high-terrace` | `cue-maren-audit` | Smooth entry on pen click; crisp exhausted guard. |
| `Act1_Audit_Weights` | `bed-high-terrace` | `cue-maren-audit` | Smooth hold; warm D Dorian soften on pass (*"her shoulders come down half an inch"*). |
| `Act1_Audit_Press` | `bed-high-terrace` | `cue-maren-audit` | **PIVOT #1 (Silence Drop on Pass)**: Drop `cue-maren-audit` to bare dry Terrace stillness on *"Because he could add"*; re-enter low on *"Ask the man who makes it."* |
| `Act1_Audit_Signature` | `bed-high-terrace` | `cue-maren-audit` | Fire `stinger-clue-discovery` on receiving `ledger-extract` (Greaves's blank line + heavy stamp). |

#### 2.4 Core Lead 2: Watchtower Lockbox (`act1/20-lead-watchtower.twee` — 7 passages)
| Passage | Atmosphere Bed | Score Cue | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_Watch_Start` | `bed-watchtower` | `cue-greaves-investigation` | Smooth entry; dice stop clattering under beacon tick. |
| `Act1_Watch_Lean` | `bed-watchtower` | `cue-greaves-investigation` | Smooth hold (Ex-Warden camaraderie or standoff). |
| `Act1_Watch_Talk` | `bed-watchtower` | `cue-greaves-investigation` | Smooth hold; subtle eerie swell on *"It hums at night."* |
| `Act1_Watch_Writ` | `bed-watchtower` | `cue-greaves-investigation` | Smooth hold; cool institutional tension. |
| `Act1_Watch_Lockbox` | `bed-watchtower` | `cue-greaves-investigation` | Fire `stinger-clue-discovery` on opening box & taking `sluice-map` (*"ask the burner"*). |
| `Act1_Watch_Lining` | `bed-watchtower` | *(cut to silence)* | **PIVOT #2 (Hard Silence + Dread)**: Cut `cue-greaves-investigation` to cold silence + fire `stinger-dread-reveal` on discovering `deputy-note` (*"paupers' ward of the Cloister, forty weight of ash"*). |
| `Act1_Watch_Knife` | `bed-watchtower` | *(cut to silence)* | **PIVOT #2 (Hard Silence + Dread)**: Same cut + `stinger-dread-reveal` as Brand wipes her knife (*"Funny thing to burn in a lantern"*). |

#### 2.5 Core Lead 3: Salt-Refinery (`act1/30-lead-refinery.twee` — 5 passages)
| Passage | Atmosphere Bed | Score Cue | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_Refinery_Start` | `bed-salt-refinery` | `cue-hale-refinery` | Smooth heavy entry with Corvin Hale. |
| `Act1_Refinery_Standoff` | `bed-salt-refinery` | `cue-hale-refinery` | Smooth hold; furnace-heat tension. |
| `Act1_Refinery_Carters` | `bed-salt-refinery` | `cue-hale-refinery` | Smooth hold (Fixer cap slip-in or standoff). |
| `Act1_Refinery_Figures` | `bed-salt-refinery` | `cue-hale-refinery` *(ducked)* | **PIVOT #3 (Duck to Taut Sub-Bass)**: Strip furnace pulse to taut `pp` sub-bass quiet as Surveyor reads numbers flatly (*"Voss keeps a clean book. Cleaner than she should."*). |
| `Act1_Refinery_Casks` | `bed-salt-refinery` | `cue-hale-refinery` | Fire `stinger-dread-reveal` on the bread-warm ash-casks (`P. ward — vol.`), followed by `stinger-clue-discovery` if player pauses on `cask-seal` *(or prioritize `stinger-dread-reveal` as the sole punctuation so two stingers never stack)*. |

#### 2.6 Optional Storylets & Calling Beats (`act1/40-optional-storylets.twee` — 18 passages)
| Passage | Atmosphere Bed | Score Cue | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_Docks_Barge` | `bed-silt-docks` | `cue-tamsin-docks` | Smooth entry in *Patience*'s hold. |
| `Act1_Docks_Haul` | `bed-silt-docks` | `cue-tamsin-docks` | Smooth hold (camaraderie on pass; brief cold dip on fail dunk). |
| `Act1_Docks_Hull` | `bed-silt-docks` | `cue-tamsin-docks` | Smooth quiet hold (*"makes them forget how to hold"*). |
| `Act1_Docks_Garrick` | `bed-silt-docks` | `cue-tamsin-docks` *(tense)* | Fire `stinger-dread-reveal` on Garrick's stone-plink omen (*"Try to last longer"*). |
| `Act1_Archive_Vane` | `bed-sunken-archive` | `cue-vane-stillness` | Crossfade into cavernous wordless vocalise as cistern water ripples. |
| `Act1_Archive_Translate` | `bed-sunken-archive` | `cue-vane-stillness` | Fire `stinger-clue-discovery` on *"the ash is still owed its remembering."* |
| `Act1_Archive_Listen` | `bed-sunken-archive` | `cue-vane-stillness` | On fail (`resolve < 3`, `$stillness + 1`): fire `stinger-stillness-exposure` (forgets own name). |
| `Act1_Cloister_Vigil` | `bed-cloister-of-ash` | `cue-olenna-cloister` | Smooth intimate entry with Pell's two-line work song echo. |
| `Act1_Cloister_Tend` | `bed-cloister-of-ash` | `cue-olenna-cloister` | Warm lift on Pell's laugh (pass); on fail (`resolve < 3`, `$stillness + 1`): fire `stinger-stillness-exposure`. |
| `Act1_Cloister_Lore` | `bed-cloister-of-ash` | `cue-olenna-cloister` | Quiet reverent hold on Olenna's thesis (*"it's trying to hand some back"*). |
| `Act1_Nessa_Tea` | `bed-lantern-square` | `cue-nessa-hearth` | Warm hearth crossfade. |
| `Act1_Nessa_Truth` | `bed-lantern-square` | `cue-nessa-hearth` *(stripped)* | **PIVOT #4 (Strip to Warm Stillness)**: Strip solo oboe down to bare warm hearth stillness when Nessa taps the cracked hearthstone (*"Don't make me wrong"*). |
| `Act1_Nessa_Gossip` | `bed-lantern-square` | `cue-nessa-hearth` | Smooth warm banter hold. |
| `Act1_Calling_Seawall` | `bed-watchtower` | `cue-greaves-investigation` | Ex-Warden stoic patrol. |
| `Act1_Calling_SeawallEnd` | `bed-silt-docks` | `cue-greaves-investigation` | Quiet heavy realization (*"robbing the town's wall"*); optional `stinger-clue-discovery`. |
| `Act1_Calling_Census` | `bed-sunken-archive` | `cue-vane-stillness` | Archivist drowned-ledger examination. |
| `Act1_Calling_CensusEnd` | `bed-sunken-archive` | `cue-vane-stillness` | Vast historical chill; fire `stinger-clue-discovery`. |
| `Act1_Calling_Pinchers` | `bed-silt-docks` | `cue-tamsin-docks` | Fixer nocturnal surveillance. |
| `Act1_Calling_PinchersEnd` | `bed-silt-docks` | `cue-tamsin-docks` | Cool underworld poise; fire `stinger-clue-discovery`. |

#### 2.7 Pillars (`P1`, `P2`) & Act II Handoff (`act1/50-pillars-and-handoff.twee` — 9 passages)
| Passage | Atmosphere Bed | Score Cue / Set-Piece | Stinger / Transition & Pivot Notes |
| :--- | :--- | :--- | :--- |
| `Act1_P1_DeputyNote` | `bed-watchtower` | `cue-greaves-investigation` | Suspended moral stillness on top step; beacon ticking behind. |
| `Act1_P1_Maren` | `bed-high-terrace` | `cue-maren-audit` -> *(silence)* | **PIVOT #5 (Drop to Dry Stillness)**: Drop `cue-maren-audit` to dry room stillness as Maren burns the receipt + fire `stinger-pillar-weight`. |
| `Act1_P1_Tamsin` | `bed-silt-docks` | `cue-tamsin-docks` | Raw grief hardening into steel + fire `stinger-pillar-weight`. |
| `Act1_P1_Sealed` | `bed-watchtower` | `cue-greaves-investigation` | Lonely institutional resolve + fire `stinger-pillar-weight`. |
| `Act1_P2_Surge` | `bed-silt-docks` + `bed-ward-fog-surge` | `setpiece-p2-surge` *(loop)* | **PIVOT #6 (Hard Cut/Duck)**: Full Act I crisis build (with Pell's work-song callback) -> hard cut/duck + fire `stinger-breakwater-gutter` on *"The lantern gutters. Everyone looks at you."* |
| `Act1_P2_Divert` | `bed-silt-docks` | `setpiece-p2-divert` `[0:00-2:00]` | Bucket brigade -> 10s breath-hold -> sole Act I `f` amber flare -> cold Terrace coda. |
| `Act1_P2_Hold` | `bed-ward-fog-surge` | `setpiece-p2-hold` `[0:00-2:00]` | Small tired click -> desolate violin in the grey -> ironic Great Lantern kettle-hum coda. |
| `Act1_P2_Rite` | `bed-ward-fog-surge` | `setpiece-p2-rite` `[0:00-2:00]` | Third pier chorus -> Olenna's alto flute bargain -> hollow memory cost + fire `stinger-stillness-exposure` (`$stillness + 1`). |
| `Act2_Start` | `bed-lantern-square` + `bed-ward-fog-surge` | `setpiece-act2-handoff` `[0:00-1:45]` | Fog-locked morning + Guild crier handbell -> thinning *Ashmere* motif -> *"The last barge is long gone."* |

---

### 3. Locked Set-Piece Timelines (`lyria-3.5`)

1. **`setpiece-title-prologue`** *(~2:15 — `Title` -> `PrologueSetup` -> `PrologueBarge`)*
   - `[0:00 - 0:45]` **Estuary Approach (`Title`)**: `pp`–`p` slow tidal sub-bass & warm D Dorian amber analog pad through sea-fog; sparse solo muted violin traces *Ashmere*’s open-fifth rise.
   - `[0:45 - 1:30]` **Barge Cabin (`PrologueSetup`)**: Dips to `pp` close damp-timber stillness, muted hull-creak texture, and soft steady pulse under character creation.
   - `[1:30 - 2:15]` **Estuary Bar & Tamsin (`PrologueBarge`)**: `mp`–`mf` open estuary wind + weathered solo violin (firm grounded bowing) over rolling tidal synth, ending on the flat distant **breakwater bell** counting you in.
2. **`setpiece-p2-surge`** *(~1:45 — `Act1_P2_Surge`, looping crisis track)*
   - Steady `mp`–`f` pressurized G minor / D minor tidal pulse: sputtering wharf-lantern analog sag, urgent bowed solo violin pressure, taut Guild brass, and a **water-warped woodwind/wordless-vocalise echo of Pell’s two-line work song** bleeding through the fog—holding breathless tension with no resolution.
3. **`setpiece-p2-divert`** *(~2:00 — `Act1_P2_Divert`)*
   - `[0:00 - 0:40]` **Bucket-Brigade Surge**: `mf` driven Silt-Breakers tidal synth pulse & firm solo violin.
   - `[0:40 - 0:50]` **The Breath-Hold**: Sudden `pp` near-silence (*"for a second nothing happens"*) — faint wet-ember hiss and sub-bass hold.
   - `[0:50 - 1:30]` **Amber Flare**: Act I’s sole `f` peak — radiant D Dorian warm analog swell + soaring solo violin & resonant warm French horn as the fog flinches back.
   - `[1:30 - 2:00]` **High Terrace Cold Coda**: `p` warmth drains into dry, high-passed A minor muted brass chill as Terrace lamps dim one by one.
4. **`setpiece-p2-hold`** *(~2:00 — `Act1_P2_Hold`)*
   - `[0:00 - 0:25]` **The Tired Click**: `p` -> `pp` sputtering warm pad dies abruptly on a tiny dry click; empty damp timber silence.
   - `[0:25 - 1:15]` **Shouting Into the Grey**: `mp` desolate solo weathered violin in G minor over encroaching hollow-fifth fog drone and distant wordless vocalise.
   - `[1:15 - 2:00]` **Ironic Great Lantern Coda**: `p` cold, indifferent D Dorian **Great Lantern kettle-hum** & dry Guild brass sustain rises overhead.
5. **`setpiece-p2-rite`** *(~2:00 — `Act1_P2_Rite`)*
   - `[0:00 - 0:45]` **Stepping Into the Grey**: `p`–`mp` cavernous stone-hall reverb opens; deep cistern-water drone & approaching **distant unison wordless vocalise**.
   - `[0:45 - 1:30]` **Olenna’s Bargain**: `mp`–`mf` warm, unhurried solo alto flute weaves calmly *inside* the wordless chorus, Phrygian tension gently parting as the fog retreats politely.
   - `[1:30 - 2:00]` **Hollow Memory Cost**: `pp` brief dry brass chill (Maren’s fury) collapses into a hollow detuned Stillness sustain.
6. **`setpiece-act2-handoff`** *(~1:45 — `Act2_Start`)*
   - `[0:00 - 0:35]` **Fog-Locked Morning**: `pp`–`p` heavy D minor mist pad + sparse distant **Guild crier handbell** tolling curfew.
   - `[0:35 - 1:15]` **The Rationing Settles**: `p`–`mp` *Ashmere*’s solo muted violin plays its open-fifth motif slower and thinner under a closing low-pass filter.
   - `[1:15 - 1:45]` **The Last Barge Is Long Gone**: `pp` solo violin dissolves into Greaves’s unfinished 3-note woodwind echo over tidal sub-bass, fading cleanly into Act II.

---

### 4. Locked Narrative Stingers (`lyria-3-clip-preview`, 5 Clips)

All 5 stingers use the front-loaded 3–6s flourish + long natural decay pattern on `lyria-3-clip-preview` (text-only, no image hooks):

1. **`stinger-clue-discovery`** *(Strictly instrumental)* — Crisp muted woodwind & warm analog tape-pulse lift (D minor -> open fifth). Fires on: `Act1_Audit_Signature` (`ledger-extract`), `Act1_Watch_Lockbox` (`sluice-map`), `Act1_Archive_Translate`, `Act1_Calling_SeawallEnd` / `CensusEnd` / `PinchersEnd`.
2. **`stinger-dread-reveal`** *(Strictly instrumental)* — Cold bowed-metal sustain & sudden sub-bass drop (D minor / Phrygian flat-2nd). Fires on: `Act1_Watch_Lining` & `Act1_Watch_Knife` (paupers'-ward receipt), `Act1_Refinery_Casks` (bread-warm ash-casks), `Act1_Docks_Garrick` (stone-plink omen).
3. **`stinger-stillness-exposure`** *(Wordless vocalise)* — Hollow pitch-drop + cavernous distant wordless unison vocalise wash. Fires on all 3 `$stillness + 1` triggers: `Act1_Archive_Listen` (fail), `Act1_Cloister_Tend` (fail), `Act1_P2_Rite` (unconditional).
4. **`stinger-pillar-weight`** *(Strictly instrumental)* — Solemn low muted brass & warm analog bell toll (D minor). Fires on locking `P1` (`Act1_P1_Maren`, `Act1_P1_Tamsin`, `Act1_P1_Sealed`).
5. **`stinger-breakwater-gutter`** *(Strictly instrumental)* — Flat metallic breakwater bell toll + sputtering warm-pad voltage drop. Fires on `Hub_LanternSquare` (`_coreCount === 3` pre-climax alarm) and `Act1_P2_Surge` (*"The lantern gutters. Everyone looks at you."*).
