# The Wyrmtithe Marches — Act II Art Pack (Book 2, 04)

> **Count**: 10 pieces: 4 portraits, 2 standees and 4 district banners.
> **Source**: Portraits and standees are copied word for word from the [Act II asset pack](../../docs/book2-act2-wayfinder/issues/01-asset-pack-draft.md). The banners are new.
> **Style bible**: [01-style-bible.md](01-style-bible.md). **Pip Ashby gets no art**, by design: don't draw him, even in the Pip's Hideout banner.

---

## Portraits (4)

> **Target folder**: `ashmere/assets/art/wyrmtithe/portraits/`. Export `.webp`, `512×512`.

Attach `ashmere/assets/art/wyrmtithe/portraits/wren-ashby.webp` as the portrait style reference for all four (following the bible's chain: title plate → Wren → every later portrait). All 4 are `1:1` (`512×512`).

### 2a. Baroness Aveline Thorne
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/aveline-thorne.webp`
- **Role**: Banner Council pragmatist, keeper of the tithe-ledgers at Gaunt's Keep. Composed, sharp-eyed, wears noble wool and ink-stained cuff lace; **no gold leaf** on her clothing (per the gold-is-debt rule — only the ledger clasp or distant parchment edge carries a faint trace, if any).

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. A noblewoman in her late forties with dark hair streaked with silver pinned neatly beneath a deep lapis-blue linen wimple, sharp assessing hazel eyes, high cheekbones, wearing a tailored dark-verdigris wool houppelande with fine white linen cuffs faintly smudged with sepia ink, clutching a closed leather-bound ledger tucked against her forearm. Guarded, intelligent expression, mouth set in quiet calculation, bearing the tired weight of someone keeping a terrible secret orderly.
```

### 2b. Lector Cassian Dray
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/cassian-dray.webp`
- **Role**: Ring Chapter hardliner who preaches a double tithe and drives the Act II Mid-Act Flashpoint at the Tithe-Stone. Fanatical true believer (does **not** know the dragon is dead); gaunt, severe, no gold leaf.

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. A gaunt, severe priest in his early forties with hollow cheeks, dark tonsured hair, intense fever-bright eyes set deep beneath heavy brows, wearing austere undyed-vellum and dark vermilion liturgical vestments with a rough pewter ring-pendant at his collar and no gold ornament at all. Leaning slightly forward in righteous certainty, jaw tight, as if delivering a sermon that brooks no dissent.
```

### 2c. Old Moll Tanner
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/old-moll-tanner.webp`
- **Role**: Hedge-Brethren pragmatist who runs the escape paths out of the Marches and anchors *The Uncounted Bushel* side quest. Weathered, warm-tough hedge-wife of the Greenwood edge.

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. A sturdy elder hedge-wife in her sixties with sun-browned lined skin, shrewd warm brown eyes, grey braids tucked under a faded ochre-and-verdigris headscarf, wearing a patched homespun wool shawl over a dark linen apron with dried herbs and twine tucked into her collar. Practical, unsentimental half-smile, steady gaze of someone who has smuggled people through the woods for thirty years without losing a single one.
```

### 2d. Ned Corrigan
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/ned-corrigan.webp`
- **Role**: Hedge-Brethren hardliner, father of a past named child; wants to burn the granaries and storm the Hill. Anchors *The Tilt-Yard Ledger* side quest and voices the commons' anger.

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. A broad-shouldered smallholder in his late thirties with wind-roughened skin, unruly dark-brown hair, a short bristling beard, and angry grief-hardened grey eyes, wearing a heavy madder-red wool tunic with a worn leather jerkin and a rough hemp scarf. Jaw clenched, brow furrowed with stubborn resentment, carrying the taut posture of a grieving father ready to strike a match.
```

---

## Standees (2)

> Save raw PNGs to `ashmere/art-raw/wyrmtithe/`, then run `cd ashmere && node battlefield/scripts/prep-sprites.mjs --book wyrmtithe --slug baronial-man-at-arms,lists-automaton`. That writes the transparent `.webp` files to `assets/art/wyrmtithe/units/`.

Save raw PNGs to `ashmere/art-raw/wyrmtithe/<slug>.png` and run `node battlefield/scripts/prep-sprites.mjs --book wyrmtithe`. Both are standard `512×512` standees using the bible's verbatim **Shared Unit Suffix**.

### 3a. Baronial Man-at-Arms (Human)
- **Target file**: `ashmere/art-raw/wyrmtithe/baronial-man-at-arms.png` → `assets/art/wyrmtithe/units/baronial-man-at-arms.webp`
- **Used in**: Back Paths skirmish (Gaunt's road patrol) and Tourney Prelims (lists retainers).

```text
Full-body character illustration of a disciplined medieval baronial man-at-arms in burnished steel sallet helm with raised visor, quilted gambeson, steel breastplate and gauntlets, wearing a vermilion-and-lapis heraldic surcoat with no gold leaf, gripping a poleaxe in a poised guard stance, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

### 3b. Lists Automaton (Brass Automaton)
- **Target file**: `ashmere/art-raw/wyrmtithe/lists-automaton.png` → `assets/art/wyrmtithe/units/lists-automaton.webp`
- **Used in**: Back Paths skirmish (clockwork hound/construct) and Tourney Prelims (Gaunt's clockwork tilt-yard sparring knight).

```text
Full-body character illustration of a hulking clockwork tourney sparring-construct built of riveted dull brass plates, exposed coiled mainsprings at the shoulders, articulated iron-and-brass joints, a visored jousting helm bolted directly to a barrel chest draped in a tattered lapis-blue pennant, wielding a blunted iron tourney lance and heater shield, dull tarnished brass rather than bright gold leaf, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

---

## District banners (4)

> **Target folder**: `ashmere/assets/art/wyrmtithe/districts/`. `21:9` panoramic strip (or `16:9` with the landmark centred), about `1280×548`, `.webp`.
> **Style reference**: Attach `assets/art/wyrmtithe/plates/title-wyrmtithe.webp` and `assets/art/wyrmtithe/districts/wyrmsfoot.webp` to every piece, so they match Act I's four banners.
> **Same rules as Act I's banners** ([03-act1-district-banners.md](03-act1-district-banners.md)): landmark in the middle band; Field Status is done in CSS, so paint the state given; a missing file never breaks the game.

Each prompt below already starts with the shared prefix, so you can paste it whole.

---

### 1. Gaunt's Keep
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/gaunts-keep.webp`
- **Painted state**: Gilded. The Marches' most golden fields, untouched by grey.

```text
Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of a square, grim grey stone keep on a rocky spur above the fields, four corner towers each flying a long pennon of a silver hound beneath a tower on lapis blue, no lettering on any banner. A gatehouse with its gate standing open faces the viewer. Below the walls the wheat fields blaze in the brightest burnished gold leaf of the whole Marches, every stalk perfect, without a single fleck of grey, almost too bright to look at. A pale stone road climbs from the fields to the gate. Behind the keep, far off, the green barrow-hill rises with its ring of pale vellum smoke left unfinished in faint silverpoint. Orderly, wealthy, faintly oppressive. No people.
```

---

### 2. The Tourney Ground
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/tourney-ground.webp`
- **Painted state**: Gilded, the morning of the Trial.
- **Also the battle backdrop** for the Tourney Prelims and the Trial of Two Knights. Keep the sand lists in the **lower middle open and flat**.

```text
Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of a long tourney meadow raked flat into pale sand lists, a low painted wooden tilt-barrier running away down the middle into the distance. On both sides, timber grandstands hung with heraldic banners and pennons in lapis, vermilion and verdigris, abstract heraldry with no lettering. Striped pavilions stand along the far edge; at the far end of the lists, apart from the others, stands a single plain grey pavilion with its flaps closed. Beyond the stands, wheat fields in burnished gold leaf, and the green barrow-hill behind them with its ring of pale vellum smoke. The sand across the open lower middle of the image is empty and flat. Bright noon light. Only tiny, distant spectators in the stands, none in the lists.
```

---

### 3. The Granary-Mill
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/granary-mill.webp`
- **Painted state**: Gilded, as Act II opens. (The game greys it in CSS after the Chaff-devil.)
- **Also the battle backdrop** for the Chaff-devil fight. Keep the threshing-yard in the **lower middle open and flat**.

```text
Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of a great timber granary-mill barn on a river bank, with a huge wooden waterwheel as tall as a house turning in the stream. A small stone weigh-house with a beam scale stands beside it, and a short queue of carts loaded with sacks. The air around the barn glitters with drifting dust and husk picked out in burnished gold leaf, and the stacked flour sacks glow gold. Across the open lower middle of the image, a wide, swept threshing-yard of beaten earth, empty and flat, with a loose heap of golden chaff at one side. Warm afternoon light. Only small, distant millers dusted gold, cheerful, none in distress.
```

---

### 4. Pip's Hideout
- **Target file**: `ashmere/assets/art/wyrmtithe/districts/pips-hideout.webp`
- **Painted state**: No Field Status: this place sits **outside the greying**. It is the one banner with **no gold leaf anywhere**.

```text
Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, panoramic wide landscape composition with the main landmark centred in the middle band, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. Panoramic view of a deep, sheltered hollow in an old oak forest, the light coming down soft and green through the canopy. At the centre, a small low charcoal-burner's hut of turf and timber with a clay chimney, a thin thread of grey woodsmoke rising into the leaves, a neat woodpile and a chopping block beside the door. The grass and bracken all around are plain ordinary green, ragged and uncut, painted in verdigris and sap green with no gold leaf at all anywhere in the image: this is the one place the gold never reached. A small trickle of stream crosses the hollow. Quiet, safe, homely. No people, no figures, no children.
```
