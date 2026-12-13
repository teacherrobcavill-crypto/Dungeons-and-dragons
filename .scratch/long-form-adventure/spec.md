# Ashmere — Long-Form Interactive Fiction Build Specification

> **Status**: Build-ready specification assembled from the [Wayfinder Map](map.md) (10/10 decision tickets resolved; pre-spec guardrail audit approved).
> **Canonical Terminology**: See [GLOSSARY.md](GLOSSARY.md).

---

## 1. Overview & Goals

- **Product**: A standalone, local-first, mobile-first, **10–20+ hour (~100k–200k words)** classic handcrafted interactive fiction adventure set in **Ashmere**.
- **Scope & Separation**: Completely standalone from MythicBot — no AI Dungeon Master, no LLM-generated prose, no D&D 5e combat math, and no shared app shell or game state.
- **Target Device & Delivery**:
  - **Primary viewport**: iPhone Safari (`390×844`), designed for comfortable one-handed reading, thumb-zone controls, and reliable touch hitboxes.
  - **Deployment target**: `local` (zero auth, zero tokens, zero login walls).
  - **Phone delivery**: Local LAN / Tailscale static dev server (`./serve.sh`, validated in `if-prototype/serve.sh`) opened directly in iPhone Safari.

---

## 2. Technical Stack, Layout & Authoring Workflow

- **Engine & Compiler**: **SugarCube 2 (v2.37.3+)** + **multi-file Twee 3 (`.twee`)** + **Tweego** (validated in `if-prototype/`).
- **Source Directory Convention** (carried over from `if-prototype/src/`):
  - `src/00-config/` — `StoryData`, `StoryInit`, `StoryTitle`, JavaScript (`[script]`) helpers & save/UI hooks
  - `src/01-styles/` — Dark/bookish Variant A CSS (`[stylesheet]`)
  - `src/02-ui/` — `StoryInterface`, top bar, Sheet drawer, Map modal, bottom bar, lightbox widgets
  - `src/03-passages/` — Modular narrative `.twee` files organized by Act and District (e.g., `00-prologue/`, `01-act1/`, `02-act2/`, `03-act3/`, `04-act4/`, `shared-hub/`)
  - `assets/art/` — Local static artwork files served alongside `dist/index.html` (`plates/`, `districts/`, `portraits/`)
  - `art-prompts/` — Copy-paste Markdown (`.md`) prompt sheets for manual generation in **Nano Banana**
- **Build & Verification Pipeline**:
  - `./build.sh` runs `node lint-twee.mjs src/` **before** invoking Tweego (`dist/index.html`).
  - **`lint-twee.mjs`** (ported from MythicBot's graph validator, verified with 8 unit tests in `if-prototype/lint-twee.test.mjs`) enforces:
    1. Valid `StoryData.start` and no duplicate passage names.
    2. No dead targets across `[[links]]`, `<<goto>>`, `<<include>>`, 2-arg `<<link>>`/`<<button>>`, `data-passage`, `data-map-passage`, and literal `Story.get()` / `Engine.play()` calls.
    3. No orphan/unreachable passages (exempting special SugarCube passages and `[script]`, `[stylesheet]`, `[widget]`, `[init]`, `[orphan-ok]` tags).
    4. No undeclared or misspelled `$variables` (all state variables must be initialized in `StoryInit` / `[init]` or `State.variables.*` in `[script]`).
    5. No `<<macro>>` embedded inside HTML/SVG opening tags (use SugarCube `@attribute` directives per `.agents/rules/twee-sugarcube.md`).
- **Authoring Discipline**:
  - AI agents and text editors own all `.twee` files on disk in Git.
  - VS Code's *Twee 3 Language Tools* visual story map is strictly a **read-only visualizer** (never drag or edit passages inside it) to prevent silent data loss or sync conflicts.
  - Remember SugarCube's save invariant: save moments snapshot **only on passage transitions** (avoid mutating persistent state purely via in-passage clicks without a passage transition or explicit state handling).

---

## 3. Creative Direction, World & Cast

### Setting & Tone
- **Ashmere**: An isolated estuary town built atop drowned imperial sluices and vaults, cut off from the mainland each winter by sea-fog.
- **The Stillness**: A creeping, memory-erasing fog and rot rising from the **Drowned Vaults** — the accumulated weight of unburied and harvested memory rather than a mindless monster.
- **Ash-Lanterns & Cinder-Salt**: Ward-lamps (and the central Great Lantern) hold back the Stillness, fueled by **cinder-salt (echo-ash)** — secretly distilled from crystallized memories harvested from the drowned imperial dead and, as vaults run dry, quiet "voluntary" tithes from Ashmere's dying and indebted.
- **Prose Voice**: Grounded low/dark fantasy in **classic IF second-person present tense**, atmospheric and human-scale, balanced with dry wit and genuine warmth (never bleak misery-porn, never quippy/whimsical).

### Protagonist — The Surveyor
- **Loud-and-proud chosen identity**: At the opening barge arrival, the player chooses:
  - Free-text **Name**
  - Explicit **Gender, Pronouns, and Honorific** (Woman *she/her*, Man *he/him*, Non-binary *they/them*, plus optional custom pronouns/honorific), woven actively into NPC dialogue, official writs, letters, and narration.
- **Fixed Role**: **The Surveyor** — an outside Regency auditor/investigator dispatched on the last autumn barge to inspect Ashmere's failing Great Lantern and account for a **vanished predecessor** (who discovered the cinder-salt truth, refused to certify the ledger, and fled into the Sealed Sluice with the master seal).
- **3 Starting Callings** (shaping starting stats and unique narrative lenses):
  1. **Ex-Warden** — former soldier/watchman (`+2 Grit`, reads threats & fortifications)
  2. **Archivist** — scholar/clerk (`+2 Insight`, deciphers ledgers, runes, & history)
  3. **Fixer** — smuggler/broker (`+2 Guile`, reads people, debts, & back-alleys)

### Faction Triangle & Recurring Cast
- **3 Morally Grey Factions**:
  1. **The Lamplighters' Guild**: Keepers of the Great Lantern and sluices; committed to order and preservation at brutal cost (rationing outer wards, concealing the fuel source).
  2. **The Silt-Breakers**: Dockworkers, barge-hands, and scavengers bearing the brunt of rationing; pushing to break the Guild's monopoly or force an evacuation.
  3. **The Quiet Congregation**: Old-faith archivists and caretakers who view the Stillness as a broken compact with what lies below, seeking to unseal and renegotiate the Drowned Vaults.
- **Cast Scope**: **~6–8 recurring named NPCs** (e.g., pragmatist + hardliner per faction, plus a Lantern Square contact) whose relationships and arcs evolve across all 4 Acts.

### Geography & 4-Act Arc
- **Central Hub**: **Lantern Square** (visibly transforms across Acts I–III).
- **6 Revisit-able Spokes**: **The Watchtower**, **The Sunken Archive**, **The Salt-Refinery**, **The Silt Docks**, **The Cloister of Ash**, and **The High Terrace**.
- **7th Endgame Node**: **The Sealed Sluice / Drowned Vaults** (hidden on the map until uncovered in Act III; site of Act IV).
- **4-Act Milestone Spine** (no turn/day clock):
  - **Act I — The Missing Ledger** *(~2–4 hrs)*: Arrival, orientation, predecessor's trail; bottleneck when an outer ward's lantern fails and you decide who takes the fall or gets reserve fuel.
  - **Act II — The Rationing** *(~4–7 hrs)*: Curfew and scarcity tighten; deep faction storylets uncover the cinder-salt truth; bottleneck at a town-wide crisis/sabotage that shifts power.
  - **Act III — The Long Dark** *(~3–5 hrs)*: Ashmere visibly reshaped by Act II; **Commitment Beat** locks your endgame strategy (or Independent path) and opens the way below.
  - **Act IV — The Drowned Vaults** *(~2–4 hrs)*: Tight linear-branching descent beneath Ashmere (no free-roam) to confront the Stillness, resolve your predecessor's fate, and determine Ashmere's future.

---

## 4. Lightweight RPG-IF Mechanics

### Core Stats (4 Capabilities, 1–5 Scale)
- **Stats**: **Grit** (physical toughness, hazards), **Insight** (ledgers, runes, deduction), **Guile** (persuasion, reading motives), **Resolve** (nerve against the Stillness and fear). No personality sliders.
- **Starting Spread**: Base `1` in all four stats, `+2` from Calling, and `+1` to a player-chosen secondary stat during the opening barge sequence.
- **Growth**: Milestone-based — **~4–6 `+1` increases** across Acts I–III (capped at `5`).

### Key Items, Clues & Cinder-Salt
- **Key Items & Clues**: Unique narrative evidence, keys, writs, and ciphers with 1-line flavor notes. No currency, shops, or consumable spam.
- **Cinder-Salt (`0–5` vials)**: Single scarce thematic resource, never grindable — gained and spent only at meaningful beats (warding Dark districts, bribing, supplying a failing lantern). Reaching `0` **never soft-locks** progress; it removes the safe/generous option and forces a harder narrative trade-off (Stillness Exposure, faction debt, or abandoning a ward).

### Factions & NPC Standing
- **Factions**: Surfaced in the Sheet drawer as **5 qualitative tiers** — *Hostile → Wary → Neutral → Trusted → Devoted* (no raw numbers exposed).
- **Recurring NPCs**: Individual trust/disposition tracked under the hood and surfaced via prose and brief evolving character notes in the Sheet.

### Deterministic Fail-Forward Checks
- **Zero RNG**: All checks use deterministic stat thresholds so Undo never becomes save-scumming.
- **Signposting**: Subtle inline bracketed tags on choices (`[Insight]`, `[Archivist]`, `[Sluice Key]`) with no raw math on the prose page.
- **Unmet checks**: Stat checks remain **clickable and fail-forward**, marked with a subtle qualitative cue when below threshold (e.g., `[Insight · Uncertain]`) so players can knowingly gamble and accept a complication or Stillness Exposure. Calling lenses appear only for the player's Calling; Key Item unlocks appear when held (or as explicit narrative obstacles when missing).

### Stillness Exposure (No HP / No Mid-Campaign Game Over)
- **4 Double-Edged Tiers**: *Clear → Touched → Frayed → Hollowed*.
- **Effects**: Rising tiers warp prose and raise nerve/memory difficulty while occasionally unlocking uncanny *Stillness-attuned* insights.
- **Recovery**: Rare and costly (shedding 1 tier only at sanctuary beats, e.g., spending a Cinder-Salt vial at the Great Lantern or accepting a Congregation rite).
- **Endgame Impact**: *Hollowed* never kills the player mid-campaign; it unlocks a unique Stillness-attuned climax option in Act IV while imposing a bittersweet personal cost on whichever Core Ending is chosen.

---

## 5. Narrative Architecture, Storylets & Ending Matrix

### Branch-and-Bottleneck Spine
- **Bottleneck Unlock**: Each Act's bottleneck is **soft-gated by 2–3 core mystery leads** in that Act. Once completed, the bottleneck choice unlocks immediately with an inline `[Advances to Act II/III/IV]` tag and an in-prose cue if optional leads remain (no modal confirmation popup).
- **Modular World-State Overlays**: Acts I–III share Lantern Square + 6 Spokes, reshaped across Acts via state overlays (Ward Lantern flips between *Lit / Rationed / Dark*, patrol changes, NPC presence/fates). True structural route divergence begins at **Act IV entry** (distinct ally/entry route based on Act III commitment).
- **Faction Flow & Act III Commitment Beat**: Acts I–II allow fluid multi-faction play (with selected Act II trade-offs preventing simultaneous *Devoted* standing with all three). Act III's signposted **Commitment Beat** locks one faction's endgame route and closes the other two — while the **Independent / Surveyor's Verdict** route remains **always reachable** even if all three factions are Hostile.

### Hub-and-Spoke Storylets
- **Density**: Acts I–III target **~8–12 storylets per Act** (**3–4 core mystery**, **3–6 optional faction/NPC/Calling**, **1–2 Lantern Square hub events**), thickest in Act II and tightest in Act III.
- **Per-Spoke Cap**: Any single spoke surfaces **at most 1–2 active storylets at a time** so districts never read like quest-log menus.
- **Expiration & Anti-Soft-Lock**: Crossing an Act Bottleneck retires unfinished Act-specific optional/faction storylets (with occasional brief fallout), while **every essential mystery clue/key has a guaranteed fallback discovery path** in the next Act.
- **Lead Discovery**: Leads live strictly on the **Map** (warm Active Lead pips + 1-line rumor on the inspect card) and in prose/hub reminders — **no 5th Quest Log block** in the Sheet drawer.

### Consequence Budget & Ending Matrix
- **Pillar Choices**: Capped at **~2–3 per Act (~7–9 total across Acts I–III)** (each Act Bottleneck decision + 1–2 flagship faction/NPC turning points). All other spoke choices stay scoped to local outcomes, stat/salt/standing shifts, or single-NPC callbacks.
- **4 Core Endings × 3 Modular Epilogue Layers**:
  - **Core Endings**: (1) *Lamplighters' Guild* (Sustain the Lanterns), (2) *Silt-Breakers* (Evacuate Ashmere), (3) *Quiet Congregation* (Unseal & Renegotiate), (4) *Independent / Surveyor's Verdict*.
  - **Modular Epilogue Layers**: (1) **Your & Your Predecessor's Fate** (shaped by Stillness Exposure + *Hollowed* twist), (2) **Ashmere's Toll** (wards *Lit* vs. *Dark*), (3) **Recurring Cast Epilogues** (short vignettes for the ~6–8 key NPCs).
- **Surveyor's Final Ledger**: A compact, bookish, **spoiler-free** closing summary after the epilogue prose (Core Ending reached, Ward toll, Final Faction Standings, Stillness tier, key Pillar Choices) with `Saves` and `New Survey` buttons (no "1 of 4 unlocked" checklist).

---

## 6. Mobile-First UI & Navigation UX (Variant A — Book & Drawer)

Validated on real iPhone Safari in `if-prototype/`:

- **Reading Surface**:
  - Single-line minimal top bar showing current location + expandable **Sheet** drawer toggle (auto-closes on passage transition).
  - Paperback bookish prose typography: drop-cap opening, centered chapter/location heading, borderless Roman-numeral choices, comfortable one-handed spacing.
  - Inline hub map collapsed to a quiet one-line trigger banner opening the modal SVG map.
- **Sheet Drawer (Single Vertical Drawer, 4 Blocks, No Nested Tabs)**:
  1. **Surveyor Header**: Chosen name, pronouns/honorific, Calling, Act, Stillness Exposure badge.
  2. **Stats & Salt**: 4 Core Stats (`●●●○○` pips) + Cinder-Salt vials (`0–5`).
  3. **Factions**: 3 qualitative tier badges.
  4. **Satchel & Contacts**: Collapsible Key Items & Clues (1-line flavor notes) + recurring NPC dossiers (with square portrait avatars and narrative notes).
- **Clickable Modal SVG District Map**:
  - **Always viewable** (read-only mid-scene and during Act IV with an in-world note instead of a Travel button).
  - **Lantern Square + 6 Spokes** visible from arrival (**Unvisited/Muted** vs. **Visited**); **Drowned Vaults** hidden until Act III.
  - **3 Node Cues**: Current Location marker, Active Lead warm pip, Ward Lantern Status (*Lit / Rationed / Dark*).
  - **Tap-to-Inspect Footer Card**: Tapping any node reveals a 2-line footer card (District name, Ward Lantern status, 1-line lead/rumor or hazard warning, and `Travel here` button) to prevent fat-finger travel.
  - **Direct Spoke-to-Spoke Travel & Dark Wards**: No mandatory return-to-hub tax. *Dark* wards remain enterable with an inspect-card warning (*"Lantern out — entering risks Stillness Exposure"*), letting the player spend 1 Cinder-Salt to stay Clear or accept Stillness Exposure.
- **Revisit Pacing**:
  - Full arrival prose on first visit and first visit after an Act or major world shift; routine revisits show a **1–2 sentence state-aware ambient vignette**. Choices clearly distinguish new leads from exhausted background actions.
- **Saves, Undo & Bottom Bar**:
  - **Saves Modal**: **1 silent Autosave** (every passage transition, `Continue` on launch) + **8 manual slots** (auto-labeled `Act · Location`, renameable) + one-tap **Export / Import Save File** (`Config.saves.tryDiskOnMobile = true`) + quiet non-blocking Act-break backup nudge for iPhone Files.
  - **Rolling Undo**: Always-on **30–40 step rolling Undo** (never disabled during tense scenes).
  - **Minimal 3-Button Bottom Bar**: Strictly `Undo`, `Map`, `Saves` by default; contextual `Redo` appears next to `Undo` only when forward history exists; `Restart` lives inside the `Saves` modal.

---

## 7. Artwork, Portraits & Nano Banana `.md` Prompt Pack

- **Curated Scope (~20–24 pieces total)**:
  - **Title + 4 Act Title Plates** (5 pieces, `16:9`)
  - **7 District Vignettes** (Lantern Square + 6 Spokes; Drowned Vaults covered by Act IV's title plate)
  - **~6–8 Recurring NPC Portraits** (`1:1` square avatars)
  - **4 Core Ending Plates** (`16:9`)
  - **Omitted**: Pillar Choice plates and any fixed **Surveyor** protagonist portrait.
- **Visual Direction**: **Etched ink / charcoal plates with selective amber Ash-Lantern glow** — moody monochrome ink/charcoal linework on dark slate/parchment, accented only by warm ember-amber lantern light and pale sea-fog grey.
- **Mobile Placement & Behavior**:
  - **Title / Act / Ending plates**: Full-width `16:9` header plate at the top of those milestone passages.
  - **District vignettes**: Slim `21:9` banner (~110–130px tall on iPhone) on the district's **main hub arrival passage only**, softly faded at the bottom edge so opening prose starts above the fold. Uses **1 generated `Lit` image per district** with CSS mood filters for `Rationed` (dimmer/desaturated) and `Dark` (cold sea-fog grey, amber suppressed).
  - **NPC portraits**: Square avatars in the **Sheet drawer's Cast/NPC list** + compact **~52px inline portrait chip** on first-meeting beats or key turning-point dialogue.
  - **Tap-to-inspect lightbox**: Tapping any portrait or district banner opens a clean tap-anywhere-to-close full-size overlay.
  - **No "Hide Artwork" toggle**: Sheet drawer stays strictly to its 4 gameplay blocks.
- **Nano Banana `.md` Prompt Pack & Local Asset Plumbing**:
  - All art is generated manually by the author using their **Nano Banana** subscription from copy-paste **Markdown (`.md`) prompt sheets**:
    - `art-prompts/01-style-bible.md`
    - `art-prompts/02-plates.md`
    - `art-prompts/03-districts.md`
    - `art-prompts/04-npc-portraits.md`
  - Every prompt entry specifies: exact target filename (e.g., `assets/art/districts/silt-docks.webp`), aspect ratio, a ready-to-paste Nano Banana prompt with the locked style anchor baked in, and a short consistency note (reference image to attach).
  - Populated as the first production artifact right after the ~6–8 recurring NPCs and Act beats are named.
  - Files drop into local `assets/art/` (WebP preferred, PNG/JPG accepted) served alongside `dist/index.html`; ungenerated/missing images hide silently with zero broken-image icons or layout shift.

---

## 8. Baseline State Schema (`StoryInit`)

All campaign variables must be declared in `StoryInit` so `lint-twee.mjs` catches typos automatically:

```twee
:: StoryInit
/* Identity & Calling */
<<set $name to "">>
<<set $pronouns to { subj: "they", obj: "them", poss: "their", refl: "themselves", verbPlural: true, honorific: "Surveyor" }>>
<<set $calling to "">> /* "ex-warden" | "archivist" | "fixer" */

/* Core Stats (1–5) & Resources */
<<set $stats to { grit: 1, insight: 1, guile: 1, resolve: 1 }>>
<<set $cinderSalt to 2>>          /* 0–5 vials */
<<set $stillness to 0>>           /* 0=Clear, 1=Touched, 2=Frayed, 3=Hollowed */

/* Progression & World State */
<<set $act to 1>>                 /* 1–4 */
<<set $location to "lantern-square">>
<<set $inScene to false>>         /* hides Map Travel button mid-scene */
<<set $visited to {}>>            /* { [districtId]: lastVisitedAct } */
<<set $wards to {
  "lantern-square": "lit",
  "watchtower": "lit",
  "sunken-archive": "lit",
  "salt-refinery": "lit",
  "silt-docks": "rationed",
  "cloister-of-ash": "lit",
  "high-terrace": "lit"
}>>                               /* "lit" | "rationed" | "dark" */
<<set $vaultsUnlocked to false>>

/* Factions (-2=Hostile, -1=Wary, 0=Neutral, 1=Trusted, 2=Devoted) */
<<set $factions to { guild: 0, siltBreakers: 0, congregation: 0 }>>
<<set $commitment to "">>         /* "" | "guild" | "silt-breakers" | "congregation" | "independent" */

/* Inventory, Cast, Leads & Pillar Choices */
<<set $items to []>>              /* key item / clue IDs */
<<set $npcs to {}>>               /* { [npcId]: { met: false, trust: 0, note: "" } } */
<<set $leadsDone to {}>>          /* completed storylet & core-lead IDs */
<<set $pillars to {}>>            /* ~7–9 cross-act Pillar Choice outcomes */
```

---

## 9. Approved Guardrails & Out of Scope

### Approved Guardrails (Pre-Spec Audit)
1. **Map tap-to-inspect confirmation**: 2-line footer card + `Travel here` button to prevent fat-finger travel on mobile.
2. **Mid-scene & Act IV map travel lock**: Map stays viewable anytime, but `Travel here` is hidden mid-scene and in Act IV.
3. **Act Bottleneck core-lead gate**: Bottleneck unlocks after completing 2–3 core leads (no confirmation popup once unlocked).
4. **Act-break iOS backup nudge**: Quiet, non-blocking reminder at Act breaks to export a `.save` file to iPhone Files.
5. **Build-time Twee linter**: `./build.sh` runs `lint-twee.mjs` before Tweego compiles.
6. **Read-only visual story map**: *Twee 3 Language Tools* used strictly as a read-only visualizer.
7. **Manual Nano Banana art drop-in**: Prompts provided in `art-prompts/*.md`; missing files hide silently.

### Out of Scope
- Custom React/Vite IF engine or hybrid React renderer.
- AI Dungeon Master, LLM-generated prose, D&D 5e combat, or MythicBot app integration.
- Public hosting, authentication, tokens, or cloud sync.
- 3D tactical diorama, voice acting, and ambient audio / SFX (audio deferred so the author can optionally compose later).

---

## 10. Recommended Build Order

1. **Scaffold production campaign folder** (e.g., `ashmere/`) from the validated `if-prototype/` setup (`build.sh`, `serve.sh`, `lint-twee.mjs`, Variant A CSS/UI, `StoryInit` schema, and lightbox/banner/portrait widgets).
2. **Lock the Campaign Bible**: Name the ~6–8 recurring NPCs, detail the 2–3 core leads and ~8–12 storylets per Act, and map the ~7–9 Pillar Choices to the 4 Core Endings.
3. **Generate `art-prompts/*.md`**: Write the 4 ready-to-paste Nano Banana `.md` prompt sheets (`01-style-bible.md` through `04-npc-portraits.md`) so the author can generate artwork asynchronously alongside writing.
4. **Write & playtest Act I (*The Missing Ledger*)** end-to-end on iPhone Safari via `./serve.sh`, verifying `lint-twee.mjs`, saves, map leads, and Ward Lantern transitions before expanding into Acts II–IV.
