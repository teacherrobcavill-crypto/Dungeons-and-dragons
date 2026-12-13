# Act I Dialogue, Arc & State Inventory (*Ashmere*)

> **Scope**: All Act I playable passages (54 passages across 7 `.twee` files, plus 2 future skeleton passages noted for completeness), verified against `ashmere/src/00-config/story.twee`, `ashmere/src/02-ui/widgets.twee`, `ashmere/src/03-passages/00-passage-widgets.twee`, `ashmere/art-prompts/02-plates.md`–`04-npc-portraits.md`, and the actual files in `ashmere/assets/art/`.

---

## 1. Master Passage Index (File, District/Location, Scene Flag, Cast)

All paths are relative to `ashmere/src/03-passages/`.

### 1.1 Title & Prologue (`00-title-and-prologue.twee` — 4 passages)

| Passage | Lines | District / Location | `$inScene` | Cast Present | Art Referenced |
|---|---|---|---|---|---|
| `Title` | L1–11 | Title Screen (Estuary approach) | `true` | None (narrator) | `plates/title-ashmere.webp` |
| `PrologueSetup` | L13–83 | Last Autumn Barge (cabin/deck setup) | `true` | None (Surveyor paperwork) | — |
| `PrologueBarge` | L85–122 | Last Autumn Barge / Estuary Bar | `true` | **Tamsin Rook** (met) | `portraits/tamsin-rook.webp` |
| `PrologueArrival` | L124–137 | Lantern Square — The Tallow & Tin | `true` | **Nessa Kestrel** (met); Tamsin mentioned | `plates/act-1-missing-ledger.webp`, `portraits/nessa-kestrel.webp` |

### 1.2 District Hubs (`01-hubs-skeleton.twee` — 7 Act I hubs + 2 future skeletons)

| Passage | Lines | District (`$location`) | `$inScene` | Cast Present / Referenced | Art Referenced |
|---|---|---|---|---|---|
| `Hub_LanternSquare` | L1–43 | `lantern-square` (Central Hub) | `false` | Nessa Kestrel (watching through window); market crowd | `districts/lantern-square.webp` |
| `Hub_Watchtower` | L45–73 | `watchtower` | `false` | **Sergeant Ilse Brand** + 6 watchmen (non-portrait local cast) | `districts/watchtower.webp` |
| `Hub_SunkenArchive` | L75–103 | `sunken-archive` | `false` | **Preceptor Julian Vane** (present at reading desk) | `districts/sunken-archive.webp` |
| `Hub_SaltRefinery` | L105–127 | `salt-refinery` | `false` | Carters, gate-guards; Corvin Hale referenced post-lead | `districts/salt-refinery.webp` |
| `Hub_SiltDocks` | L129–156 | `silt-docks` | `false` | **Tamsin Rook** + dockhands; **Garrick Fenner** (post-barge) | `districts/silt-docks.webp` |
| `Hub_CloisterOfAsh` | L158–180 | `cloister-of-ash` | `false` | **Sister Olenna Marrow**; Pell (singing inside, unseen until scene) | `districts/cloister-of-ash.webp` |
| `Hub_HighTerrace` | L182–204 | `high-terrace` | `false` | **Maren Voss** (seen through clerk's window); sweeping boy | `districts/high-terrace.webp` |
| `Act4_DrownedVaults` *(stub)* | L206–216 | `drowned-vaults` (Act IV) | `true` | TODO stub | `plates/act-4-drowned-vaults.webp` *(not yet generated)* |
| `Ending_FinalLedger` *(stub)* | L218–225 | Survey Complete | `true` | TODO stub | — |

### 1.3 Core Lead 1 — The Great Lantern Audit (`act1/10-lead-audit.twee` — 4 passages)

| Passage | Lines | District / Location | `$inScene` | Cast Present | Art Referenced |
|---|---|---|---|---|---|
| `Act1_Audit_Start` | L1–13 | High Terrace — Guild Hall Clerk's Office | `true` | **Maren Voss** (met) | `portraits/maren-voss.webp` |
| `Act1_Audit_Weights` | L15–34 | High Terrace — Guild Hall Clerk's Office | `true` | **Maren Voss** | — |
| `Act1_Audit_Press` | L36–53 | High Terrace — Guild Hall Clerk's Office | `true` | **Maren Voss** | — |
| `Act1_Audit_Signature` | L55–69 | High Terrace — Guild Hall Clerk's Office | `true` | **Maren Voss** | — |

### 1.4 Core Lead 2 — Greaves's Lockbox (`act1/20-lead-watchtower.twee` — 7 passages)

| Passage | Lines | District / Location | `$inScene` | Cast Present | Art Referenced |
|---|---|---|---|---|---|
| `Act1_Watch_Start` | L1–12 | Watchtower — Guardroom | `true` | **Sergeant Ilse Brand**, 2 watchmen | — |
| `Act1_Watch_Lean` | L14–33 | Watchtower — Guardroom | `true` | **Sergeant Ilse Brand**, 2 watchmen | — |
| `Act1_Watch_Talk` | L35–54 | Watchtower — Guardroom | `true` | **Sergeant Ilse Brand** | — |
| `Act1_Watch_Writ` | L56–66 | Watchtower — Guardroom | `true` | **Sergeant Ilse Brand**, 2 watchmen | — |
| `Act1_Watch_Lockbox` | L68–80 | Watchtower — Guardroom | `true` | **Sergeant Ilse Brand** (implied) | — |
| `Act1_Watch_Lining` | L82–101 | Watchtower — Guardroom | `true` | **Sergeant Ilse Brand** (reads over shoulder on fail) | — |
| `Act1_Watch_Knife` | L103–116 | Watchtower — Guardroom | `true` | **Sergeant Ilse Brand** | — |

### 1.5 Core Lead 3 — The Salt-Refinery (`act1/30-lead-refinery.twee` — 5 passages)

| Passage | Lines | District / Location | `$inScene` | Cast Present | Art Referenced |
|---|---|---|---|---|---|
| `Act1_Refinery_Start` | L1–19 | Salt-Refinery — Outer Gate | `true` | **Corvin Hale** (met), handcart carter | `portraits/corvin-hale.webp` |
| `Act1_Refinery_Standoff` | L21–37 | Salt-Refinery — Gate / Yard | `true` | **Corvin Hale**, 2 burners (on fail) | — |
| `Act1_Refinery_Carters` | L39–55 | Salt-Refinery — Side Gate / Cask Shed | `true` | Carter, **Corvin Hale** (on fail) | — |
| `Act1_Refinery_Figures` | L57–67 | Salt-Refinery — Gate to Cask Shed | `true` | **Corvin Hale** | — |
| `Act1_Refinery_Casks` | L69–83 | Salt-Refinery — Cask Shed (lean-to) | `true` | Carter (if Cloister unvisited) | — |

### 1.6 Optional Storylets & Calling Beats (`act1/40-optional-storylets.twee` — 18 passages)

| Passage | Lines | District / Location | `$inScene` | Cast Present | Art Referenced |
|---|---|---|---|---|---|
| `Act1_Docks_Barge` | L1–10 | Silt Docks — Hold of barge *Patience* | `true` | **Tamsin Rook**, dockhands | — |
| `Act1_Docks_Haul` | L12–28 | Silt Docks — Hold of *Patience* | `true` | **Tamsin Rook**, 4–6 dockhands | — |
| `Act1_Docks_Hull` | L30–45 | Silt Docks — Hold of *Patience* | `true` | **Tamsin Rook** | — |
| `Act1_Docks_Garrick` | L47–62 | Silt Docks — Pilings / Hold | `true` | **Garrick Fenner** (met), **Tamsin Rook** | `portraits/garrick-fenner.webp` |
| `Act1_Archive_Vane` | L64–76 | Sunken Archive — Main Walkway | `true` | **Preceptor Julian Vane** (met) | `portraits/julian-vane.webp` |
| `Act1_Archive_Translate` | L78–95 | Sunken Archive — Lexicon Alcove | `true` | **Preceptor Julian Vane** | — |
| `Act1_Archive_Listen` | L97–115 | Sunken Archive — Iron Cistern Grate | `true` | **Preceptor Julian Vane**, Stillness voices | — |
| `Act1_Cloister_Vigil` | L117–128 | Cloister of Ash — Hospice | `true` | **Sister Olenna Marrow** (met), **Pell** (dockhand) | `portraits/olenna-marrow.webp` |
| `Act1_Cloister_Tend` | L130–146 | Cloister of Ash — Hospice Cot | `true` | **Pell**, **Sister Olenna Marrow** | — |
| `Act1_Cloister_Lore` | L148–161 | Cloister of Ash — Olenna's Cell | `true` | **Sister Olenna Marrow** | — |
| `Act1_Nessa_Tea` | L163–173 | Lantern Square — The Tallow & Tin | `true` | **Nessa Kestrel**, 2 old board-game players | — |
| `Act1_Nessa_Truth` | L175–189 | Lantern Square — The Tallow & Tin | `true` | **Nessa Kestrel** | — |
| `Act1_Nessa_Gossip` | L191–202 | Lantern Square — The Tallow & Tin | `true` | **Nessa Kestrel** | — |
| `Act1_Calling_Seawall` | L204–213 | Watchtower — Old Imperial Seawall | `true` | Solo (`Ex-Warden` exclusive) | — |
| `Act1_Calling_SeawallEnd` | L215–226 | Outer Slipway beyond Silt Docks | `true` | Solo (`Ex-Warden` exclusive) | — |
| `Act1_Calling_Census` | L228–237 | Sunken Archive — Side Walkway | `true` | Solo (`Archivist` exclusive) | — |
| `Act1_Calling_CensusEnd` | L239–250 | Sunken Archive — Side Walkway | `true` | Solo (`Archivist` exclusive) | — |
| `Act1_Calling_Pinchers` | L252–261 | Silt Docks — Wharf / Lobster Pots | `true` | Lamplighter observed (`Fixer` exclusive) | — |
| `Act1_Calling_PinchersEnd` | L263–274 | Silt Docks — Net Sheds | `true` | Guild grille-woman (`Fixer` exclusive) | — |

### 1.7 Pillars (`P1`, `P2`) & Act II Handoff (`act1/50-pillars-and-handoff.twee` — 9 passages)

| Passage | Lines | District / Location | `$inScene` | Cast Present | Art Referenced |
|---|---|---|---|---|---|
| `Act1_P1_DeputyNote` | L1–13 | Watchtower — Top Step | `true` | Solo reflection | — |
| `Act1_P1_Maren` | L15–30 | High Terrace — Clerk's Office | `true` | **Maren Voss** | `portraits/maren-voss.webp` |
| `Act1_P1_Tamsin` | L32–48 | Silt Docks — Bow of *Patience* | `true` | **Tamsin Rook**, **Garrick Fenner** (on pilings) | `portraits/tamsin-rook.webp` |
| `Act1_P1_Sealed` | L50–60 | Watchtower — Top Step / Steps | `true` | Solo | — |
| `Act1_P2_Surge` | L62–73 | Silt Docks — Piers (Bottleneck) | `true` | **Tamsin Rook**, **Maren Voss**, **Sister Olenna Marrow**, panicked dockhands & children | — |
| `Act1_P2_Divert` | L75–91 | Silt Docks / Guild Bunker | `true` | **Tamsin Rook** & crew, **Maren Voss** | — |
| `Act1_P2_Hold` | L93–109 | Silt Docks — Piers | `true` | **Maren Voss**, **Tamsin Rook**, retreating dockhands | — |
| `Act1_P2_Rite` | L111–126 | Silt Docks — End of Third Pier | `true` | **Sister Olenna Marrow**, **Maren Voss**, Stillness voices | — |
| `Act2_Start` | L128–139 | Lantern Square — Act II Handoff | `true` | Guild crier; Nessa mentioned | `plates/act-2-the-rationing.webp` |

---

## 2. Cast Emotional Posture & Act I Arc Beats

| Character | Faction / Role | Passages Appearing | Act I Emotional Posture & Arc Beat |
|---|---|---|---|
| **Tamsin Rook** | Silt-Breakers (Pragmatist), Barge-Captain | `PrologueBarge`, `Hub_SiltDocks`, `Act1_Docks_Barge`/`Haul`/`Hull`/`Garrick`, `Act1_P1_Tamsin`, `Act1_P2_Surge`/`Divert`/`Hold` | Blunt, salt-weathered, protective of her crew. Tests the Surveyor immediately on the barge ("whose side of the ledger are my people on?"). Warms through physical solidarity or sharp observation in *Patience*'s hold (quietly rebuilding condemned barges). Breaks open with personal grief if given P1 ("My aunt went to the paupers' ward"). Climax: desperate plea at the Sputtering Wharf -> jubilant (`Divert`), bitterly betrayed (`Hold`), or bypassed (`Rite`). |
| **Nessa Kestrel** | Lantern Square Anchor (Neutral), Innkeeper of *The Tallow & Tin* | `PrologueArrival`, `Hub_LanternSquare`, `Act1_Nessa_Tea`/`Truth`/`Gossip`, `Act2_Start` (ref) | Sharp, dryly humorous, observant hearth-keeper who knew Greaves closely. Measures the Surveyor from the first line (calls out Calling habit). At hearth tea, shifts from warm banter to quiet gravity if confided in ("I'm starting to think so. Don't make me wrong") and subtly signals the cracked hearthstone (Act II hook). |
| **Maren Voss** | Lamplighters' Guild (Pragmatist), Warden-Clerk | `Hub_HighTerrace`, `Act1_Audit_Start`/`Weights`/`Press`/`Signature`, `Act1_P1_Maren`, `Act1_P2_Surge`/`Divert`/`Hold`/`Rite` | Crisp, exhausted, defensive behind bureaucratic precision — wants the Surveyor to sign and leave before winter. Under competence (`Weights` pass) or empathy (`Press` pass), her shoulders drop in quiet relief ("Because he could add"). In `P1_Maren`, drops the clerkly mask completely while burning her signed receipt ("Hale brought me the first order... I still believe him"). At `P2`, icy silence (`Divert`), closed-eyed resignation (`Hold`), or white-hot fury (`Rite`). |
| **Corvin Hale** | Lamplighters' Guild (Hardliner), Master-Burner | `Act1_Refinery_Start`/`Standoff`/`Carters`/`Figures`, `Hub_SaltRefinery` (ref) | Industrial, unsentimental, physically imposing like his furnaces. Dismissive of Regency clerks until met with matching grit (`Standoff` pass) or hard numbers (`Figures`: "Voss keeps a clean book. Cleaner than she should"). Never apologises for the ash-casks; treats survival as metallurgy. |
| **Garrick Fenner** | Silt-Breakers (Hardliner), Ex-Sluice-Diver | `Act1_Docks_Garrick`, `Hub_SiltDocks` (ref), `Act1_P1_Tamsin` | Sardonic, restless, perched above the water like a crow. Delivers the dark omen about Greaves ("the burner's got a big furnace... Try to last longer"). Only stops grinning in `Act1_P1_Tamsin` when proof of the pauper ash-tithe lands in Tamsin's hands — shifting from cynic to revolutionary. |
| **Preceptor Julian Vane** | Quiet Congregation (Hardliner), Archive Scholar | `Hub_SunkenArchive`, `Act1_Archive_Vane`/`Translate`/`Listen` | Gaunt, eerily serene, milky-eyed, murmuring to the cistern water. Treats the Stillness with scholarly reverence and slight envy of the Surveyor's resilience (`Listen` pass) or amusement at their disorientation (`Listen` fail: "It gets easier"). Translates the central thesis: *"the ash is still owed its remembering."* |
| **Sister Olenna Marrow** | Quiet Congregation (Pragmatist), Cloister Keeper | `Hub_CloisterOfAsh`, `Act1_Cloister_Vigil`/`Tend`/`Lore`, `Act1_P2_Surge`/`Rite` | Grounded, unsentimental warmth with laugh-lines and calm authority. Refracts the entire mystery in `Cloister_Lore`: the Stillness does not eat memory — it is *full* of memory trying to hand it back. Steps calmly out of the grey at `P2_Surge` ("There's an older way. It isn't free") and bargains directly with the fog voices in `P2_Rite`. |
| **Sergeant Ilse Brand** *(local cast)* | Watchtower Garrison (Guild-clasped Watch) | `Hub_Watchtower`, `Act1_Watch_Start`/`Lean`/`Talk`/`Writ`/`Lockbox`/`Lining`/`Knife` | Territorial, weary, resentful of Terrace interference in her rota and uneasy about Greaves's humming lockbox ("It hums at night"). If she sees the deputy note (`Lining` fail / `Knife`), her sudden dead-quiet reaction ("Funny thing to burn in a lantern") chills the room. |
| **Pell** *(local cast)* | Fog-touched Dockhand | `Act1_Cloister_Vigil`, `Act1_Cloister_Tend` | Hauntingly fragile human cost of the rationed wharf-lantern; loops two lines of a work song until the Surveyor improvises a third line and draws out one real laugh before sleep. |
| **Alistair Greaves** *(absent presence)* | Vanished Predecessor | Referenced in `Title`, `PrologueBarge`, `PrologueArrival`, `Audit`, `Watchtower`, `Refinery`, `Docks`, `Archive`, `Nessa_Tea`, `P1_Sealed`, `Act2_Start` | Ghostly structural mirror throughout Act I: polite, sat four nights without signing, left an unlocked box with a burned map and hidden receipt, never wrote home. |

---

## 3. Dialogue Turns, Reveals & Emotional Pivots (Music & Atmosphere Cue Map)

Citations use `filename:L#`.

### 3.1 Prologue & Arrival
1. **`Title`** (`00-title-and-prologue.twee:L1–11`)
   - **Cue**: **Enter** slow estuarine fog drone / solo low strings + distant amber warmth.
   - **Key line**: *"Every autumn the sea-fog rolls in off the estuary and stays until spring, and every autumn one last barge pushes through before it closes."* (L6)
2. **`PrologueSetup`** (`00-title-and-prologue.twee:L13–83`)
   - **Cue**: **Hold / Duck** under form interaction — quiet cabin ambience, pen-scratch texture, muted hull creak.
3. **`PrologueBarge`** (`00-title-and-prologue.twee:L85–122`)
   - **Cue**: **Swell** into open estuary wind + foghorn/breakwater bell; **tension sting** on Tamsin's closing question.
   - **Key pivot**: *"When that wharf lantern gutters — and it will — whose side of the ledger are my people on?"* / *"Somewhere ahead, a bell on the breakwater counts you in."* (L117–118)
4. **`PrologueArrival`** (`00-title-and-prologue.twee:L124–137`)
   - **Cue**: **Crossfade** from cold wet cobbles & Great Lantern kettle-hum into warm hearth-amber interior (*The Tallow & Tin*); brief dry-humour lift on Nessa's Calling remark, then subtle chill on the final line.
   - **Key pivot**: *"Greaves had the same room. Try to leave it the way you found it."* (L134)

### 3.2 District Hub Ambience Baseline (`01-hubs-skeleton.twee`)
- **`Hub_LanternSquare`** (L1–43): Warm amber kettle-hum of the Great Lantern + market murmur. **Dynamic shift when `_coreCount === 3`** (L16–17): market goes dead quiet; *"Down the hill, the breakwater bell is ringing the short, flat rhythm Tamsin warned you about, and the fog at the Docks alley has stopped behaving."* -> **Crossfade** from market warmth to urgent pre-climax bell pulse.
- **`Hub_Watchtower`** (L45–73): Exposed wind, sea against old seawall, rhythmic metallic **beacon-cage ticking** (L60: *"The beacon ticks as it heats"*).
- **`Hub_SunkenArchive`** (L75–103): **Drop to near-silence** with resonant cistern water drips and uncanny stillness (L85: *"It is very quiet, and the quiet has texture. Every so often the water moves when nothing has touched it."* / L89: *"a ledger turns its own page"*).
- **`Hub_SaltRefinery`** (L105–127): Low industrial **steady hiss** and muffled furnace throb (L114: *"a deep, steady hiss, like the whole building is trying to keep a secret through its teeth"*).
- **`Hub_SiltDocks`** (L129–156): Slapping black tide, creaking iron hulls, **sputtering wharf-lantern** flicker (L145). **Post-`P2_Hold` (`dark` state, L140–141)**: *"The wharf-lantern is dead glass. The fog walks the piers freely now, and the dockhands do not."* -> hollow fog silence.
- **`Hub_CloisterOfAsh`** (L158–180): Low tide-mist, delicate flame stillness, **distant off-key quiet singing** from inside (L168: *"someone is singing very quietly, not well, and not stopping"*).
- **`Hub_HighTerrace`** (L182–204): Crisp, dry, strangely insulated air above the fog-line; faint brass/clockwork order, distant muffled fog below.

### 3.3 Core Lead 1: Guild Hall Audit (`act1/10-lead-audit.twee`)
- **`Act1_Audit_Start`** (L7–9): Clipped, dry chamber tension — *"She sets a pen beside the book with a small, deliberate click. 'It would save us both a winter.'"* (L8).
- **`Act1_Audit_Weights` (Pass)** (L23–24): Investigative pulse building to a **quiet exhale** when Maren's guard drops — *"Supplementary from where? The sluice beds are logged as exhausted in the same hand, on the facing page. Maren watches you find it... her shoulders come down half an inch, like someone setting down a heavy box."*
- **`Act1_Audit_Press` (Pass)** (L44): **Drop to silence** on Maren's slip — *"'Because he could add,' Maren says, and then looks as though she would like those words back."* Then a low ominous chord pointing at Hale: *"'Ask the man who makes it.'"*
- **`Act1_Audit_Signature`** (L62–64): Melancholic, haunted weight on Greaves's blank line — *"He just left it there, blank and patient, like a held-open door."* (L62) -> sharp percussive accent on the stamp: *"'It's a true copy of a false book; that's not my problem.' She stamps it with more force than strictly necessary."* (L63–64).

### 3.4 Core Lead 2: Watchtower Lockbox (`act1/20-lead-watchtower.twee`)
- **`Act1_Watch_Start`** (L5–7): Guardroom standoff; dice stop clattering; beacon ticks overhead.
- **`Act1_Watch_Talk` (Pass)** (L47): Subtle eerie chill — *"'Take the whole cursed thing. It hums at night.'"*
- **`Act1_Watch_Lockbox`** (L73–75): **Investigative reveal** — unlocked iron box, half-burned sluice chart, unknown brown-ink glyph, *"ask the burner."* (L74).
- **`Act1_Watch_Lining` / `Act1_Watch_Knife`** (L91–96, L111–112): **Major horror reveal — drop to cold silence / bowed-metal sustain** on reading the receipt:
  - *"Received from the paupers' ward of the Cloister, forty weight of ash, voluntary. For supplementary yield. Initialled M.V., deputy to the Surveyor."* (L92, L96, L111).
  - In `Knife` (L112): *"Brand takes her knife back and wipes it on her sleeve, though it's clean. 'Ash from the paupers' ward,' she says. 'Funny thing to burn in a lantern.' She says nothing else, which is somehow worse."*

### 3.5 Core Lead 3: Salt-Refinery (`act1/30-lead-refinery.twee`)
- **`Act1_Refinery_Start`** (L7–9): Heavy iron/furnace drone enters with Corvin Hale; if `$flags.watchReported`, sharp barbed beat (*"'Sergeant Brand sends her regards. In writing.'"*, L8).
- **`Act1_Refinery_Standoff`** (L29–33): Furnace-heat standoff; on pass, grudging industrial respect (*"'Greaves wanted the tour too. He didn't faint either.'"*, L30).
- **`Act1_Refinery_Figures`** (L62–64): **Drop industrial percussion to taut quiet** as Surveyor reads the numbers flatly -> Hale's quiet pivot: *"'Voss keeps a clean book... Cleaner than she should.' ... 'Come on, then. If you're going to count it, count it properly.'"*
- **`Act1_Refinery_Casks`** (L76–78): **Dread realization swell** — casks are *"faintly warm to the touch the way bread is warm"*; clean new casks carry the Cloister's pressed urn-mark and chalk: *"P. ward — vol."* (L77). **Key motif callback** if player already has `sluice-map` or visited Cloister.

### 3.6 Optional Storylets & Calling Beats (`act1/40-optional-storylets.twee`)
- **Docks Barge (`Act1_Docks_Barge`/`Haul`/`Hull`/`Garrick`)**:
  - `Haul` (L20–24): Rhythmic work-chant/heave percussion (pass: camaraderie; fail: sudden cold plunge — *"the cold is so total it feels like a sound"*, L23).
  - `Hull` (L37–41): Uncanny quiet — *"The fog doesn't break things. It makes them forget how to hold."* (L41) + pass reveal of condemned Guild hulls being rebuilt.
  - `Garrick` (L58): **Plink of a stone hitting black water** -> sharp ominous warning (*"'the burner's got a big furnace, and here we all are with a new Surveyor... Try to last longer.'"*).
- **Sunken Archive (`Act1_Archive_Vane`/`Translate`/`Listen`)**:
  - `Vane` (L71–72): *"We could simply ask the water. It remembers better than the books. Below the walkway, the cistern moves once, as though it has been mentioned."* -> eerie sub-bass water ripple.
  - `Translate` (L87–88): Scholarly epiphany — *"Closer to the ash is still owed its remembering."*
  - `Listen` (L106–111): **Supernatural climax of the side-beats** — **swell of distant overlapping whispered voices** under the grate (*"The ash remembers. The ash remembers. Give it back."*, L106). On fail (L110): **disorienting pitch-drop / hollow ringing** as the Surveyor briefly forgets their own name (Stillness +1).
- **Cloister Vigil (`Act1_Cloister_Vigil`/`Tend`/`Lore`)**:
  - `Vigil` (L123): Intimate, aching solo vocal/melody fragment — Pell repeating two lines of a work song.
  - `Tend` (L137–142): Tender human warmth when Pell laughs (*"It's a real laugh, from somewhere the fog hasn't reached yet"*, L137); on fail (L141), **creeping vertigo/fade** as the Surveyor forgets the barge's name (Stillness +1).
  - `Lore` (L155–157): **Core thematic reveal** over quiet tea — *"Everyone up the hill thinks the Stillness eats memory... It doesn't. It's full of memory... When it comes up, it's trying to hand some back"* (L155).
- **Nessa's Tea (`Act1_Nessa_Tea`/`Truth`/`Gossip`)**:
  - `Tea` (L167–169): Cozy hearth crackle; quiet visual cue on the **cracked hearthstone** (L169).
  - `Truth` (L184–185): Deepened emotional intimacy — *"'I'm starting to think so. Don't make me wrong.' ... taps the cracked hearthstone once with her toe."*
- **Calling Beats (`Seawall`, `Census`, `Pinchers`)**:
  - `SeawallEnd` (L221–222): Wind-swept solemnity; quiet heavy realization (*"Someone is robbing the town's wall to float a way out of it"*).
  - `CensusEnd` (L245–246): Vast, chilling historical swell (*"a ledger that has been running for centuries, with the same entries, under different names"*).
  - `PinchersEnd` (L269–270): Sly, nocturnal back-alley tension resolving into cool underworld poise.

### 3.7 Pillars (`P1`, `P2`) & Act II Handoff (`act1/50-pillars-and-handoff.twee`)
- **`Act1_P1_DeputyNote`** (L5–7): Suspended moral stillness on the Watchtower top step; beacon ticking behind.
- **`Act1_P1_Maren`** (L25–26): **Drop to fire-crackle & silence** as Maren burns the receipt down to her fingertips -> raw, unguarded confession (*"'Thank you... I won't forget it. I'm not sure yet whether that's good news for you.'"*).
- **`Act1_P1_Tamsin`** (L42–44): Quiet grief hardening into steel (*"'My aunt went to the paupers' ward... You've just made a lot of trouble... Good trouble, I think.'"*) -> Garrick stops grinning.
- **`Act1_P1_Sealed`** (L55–56): Wax-seal drip, lonely institutional resolve, rhythmic descent down *"the hundred and some steps"*.
- **`Act1_P2_Surge` — THE ACT I CLIMAX** (`50-pillars-and-handoff.twee:L62–73`):
  - **Cue**: **Full urgent climax cue enters** — sputtering coal, advancing wall of fog, crying, **callback motif of Pell's two-line work song** (L66: *"Somebody else is singing two lines of a work song, over and over"*), three faction voices overlapping (Tamsin frantic, Maren breathless, Olenna unhurried out of the grey).
  - **Hard drop to near-silence** on L68: *"The lantern gutters. Everyone looks at you."*
- **`Act1_P2_Divert`** (L86–87): Urgent bucket-brigade pulse -> **one-second breath-hold** (*"for a second nothing happens"*) -> **golden brass/amber flare swell** as the fog flinches back and dockhands cheer -> **cold shadow coda** as High Terrace lamps dim one by one and Maren says nothing.
- **`Act1_P2_Hold`** (L103–105): **Devastating tragic restraint** — *"The wharf-lantern goes out with a small, tired click."* (L104). No triumph; only Tamsin shouting names into the grey, then the ironical, indifferent hum of the well-fed Great Lantern overhead (L105).
- **`Act1_P2_Rite`** (L121–122): **Uncanny, liturgical awe + dread** — walking into the fog wall, closer chorus of voices, Olenna speaking back *"like someone settling an account"* -> fog retreats politely -> Maren's white-hot anger -> **hollow Stillness sting** as the Surveyor forgets the colour of their own front door (L122, Stillness +1).
- **`Act2_Start`** (`50-pillars-and-handoff.twee:L128–139`):
  - **Cue**: **Act-break crossfade** — dreary, fog-locked morning, **handbell of the Guild crier** reading curfew (L135), somber coda tailored to `P2` outcome, closing on *"The last barge is long gone."* (L137).

---

## 4. Calling & Stat Lens Variations (`Ex-Warden`, `Archivist`, `Fixer`)

The `<<checkTag stat need lens>>` widget (`00-passage-widgets.twee:L5–17`) auto-passes any check matching `$calling === lens` (otherwise requires `$stats[stat] >= need`). Beyond pass/fail gating, specific passages shift tone/prose for each Calling:

| Calling | Primary Stat | Exclusive Storylet & Milestone | Tone-Shifting Callbacks & Auto-Pass Lenses |
|---|---|---|---|
| **Ex-Warden** (`ex-warden`) | `+2 Grit` | `Act1_Calling_Seawall` -> `Act1_Calling_SeawallEnd` (`40-optional-storylets.twee:L204–226`): Inspects crumbling seawall, discovers missing facing stones used as barge ballast -> **+1 Resolve** (`act1_opt_calling_beat`). Tone: stoic, tactical, heavy duty. | • `PrologueArrival` (L127): Nessa — *"You stand like you used to carry a pike. Don't break my bannisters."*<br>• `Act1_Watch_Lean` (L21–23): Spots Terrace's bad night-watch rota; soldier-to-soldier camaraderie with Brand (no duty log report).<br>• `Act1_Refinery_Standoff` (L29): *"You've stood a wall in worse than this."* Wins Hale's respect (`+1 trust`). |
| **Archivist** (`archivist`) | `+2 Insight` | `Act1_Calling_Census` -> `Act1_Calling_CensusEnd` (`40-optional-storylets.twee:L228–250`): Transcribes drowned imperial census plates with urn-marks matching Ashmere's annual burn -> **+1 Insight** (`act1_opt_calling_beat`). Tone: eerie, scholarly, vast historical dread. | • `PrologueArrival` (L127): Nessa — *"Ink on your cuffs already. You'll get on with the damp; it eats paper too."*<br>• `Act1_Audit_Weights` (L17, L21–25): Auto-passes cross-check; disarms Maren cleanly.<br>• `Act1_Watch_Lining` (L84, L90–93): Auto-passes Regency strongbox rivet release; hides deputy note from Brand.<br>• `Act1_Archive_Translate` (L80, L86–88): Auto-passes full imperial root breakdown (*"the ash is still owed its remembering"*). |
| **Fixer** (`fixer`) | `+2 Guile` | `Act1_Calling_Pinchers` -> `Act1_Calling_PinchersEnd` (`40-optional-storylets.twee:L252–274`): Tracks lamplighter skimming wharf-lantern salt to a Guild grille-woman, leverages her for underworld favours -> **+1 Guile** (`act1_opt_calling_beat`). Tone: streetwise, sly, noir. | • `PrologueArrival` (L127): Nessa — *"And you counted my exits on the way in. Good. Saves me a speech."*<br>• `Act1_Audit_Press` (L38, L42–45): Auto-passes colleague-style disarming of Maren (`+1 trust`).<br>• `Act1_Watch_Talk` (L42–44): Spots cinder-salt under Brand's nails, whispers a wharf smuggler's name -> secret deal (no duty log report).<br>• `Act1_Refinery_Carters` (L41, L47): Buys a carter's cap cheaply and slips cleanly into the cask shed. |

*(Note: `Act1_Docks_Haul`, `Act1_Docks_Hull`, `Act1_Archive_Listen`, and `Act1_Cloister_Tend` use pure stat checks `grit`/`insight`/`resolve >= 3` without a Calling lens override.)*

---

## 5. Mechanical State Transitions (Stillness, Ward Lanterns, Key Items, `P1` / `P2` Branches)

### 5.1 Stillness Exposure Triggers (`$stillness`, 0–3: Clear / Touched / Frayed / Hollowed)
Initial value: `0` (`story.twee:L32`). All 3 Act I triggers cap at `Math.min(3, $stillness + 1)`:

1. **`Act1_Archive_Listen`** (`40-optional-storylets.twee:L103`): If `$stats.resolve < 3` when listening at the cistern grate -> **`$stillness + 1`** (briefly forgets stairs, purpose, and own name).
2. **`Act1_Cloister_Tend`** (`40-optional-storylets.twee:L134`): If `$stats.resolve < 3` while holding Pell's hand -> **`$stillness + 1`** (forgets the name of the barge).
3. **`Act1_P2_Rite`** (`50-pillars-and-handoff.twee:L117`): **Unconditional** when witnessing Sister Olenna's rite on the third pier -> **`$stillness + 1`** (forgets the colour of their own front door at home).

### 5.2 Ward Lantern State Transitions (`$wards`)
Initial state (`story.twee:L39–47`):
- `lit`: `lantern-square`, `watchtower`, `sunken-archive`, `salt-refinery`, `cloister-of-ash`, `high-terrace`
- `rationed`: **`silt-docks`**

Act I transitions occur exclusively at **`P2` (The Sputtering Wharf)** (`50-pillars-and-handoff.twee`):
- **`Act1_P2_Divert`** (L78–79): `silt-docks` `rationed` -> **`lit`**; `high-terrace` `lit` -> **`rationed`**.
- **`Act1_P2_Hold`** (L96): `silt-docks` `rationed` -> **`dark`** (all others unchanged).
- **`Act1_P2_Rite`** (L114): `silt-docks` remains **`rationed`** (explicitly set `"rationed"`, uncannily held by the rite).

### 5.3 Key Items & Clue Discoveries (`$items`)
Initial item (`story.twee:L55`): `regency-writ` (*Regency Audit Writ*).

| Item ID | Display Name | Discovery Passage & Line | Notes / Consumption |
|---|---|---|---|
| `ledger-extract` | **Ledger Extract** | `Act1_Audit_Signature` (`10-lead-audit.twee:L58`) | Unlocks `Act1_Refinery_Figures` choice (`30-lead-refinery.twee:L13–15`). |
| `sluice-map` | **Half-Burned Sluice Map** | `Act1_Watch_Lockbox` (`20-lead-watchtower.twee:L70`) | Unlocks `Act1_Archive_Vane` in `Hub_SunkenArchive` (`01-hubs-skeleton.twee:L96`) and adds callback line in `Act1_Refinery_Casks` (L78). |
| `deputy-note` | **Greaves's Missing Deputy Note** | `Act1_Watch_Lining` (L86) or `Act1_Watch_Knife` (L106) (`20-lead-watchtower.twee`) | Unlocks `Act1_P1_DeputyNote` in `Hub_Watchtower` (`01-hubs-skeleton.twee:L66`). **Deleted** from `$items` if given to Maren (`Act1_P1_Maren:L18`) or Tamsin (`Act1_P1_Tamsin:L35`); **kept** if `Act1_P1_Sealed` or ignored into Act II. |
| `cask-seal` | **Cracked Cask Seal** | `Act1_Refinery_Casks` (`30-lead-refinery.twee:L72`) | Completes third core lead (`act1_lead_refinery`). |

*(Local storylet flags set in Act I: `$flags.watchReported` in `Watch_Lean`/`Talk` fail or `Watch_Writ` -> callback in `Refinery_Start:L8`; `$flags.sergeantSawNote` in `Watch_Lining` fail or `Watch_Knife`; `$flags.dunked` in `Docks_Haul` fail; `$flags.nessaConfided` in `Nessa_Truth`.)*

### 5.4 Pillar Branches (`P1`, `P2`) & Act II Handoff (`act1/50-pillars-and-handoff.twee`)

#### Pillar 1 — Greaves's Missing Deputy Note (`$pillars.P1`)
- **`"maren"` (`Act1_P1_Maren`, L15–30)**: Deletes `deputy-note` (burned); `maren-voss.trust += 2`; `factions.guild += 1`.
- **`"tamsin"` (`Act1_P1_Tamsin`, L32–48)**: Deletes `deputy-note` (kept over Tamsin's heart); `tamsin-rook.trust += 2`; `factions.siltBreakers += 1`.
- **`"sealed"` (`Act1_P1_Sealed`, L50–60)**: Keeps `deputy-note` under Regency wax seal; no immediate faction/trust delta. *(Also the automatic fallback in `Act2_Start:L131` if player never resolved `P1` before triggering `P2`.)*

#### Pillar 2 — The Sputtering Wharf (`$pillars.P2`, triggered from `Hub_LanternSquare` once all 3 core leads are done)
- **`"divert"` (`Act1_P2_Divert`, L75–91)**: `silt-docks = "lit"`, `high-terrace = "rationed"`; `factions.guild -= 1`, `factions.siltBreakers += 1`; `tamsin-rook.trust += 1`, `maren-voss.trust -= 1`.
- **`"hold"` (`Act1_P2_Hold`, L93–109)**: `silt-docks = "dark"`; `factions.guild += 1`, `factions.siltBreakers -= 2`; `tamsin-rook.trust -= 2`, `maren-voss.trust += 1`.
- **`"rite"` (`Act1_P2_Rite`, L111–126)**: `silt-docks = "rationed"` (uncanny); `factions.congregation += 1`, `factions.guild -= 1`; `stillness += 1`; `olenna-marrow.trust += 1`.

#### Act II Handoff (`Act2_Start`, L128–139)
- Sets `$act = 2`, defaults unset `$pillars.P1 = "sealed"`, displays `plates/act-2-the-rationing.webp`, adapts opening paragraph to `$pillars.P2` (`divert` / `hold` / `rite`), and renders `<<backupNudge>>`.

---

## 6. Exact `ashmere/assets/art/` Filenames Referenced in Act I (Image-to-Music Hooks)

All files listed below were verified present on disk in `ashmere/assets/art/` and match `widgets.twee` (`<<plate>>`, `<<districtBanner>>`, `<<npcChip>>`) and `story.twee` (`setup.NPCS`).

### 6.1 Milestone Plates (`ashmere/assets/art/plates/`)
| Filename | Passage(s) | Visual / Mood Hook (`art-prompts/02-plates.md`) |
|---|---|---|
| `ashmere/assets/art/plates/title-ashmere.webp` | `Title` | Low river barge approaching dark-stone estuary town at dusk; towering amber Great Lantern; pale sea-fog on dark water. |
| `ashmere/assets/art/plates/act-1-missing-ledger.webp` | `PrologueArrival` | Damp clerk's office tabletop: open iron-bound ledger with torn page, cracked Regency wax seal, glowing cinder-salt vial, flickering brass desk lamp. |
| `ashmere/assets/art/plates/act-2-the-rationing.webp` | `Act2_Start` | Rain-slick cobblestone square under dusk curfew; hunched silhouettes queuing by dull-amber ration brazier; encroaching fog. |

*(Note: `act-4-drowned-vaults.webp` is referenced in the `Act4_DrownedVaults` stub in `01-hubs-skeleton.twee:L210` but is not yet generated on disk.)*

### 6.2 District Hub Banners (`ashmere/assets/art/districts/`)
Rendered via `<<districtBanner "<id>">>` (`widgets.twee:L13–23`) with dynamic CSS `.ward-lit` / `.ward-rationed` / `.ward-dark`:
- `ashmere/assets/art/districts/lantern-square.webp` (`Hub_LanternSquare`) — Wet cobbles, Great Lantern base, warm boarding-house windows, fog at alley mouths.
- `ashmere/assets/art/districts/watchtower.webp` (`Hub_Watchtower`) — Dark-stone signal tower on barnacled pilings over black tidal water, amber beacon-cage, wet steps.
- `ashmere/assets/art/districts/sunken-archive.webp` (`Hub_SunkenArchive`) — Half-flooded stone hall, iron catwalks over reflective cistern water, hanging amber glass lanterns, floor mist.
- `ashmere/assets/art/districts/salt-refinery.webp` (`Hub_SaltRefinery`) — Soot-blackened brick boiler-house, tall iron chimneys venting ash-steam, riveted brass pipes, fierce amber furnace vents.
- `ashmere/assets/art/districts/silt-docks.webp` (`Hub_SiltDocks`) — Slick timber wharves, iron-hulled barges, crane silhouettes, amber wharf-lanterns in oily tidal water.
- `ashmere/assets/art/districts/cloister-of-ash.webp` (`Hub_CloisterOfAsh`) — Low slate-roofed abbey on rocky spit, courtyard of ash-urns with dozens of tiny amber clay oil-lamps in tide-mist.
- `ashmere/assets/art/districts/high-terrace.webp` (`Hub_HighTerrace`) — Steep stone steps, wrought-iron gates, crisp carriage-lamps on dry merchant townhouses above the fog-line.

### 6.3 NPC Portraits (`ashmere/assets/art/portraits/`)
Rendered via `<<npcChip "<id>">>` (`widgets.twee:L26–38`, `story.twee:L148–157`):
- `ashmere/assets/art/portraits/tamsin-rook.webp` (`PrologueBarge`, `Act1_P1_Tamsin`)
- `ashmere/assets/art/portraits/nessa-kestrel.webp` (`PrologueArrival`)
- `ashmere/assets/art/portraits/maren-voss.webp` (`Act1_Audit_Start`, `Act1_P1_Maren`)
- `ashmere/assets/art/portraits/corvin-hale.webp` (`Act1_Refinery_Start`)
- `ashmere/assets/art/portraits/garrick-fenner.webp` (`Act1_Docks_Garrick`)
- `ashmere/assets/art/portraits/julian-vane.webp` (`Act1_Archive_Vane`)
- `ashmere/assets/art/portraits/olenna-marrow.webp` (`Act1_Cloister_Vigil`)
- *(On disk for Act IV, not shown via `<<npcChip>>` in Act I: `ashmere/assets/art/portraits/alistair-greaves.webp`)*
