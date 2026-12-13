# The Wyrmtithe Marches — Act I District Banners (Book 2, 03)

> **Count**: 4 pieces, the four places you can travel to in Act I.
> **Target folder**: `ashmere/assets/art/wyrmtithe/districts/`
> **Aspect ratio**: `21:9` panoramic strip. If Nano Banana prefers `16:9`, keep the key landmark centred vertically so the CSS crops cleanly to `21:9`.
> **Size**: about `1280×548` (or `1280×720` at `16:9`). Export as `.webp`.
> **Style reference**: Attach `assets/art/wyrmtithe/plates/title-wyrmtithe.webp` to every piece. See [01-style-bible.md](01-style-bible.md).

---

## How the game uses these

- **Hub banner**: A slim strip (about 118px tall on iPhone) at the top of each district's hub page. The edges and bottom fade into the dark reader, so the landmark has to sit in the **middle band** of the image.
- **Battle backdrop (two of them)**: `greenwood.webp` and `old-harrow-manor.webp` are also the backdrops for Act I fights (the hunt skirmish and Wren's ambush in the Greenwood; the grounds-keepers and the Greyman at Old Harrow). Keep the **lower middle open and fairly flat** (a path, a lane, open ground) so the standees have somewhere to stand.
- **Field Status is done in CSS**: The game darkens and desaturates banners as a district goes from Gilded to Greying to Ashen. **Paint each district as it looks when Act I opens.** That's Gilded everywhere except Old Harrow, which is already Greying. Don't paint later states.
- **Missing files never break the game.** Any banner you haven't made yet just doesn't show.

## Shared prefix (for all four)

```text
Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame.
```

Each prompt below already starts with the prefix, so you can paste it whole.

---

## 1. Wyrmsfoot *(the hub)*
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/wyrmsfoot.webp`
- **Aspect ratio**: `21:9` (or `16:9` with the horizon centred)
- **Painted state**: Gilded, festival day.

```text
Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of a timber-framed medieval market town on festival day under a lapis sky: vermilion and madder-red bunting strung between steep gables, a stone market cross with wide steps at the centre, bakers' stalls heaped with loaves that shine with burnished gold leaf, a buttercup-yellow striped silk pavilion at one side. Beyond the rooftops, wheat fields glow with burnished gold leaf, and behind them rises a great smooth green barrow-hill with a scorched black ring at its foot, the ring filled with pale unpainted vellum smoke drawn only in faint silverpoint, as if the illuminator left it unfinished. A faint gold glow seeps from the turf of the hill. Only small, distant festival-goers, cheerful, none in distress.
```

---

## 2. The Greenwood
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/greenwood.webp`
- **Aspect ratio**: `21:9` (or `16:9` with the horizon centred)
- **Painted state**: Gilded.
- **Also the battle backdrop** for the hunt skirmish and Wren's ambush. Keep the deer-path in the lower middle open.

```text
Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of the edge of an old oak and beech forest where the last strip of gold-leaf wheat stops along a sharp, straight line, as if the trees and the field agreed on a border. Under the canopy everything turns cool verdigris and deep green, with shafts of leaf-light, ferns and bracken, and a narrow trampled deer-path winding into the trees across the open lower middle of the image. Small poacher's details: a loop of twine snare at ankle height beside a bent sapling, a scatter of bait grain. No people, no animals.
```

---

## 3. Tithe-Stone Shrine
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/tithe-stone-shrine.webp`
- **Aspect ratio**: `21:9` (or `16:9` with the horizon centred)
- **Painted state**: Gilded.
- **Watch for**: The carved names must read as marks, not as letters. Regenerate if any legible text appears.

```text
Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of an open-air shrine on a grassy rise: a ring of slender white stone columns with no roof, open to a lapis sky. At the centre stands a single tall standing stone, pale as tallow, taller than a person, carved down its face with one long column of tiny worn marks, smooth and faint at the top and sharp at the bottom, abstract and illegible, not readable writing. Small sprigs of wildflowers are laid at the stone's foot. Two or three small grey-robed priests sweep between the columns, quiet and solemn. Golden wheat fields in burnished gold leaf fall away in the distance below the rise.
```

---

## 4. Old Harrow Manor
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/old-harrow-manor.webp`
- **Aspect ratio**: `21:9` (or `16:9` with the horizon centred)
- **Painted state**: **Greying**, the only district that isn't Gilded when Act I opens.
- **Also the battle backdrop** for the grounds-keeper skirmish and the Greyman. Keep the lane in the lower middle open.
- **The key read**: Gold leaf tarnishing to pewter grey from the hedges inward. This is the first time players see the rot, so it has to read clearly.

```text
Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of an old stone manor house with steep roofs and every window shuttered, on a low hill at the centre, a weathered timber barn beside it with its great door open on darkness. A straight lane runs up to the manor between two wide wheat fields across the open lower middle of the image. Near the house the wheat still shines in burnished gold leaf, but outward toward the hedgerows the gold dulls and tarnishes into flat pewter grey (#8d8a80), the leaf looking worn away, and at the far hedges the stubble is grey as cold hearth-ash. A dry wind lifts small curls of grey chaff off the fields. Late afternoon light, slightly paler sky than elsewhere in the Marches. No people, no figures in the fields.
```

---

## Not needed yet

Gaunt's Keep, the Tourney Ground and the Granary-Mill appear on the Act I map but stay barred, and they have no hub page until Act II. Their banners can wait until Act II is planned. They'll use the same folder and file names (`gaunts-keep.webp`, `tourney-ground.webp`, `granary-mill.webp`).
