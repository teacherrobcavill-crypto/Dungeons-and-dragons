# Define artwork and portrait polish pass (style, placement, mobile budget)

Type: grilling
Status: resolved
Assignee: robcavill
Blocked by: 04, 07

## Question

Decide how optional **visual artwork** (scene illustrations, character portraits, and/or illustrated map/emblem accents) fits into the mobile-first **Variant A — Book & Drawer** SugarCube 2 reader without slowing down authoring or bloating mobile delivery:

1. **Scope of artwork**: Which beats earn art (e.g., Act title plates, district/spoke headers, key NPC portraits, Pillar Choice / ending plates) vs. pure prose?
2. **Placement in the mobile UI**: How does art sit inside the clean paperback **Book & Drawer** layout on an iPhone (`390×844`) without pushing prose and choices off-screen (e.g., collapsible/compact header vignette, inline portrait chip on dialogue, Sheet/NPC dossier portraits, or full-bleed chapter plates)?
3. **Visual direction & consistency**: What art style matches Ashmere's grounded dark-fantasy tone (e.g., woodcut/etching ink plates, muted oil/gouache, monochrome charcoal + amber Ash-Lantern glow) so it feels cohesive with the dark/bookish UI?
4. **Asset pipeline & mobile performance**: How are images generated/sourced, stored (local `assets/` folder next to `index.html` vs. inlined), sized/compressed (WebP/AVIF, dimensions), and gracefully degraded if missing during early writing passes?

*(Note: Ambient audio and SFX are explicitly excluded from this pass — deferred so the author can optionally compose original music later.)*

## Answer

- **Curated artwork scope (~20–24 pieces total)**:
  - **Title + 4 Act Title Plates** (5 pieces, `16:9`)
  - **7 District Vignettes** (Lantern Square + 6 Spokes; Drowned Vaults covered by Act IV's title plate)
  - **~6–8 Recurring NPC Portraits** (`1:1` square avatars for the core faction contacts + Lantern Square contact)
  - **4 Core Ending Plates** (`16:9`, Act IV epilogues)
  - **Explicitly skipped**: Pillar Choice plates and any fixed **Surveyor** protagonist portrait (so the player's chosen name, gender, pronouns, and Calling are never contradicted by a fixed face).
- **Visual direction & palette**:
  - **Etched ink / charcoal plates with selective amber Ash-Lantern glow**: Moody monochrome ink and charcoal linework on dark slate/parchment, accented only by warm ember-amber lantern light and pale sea-fog grey. Blends natively into the dark bookish UI and preserves cross-image consistency across manual AI generations.
- **Mobile UI placement in Variant A — Book & Drawer (`390×844`)**:
  - **Title / Act / Ending plates**: Full-width `16:9` header plate at the top of those milestone passages.
  - **District vignettes**: Slim `21:9` atmospheric banner (~110–130px tall on iPhone) under the district heading on the district's **main hub arrival passage only** (not repeated on inner storylet passages), softly faded at the bottom edge so opening prose starts above the fold.
  - **Dynamic Ward Lantern mood shifting**: Each district uses **one generated `Lit` image** (7 total, not 21) paired with subtle CSS filters reflecting live Ward Lantern Status (`Rationed` = dimmer/desaturated; `Dark` = cold sea-fog grey with amber suppressed).
  - **NPC portraits**: Small square avatars next to each known NPC's note in the **Sheet drawer's Cast/NPC list**, plus a compact **~52px inline portrait chip** on first-meeting beats or key turning-point dialogue (never a large portrait box on every turn).
  - **Tap-to-inspect lightbox**: Tapping any NPC portrait or district banner opens a simple tap-anywhere-to-close full-size overlay.
  - **No "Hide Artwork" toggle**: Omitted so the Sheet drawer stays strictly to its 4 gameplay blocks.
- **Generation workflow & `.md` Nano Banana prompt-pack handoff**:
  - All artwork is generated manually by the author using their **Nano Banana** subscription.
  - Delivered as a set of copy-paste-ready **Markdown (`.md`) prompt sheets** (`art-prompts/01-style-bible.md`, `02-plates.md`, `03-districts.md`, `04-npc-portraits.md`), generated right after the cast list and Act beats are named in production.
  - Each prompt entry specifies: exact target filename (e.g., `assets/art/districts/silt-docks.webp`), aspect ratio, a ready-to-paste Nano Banana prompt with the locked style anchor baked in, and a short consistency note (e.g., which reference image to attach).
- **Local asset plumbing (flattest working setup)**:
  - Static files stored in a local `assets/art/` folder alongside `index.html` (served over LAN/Tailscale by `./if-prototype/serve.sh`; WebP preferred, PNG/JPG accepted).
  - Any not-yet-generated or missing image hides cleanly without broken-image icons or layout shift so writing and playtesting never block on art.
