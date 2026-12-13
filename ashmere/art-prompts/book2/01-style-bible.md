# The Wyrmtithe Marches — Nano Banana Style Bible (Book 2, 01)

> **Purpose**: This is the master visual anchor for every Book 2 artwork piece. Generate the **title plate (`title-wyrmtithe.webp`)** first and attach it as a **style reference image** in Nano Banana for everything after it.
> **Status**: This is a draft. Book 2's design is still being charted in the [Book 2 wayfinder](../../docs/book2-wayfinder/map.md), so only the assets for decided content are listed (see [02-anchor-and-cast.md](02-anchor-and-cast.md)). District, faction and act plates come later, once those tickets close.

---

## Visual Direction

**The core idea**: Ashmere was charcoal ink in the dark. The Marches are an **illuminated manuscript in sunlight**: bright, heraldic and beautiful. The beauty is the evidence, because the **gold is the debt**.

- **Medium**: An illuminated-manuscript miniature, like a page from a book of hours. It has crisp sepia-ink linework, flat egg-tempera colour and **burnished gold leaf**, painted on warm vellum.
- **Palette** (strictly limited):
  1. **Heraldic tempera**: Lapis-blue skies, vermilion and madder-red banners, verdigris green, ochre and warm vellum (`#efe2c4`). Ashmere banned bright blues and greens; here they are the point.
  2. **Burnished gold leaf** (`#d4a531` / `#f0cb5a`): This is used **only** for things touched by the Living Hoard's drained years: the gilded harvest, the chaff-devil, the gilt-hare's sheen and the Hill's inner glow. Never use it for crowns, armour, coins or decoration. If something is gold, it's being paid for.
  3. **Pewter tarnish** (`#8d8a80`): The greying. It's gold leaf going dull and grey, from the oldest fields outward. Use it for the rot.
  4. **Bare vellum and silverpoint underdrawing**: This is **the Wyrm's Breath and the Stillness**, painted as *unpainted* areas: pale, colourless, faint construction lines with no tempera or gold, as if the illuminator never finished the page. The fog is memory loss, so it erases the paint.
- **Never**: Modern elements, glossy 3D or CG sheen, photorealism, text, lettering, watermarks, decorative manuscript borders or frames (the reader supplies its own frame), or gold used as decoration.
- **Dark-UI blend rule** (inherited from Ashmere): The centre of the image can be bright and sunlit, but let the **outer edges and bottom fall into a deep umber and oxblood vignette** (`#1d1410`–`#2a1a14`). Then plates fade into the dark reader on iPhone (`390×844`) without a hard edge.

---

## Shared Style Prefix (for plates and portraits)

> `Illuminated manuscript miniature in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, burnished gold leaf used only for the golden harvest and hoard-magic, high-fantasy chivalric romance, outer edges and bottom fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame.`

## Shared Unit Suffix (for battle standees)

Battle standees still need Ashmere's technical cutout rules, because `prep-sprites.mjs` removes a solid white background:

> `sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.`

**Cutout caution**: Pale or wispy subjects (the chaff-devil, anything gold-and-cream) need the **dark outline** in the suffix. Otherwise the white-background flood-fill can eat their edges.

---

## Generation & Drop-In Workflow

1. **Generate in this order**:
   1. **`title-wyrmtithe.webp`**: The Hill over golden fields, ringed by the Wyrm's Breath. This is the master style anchor.
   2. **`wren-ashby.webp`** (portrait): Attach the title plate as the style reference. Wren then becomes the **portrait anchor** for every later Book 2 portrait.
   3. **Standees** (Wren and the three pets): Attach the title plate as the style reference for colour and linework only. Keep the white-background suffix.
2. **Paths**:
   - Plates go in `ashmere/assets/art/wyrmtithe/plates/<file>.webp`. Size is `16:9`, about `1280×720`.
   - Portraits go in `ashmere/assets/art/wyrmtithe/portraits/<file>.webp`. Size is `1:1`, about `512×512`.
   - Standees: Save the raw PNG to `ashmere/art-raw/wyrmtithe/<slug>.png`, then run:
     ```bash
     node battlefield/scripts/prep-sprites.mjs --book wyrmtithe
     ```
     This writes `ashmere/assets/art/wyrmtithe/units/<slug>.webp`. There's no `wyrmtithe.json` book data yet, so the script falls back to its default `512×512` size, which is correct for all of these.
3. **Missing files never break the game.** Any piece you haven't generated yet is hidden silently.

---

## Recurring Visual Motifs

1. **Gold means debt**: The more golden something is, the more drained years it holds. The grey fields are the same fields with the gold leaf tarnished. Painters and players should be able to read the rot as **tarnish creeping across gold**.
2. **The Hill**: A great green barrow-hill with a scorched black ring at its foot, filled with bare-vellum Wyrm's Breath. A faint gold glow seeps from the turf (the hoard). The dragon is never shown alive.
3. **The staged dragon**: Smoke and silhouette only, always partly hidden. Later plates can show the bellows and machinery; early ones must never look fake.
4. **Children**: Never shown in danger or distress. Sleepers, if ever shown, are peaceful and gold-lit, like effigies on a tomb, and that peace is the horror.

---

## Asset Checklist (first batch, 8 pieces)

The prompts are in [02-anchor-and-cast.md](02-anchor-and-cast.md):

- **Plates** (`assets/art/wyrmtithe/plates/`): `title-wyrmtithe`
- **Portraits** (`assets/art/wyrmtithe/portraits/`): `wren-ashby`, `grey-knight` (always visored, never a face)
- **Standees** (`art-raw/wyrmtithe/` → `assets/art/wyrmtithe/units/`): `wren-ashby`, `brass-falcon`, `chaff-devil`, `gilt-hare`, and `grey-knight` (boss size; add `--boss grey-knight`)

Pip Ashby **deliberately has no art**. She's never on-screen in danger, so the prose carries her.

**Still to come**, after their wayfinder tickets close:
- act and ending plates;
- district art (once the district-status system is themed);
- faction portraits;
- the bestiary;
- the Surveyor's look as Tithe-Knight.
