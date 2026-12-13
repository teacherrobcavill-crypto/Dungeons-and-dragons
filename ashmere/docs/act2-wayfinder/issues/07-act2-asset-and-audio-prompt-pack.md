# Draft Act II Asset & Audio Prompt Pack (Nano Banana standees + audio spotting)

- **Label**: `wayfinder:task`
- **Status**: Closed (Resolved — AFK)
- **Blocked by**:
  - [Design Act II's 4 encounters, new recruit kits, and The Bunker Governor boss fight](06-act2-encounters-recruits-and-bunker-governor.md) *(Closed)*
- **Map**: [Ashmere Act II (*The Rationing*) & Combat v2](../map.md)

## Question

Produce the complete, art-bible-consistent **Act II Asset & Audio Prompt Pack** (AFK task) ready to fold into the final Handoff Spec:

1. **Nano Banana Standee Prompts (9 units)** — matching `ashmere/docs/art-bible.md` and Act I's transparent-background combat standee conventions (`assets/art/ashmere/units/<slug>.webp`):
   - **3 Playable Companions**: *Nessa Kestrel* (`nessa-kestrel.webp`, matching her existing portrait), *Tallow-Moth* (`tallow-moth.webp`), *Pier-Mastiff* (`pier-mastiff.webp`).
   - **5 Skirmish Enemies**: *Curfew Warden* (`curfew-warden.webp`), *Clockwork Bell-Ringer* (`clockwork-bell-ringer.webp`), *Peeler-Spawn* (`peeler-spawn.webp`), *Tithe-Collector* (`tithe-collector.webp`), *Vault-Sentinel* (`vault-sentinel.webp`).
   - **1 Act II Boss**: *The Bunker Governor* (`bunker-governor.webp`, scaled `1.4`, boiler-plate furnace warden).
2. **Act II Audio & Music Spotting**: Map existing Act I tracks/SFX + any new Act II music/SFX cues needed for Curfew Lantern Square, `P3` Tithe Raid, `P4` Furnace Sabotage, *The Bunker Governor* Phase 1/Phase 2 (*Overpressure*), and `:: Act3_Start`.
3. **District Backdrop & Mood Check**: Confirm exact existing district art reuse (`Lit` backdrops + CSS `Rationed`/`Dark` shifts) and `plates/act-2-the-rationing.webp` / `plates/act-3-*.webp` availability.


---

## Resolution (Completed AFK)

### 1. Nano Banana 3 Standee Prompt Pack (9 Units)

**Pipeline (verified against `ashmere/docs/combat-spec-v1-handoff.md` §4 & `ashmere/battlefield/scripts/prep-sprites.mjs`)**:
- Save raw PNGs to `ashmere/art-raw/ashmere/<slug>.png` (Nano Banana outputs solid `#FFFFFF` backgrounds).
- Run `node battlefield/scripts/prep-sprites.mjs --book ashmere` to flood-fill remove `#FFFFFF`, trim, defringe, bottom-center pad with 5% margin (`512×512` standard; `768×768` auto-detected for `encounter.isBoss === true` or `unit.isBoss === true`), and export optimized WebP to `ashmere/assets/art/ashmere/units/<slug>.webp`.
- **Style Reference**: Attach `ashmere/assets/art/ashmere/units/surveyor.webp` (for humanoids) or `lantern-jack.webp` / `hull-peeler.webp` (for constructs/monsters) so brush weight and proportions match Act I. For **`nessa-kestrel.png`**, also attach `ashmere/assets/art/portraits/nessa-kestrel.webp` so face, hair-fork, and apron match her portrait.
- **Placeholder Fallback**: Procedural placeholder standees render automatically until WebPs are dropped in, so engineering is never blocked on art generation.

**Shared Style Suffix (`[STYLE SUFFIX]`, append verbatim to all 9 prompts)**:
> `dark fantasy painterly game art style, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp silhouette edges.`

#### A. Playable Companions (`512×512` WebP)

1. **`nessa-kestrel.png`** → `assets/art/ashmere/units/nessa-kestrel.webp` *(Attach `portraits/nessa-kestrel.webp` + `units/surveyor.webp`)*
   ```text
   Full-body character illustration of a sharp-featured mid-30s boarding-house keeper and apothecary with stray dark curls pinned up loosely with a tarnished copper hair-fork, wearing a practical dark wool blouse with rolled-up sleeves under a heavy brass-buckled canvas apron and leather apotheca belt-satchel, holding a heavy iron hearth-bar in one hand and a small glass tincture vial glowing warm ember-amber in the other, [STYLE SUFFIX]
   ```
2. **`tallow-moth.png`** → `assets/art/ashmere/units/tallow-moth.webp` *(Attach `units/ash-wisp.webp`)*
   ```text
   Full-body creature illustration of a hovering dark-fantasy estuary ember-moth with wide soot-dusted parchment wings veined in glowing warm amber tallow-wax, slender charcoal thorax banded with tarnished brass lantern-filigree, trailing faint ember sparks from its lower wingtips, wings spread in a dynamic airborne combat hover, [STYLE SUFFIX]
   ```
3. **`pier-mastiff.png`** → `assets/art/ashmere/units/pier-mastiff.webp` *(Attach `units/brine-hound.webp`)*
   ```text
   Full-body creature illustration of a heavy-shouldered dockyard guard mastiff with thick salt-matted charcoal grey fur, a scarred muzzle with bared teeth, wearing a weathered riveted leather-and-iron wharf collar with a broken brass chain link, low muscular stance coiled ready to lunge, [STYLE SUFFIX]
   ```

#### B. Skirmish Enemies (`512×512` WebP)

4. **`curfew-warden.png`** → `assets/art/ashmere/units/curfew-warden.webp` *(Attach `units/dock-enforcer.webp`)*
   ```text
   Full-body character illustration of a grim Lamplighters' Guild curfew enforcer in a heavy rain-darkened oilskin patrol coat, battered iron-rimmed watch helmet, and tarnished brass collar badge, gripping an iron-shod curfew pike in one hand and a caged warm-amber shutter-lantern in the other, [STYLE SUFFIX]
   ```
5. **`clockwork-bell-ringer.png`** → `assets/art/ashmere/units/clockwork-bell-ringer.webp` *(Attach `units/lantern-jack.webp`)*
   ```text
   Full-body creature illustration of a spindly riveted iron-and-brass clockwork automaton with a cracked verdigris-stained bronze curfew bell mounted atop its hunched frame, exposed tension springs along its mechanical legs, and a heavy brass striker-mallet arm raised to ring, [STYLE SUFFIX]
   ```
6. **`peeler-spawn.png`** → `assets/art/ashmere/units/peeler-spawn.webp` *(Attach `units/hull-peeler.webp`)*
   ```text
   Full-body creature illustration of a hunched, gaunt estuary undead crawler stitched from sodden splintered ship-timber, barnacle-crusted bone, and ragged wet sailcloth, with long rusted iron hull-hook claws and faint pale sea-fog seeping from its hollow ribcage, [STYLE SUFFIX]
   ```
7. **`tithe-collector.png`** → `assets/art/ashmere/units/tithe-collector.webp` *(Attach `units/surveyor.webp`)*
   ```text
   Full-body character illustration of a severe High Terrace Guild tithe-enforcer in a long ink-black clerk's greatcoat draped with a heavy brass chain-of-office, an iron-bound ledger case strapped to the hip, wielding a weighted brass-headed tally-mace in a rigid guard stance, [STYLE SUFFIX]
   ```
8. **`vault-sentinel.png`** → `assets/art/ashmere/units/vault-sentinel.webp` *(Attach `units/ash-wisp.webp`)*
   ```text
   Full-body creature illustration of a floating archaic Regency ward-construct built from fractured dark estuary stone plates bound together by tarnished brass seal-bands and glowing warm ember-amber etched sigils, hovering upright with loose stone shards drifting at its base, [STYLE SUFFIX]
   ```

#### C. Act II Boss (`768×768` WebP, `scale: 1.4`)

9. **`bunker-governor.png`** *(Boss — 768×768)* → `assets/art/ashmere/units/bunker-governor.webp` *(Attach `units/hull-peeler.webp` + `units/lantern-jack.webp`)*
   ```text
   Full-body boss monster illustration of a towering, broad-shouldered riveted cast-iron boiler-plate furnace automaton with a barred grate firebox chest glowing fierce ember-amber inside, twin brass pressure-gauges and soot-blackened iron exhaust stacks rising behind its hunched shoulders, massive hydraulic steam-piston gauntlets leaking pale ash wisps, [STYLE SUFFIX]
   ```

---

### 2. Act II Audio & Music Spotting

#### A. Zero-Blocker Reuse of Existing 26-Track Soundscape
Verified against `ashmere/src/00-config/03-audio-tracks.js`, `04-audio-resolver.js`, and `assets/audio/manifest.json`. All 26 Act I tracks (8 beds, 7 cues, 6 set-pieces, 5 stingers) are already generated and web-encoded (`.m4a`), and `04-audio-resolver.js` automatically applies `Lit` / `Rationed` (`gain: 0.44`, `LPF: 1400 Hz` + `bed-ward-fog-surge` overlay) / `Dark` (`bed-ward-fog-surge` replacement) shifts.

| Act II Passage Group / Beat | `bed` | `district` | `cue` | `fogOverlay` / `cueDuck` | `stinger` |
|---|---|---|---|---|---|
| `Act2_Start` *(already wired)* | `bed-lantern-square` | `lantern-square` | `setpiece-act2-handoff` | `fogOverlay: true` | — |
| Curfew Catalyst & `ashmere:curfew-patrol` | `bed-lantern-square` | `lantern-square` | `cue-maren-audit` | `fogOverlay: true` | `stinger-breakwater-gutter` (entry), `stinger-clue-discovery` / `stinger-dread-reveal` (win/loss) |
| Nessa Lantern Square Check-In (*Tallow & Tin*) | `bed-lantern-square` | `lantern-square` | `cue-nessa-hearth` | `cueDuck: "strip"` on personal reveal | — |
| Core Lead 1 (`act2_lead_tithe_ledger`, Refinery) | `bed-salt-refinery` | `salt-refinery` | `cue-hale-refinery` | `cueDuck: "subbass"` on memory-distillation ledger proof | `stinger-dread-reveal` |
| Core Lead 2 (`act2_lead_greaves_notebook`, Square → Archive) | `bed-sunken-archive` | `sunken-archive` | `cue-vane-stillness` | — | `stinger-clue-discovery` (decode) |
| Core Lead 3 (`act2_lead_sabotage_plot`, Docks → Watchtower) | `bed-silt-docks` / `bed-watchtower` | `silt-docks` / `watchtower` | `cue-tamsin-docks` | `fogOverlay: true` on `ashmere:peeler-spawn` | `stinger-dread-reveal` (loss) / `stinger-clue-discovery` (win) |
| Side Quests (4 two-step cross-district quests) | District default bed | Active district | District NPC cue (`tamsin` / `vane` / `maren` / `olenna`) | Automatic ward filter (`Lit`/`Rationed`/`Dark`) | `stinger-clue-discovery` on completion / recruit |
| **Mid-Act Flashpoint `P3`** (*The Pauper Tithe Raid* & `ashmere:terrace-cellars`) | `bed-high-terrace` | `high-terrace` | `setpiece-p2-surge` (raid/combat) → `cue-maren-audit` (verdict) | `fogOverlay: true`, `surgeDuck: true` on raid entry | `stinger-breakwater-gutter` (curfew bells), `stinger-pillar-weight` (`P3` lock) |
| **Climax `P4`** (*Garrick's Sabotage*) | `bed-salt-refinery` | `salt-refinery` | `cue-hale-refinery` | `hardCutCue: true` on furnace blast choice | `stinger-pillar-weight` (surgical/detain) or `stinger-breakwater-gutter` (blast) |
| **Act II Boss** (*The Bunker Governor*, Phase 1 & Phase 2 *Overpressure*) | `bed-salt-refinery` (or `bed-ward-fog-surge` if furnace blown) | `salt-refinery` | `setpiece-p2-surge` *(fallback until optional boss track generated)* | `fogOverlay: true` | `stinger-breakwater-gutter` on Phase 2 *Overpressure* banner; `stinger-pillar-weight` (win) / `stinger-stillness-exposure` (fail-forward) |
| **Climax `P5`** (*The Fuel Truth*) | `bed-salt-refinery` | `salt-refinery` | `cue-greaves-investigation` (Publish) / `cue-hale-refinery` (Suppress) / `cue-olenna-cloister` (Congregation) | `cueDuck: "subbass"` before verdict | `stinger-pillar-weight` (`P5` lock) |
| `:: Act3_Start` (*The Long Dark* Handoff) | `bed-ward-fog-surge` | `lantern-square` | `setpiece-p2-hold` *(or `setpiece-act2-handoff`)* | `fogOverlay: true` | `stinger-dread-reveal` (Great Lantern crack) |

#### B. Optional Additive Act II Audio (2 Tracks — Non-Blocking Polish)
If desired in a later `music-prompts/generate_audio.py` pass (aligning with Combat Wayfinder Ticket 06):
1. **`setpiece-bunker-governor`** (`lyria-3.5`, loopable, strictly instrumental): Heavy industrial brass-and-iron piston ostinato, low bowed contrabass and muffled furnace percussion, taut 108 BPM mechanical dread matching Ashmere's dark estuary palette.
2. **`stinger-overpressure`** (`lyria-3-clip-preview`, 6.5s one-shot, strictly instrumental): Sharp cast-iron steam-valve shriek resolving into a deep resonant boiler-bell toll for *The Bunker Governor*'s 50% HP Phase 2 transition.

---

### 3. District Backdrop, Portrait & Plate Availability Check

- **District Backdrops (`ashmere/assets/art/districts/`)**: **7/7 present** (`cloister-of-ash.webp`, `high-terrace.webp`, `lantern-square.webp`, `salt-refinery.webp`, `silt-docks.webp`, `sunken-archive.webp`, `watchtower.webp`). Zero new district backdrops needed.
  - **CSS Mood Shifts**: Already implemented in `ashmere/src/01-styles/theme.css:516-522` (`.ward-rationed img` desaturated/dimmed; `.ward-dark img` grayscale/darkened).
  - **Combat Arenas**: `ashmere.json` adds `"high-terrace"` pointing directly to `assets/art/districts/high-terrace.webp`.
- **NPC Portraits (`ashmere/assets/art/portraits/`)**: **8/8 present** (including `nessa-kestrel.webp`). Zero new portraits needed.
- **Act Plates (`ashmere/assets/art/plates/`)**:
  - `plates/act-2-the-rationing.webp` — **Present** (ready for `:: Act2_Start`).
  - `plates/act-3-the-long-dark.webp` — **Not yet generated** (prompt already authored in `ashmere/art-prompts/02-plates.md` #4; missing plates hide silently in SugarCube, so `:: Act3_Start` can reference it safely now and generate it alongside the 9 Act II standees).
