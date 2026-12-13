# Map: Long-Form Interactive Fiction Adventure (Twine / SugarCube 2)

## Destination

Produce a build-ready adventure design spec and validated toolchain for a standalone, local-first, mobile-first, 10–20+ hour classic interactive fiction adventure built on **SugarCube 2 (v2.37.3+) + multi-file Twee 3 + Tweego**.

## Notes

- **Platform (locked)**: SugarCube 2 (v2.37.3+) + multi-file Twee 3 + Tweego. Custom React/Vite IF engine and hybrid approaches are dropped.
- **Deployment target**: `local` (zero auth, zero tokens, full user trust during prototyping).
- **Mobile-first phone UX (hard requirement)**: Design for an iPhone viewport, comfortable one-handed reading, and touch-friendly SVG hub map hitboxes.
- **Local phone-delivery method (locked)**: Local LAN / Tailscale dev server (`./if-prototype/serve.sh`) opened in iPhone Safari; offline iOS HTML wrapper dropped as unnecessary for local development.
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
- [Define adventure premise, setting, tone, and multi-act structure](issues/04-creative-direction-and-act-structure.md): Grounded low/dark fantasy set in **Ashmere** (estuary town kept safe from the memory-erasing **Stillness** by **Ash-Lanterns** fueled by echo-ash); loud-and-proud **chosen name + gender/pronouns/honorifics** with fixed **Surveyor** role + 3 **Callings** (*Ex-Warden*, *Archivist*, *Fixer*); 3 morally grey factions (*Lamplighters' Guild*, *Silt-Breakers*, *Quiet Congregation*) + ~6–8 recurring NPCs; **4-act milestone-driven Branch-and-Bottleneck arc** centered on **Lantern Square** + 6 revisit-able spokes + unlockable **Drowned Vaults**.
- [Design lightweight RPG-IF mechanics (stats, items, factions, checks)](issues/05-lightweight-rpg-if-mechanics.md): **4 deterministic capability stats** (`Grit`, `Insight`, `Guile`, `Resolve`, 1–5 scale, Calling + chosen secondary start, milestone growth, no personality sliders); **Key Items & Clues + scarce `Cinder-Salt` counter** (0–5 vials, never grindable, never soft-locks); **qualitative faction tiers** (*Hostile → Devoted*) + narrative NPC notes; **clickable fail-forward checks** with subtle `[Stat]` / `[Stat · Uncertain]` tags; **4-tier `Stillness Exposure`** (*Clear → Touched → Frayed → Hollowed*, no HP/Game Over, double-edged, rare costly recovery); surfaced in a single vertical 4-block mobile **Sheet** drawer.
- [Design clickable hub/region map and session navigation UX](issues/06-region-map-and-navigation-ux.md): Always-viewable modal SVG town chart (all 6 spokes visible from arrival, Drowned Vaults hidden until Act III) showing **Current Location**, **Active Lead pip**, and **Ward Lantern Status** (*Lit / Rationed / Dark*); mobile **tap-to-inspect footer card** + direct spoke-to-spoke travel (*Dark* wards remain enterable at Cinder-Salt / Stillness Exposure cost); **Act Phase + Event Flag** progression (no day/night clock) with concise revisit vignettes and inline `[Advances to Act II/III/IV]` bottleneck tags; **1 silent Autosave + 8 auto-labeled manual slots + Export/Import Save File** (with Act-break iOS backup nudge); always-on **30–40 step rolling Undo** + minimal 3-button bottom bar (`Undo`, `Map`, `Saves`, contextual `Redo`).
- [Lock Branch-and-Bottleneck spine, Hub-and-Spoke storylets, and ending matrix](issues/09-consequences-storylets-and-ending-matrix.md): Act bottlenecks soft-gated by **2–3 core mystery leads**; shared hub + 6 spokes reshaped via **modular world-state overlays** (Ward Lantern flips, patrols, NPC presence) with structural route divergence reserved for **Act IV entry**; fluid Acts I–II faction play funneling into an **Act III Commitment Beat** (with an always-reachable **Independent** fallback); **~8–12 storylets per Act** (max 1–2 active per spoke, Act-bound optional expiration with guaranteed core-clue fallbacks, leads kept on the Map with no Sheet quest log); **~2–3 Pillar Choices per Act (~7–9 total)** feeding **4 Core Endings × 3 modular epilogue layers** (Personal/Predecessor Fate with double-edged *Hollowed* Vault option + bittersweet cost, Town Toll, and Cast Epilogues), closing on a spoiler-free **Surveyor's Final Ledger**.
- [Port validateAdventureGraph into a multi-file Twee 3 CLI linter](issues/08-twee-graph-and-state-linter.md): Built zero-dependency [`if-prototype/lint-twee.mjs`](../../if-prototype/lint-twee.mjs) (plus 8 unit tests in `lint-twee.test.mjs`), wired into `if-prototype/build.sh`; catches dead links/`<<goto>>`/`<<include>>`/`data-(map-)passage` targets, duplicate/orphan passages, undeclared `$var` / `State.variables.*` references, and `<<macro>>` inside HTML/SVG opening tags.
- [Build 5-passage SugarCube 2 mobile vertical-slice prototype](issues/07-sugarcube-vertical-slice-prototype.md): Validated end-to-end on iPhone Safari (`if-prototype/`): **Variant A — Book & Drawer** UI, modal clickable SVG District Map with state-driven locking, multi-slot + disk-bundle saves (`Config.saves.tryDiskOnMobile`) + Undo/Rewind, multi-file `.twee` + Tweego workflow, and **local LAN/Tailscale dev server** (`./if-prototype/serve.sh`) locked as the phone-delivery workflow.
- [Define artwork and portrait polish pass (style, placement, mobile budget)](issues/10-artwork-and-portraits-pass.md): Curated **~20–24 pieces** (Title + 4 Act plates, 7 District vignettes with CSS mood shifting for `Rationed`/`Dark`, ~6–8 recurring NPC portraits, 4 Core Ending plates; no Pillar Choice plates or fixed Surveyor portrait) in **etched ink/charcoal + selective amber Ash-Lantern glow**; full-width `16:9` milestone plates, slim `21:9` fade-out hub-arrival banners, Sheet avatars + ~52px inline dialogue chips, tap-to-inspect full-size overlay, and no Hide Artwork toggle; generated manually via **Nano Banana** from copy-paste `.md` prompt sheets (`art-prompts/*.md`, authored once cast & Act beats are named) and served from local `assets/art/` with silent missing-image hiding.

## Open tickets

*(None — all 10 decision tickets are resolved. Ready for the pre-spec guardrail audit and final `.scratch/long-form-adventure/spec.md` handoff.)*

## Not yet specified

*(None — pre-spec guardrail audit approved and final build-ready specification assembled at [spec.md](spec.md).)*

## Out of scope

- **Custom React/Vite IF engine & hybrid React-renderer**: Dropped — 2,500–4,500 LOC of custom IF plumbing is unnecessary overhead given SugarCube 2's built-in capabilities.
- **AI Dungeon Master & D&D 5e engine**: No LLM-generated prose, AI party companions, 5e combat math, or 8-step character wizard — this is handcrafted, deterministic interactive fiction.
- **MythicBot app integration**: Will not live inside MythicBot's app shell or share its game state.
- **Public hosting, auth, and cloud sync**: Deferred; local-first prototyping only.
- **3D tactical diorama & full voice-acting pipeline**: Out of scope for this effort.
- **Ambient audio & SFX**: Deferred out of this spec pass (author may compose original audio later).
