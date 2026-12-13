# Ashmere — Nano Banana Style Bible (01)

> **Purpose**: Master visual anchor for all **24 artwork pieces** in *Ashmere*. Generate **Title Plate (`title-ashmere.webp`)** first and keep it handy as a **style reference image** in Nano Banana when generating the remaining plates, districts, and portraits.

---

## Visual Direction

- **Medium**: Etched pen-and-ink and charcoal bookplate illustration on dark slate-charcoal paper (`#121316`–`#1a1c20`).
- **Palette (Strictly Limited)**:
  1. **Deep charcoal & ink black** (shadows, architecture, linework, dark slate sky)
  2. **Pale sea-fog grey & weathered bone-parchment** (highlights, mist, salt-crust, stone edges)
  3. **Selective warm ember-amber glow** (`#e09132` / `#f2b35c`) — **exclusively** for Ash-Lanterns, oil lamps, furnace vents, and warm hearthlight
- **No modern elements, no bright blues/greens/purples, no glossy 3D/CG sheen, no text, no watermarks, no borders or frames.**
- **Dark-UI Blend Rule**: Leave natural dark vignette/shadow at the bottom and outer edges so images fade seamlessly into the dark bookish Variant A reader on iPhone (`390×844`).

---

## Shared Style Prefix (Already Baked Into Every Prompt Below)

> `Dark fantasy etched pen-and-ink and charcoal bookplate illustration on dark slate paper, intricate crosshatching, atmospheric monochrome charcoal and pale sea-fog grey palette with selective warm ember-amber lantern glow, grounded weathered realism, dark shadowed edges for seamless dark-mode blending, no text, no watermark, no border, no frame.`

---

## Generation & Drop-In Workflow

1. **Generate in order**:
   - Start with `02-plates.md` → **`title-ashmere.webp`** (your master style anchor).
   - Attach `title-ashmere.webp` as a **style reference** in Nano Banana for the remaining plates and `03-districts.md`.
   - For `04-npc-portraits.md`, generate **`maren-voss.webp`** first (with `title-ashmere.webp` as style reference), then attach `maren-voss.webp` as the portrait style reference for the other 7 portraits so face scale, framing, and ink weight match across all 8 avatars.
2. **File format & paths**:
   - Save directly into `ashmere/assets/art/<folder>/<filename>` (WebP preferred; PNG/JPG also works if you update the extension or convert later).
   - Target sizes on mobile:
     - Plates (`16:9`): ~`1280×720`
     - Districts (`21:9`): ~`1470×630` (or `16:9` center-horizon if your tool crops to `21:9` in CSS)
     - Portraits (`1:1`): ~`512×512`
3. **Missing files never break the game**: Any piece you haven't generated yet hides silently in the SugarCube reader.

---

## Asset Checklist (24 Total)

- **Plates (`ashmere/assets/art/plates/`)**: 9 files (1 Title + 4 Act Plates + 4 Ending Plates)
- **Districts (`ashmere/assets/art/districts/`)**: 7 files (1 `Lit` image per district; `Rationed` and `Dark` are handled via CSS filters)
- **Portraits (`ashmere/assets/art/portraits/`)**: 8 files (7 living contacts + Surveyor Alistair Greaves)
