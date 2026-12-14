# Act IV asset and audio prompt pack

> **Status**: Locked for [Book 2 Act IV Handoff Spec](../../book2/act4-handoff-spec.md).
> **Scope**: Ready-to-paste Nano Banana art prompts (2 backdrops, 2 standees) and Lyria audio prompt specs (4 tracks) for every net-new Act IV asset. Matched verbatim to the [Book 2 style bible](../../../art-prompts/book2/01-style-bible.md), the [Book 2 sonic bible](../../../music-prompts/book2/01-sonic-style-bible.md), and `prep-sprites.mjs` conventions.

---

## 1. Already exists — don't regenerate

**Art (`assets/art/wyrmtithe/`)**:
- All cast portraits (`wren-ashby`, `grey-knight`, `edric-gaunt`, `edric-gaunt-aged`, `ysolde-ambry`, `aveline-thorne`, `cassian-dray`, `old-moll-tanner`, `ned-corrigan`, `nessa-kestrel`).
- All playable standees (`surveyor`, `nessa-kestrel`, `wyrmling`, `wren-ashby`, `brass-falcon`, `chaff-devil`, `gilt-hare`, `pier-mastiff`).
- Enemy standees reused in Act IV: `grey-knight.webp`, `hollowed-year-wisp.webp`.
- **Pip Ashby** and **the sleeping/woken children**: deliberately no art (established child-carried-by-prose precedent).
- **The Tallyman**: carried over / prose-only (no portrait needed unless added later).

**Audio (`assets/audio/wyrmtithe/`)**:
- All Act I–III beds, cues, and stingers, including `bed-wyrms-breath`, `bed-scorched-ring`, `cue-grey-knight`, `cue-wren-ashby`, and `stinger-pip-into-the-hill`.

---

## 2. New arena / scene backdrops (2)

> **Target folder**: `ashmere/assets/art/wyrmtithe/districts/`. `16:9` panoramic (`1280×720`), `.webp`.
> **Style reference**: Attach `assets/art/wyrmtithe/plates/title-wyrmtithe.webp` and `assets/art/wyrmtithe/districts/scorched-ring.webp`.
> **Battle backdrop rule**: Both serve as combat arenas; keep the **lower middle open and flat** for standees. Zero legible text, zero children shown.

### 2a. Inside the Hill — *The True Dragon's Bones*
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/inside-the-hill.webp`
- **Role**: Descent tunnels & True Dragon's Bones camp/skirmish arena (Skirmishes 1 & 2). Vast ancient cavern beneath the barrow-hill where the real, long-dead dragon's weathered skeleton coils around a descending stone stair; thin threads of burnished gold leaf climb like roots through the cavern ceiling toward the fields above, while pale bare-vellum Wyrm's Breath mist pools along the floor.

```text
Illuminated manuscript miniature in dim cavernous light, crisp sepia ink linework, flat egg-tempera colour on warm vellum, deep slate-umber, pewter-grey, bare unpainted vellum mist and sparse veins of burnished gold leaf only on the ceiling roots, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of an immense ancient stone cavern deep beneath a barrow-hill. Coiled around the far cavern ledges and arching over a carved descending stone gallery rests the colossal, weathered ivory-and-slate skeleton of a long-dead true dragon, ribs like cathedral arches, long still and peaceful. Above, delicate glowing threads of burnished gold leaf twist like luminous tree roots upward into the dark rock ceiling. Across the open lower middle of the image, a wide, flat flagstone cavern floor with thin wisps of pale silverpoint mist is completely empty and clear for combat. Solemn, ancient, hushed. No people, no living dragons, no figures.
```

### 2b. The Living Hoard
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/living-hoard.webp`
- **Role**: Book 2 finale arena (Objective fight against the Grey Knight & 3 Collection-Lines) and Reconciliation chamber. A vast vaulted cavern filled with softly glowing drifts of burnished gold-leaf coin and rising vertical threads of golden light climbing into the vault ceiling, pierced by cold pale silverpoint/bare-vellum fog of the Wyrm's Breath. **Crucial guardrail**: show **no children or sleepers** in the art (the prose carries the sleeping children; the art shows the golden drifts, rising threads, and vaulted sanctuary).

```text
Illuminated manuscript miniature in luminous subterranean glow, crisp sepia ink linework, flat egg-tempera colour on warm vellum, deep umber shadow, pale silverpoint bare-vellum fog and radiant burnished gold leaf reserved strictly for the coin-drifts and rising golden threads, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of a vast cathedral-like underground vault inside a barrow-hill, lined with sweeping drifts of glowing burnished gold-leaf coins and ancient hammered gold vessels along the far flanks. Hundreds of fine, vertical luminous threads of burnished gold leaf rise gently from the golden drifts straight up into the dark vaulted rock ceiling like harp strings of light. Cold, pale bare-vellum and silverpoint fog creeps across the far rim of the chamber, threatening to bleach the gold. Across the open lower middle of the image, a broad, flat circular stone hearth-floor of dark slate is completely empty and clear for combat. Awe-inspiring, quiet, bittersweet. No people, no children, no figures, no dragons.
```

---

## 3. New standees (2 combat-only)

> Save raw PNGs to `ashmere/art-raw/wyrmtithe/`, then run `cd ashmere && node battlefield/scripts/prep-sprites.mjs --book wyrmtithe --slug harvest-root,collection-line`. Both are standard `512×512` standees using the bible's verbatim **Shared Unit Suffix**.

### 3a. Harvest-Root (Harvest-Born enemy, 512×512)
- **Target file**: `ashmere/art-raw/wyrmtithe/harvest-root.png` → `assets/art/wyrmtithe/units/harvest-root.webp`
- **Used in**: Skirmish 2 (*The Hoard-Roots*) — tangled subterranean roots drawing golden threads up from the Hoard to the Marches' fields. Attach `assets/art/wyrmtithe/units/greyman.webp` as style reference.

```text
Full-body creature illustration of a gnarled subterranean harvest-born tangle of ancient tree-roots and twisted wheat-stalk tendrils woven together into a hulking upright guardian shape, dark damp earth-brown bark and pale grey wheat-roots laced with glowing veins of burnished gold leaf pulsing upward through its limbs, tiny golden grain-ears sprouting along its shoulders, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

### 3b. Collection-Line Anchor (Hollowed Year objective target, 512×512)
- **Target file**: `ashmere/art-raw/wyrmtithe/collection-line.png` → `assets/art/wyrmtithe/units/collection-line.webp`
- **Used in**: Finale objective fight (*The Living Hoard*) — one of the three golden chains/tethers of the Grey Knight's Foreclosure rite. Attach `assets/art/wyrmtithe/units/hollowed-year-wisp.webp` as style reference.

```text
Full-body object-creature illustration of a floating ritual tether of the Bailiff's foreclosure rite: a heavy vertical taut chain of luminous burnished gold-leaf links braided with cold silverpoint-and-pewter ledger-ribbons, anchored at its base to a cracked hovering dark-slate seal-stone etched with faint geometric tally-marks and suspended in pale bare-vellum mist, bounded by a crisp dark sepia-ink outer line so the luminous edges read cleanly, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire form fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

---

## 4. New audio prompts (4 tracks)

All 4 tracks follow the [Book 2 sonic style bible](../../../music-prompts/book2/01-sonic-style-bible.md) 4-slot grammar (`lyria-3.5` for beds/cues/setpieces, `lyria-3-clip-preview` for stingers; strictly instrumental except Stillness cues using Ashmere's Choral-Wash Override).

| Asset ID | Folder | Space (Slot 1b) | Harmonic Home & Detail |
|---|---|---|---|
| `bed-inside-the-hill` | `beds/` | **Stillness** (Choral-Wash Override) | Deep subterranean cavern bed (`pp`–`p`): Ashmere's cold D Phrygian cistern drone intertwined with a faint, fragile G Lydian high-harp shimmer vibrating like golden threads overhead — ancient, hushed, reverent. |
| `cue-living-hoard-finale` | `cues/` | **Stillness** (Choral-Wash Override) | Finale objective-fight loop (`p`–`mf`, zero percussion): the Grey Knight's slow three-note D Phrygian contrabass descent pressing against the Marches' warm G Mixolydian natural-horn fifth and scattered gothic harp notes of the Sleepers' Lullaby; solemn, inexorable, deeply moving. |
| `setpiece-sleepers-lullaby` | `setpieces/` | **Great hall** (or cavernous warmth) | Full Reconciliation & Waking set-piece (`pp`–`mf`, strictly instrumental — **never sung**): the four-note descending **Sleepers' Lullaby** played whole for the first time on distant solo gothic harp over warm, unfolding G major viola da gamba consort chords, with the Lydian gold shimmer gently resolving home into plain sunlit G major. |
| `stinger-tallyman-stamp` | `stingers/` | **Stillness** (strictly instrumental) | Short 6–8s epilogue stinger: a single dry, deliberate low wooden-and-slate seal impact followed by a cold, unresolved D Phrygian contrabass harmonic hanging in cavernous silence — uneasy, weighty, unfinished. |
