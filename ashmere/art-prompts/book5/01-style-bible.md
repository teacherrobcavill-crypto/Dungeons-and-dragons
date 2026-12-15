# Book 5: The Final Audit — Nano Banana Style Bible (01)

> **Purpose**: Master visual anchor for Book 5 (*The Final Audit*). All static assets are generated via Nano Banana 3 (`image-generator`) and prepped to the Books 1–5 combat art and presentation pipeline (`book5` art slug).

---

## Visual Direction

**The core idea**: The saga's two-half visual culmination.
- **Acts I–II — Ashmere under the Chalk-Still**: Returns to Book 1's charcoal-and-ink estuary world (salt-rusted iron rings, rain-dark slate cobbles, warm amber-gold Ash-Lanterns), now choked under dry, colourless grey-lead **Chalk-Still** dust and monolithic grey-lead **Surety-Posts** stamped with blank seals.
- **Acts III–IV — The Custodians' Keeping & The Seat of the Ledger**: An endless, hushed **slate-and-candle cathedral-archive** — vaulted charcoal-slate galleries, banked worlds frozen in pale grey-chalk bays and tall glass vaults, deep iron-gall **True-Ink** (`#141926` with faint indigo sheen), warm tallow-candle and amber lantern light (`#e8a848`), and stark pale **Audit-Glare** at the Seat of the Ledger.

- **Never**: Glossy 3D/CG sheen, photorealism, text, lettering, watermarks, decorative borders, frames, or white sticker die-cut outlines around standees.
- **Dark-UI blend rule (banners & plates)**: Outer edges and bottom fall into a deep charcoal-slate vignette (`#101216`) so every banner and plate blends seamlessly into the dark reader without a hard edge.

---

## Shared Prompts

### Shared Banner & Plate Style Prefix (16:9, `1280×720` WebP)

> `Atmospheric dark-fantasy bookplate illustration, crisp India-ink linework and matte mineral gouache with charcoal wash, slate-grey cathedral-archive and weathered salt-stone palette with dry chalk-grey dust, deep iron-gall ink shadows, and selective warm amber-gold lantern and candle glow, grounded storybook illustration, 16:9 widescreen, outer edges and bottom fading softly into a deep charcoal-slate vignette for seamless dark-mode blending, strictly no text, no lettering, no watermark, no border, no frame.`

### Shared Wraparound Battle Arena Prefix (16:9, `1280×720` WebP, full-bleed, NO vignette)

> `Dark-fantasy 2.5D tactical battle arena backdrop, crisp India-ink linework and matte mineral gouache with charcoal wash, low-angle wraparound one-point perspective looking across a wide flat foreground combat floor occupying the lower 40% of the frame so characters can stand cleanly on the left and right sides, enveloping architectural pillars, iron railings, or archive shelves framing the left and right edges with a dramatic open central vista behind, full-bleed edge-to-edge composition with NO dark vignette, NO characters, NO creatures, NO UI, strictly no text, no lettering, no watermark, no border, no frame.`

### Shared Portrait Style Prefix (1:1, `512×512` WebP)

> `Painterly dark-fantasy character portrait, head and shoulders, crisp India-ink linework and matte mineral gouache with charcoal wash, expressive lived-in face, soft moody slate-and-candlelight atmospheric background fading subtly at the edges, grounded storybook illustration, strictly no text, no lettering, no watermark, no border, no frame.`

### Shared Standee Unit Suffix (1:1, `1024×1024` transparent WebP via `prep-sprites.mjs --book book5 --size 1024`)

> `dark-fantasy painterly game art with crisp India-ink linework and matte mineral gouache colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting, NO cast floor shadow, NO ground plane, NO pedestal, NO white sticker border or die-cut outline, NO props or scenery, isolated directly on a solid flat #FFFFFF white background, crisp dark-inked outer silhouette edges.`

---

## Asset Inventory (`book5` slug)

- **District Banners** (`ashmere/assets/art/book5/districts/`, 5): `margin-camp`, `chalk-galleries`, `surety-vaults`, `unwritten-margin`, `seat-of-the-ledger`
- **NPC Portraits** (`ashmere/assets/art/book5/portraits/`, 6): `veren-quill`, `darrow-slate`, `archivist-beryl`, `the-blot`, `the-tallyman`, `the-triad`
- **Key-Beat & Ending Plates** (`ashmere/assets/art/book5/plates/`, 16): `title-book5`, `act1-crossing`, `act1-chalk-pier`, `act1-weigh-engine`, `act2-greaves-tally`, `act2-breach`, `act3-margin-camp`, `act3-blank-gallery`, `act3-tallyman-trial`, `act4-first-page`, `act4-final-audit`, `ending-renew`, `ending-break`, `ending-seat`, `ending-merge`, `closing-card`
- **Wraparound Battle Arenas** (`ashmere/assets/art/book5/arenas/`, 7): `chalk-pier-battle`, `lantern-ward-battle`, `sluice-vault-battle`, `chalk-galleries-battle`, `surety-vaults-battle`, `unwritten-margin-battle`, `seat-of-the-ledger-battle`
- **Standee Units** (`ashmere/art-raw/book5/` → `ashmere/assets/art/book5/units/`, 13): `assessor`, `surety-post`, `harbour-weigh-engine`, `chalk-echo`, `darrow-slate`, `margin-hound`, `vault-construct`, `vault-censor`, `grey-lead-seal`, `the-triad`, `ink-moth` (+ `-attack`, `-cast`)
