# Build 5-passage SugarCube 2 mobile vertical-slice prototype

Type: prototype
Status: closed
Blocked by: 03

## Question

Build a throwaway 5-passage **SugarCube 2 (v2.37.3+) + multi-file Twee 3 + Tweego** vertical slice to validate the core UX and authoring workflow before designing and writing the full campaign:

1. **Mobile-first dark/bookish UI (`StoryInterface`)**: Validate iPhone viewport typography, spacing, and comfortable one-handed reading/choice tapping.
2. **Clickable SVG hub map**: Wire a touch-friendly SVG hub map (generous tap hitboxes) to SugarCube `$variables` / `setup` state so locations reflect discovered/active state and navigate cleanly.
3. **Saves & undo/rewind**: Verify multi-slot saves, single-file disk-bundle export/import (`Config.saves.tryDiskOnMobile`), and step-by-step undo/rewind on mobile Safari.
4. **AI-agent multi-file `.twee` workflow**: Verify clean edits across multiple `.twee` files compiled with Tweego, with *Twee 3 Language Tools*' story map used strictly as a read-only visualizer.
5. **Local phone-delivery decision**: Test and lock how the local build is delivered to iPhone during development (local LAN/VPN dev server vs. offline iOS HTML wrapper).

## UI Layout Verdict (Prototype Settled)

Evaluated 3 structurally different mobile-first (`390×844`) layouts (`A: Book & Drawer`, `B: Tactical Map-First`, `C: Thumb-Zone Folio`):
- **Winner: Variant A — Book & Drawer** (*"nice and clean with expandable options"*).
- **Decisions folded into `if-prototype/src/`:**
  - Single-line minimal top bar showing location title + expandable **Sheet** drawer (stats & seal hidden until tapped, auto-closes on passage transition).
  - Paperback bookish prose typography (drop-cap opening, centered chapter heading, borderless Roman-numeral choices).
  - Inline Hub map collapsed to a quiet one-line trigger banner that opens the full interactive SVG District Map inside SugarCube's modal dialog (also accessible from the minimal bottom bar alongside `Undo` and `Saves`).

## Resolution

All 5 validation criteria passed on real **iPhone Safari** using the throwaway vertical slice in `if-prototype/`:

1. **Mobile-first dark/bookish UI (`StoryInterface`)**: **Variant A — Book & Drawer** validated for one-handed iPhone reading, typography, spacing, choice tapping, and expandable Sheet drawer behavior.
2. **Clickable SVG hub map**: Modal SVG District Map validated on iPhone touch — node hitboxes tap reliably, locked/unlocked states (`ASH-SEAL` gating the Sealed Vault) reflect `$variables` / `setup` state, and navigation works cleanly.
3. **Saves & undo/rewind**: Multi-slot saves, step-by-step Undo/Rewind, and single-file `.save` disk-bundle export/import (`Config.saves.tryDiskOnMobile = true`) all verified working on iOS Safari.
4. **AI-agent multi-file `.twee` workflow**: Multi-file `.twee` editing compiled via `./if-prototype/build.sh` (Tweego + SugarCube 2.37.3) with authoring guardrails (`.agents/rules/twee-sugarcube.md`) and *Twee 3 Language Tools* strictly read-only is locked.
5. **Local phone-delivery method (locked)**: Local LAN / Tailscale dev server (`./if-prototype/serve.sh`) opened in iPhone Safari. Offline iOS HTML wrapper is not needed for local development.

**Prototype artifact**: `if-prototype/` (throwaway 5-passage vertical slice; validated layout and config patterns fold into the final build spec).
