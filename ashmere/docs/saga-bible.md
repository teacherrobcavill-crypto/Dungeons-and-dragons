# The Surveyor Saga — Saga Bible & Carryover Spec

> Canonical handoff produced by the [Surveyor Saga wayfinder map](saga-wayfinder/map.md). Every rule here was decided in a map ticket (linked per section); this file assembles them. Terms in **bold** are defined in [GLOSSARY.md](GLOSSARY.md). Signed off 2026-12-13 with the Pre-Spec Guardrail Audit (all guardrails kept).

**Scope**: Narrative, player experience, and rules. Save-file and SugarCube multi-book engine plumbing are out of scope and are deferred to engineering when Book 2 is built.

---

## 1. Overarching Premise

*Source: [Define the protagonist's overarching narrative and the Leap mechanism](saga-wayfinder/issues/01-protagonist-premise-and-leap-mechanism.md), [Decide who speaks for the Ledger](saga-wayfinder/issues/07-the-ledgers-face-guide-rival-antagonist.md)*

- **Genre ceiling**: High fantasy only, in wildly varied flavours (season-bound elven courts, dwarven mountain-pact holds, sky-island kingdoms, god-king deserts, dragon-tithed realms). Ashmere is the grim, low-magic Book 1 that opens into larger magic.
- **The engine: the Ledger of Compacts**. Every world runs on a **Compact**, an old bargain whose hidden cost someone unseen pays, and many of these Compacts are rotting. Ashmere's bargain with its dead was one entry. When the Surveyor signed the first honest reconciliation in centuries at the Master Seal (whichever column they chose), the Ledger noticed them and drew them onward.
- **Why this protagonist**: That honest signature.
- **Identity**: The protagonist keeps the name, pronouns, honorific and **Calling** the player chose in Ashmere. They always arrive in their own body.
- **The Cover**: Each world already casts the Surveyor in a local role (oath-witness, expected tracker, foretold pilgrim). Locals genuinely believe it. Nobody explains it, and the role itself is a clue to the Compact. Gifted beings may *sense* its seam as a story hook, but it never breaks.
- **Emotional core: two layers**
  - *Plot*: The final audit is of the **Ledger itself**: who wrote the first Compact, and should the Ledger exist? The finale mirrors the Master Seal's four columns (renew / break / seat / merge) at cosmic scale.
  - *Heart*: **The Surveyor's Open Account** is their own forgotten debt, erased by the Stillness and recovered one fragment per world, with each fragment flavoured by the Surveyor's Calling. Theme: *"we remember each other."*
  - "Getting home" is rejected, because the Regency was never home. Greaves being one of a chain of Surveyors remains a possible mid-saga reveal.
- **The Ledger's faces**
  - **The Tallyman** is an ancient original clerk who appears only *between* Leaps. He stamps each Reconciliation, is bound never to brief the Surveyor on the next world, and slips one unapproved Open Account fragment per visit.
  - **The Bailiff** is a rival world-walking Surveyor serving **The Custodians**. They settle rotting Compacts through **Foreclosure** (erasing the debtors) and are hunting the Surveyor's Open Account. They debut in Book 2, are never absent two Books running, and escalate each time. Some Books show only their aftermath; key Books bring them in person under their own Cover.
  - **The Custodians** stay behind the curtain until the final audit.
  - There is no in-world guide. Inside a world, the Surveyor's companions are their only constant voices.

## 2. Leap Mechanics

*Source: ticket 01 above.*

1. **Arrive blind**: The Surveyor steps out of the Stillness at the world's local form of the fog with no writ and no brief.
2. **Investigate**: They uncover the rotting Compact while playing out their Cover.
3. **Reconcile**: The Surveyor signs a **Reconciliation**, a final multi-column choice in the shape of the Master Seal (3–4 endings). This closes the world's account.
4. **Epilogue, then Leap**: A goodbye always comes first, including the Witness handover and pet roll-call. Then the fog collects the Surveyor involuntarily and the Tallyman meets them in the Stillness.
- **Pattern learning**: From the end of Book 2 the Surveyor knows the *shape* ("there is always a hidden debt") but never the specifics.
- **No revisiting by default**: Past worlds are archived as read-only Ledger entries. A world returns only if it is vital to the main arc (deferred; see §8). Echoes between worlds are **Rhymes**, never return triggers.

## 3. Companion Carryover Rules

*Source: [Design human and pet companion carryover across leaps](saga-wayfinder/issues/02-companion-carryover-and-companion-log.md), [Stress-test…](saga-wayfinder/issues/05-future-worlds-stress-test-and-adventure-blueprint.md)*

- **Witnesses**: Each Book adds exactly one new speaking, people-like companion (human, elf, dwarf, centaur… but never a pure animal). Witnesses react to each world's Compact, banter across worlds, and carry Trust threads between Books.
- **Pets**: Animal, mechanical or elemental companions. They never speak but are expressive. Every pet works in every world; mismatches with a new environment get adaptive flavour lines only.
- **Companion Log**: Recruited Witnesses and pets are entered into the Ledger's roll, its Witness & Bond list.
- **The Margin replaces a home base**: The active squad leaps in flesh and blood, and the Cover stretches over them ("retainer", "foreign hound", "travelling ward"). Benched companions rest dreamlessly in **The Margin** and wake with faint impressions of what happened.
- **Voice load**
  - **Nessa** is the only always-present voice.
  - Other Witnesses speak only while they are in the active squad, plus one guaranteed Margin step-out beat per Book.
  - The current Book's Witness also steps out for key story scenes and camp check-ins, so their arc is never missed.
- **Nessa always joins** after Ashmere. Her Trust tier shapes *why* she comes:
  - *Warm*: loyalty.
  - *Guarded*: unfinished business over Greaves and the Ledger.
  - *Strained*: she refuses to let the Surveyor walk away unaccounted for.
- **Pets**: All recruited pets carry over automatically, and unrecruited pets stay in their home world.
- **Handover and promise**: Each Witness gets a post-Reconciliation handover beat before binding to the Ledger. They carry the hope that settling the Ledger can return them home if they choose.

## 4. Ashmere Act IV Epilogue Blueprint

*Source: [Design the Ashmere Act IV Epilogue bridge](saga-wayfinder/issues/03-ashmere-act4-epilogue-bridge.md)*

- **Placement**: After `:: Ending_FinalLedger`, through a post-climax link (*"Turn the Page"* / *"Step Into the Fog"*) offered alongside *"Begin a New Survey"*. Acts I–IV and the Final Ledger stay untouched, so Book 1 ends complete on its own.
- **A season passes**, so every `P8` ending genuinely holds:
  - `renew` / `break`: The new normal holds, and the Stillness gathers at the edge of town or *The Tallow & Tin*.
  - `seat`: An honest watch settled the debt, so the plinth releases the Surveyor and fog rises around the stone.
  - `merge`: The threshold opens from inside the grey room of Ashmere's remembered dead. The Surveyor's body reconstitutes there, carrying *"we remember each other"* forward.
- **Nessa's crossing**
  - Echoes the Trust-tiered closing images from `40-endings.twee`.
  - She hands *The Tallow & Tin*'s keys to a trusted Ashmere face, or in `break`+Strained intercepts the Surveyor at the fog-line, and then crosses.
- **Pet roll-call**
  - Mirrors the inn-rest line from Lantern Square. Each recruited pet follows across, and their names ink into the Margin.
  - Covers `sluice-crow`, `lantern-jack`, `brine-hound`, `ash-wisp`, `pier-mastiff`, `tallow-moth` and `wyrmling`. In `seat`, the wyrmling uncurls from the plinth steps.
- **Closing beat**
  1. The Tallyman stamps Ashmere: *"first honest balance in centuries."*
  2. He slips the first Open Account fragment: a torn slip bearing the Surveyor's name and Calling, for a debt they don't remember signing.
  3. Horizon cut: an unmistakably non-Ashmere high-fantasy horizon. A stranger addresses the Surveyor by an unfamiliar Cover title. *"To be continued."*
  - The Bailiff is held back for Book 2.

## 5. Cross-Adventure Progression

*Source: [Define player-facing cross-adventure progression and growing roster rules](saga-wayfinder/issues/04-cross-adventure-progression-and-roster.md)*

| System | Rule |
|---|---|
| Combat levels | Continue across Books in `+6` bands (Book 1 `Lv 1–6`, Book 2 `7–12`, Book 3 `13–18`…). |
| New / benched units | New recruits join at the Surveyor's level. Benched units in the Margin auto-scale to within 1 level, so there's no grinding. |
| Abilities | **Mastery Ranks** (Rank II / III upgrades to existing moves) unlock from Lv 7+. The equipped loadout stays at 3 moves. |
| Core Stats | Continue across Books. The cap rises `+3` per Book (`5 → 8 → 11…`). Ordinary checks stay easy, while elder-magic and high-Compact checks scale up. |
| Reconciliation Marks | Each closed world grants a permanent named trait for dialogue and callbacks (e.g. *Ashmere's Seal-Bearer / Seal-Breaker / Relieved Auditor / Fog-Remembered*). |
| Squad & roster | Squad of 3: the Surveyor plus 2 free-choice slots. The current Witness is never forced into a slot. Team Select and the Companion Log filter by **Witnesses / Pets / This World / Pinned**. |
| Field Trinkets | All carry over, under the existing 1-slot-per-unit cap. |

**Carries over**: Identity (name, pronouns, honorific, Calling), Core Stats, unit levels and Mastery Ranks, Field Trinkets, Witness Trust, Reconciliation Marks, Open Account fragments, and the Companion Log.

**Resets per Book**: Stillness Exposure (back to `Clear`, with a flavour nod if Ashmere ended in `merge`), Key Items and Clues, Faction Standings, local resources (e.g. Cinder-Salt), and the Cover.

## 6. Adventure Blueprint (Book 2+)

*Source: ticket 05 above; stress-tested against the sketches in the [prototype](saga-wayfinder/prototypes/05-PROTOTYPE-future-worlds-and-blueprint.md) (Thornwinter Court, Oathstone of Varn-Kaddur, Tethered Isles). These sketches are not canon.*

| Slot | What a Book must define |
|---|---|
| World & flavour | One high-fantasy flavour, plus a one-line tone contrast with the previous Book |
| The rotting Compact | The bargain holding the world together, and how it is failing |
| Arrival through the Stillness | The local form the fog takes |
| The Cover | The role the world believes the Surveyor holds, and what it obliges them to do |
| Local crisis | What the rot looks like on the ground in Act I |
| New Witness (1) | A people-like speaker: who they are, what they want, how their Trust tiers read |
| Local pets (2–3) | Animal / mechanical / elemental where they fit |
| Returning-cast hooks | A Nessa beat, one Margin step-out per earlier Witness, flavour lines for old pets |
| Arc payload | Which Open Account fragment drops, whether the Bailiff appears (in person or as aftermath; never absent two Books running), and the Tallyman's stamp |
| Reconciliation choices | 3–4 endings echoing renew / break / seat / merge |
| Epilogue + Leap | Witness handover, pet roll-call, Tallyman stamp, and a Cover hook into the next Book |
| Rhyme (optional) | A deliberate thematic echo of an earlier world. It never triggers a return. |

## 7. Player-Facing Guardrails (audited 2026-12-13 — all kept)

1. You can't leave a world until you sign its Reconciliation, and you can't choose the next world.
2. Past worlds aren't revisited unless the main arc requires it.
3. Every Leap is preceded by a goodbye scene.
4. The Tallyman never briefs you on the next world.
5. The saga opens only after Ashmere's `Ending_FinalLedger`.
6. Your Cover never breaks, though gifted beings can sense it.
7. Nessa always comes with you.
8. All recruited pets carry over automatically, and unrecruited ones stay behind.
9. There's no hub to visit; benched companions appear only at story beats.
10. Benched Witnesses (except Nessa) speak only in one guaranteed beat per Book.
11. Witnesses are never pure animals, and pets never speak.
12. Your squad is 3 units.
13. Each unit equips 3 moves.
14. Levels are capped by each Book's `+6` band.
15. Core Stats are capped by each Book's `+3` expansion.
16. Each unit has 1 Field Trinket slot.
17. Benched units auto-scale to within 1 level of you.
18. Local progress (Exposure, items, clues, standings, resources) resets each Book.
19. *(Authoring rule)* The Bailiff never skips two Books in a row.

## 8. Open & Out of Scope

- **Deferred to the Book 2+ / endgame planning map**: The arc-vital beats that could justify revisiting a past world. Until that map decides them, no past world is revisited.
- **Out of scope**:
  - Rewriting Ashmere Acts I–IV.
  - Any physical home base.
  - Full Book 2 plotting, prose and implementation (a separate map).
  - Save-carryover and multi-book SugarCube plumbing.
  - Non-fantasy genres.
