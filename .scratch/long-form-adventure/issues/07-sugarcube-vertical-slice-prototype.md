# Build 5-passage SugarCube 2 mobile vertical-slice prototype

Type: prototype
Status: open
Blocked by: 03

## Question

Build a throwaway 5-passage **SugarCube 2 (v2.37.3+) + multi-file Twee 3 + Tweego** vertical slice to validate the core UX and authoring workflow before designing and writing the full campaign:

1. **Mobile-first dark/bookish UI (`StoryInterface`)**: Validate iPhone viewport typography, spacing, and comfortable one-handed reading/choice tapping.
2. **Clickable SVG hub map**: Wire a touch-friendly SVG hub map (generous tap hitboxes) to SugarCube `$variables` / `setup` state so locations reflect discovered/active state and navigate cleanly.
3. **Saves & undo/rewind**: Verify multi-slot saves, single-file disk-bundle export/import (`Config.saves.tryDiskOnMobile`), and step-by-step undo/rewind on mobile Safari.
4. **AI-agent multi-file `.twee` workflow**: Verify clean edits across multiple `.twee` files compiled with Tweego, with *Twee 3 Language Tools*' story map used strictly as a read-only visualizer.
5. **Local phone-delivery decision**: Test and lock how the local build is delivered to iPhone during development (local LAN/VPN dev server vs. offline iOS HTML wrapper).
