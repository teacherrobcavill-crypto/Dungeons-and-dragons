# The Thornwinter Court — Nano Banana Style Bible (Book 3, 01)

> **Purpose**: Master visual anchor for Book 3 (*The Thornwinter Court*). All assets are generated strictly via Nano Banana 3 (`image-generator`).

---

## Visual Direction

**The core idea**: Ashmere was charcoal ink in the fog. The Marches were an illuminated manuscript in sunlight. Thornwinter is a **nocturnal silverpoint-and-gouache winter miniature**: razor-clean iron-gall ink linework, matte mineral gouache on cold slate-blue night vellum, translucent frost-glass highlights, and warm **Hearth-Amber** glow as the sole warmth in a nine-year freeze.

- **Palette**:
  1. **Nocturnal slate & frost-blue**: Deep midnight indigo (`#0d121c`), pale frost-slate (`#7d96b0`), clear ice highlights (`#d8eef8`), silver leaf accents.
  2. **Hearth-Amber (`#e08a2e`)**: Warm amber-red resin glow used for braziers, lanterns, Alderwick's hearths, and the Amber-Weir Sentinel's cracked chest.
  3. **Rime-Hush**: Pale, unpainted chalk-white mist where linework and colour thin into blank vellum.
- **Never**: Glossy 3D/CG sheen, photorealism, text, lettering, watermarks, decorative borders, frames, or white sticker die-cut outlines around standees.
- **Dark-UI blend rule (banners & plates)**: Outer edges and bottom fall into a deep midnight-indigo vignette (`#0d121c`) so every banner blends seamlessly into the dark reader without a hard edge.

---

## Shared Banner Style Prefix

> `Nocturnal illuminated winter-plate miniature, fine iron-gall ink linework and matte mineral gouache on dark cold-slate vellum, translucent frost-glass highlights and warm Hearth-Amber brazier glow, grounded high-fantasy storybook illustration, 16:9 widescreen, outer edges and bottom fading softly into a deep midnight-indigo vignette for seamless dark-mode blending, strictly no text, no lettering, no watermark, no border, no frame.`

## Shared Standee Unit Suffix

> `nocturnal winter high-fantasy painterly game art with crisp fine ink linework and matte gouache colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting, NO cast floor shadow, NO ground plane, NO pedestal, NO white sticker border or die-cut outline, NO props or scenery, isolated directly on a solid flat #FFFFFF white background, crisp dark-inked outer silhouette edges.`

---

## Book 3 Immersive Presentation System (Locked)

1. **Hero Bleed Header (Scenes & Hubs)**:
   - Full-bleed edge-to-edge art at the top of Book 3 hub and Milestone Plate passages (~35–40% viewport height on iPhone `390×844`), melting into the dark reader via the midnight-indigo vignette with kicker + `<h1>` tucked into the lower fade so opening prose stays above the fold. Tap opens the full lightbox.
2. **State-Reactive District Art**:
   - Generated only for states a district actually reaches in play, using the base NB3 district banner as a reference image so the exact same architecture visibly glazes or vanishes into Rime-Hush. Falls back silently to base art + CSS mood filter for any ungenerated state.
   - **Act I variants**: `solstice-concourse-glazed.webp`, `alderwick-glazed.webp`, `season-gates-hushed.webp`.
3. **Key-Beat Milestone Plates (4–5 per Act)**:
   - Full-width 16:9 NB3 plates embedded at major turning points.
   - **Act I lineup**: `act1-frozen-causeway.webp`, `act1-glass-freeze.webp`, `act1-frost-strangers.webp`, `act1-cracked-weir.webp`, `act1-thaw-ultimatum.webp`.
4. **NPC State Portraits**:
   - Compact `<<npcChip>>` + Known Contacts drawer auto-swap when a state flag flips (e.g., Lady Vespera pre- vs. post-Glass-Freeze in Act I; Seren masked vs. unmasked in Act II).
5. **Parallax Multi-Layer Battle Arenas**:
   - 2–3 depth layers (distant backdrop + translucent foreground framing silhouettes like frosted arches/braziers) shifting with gentle camera pan; freezes completely when `Static` camera mode is selected; 1-layer graceful fallback for Books I–II.
6. **Boss Phase / Weather Backdrop Shifts & Phase-2 Boss Sprites**:
   - Arena backdrop crossfades live on boss Phase 2 or major weather shift (e.g., cracked Season-Gates in Glass-Sleet), paired with a swapped Phase-2 boss standee (e.g., `amber-weir-sentinel-cracked.webp` at `< 50% HP`).

