# Map: Long-Form Interactive Fiction Adventure (Twine / SugarCube 2)

## Destination

Produce a build-ready adventure design spec and validated toolchain for a standalone, local-first, mobile-first, 10–20+ hour classic interactive fiction adventure built on **SugarCube 2 (v2.37.3+) + multi-file Twee 3 + Tweego**.

## Notes

- **Platform (locked)**: SugarCube 2 (v2.37.3+) + multi-file Twee 3 + Tweego. Custom React/Vite IF engine and hybrid approaches are dropped.
- **Deployment target**: `local` (zero auth, zero tokens, full user trust during prototyping).
- **Mobile-first phone UX (hard requirement)**: Design for an iPhone viewport, comfortable one-handed reading, and touch-friendly SVG hub map hitboxes.
- **Local phone-delivery method (to lock during prototyping)**: Decide between a local LAN/VPN dev server vs. an offline iOS HTML wrapper during the vertical-slice prototype.
- **Scope & separation**: Standalone experience, cleanly separated from MythicBot's AI DM, D&D 5e combat, and character creation wizard.
- **Player experience**: Classic handcrafted interactive fiction with lightweight RPG-IF mechanics (a few core stats, key items, faction/relationship tracking, light checks), an atmospheric dark/bookish UI, a clickable region/hub map, and proper multi-slot + disk-bundle saves + undo/rewind. Portraits and audio are optional polish, not core.
- **Authoring workflow**: AI agents and text editors own `.twee` files on disk in Git; treat *Twee 3 Language Tools*' visual story map strictly as a **read-only visualizer** (never an editor) to prevent silent data loss or sync conflicts.
- **Scale & narrative architecture**: Multi-act campaign (10–20+ hours, ~100k–200k words) using a **Branch-and-Bottleneck** spine paired with **Hub-and-Spoke storylets** (quality-gated scenes inside revisit-able hubs).
- **Skills to consult**: `grilling`, `domain-modeling` (plus `research` / `prototype` per ticket type).
- **Standing design rule**: Restrict HITL grilling to product behavior, UX, UI, and user-visible edge cases; route internal plumbing to AFK tickets using the flattest working implementation.

## Decisions so far

<!-- One line per resolved ticket: [Ticket Title](issues/NN-slug.md): one-line gist -->

- [Evaluate Twine 2, TwineJS, and Twee tooling for visual + AI-agent authoring](issues/01-twine-and-twee-capabilities.md): SugarCube 2 (v2.37.3+) + multi-file Twee 3 + Tweego + VS Code Twee 3 Language Tools cleanly supports Git/AI-agent authoring, lightweight RPG-IF state, clickable SVG hub maps, multi-slot + disk-bundle saves (with `Config.saves.tryDiskOnMobile` enabled by default to mitigate iOS Safari `localStorage` wipes) + undo, and bespoke dark/bookish UI (`StoryInterface`); treat T3LT's visual story map strictly as a **read-only visualizer** (not an editor) to avoid silent data loss or sync conflicts with AI edits on disk, and note that save moments snapshot only on passage transitions.
- [Audit reusable pieces from this repo for a standalone IF engine](issues/02-repo-framework-reuse-audit.md): Only ~15–20% of MythicBot (Vite/Vitest tooling, Tailwind/reader theme tokens, `common/` UI primitives, `storage.js` versioning pattern, and `validateAdventureGraph`) transfers to a standalone classic IF engine; building from scratch requires ~2,500–4,500 LOC of custom IF plumbing vs. ~200–400 LOC on Twine/SugarCube or ~1,000–2,000 LOC for a hybrid.
- [Decide platform and authoring workflow (Twine vs. custom React/Vite vs. hybrid)](issues/03-platform-and-authoring-decision.md): Committed to **SugarCube 2 (v2.37.3+) + multi-file Twee 3 + Tweego**; dropped the custom React/Vite engine and hybrid options as unnecessary plumbing overhead (2,500–4,500 LOC), and promoted the 5-passage vertical-slice prototype as the immediate next ticket.

## Not yet specified

- **Optional polish pass (portraits & audio)**: Decide whether and how optional scene art, character portraits, or ambient audio/SFX fit SugarCube 2 without slowing down writing or bloating mobile delivery.
- **Final handoff spec (`.scratch/long-form-adventure/spec.md`)**: Once the vertical-slice prototype, creative direction, mechanics, map/save UX, architectural gate (storylets/ending matrix), and Twee linter are resolved, run the pre-spec guardrail audit and assemble the build-ready spec.

## Out of scope

- **Custom React/Vite IF engine & hybrid React-renderer**: Dropped — 2,500–4,500 LOC of custom IF plumbing is unnecessary overhead given SugarCube 2's built-in capabilities.
- **AI Dungeon Master & D&D 5e engine**: No LLM-generated prose, AI party companions, 5e combat math, or 8-step character wizard — this is handcrafted, deterministic interactive fiction.
- **MythicBot app integration**: Will not live inside MythicBot's app shell or share its game state.
- **Public hosting, auth, and cloud sync**: Deferred; local-first prototyping only.
- **3D tactical diorama & full voice-acting pipeline**: Out of scope for this effort.
