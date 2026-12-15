# Map: Book 5 Act I (*The Weighing of Ashmere*) — Handoff Spec

- **Label**: `wayfinder:map`

## Destination

A build-ready **Book 5 Act I Handoff Spec** at `ashmere/docs/book5/act1-handoff-spec.md`, in three parts:
1. **Engineering milestones**: the Book 5 combat, progression (Lv 25–26, cap 30), and engine slice that Act I needs.
2. **A narrative blueprint for the writer**, with no prose: beat sheet, state flags, storylets, side quests, and 4-book carry-over reactivity.
3. **An asset and audio prompt pack**: built to the Books 1–3 combat art & animation pipeline (NB3 wraparound perspective battle arenas, crisp 1024px standee sprites, companion/pet poses, Gemini Omni animated foe attack sprite sheets, plates, portraits, and Lyria audio).

## Notes

- **Canon**: The [Saga Bible](../saga-bible.md) (19 guardrails) and [Book 5 Story Bible](../book5/book5-bible.md) (especially §1–§13 Act I and §16's 10 Book 5 guardrails) are locked. Don't re-litigate them.
- **Note on Book 4 placeholders**: Book 4's `[Book 4 Mark]` names only gate Act IV's Final Audit, so Act I is not blocked by Book 4's remaining open tickets. Keep `[Book 4 Mark]` as a placeholder on the Tallyman ledger if referenced.
- **Writer**: Finished prose is written externally after handoff, so everything this map produces stays prose-free.
- **How players get in**: Only through **"Begin at Book V"** (the single-page 4-book Tallyman ledger with `"Stamp as written"` defaults). Live multi-book save carry-over plumbing comes in a later map.
- **Combat scope**: Build **only what Act I uses**:
  - the **Lv 25–26** band (within Book 5's Lv 25–30 cap and Core Stat cap 17) and its Mastery Rank tier;
  - the net-new families **Assessor-Clerk** (*Lead-Stamped*) and **Ledger-Construct** (*Iron-Bound*), alongside **Mortal / Witness** (reuses Humanoid);
  - the weathers **Lamp-Clear** and **Chalk-Still**;
  - Act I's slice of **True-Ink** and **Ledger Status** (`Named` / `Weighed` / `Blanked`).

  **Chalk-Echo**, **Margin-Beast**, **Lead-Squall**, **Vault-Hush**, and **Audit-Glare** wait for Acts II–IV.
- **Encounter & roster budget**:
  - **3–4 encounters**: 2–3 skirmishes across Docks / Old Quarter / Garrick's Post-Raid + **The Harbour Weigh-Engine** boss (Docks / Pier, **Chalk-Still**); **Chief Assessor Darrow Slate's Decree** remains a non-combat Bottleneck.
  - **No new recruits in Act I** (Book 5 has no Witness #5; **Ink-moth** is Act III).
  - **Present from the start (Lv 25)**: all four Witnesses (**Nessa Kestrel**, **Wren Ashby**, **Seren of the Frost-Bell**, **Pell Halyard**) and four signature pets (**wyrmling**, **gilt-hare**, **clockwork songbird**, **brass gull**).
- **Combat art & presentation standard (Books 1–3 pipeline)**: Every Act I combat encounter must follow the Books 1–3 visual and animation pipeline — **NB3 wraparound perspective battle arenas** (full-bleed enveloping backdrop, tighter ground rings, grounded contact shadows, boots locked to ground with no bounce, no ambient weather particles), **crisp 1024px un-muddied standee sprites** with smooth outlines (`prep-sprites.mjs`), **companion & pet poses**, **Gemini Omni animated foe attack sprite sheets**, and the **unified battlefield HUD & tactical Team Select dossier** (inline status pills, center crest, live nameplate Action Ribbons, wider stage, no potion).
- **Ashmere asset reuse**: Reuse existing Ashmere plates, portraits, standees, and tracks wherever they still fit; prompt only net-new Act I characters, enemies, Chalk-Still / Surety-Post variants, wraparound arenas, Omni foe attack sheets, and tracks.
- **Baseline to keep**: Ashmere's SugarCube 2 and mobile-first iPhone UX, the 4-button combat dock, fail-forward defeats, the Normal/Hard toggle, and the `./serve.sh` / `./deploy.sh` workflow.
- **Deployment**: Static site on GitHub Pages. No accounts, no server, no data stored beyond local saves.
- **Skills to consult**: `grilling`, `domain-modeling`, `research`, `prototype`.
- **Standing design rule**: HITL grilling covers only product behaviour, UX, and player-visible edge cases. Internal plumbing goes to AFK tickets using the flattest working option. A plain-English guardrail audit runs before the spec is assembled.

## Decisions so far

<!-- One line per resolved ticket: [Ticket Title](issues/NN-slug.md): one-line gist -->

- [Audit the engine and Books 1–3 art pipeline for Book 5 support](issues/01-engine-and-art-pipeline-audit.md): `book5.json` + `src/03-passages/book5-act1/` fits cleanly with `build.sh`; `MAX_LEVEL` must rise `25→30` (4 sites) and `getStatCap` → `17`; Mastery Rank currently caps at VIII (`1.8`) with a Sheet display gap to fix; 2 new families touch 6 files and 2 weathers touch `core.json` + `weather.ts`; Books 1–3 art pipeline locked (`1280×720` NB3 arenas, `1024×1024` sprites via `--size 1024`, `2048×2048` 4×4 Gemini Omni foe sheets); **Tamsin Rook**, **Garrick Fenner**, and all Book 1–3 companions/pets already have art on disk — only **Pell Halyard** and **Brass Gull** need 3-pose sets.
- [Design the "Begin at Book V" flow and Lv 25 starting kit](issues/02-fresh-start-flow-and-kit.md): Title hook beneath Book III → Name/Calling (`Primary 14, Resolve 12, others 11`, cap 17) → single-page 4-book Tallyman ledger (`Stamp as written` + collapsible Amend drawer with all 3 Trust tiers for all 4 Witnesses, Bailiff `Spare`/`Expose`, Pell `Sky`/`Ground`, and `[Book 4 Mark]` placeholder); starts with `1` True-Ink, Fragments 1–4 + 4 Marks (Fragment 5 at Crossing, Foreclosure Writ at Pier), 2 Field Trinkets (`Tallyman's Chalk-Mark` + `Collector's Ink-Seal`), all 8 Lv 25 companions/pets (default squad: Surveyor + Nessa + Silt-Wyrmling), and auto-detected newcomer lines (Nessa at arrival, Wren at Act I step-out, Seren/Pell on first speaking beat).
- [Design Book 5's Act I combat slice](issues/03-book5-act1-combat-slice.md): Mastery Rank remains capped at **Rank VIII (`1.8×`)** (Act I skirmishes Lv 25, boss Lv 26, `levelCap: 30`); **Assessor-Clerk (*Lead-Stamped*)** takes `-15%` dmg from debuffed/DoT attackers (Strong vs Humanoid, Weak vs Critter); **Ledger-Construct (*Iron-Bound*)** takes `-15%` direct ability dmg, bypassed by DoTs (Strong vs Beast, Weak vs Elemental); **Lamp-Clear** has no combat effect and **Chalk-Still** gives `-10%` Accuracy + `+15%` dmg for Assessor-Clerk & Ledger-Construct; `Blanked` entry offers spend `1` True-Ink vs `+1` Stillness Exposure, and fighting in a `Blanked` district at `0` True-Ink starts in **Chalk-Still**.
- [Lock Lv 25 roster kits and signature pets for Act I](issues/04-lv25-roster-kits-and-pets.md): All 9 units enter at Lv 25 / Rank VIII (`1.8×`); Book 1–3 Witnesses & pets keep proven kits while **Surveyor** gains Lv 25 capstone `True-Ink Counter-Seal` (Humanoid strike + self-cleanse); **Pell Halyard** (`humanoid`, 8/9/10: `Chain-Hammer`, `Hooked Line`, `Chain-Drop`, `Anchorage Swing`) and **Brass Gull** (`mechanical`, 7/9/11: `Pinion Snap`, `Signal-Drum`, `Updraft Relay`, `Dive-Bolt`) locked; mobile Team Select groups the 8 bench units into **Witnesses (4)** and **Pets (4)** with auto-derived matchup pips.
- [Design Act I's locations, storylets and side quests](issues/05-act1-locations-storylets-and-side-quests.md): Lantern Square reflects all 4 Book 1 endings (`renew` Maren Voss ledger-post, `break` Tamsin's union bell, `seat` empty auditor's plinth, `merge` remembered dead + Sister Olenna); Hub (`Named`), Docks (`Weighed`), Old Quarter (`Weighed`) open in Act I while Sluice is `Sealed` (1 perimeter tease beat); **2 Core Leads** (`The Pierhead Tally` with Wren's step-out + `The Blanking Lintels`) gate **Garrick's Post-Raid** → **The Harbour Weigh-Engine**; **2 Side Quests** (`The Unclaimed Manifest` → `+1 Insight`, `+1 True-Ink`, `Tithe-Scale Coin`; `The Quiet Lintel-Rubbings` → `+1 Resolve`, `+1 True-Ink`, `Poacher's Twine`) + 2 hub vignettes; reuses Ashmere's map pills, pips, HUD True-Ink counter, and Sheet "Next step" notes.
- [Lock Act I's pacing, reactivity and Flashpoint trigger](issues/06-act1-pacing-reactivity-and-flashpoint.md): 5-stage Act I beat sheet with 2 free-roam windows (Opening Rail → Free-Roam 1 [2 Core Leads] → Garrick's Post-Raid → Free-Roam 2 → Weigh-Engine boss → Darrow Slate's Decree → Act II); Post-Raid offers Tamsin's True-Ink counter-ward (holds `Weighed`, +Veren respect, no brawl), Garrick's force (Post-Raid skirmish, Old Quarter → `Blanked`, +Garrick), or Collector Cover (holds `Weighed`, +Bureau/−Remnant, no brawl); 4-book reactivity covers Book 1 square texture, Nessa/Wren Trust, 1-line Marks echo, Bailiff Spare/Expose writ foreshadowing, and Hearthside Pets; hands off District Ledger Statuses (Lantern Square → `Weighed`, Sluice → `Weighed`), Veren respect, Tamsin/Garrick tilt, and Weigh-Engine outcome to Act II.

- [Design Act I's encounters and the Harbour Weigh-Engine boss](issues/07-act1-encounters-and-weigh-engine.md): 3 skirmishes + fail-forward Weigh-Engine boss (build spec §3).
- [Draft Act I's asset and audio prompt pack](issues/08-act1-asset-and-audio-pack.md): stand-ins ship now; net-new list by path (build spec §6).
- [Run the pre-spec audit and assemble the handoff spec](issues/09-pre-spec-audit-and-handoff-spec.md): all guardrails kept; [build spec](../book5/build-spec.md) covers Acts I–IV. **Map closed.**

## Not yet specified

- Exact Book 4 Reconciliation Mark display names on the Tallyman ledger (placeholder `[Book 4 Mark]` until [Book 4 ticket 13](../book4-wayfinder/issues/13-reconciliation-endings.md) closes).
- AFK engineering plumbing items surfaced by Ticket 01 (to be folded into Part 1 of `act1-handoff-spec.md`): raising `MAX_LEVEL` `25→30`, fixing `CampaignRosterRow.masteryRank` + `06-battle.js` Roman numerals, `cinderSalt` guard at `01-domain.js:2397`, `FAMILY_MATRIX` extension, and optional `prep-sprites.mjs` / `validate-data.mjs` polish.

## Out of scope

- **Live multi-book save carry-over plumbing**: left to a later map.
- **Acts II–IV content** (including Sluice breach, **The Custodians' keeping**, **Margin Camp**, **Chalk-Echo**, **Margin-Beast**, **Lead-Squall**, **Vault-Hush**, **Audit-Glare**, **Sera Lind**, and **Ink-moth**).
- **Finished prose**: handed to the writer after the spec is assembled.
- **Changes to the Saga Bible, Book 5 Story Bible, or Books 1–4 canon**.
