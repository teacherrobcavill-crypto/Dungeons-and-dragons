# The Wyrmtithe Marches — Act III Art Pack (Book 2, 05)

> **Count**: 5 pieces: 1 portrait variant, 3 standees, and 1 arena/district banner (`scorched-ring.webp`).
> **Source**: Portrait and standees are copied word for word from the [Act III asset pack](../../docs/book2-act3-wayfinder/issues/01-asset-pack-draft.md). The Scorched Ring banner is added for Act III's `scorched-ring` battle arena.
> **Style bible**: [01-style-bible.md](01-style-bible.md). **Pip Ashby** and **the Woken Sleeper** get no art, by design.

---

## Portrait (1 variant)

> **Target folder**: `ashmere/assets/art/wyrmtithe/portraits/`. Export `.webp`, `512×512`.

Attach `ashmere/assets/art/wyrmtithe/portraits/edric-gaunt.webp` and `ashmere/assets/art/wyrmtithe/portraits/wren-ashby.webp` as likeness/style references. Aspect ratio `1:1` (`512×512`).

### 2a. Aged Lord Marshal Edric Gaunt
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/edric-gaunt-aged.webp`
- **Role**: Gaunt immediately after the Grey Knight's demonstration Collection — aged forty years in a single night, stripped of command, confessing the staged dragon. Pewter tarnish (`#8d8a80`) and bare vellum; zero gold leaf.

```text
Illuminated manuscript miniature bust portrait in pale overcast light, crisp sepia ink linework, flat egg-tempera colour on warm vellum, muted pewter-grey, faded vermilion and tarnished lapis palette, no gold leaf, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. The same lord marshal from the reference portrait now aged forty years overnight into his nineties: gaunt sunken cheeks, papery deeply lined skin, thin wispy white hair and a sparse white beard, pale watery eyes wide with hollow shock and quiet grief, his once-heavy vermilion-and-lapis mantle hanging loose over stooped frail shoulders with his baron's chain of office dull and tarnished to pewter. Broken, unguarded expression, no hint of his former half-smile.
```

---

## Standees (3 combat-only enemies)

> Save raw PNGs to `ashmere/art-raw/wyrmtithe/`, then run `cd ashmere && node battlefield/scripts/prep-sprites.mjs --book wyrmtithe --boss smoke-engine --slug smoke-engine,hollowed-year-wisp,furnace-tender`. That writes transparent `.webp` files to `assets/art/wyrmtithe/units/`.

### 3a. The Smoke-Engine (boss, 768×768)
- **Target file**: `ashmere/art-raw/wyrmtithe/smoke-engine.png` → `ashmere/assets/art/wyrmtithe/units/smoke-engine.webp`
- **Size**: Boss (`768×768`) — pass `--boss smoke-engine`.

```text
Full-body character illustration of a massive mechanical brass dragon-puppet siege-engine built by medieval barons to fake a living dragon: a hulking articulated serpent-neck and horned dragon-mask head crafted from riveted dull tarnished brass plates and blackened iron ribs, soot-darkened ember furnace grate glowing faintly inside its hinged jaw, huge leather-and-timber bellows strapped along its barrel ribcage with visible brass pipes and pressure-valves, propped on heavy iron-shod mechanical claws and geared legs, thin dark wisps of coal smoke curling from its vents, no living flesh or scales, dull tarnished brass rather than bright gold leaf, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

### 3b. Hollowed Year Wisp (512×512)
- **Target file**: `ashmere/art-raw/wyrmtithe/hollowed-year-wisp.png` → `ashmere/assets/art/wyrmtithe/units/hollowed-year-wisp.webp`

```text
Full-body character illustration of a tall spectral apparition of drained years, shaped like a hollow unfinished medieval cloak and silhouette drawn in pale silverpoint construction lines on bare unpainted cream vellum, faint translucent pewter-grey mist filling its torso with delicate threads of burnished gold leaf unravelling from its hem and sleeves, no face beneath its hood, bounded by a crisp dark sepia-ink outer line so the pale silhouette reads cleanly, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

### 3c. Furnace-Tender (512×512)
- **Target file**: `ashmere/art-raw/wyrmtithe/furnace-tender.png` → `ashmere/assets/art/wyrmtithe/units/furnace-tender.webp`

```text
Full-body character illustration of a soot-blackened medieval baronial furnace-stoker wearing a heavy scorched leather apron over a muted vermilion tunic, thick boiled-leather gauntlets, a low steel kettle-helm with a linen cloth tied across the lower face against coal smoke, holding a long iron fire-rake and a brass ember-bellows at his belt, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

---

## Arena / District Banner (1)

> **Target folder**: `ashmere/assets/art/wyrmtithe/districts/`. `21:9` panoramic strip (`1280×548`), `.webp`.
> **Style reference**: Attach `assets/art/wyrmtithe/plates/title-wyrmtithe.webp` and `assets/art/wyrmtithe/districts/wyrmsfoot.webp`.

### 4a. The Scorched Ring
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/scorched-ring.webp`
- **Role**: Battle backdrop for Scorched Ring Guard and The Smoke-Engine boss. Open, flat blackened-earth shelf in the lower middle; bare-vellum/silverpoint smoke rising from concealed stone vents at the base of the barrow-hill; zero gold leaf.

```text
Illuminated manuscript miniature in pale overcast light, crisp sepia ink linework, flat egg-tempera colour on warm vellum, muted pewter-grey, charcoal soot, faded verdigris and bare unpainted vellum palette, zero gold leaf anywhere, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of a wide scorched ring of blackened earth and ash encircling the steep lower flank of an ancient green-and-grey barrow-hill. Set half-hidden into the hillside rock are soot-blackened stone smoke-vents and timber-and-iron shuttered flues venting thin pale plumes of coal smoke and bare-vellum silverpoint mist, with stacked coal baskets and iron grate covers beside them, hinting at a staged baronial furnace rather than a living dragon. Across the open lower middle of the image, a broad, flat expanse of charred earth and pale ash is completely empty and clear for combat. Cold pale overcast light. No people, no figures, no dragons.
```
