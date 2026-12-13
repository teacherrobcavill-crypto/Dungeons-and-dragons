# Act III asset and audio prompt pack

> **Status**: Locked for [Book 2 Act III Handoff Spec](../../book2/act3-handoff-spec.md).
> **Scope**: Ready-to-paste Nano Banana art prompts (1 portrait variant, 3 standees) and Lyria audio prompt specs (5 tracks) for every net-new Act III asset. Matched verbatim to the [Book 2 style bible](../../../art-prompts/book2/01-style-bible.md), the [Book 2 sonic bible](../../../music-prompts/book2/01-sonic-style-bible.md), and `prep-sprites.mjs` conventions.

---

## 1. Already exists — don't regenerate

**Art (`assets/art/wyrmtithe/`)**:
- From `art-prompts/book2/02-anchor-and-cast.md`: `plates/title-wyrmtithe.webp`, `portraits/wren-ashby.webp`, `portraits/grey-knight.webp`, `units/wren-ashby.webp`, `units/brass-falcon.webp`, `units/chaff-devil.webp`, **`units/gilt-hare.webp`**, `units/grey-knight.webp`.
- From Acts I–II: `portraits/edric-gaunt.webp`, `portraits/ysolde-ambry.webp`, `portraits/aveline-thorne.webp`, `portraits/cassian-dray.webp`, `portraits/old-moll-tanner.webp`, `portraits/ned-corrigan.webp`, `units/hedge-brethren-scout.webp`, `units/baronial-man-at-arms.webp`, `units/lists-automaton.webp`.
- Carried over from Ashmere: `units/surveyor.webp`, `units/nessa-kestrel.webp`, `portraits/nessa-kestrel.webp`, `units/wyrmling.webp`, `units/pier-mastiff.webp`.
- **Pip Ashby** and **the Woken Sleeper**: deliberately no art (established child-carried-by-prose precedent).

**Audio (`assets/audio/wyrmtithe/`)**:
- From `02-first-batch.md` and Acts I–II: `setpiece-wyrmtithe-title`, `bed-wyrms-breath`, `cue-wren-ashby`, `cue-grey-knight`, `bed-wyrmsfoot`, `bed-greenwood`, `bed-tithe-stone-shrine`, `bed-old-harrow`, `bed-gaunts-keep`, `bed-tourney-ground`, `bed-granary-mill`, `bed-pips-hideout`.

---

## 2. New portrait prompt (1 variant)

Attach `ashmere/assets/art/wyrmtithe/portraits/edric-gaunt.webp` (and `wren-ashby.webp`) as style/likeness references. Aspect ratio `1:1` (`512×512`).

### 2a. Aged Lord Marshal Edric Gaunt
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/edric-gaunt-aged.webp`
- **Role**: Gaunt immediately after the Grey Knight's demonstration Collection — aged forty years in a single night, stripped of command, confessing the staged dragon. Use pewter tarnish (`#8d8a80`) and bare vellum; zero gold leaf.

```text
Illuminated manuscript miniature bust portrait in pale overcast light, crisp sepia ink linework, flat egg-tempera colour on warm vellum, muted pewter-grey, faded vermilion and tarnished lapis palette, no gold leaf, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. The same lord marshal from the reference portrait now aged forty years overnight into his nineties: gaunt sunken cheeks, papery deeply lined skin, thin wispy white hair and a sparse white beard, pale watery eyes wide with hollow shock and quiet grief, his once-heavy vermilion-and-lapis mantle hanging loose over stooped frail shoulders with his baron's chain of office dull and tarnished to pewter. Broken, unguarded expression, no hint of his former half-smile.
```

---

## 3. New standee prompts (3 combat-only enemies)

Save raw PNGs to `ashmere/art-raw/wyrmtithe/<slug>.png` and run `node battlefield/scripts/prep-sprites.mjs --book wyrmtithe --boss smoke-engine`. All three include the bible's verbatim **Shared Unit Suffix**.

### 3a. The Smoke-Engine (boss, 768×768)
- **Target file**: `ashmere/art-raw/wyrmtithe/smoke-engine.png` → `assets/art/wyrmtithe/units/smoke-engine.webp`
- **Size**: Boss (`768×768`) — pass `--boss smoke-engine`.
- **Visual rule**: Must read unmistakably as a **baronial brass dragon-puppet** (riveted plates, iron ribs, leather-and-timber bellows, ember furnace grate in its throat, wheeled/articulated timber-and-iron undercarriage) — **never** a living dragon. Dull tarnished brass and soot, not bright Hoard gold leaf.

```text
Full-body character illustration of a massive mechanical brass dragon-puppet siege-engine built by medieval barons to fake a living dragon: a hulking articulated serpent-neck and horned dragon-mask head crafted from riveted dull tarnished brass plates and blackened iron ribs, soot-darkened ember furnace grate glowing faintly inside its hinged jaw, huge leather-and-timber bellows strapped along its barrel ribcage with visible brass pipes and pressure-valves, propped on heavy iron-shod mechanical claws and geared legs, thin dark wisps of coal smoke curling from its vents, no living flesh or scales, dull tarnished brass rather than bright gold leaf, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

### 3b. Hollowed Year Wisp (512×512)
- **Target file**: `ashmere/art-raw/wyrmtithe/hollowed-year-wisp.png` → `assets/art/wyrmtithe/units/hollowed-year-wisp.webp`
- **Visual rule**: Uses the style bible's **bare vellum and silverpoint underdrawing** motif (the Wyrm's Breath erasing paint), with faint burnished gold-leaf threads trailing off it. Keep a **crisp dark sepia outline** so the white-background cutout flood-fill does not eat its pale edges.

```text
Full-body character illustration of a tall spectral apparition of drained years, shaped like a hollow unfinished medieval cloak and silhouette drawn in pale silverpoint construction lines on bare unpainted cream vellum, faint translucent pewter-grey mist filling its torso with delicate threads of burnished gold leaf unravelling from its hem and sleeves, no face beneath its hood, bounded by a crisp dark sepia-ink outer line so the pale silhouette reads cleanly, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

### 3c. Furnace-Tender (512×512)
- **Target file**: `ashmere/art-raw/wyrmtithe/furnace-tender.png` → `assets/art/wyrmtithe/units/furnace-tender.webp`
- **Used in**: Scorched Ring Guard skirmish (the barons' stokers maintaining the Smoke-Engine).

```text
Full-body character illustration of a soot-blackened medieval baronial furnace-stoker wearing a heavy scorched leather apron over a muted vermilion tunic, thick boiled-leather gauntlets, a low steel kettle-helm with a linen cloth tied across the lower face against coal smoke, holding a long iron fire-rake and a brass ember-bellows at his belt, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

---

## 4. New audio prompts (5 tracks)

All 5 tracks follow the [Book 2 sonic style bible](../../../music-prompts/book2/01-sonic-style-bible.md) 4-slot grammar (`lyria-3.5` for beds/cues, `lyria-3-clip-preview` for stingers; strictly instrumental except Stillness cues using Ashmere's Choral-Wash Override).

| Asset ID | Folder | Space (Slot 1b) | Harmonic Home & Detail |
|---|---|---|---|
| `bed-scorched-ring` | `beds/` | **Open air** (edging into **Stillness**) | Bleak, dry G Mixolydian stripped of warmth and zero G Lydian Gold shimmer — low hollow wind-drone and distant forced-air breath like a vast horn/bellows (`pp`–`p`). |
| `cue-collection-aftermath` | `cues/` | **Stillness** (Choral-Wash Override) | Cold Ashmere D Phrygian cistern drone and faint distant choral wash bleeding straight through Gaunt's Keep's D major hall; a single fragile gothic harp chord left hanging unanswered (`pp`–`p`). |
| `cue-smoke-engine` | `cues/` | **Open air** | Boss cue (`p`–`mf`, strictly instrumental, no drums): heavy low sackbut and contrabass drones paired with wheezing sustained natural-horn blasts that deliberately sound mechanical and strained — grandeur cracking into brass and bellows. |
| `stinger-dragon-staged` | `stingers/` | **Great hall** | Short 6–8s revelation stinger: a heraldic D major natural-horn fifth abruptly thinning and collapsing into a dry, hollow exhaling drone as the illusion breaks. |
| `stinger-pip-into-the-hill` | `stingers/` | **Open air** | Short 6–8s Act Bottleneck stinger: the four-note descending **Sleepers' Lullaby** fragment on solo gothic harp, slowed almost to stillness over a soft distant gamba hum — quiet, tender, devastating, strictly instrumental. |
