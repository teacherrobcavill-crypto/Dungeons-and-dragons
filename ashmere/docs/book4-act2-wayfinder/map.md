# Map: Book 4 Act II (*Two Seals*) — Handoff Spec

- **Label**: `wayfinder:map`

## Destination

A build-ready **Book 4 Act II Handoff Spec** at `ashmere/docs/book4/act2-handoff-spec.md`, in the same three parts as [Act I's](../book4/act1-handoff-spec.md):
1. **Engineering milestones**: only what Act II adds on top of the Act I spec.
2. **A narrative blueprint**, with no prose: beat sheet, state flags, storylets, side quests and carry-over reactivity.
3. **An asset and audio checklist** against what Rob has already made in Gemini.

## Notes

- **Canon**: The [Book 4 Story Bible](../book4/book4-bible.md) is locked, especially §13 Act II (*Two Seals*) and the 32 guardrails (§17). The [Act I spec](../book4/act1-handoff-spec.md) is locked too. Don't re-litigate either.
- **Writer**: Prose comes after the spec, so everything here stays prose-free.
- **How players get in**: Straight on from Act I's "Act II: Two Seals" title card. There's no separate Act II start.
- **Book 3 is hands-off**: Gemini is writing Book 3; don't edit any Book 3 file.
- **Combat scope**: Build **only what Act II uses**: its level band and moves; **Wind-Born** (the storm-kite's family); **Squall-Line** weather; the **Deck Duel**, which is losable and fails forward (Book 2's Bearing duel exists in the engine and may be reusable). Sky-Beast, Cloud-Surge and Drag-Tide wait for later acts.
- **Encounter and recruit budget**: **About 4 encounters**, ending with the Deck Duel. **Recruits**: the storm-kite (missable). **Step-outs**: Seren (at the Warden-rolls) and Wren (when the heirs speak). Pell reaches Trusting through *The Extra Place*.
- **Baseline to keep**: Ashmere's SugarCube 2 and mobile-first iPhone UX, the 4-button combat dock, fail-forward defeats, the Normal/Hard toggle, and the `./serve.sh` / `./deploy.sh` workflow.
- **Deployment**: A static site on GitHub Pages: no accounts, no server, local saves only.
- **Assets**: Rob makes all art and music in Gemini. The asset ticket is a checklist of gaps, not prompts.
- **Standing design rule**: HITL grilling covers only product behaviour, UX and player-visible edge cases. Plumbing goes AFK, flattest option. A plain-English guardrail audit runs before the spec is assembled.

## Tickets

- [Audit what Act II needs beyond the Act I spec](issues/01-engine-delta-audit.md)
- [Design Book 4's Act II combat slice](issues/02-act2-combat-slice.md)
- [Design the storm-kite's combat kit](issues/03-storm-kite-kit.md)
- [Design Act II's locations, storylets and side quests](issues/04-act2-locations-and-side-quests.md)
- [Lock Act II's pacing, carry-over reactivity and Flashpoint trigger](issues/05-act2-pacing-and-reactivity.md)
- [Design Act II's encounters and the Deck Duel](issues/06-act2-encounters-and-deck-duel.md)
- [Check Act II's art and music against what exists](issues/07-act2-asset-checklist.md)
- [Run the pre-spec audit and assemble the handoff spec](issues/08-pre-spec-audit-and-handoff-spec.md)

## Decisions so far

<!-- One line per resolved ticket: [Ticket Title](issues/NN-slug.md): one-line gist -->

- [Audit what Act II needs beyond the Act I spec](issues/01-engine-delta-audit.md): The engine already runs an armed boss with adds, held weather and a fail-forward Lost passage (Book 3's Trial of Hospitality is the template); the Bearing duel only adds a Bearing skin and hides Retry, Gust-Shell needs a mechanical definition, Wren (top Lv 11) and Seren (top Lv 13) take an appended Lv 19 pool entry, the storm-kite copies the act-scoped pet storylet, the Signal-Loft uses `hiddenUntilFlag`, and the Deck Duel's loss is a flag plus a faction and Chain Status drop read later.
- [Design Book 4's Act II combat slice](issues/02-act2-combat-slice.md): Act II reaches Lv 21 with stat growth only; a full round of new moves waits for Act III. Wren learns *Grounding Shot* (pins a target and strips Gust-Shell) and Seren *Hush the Squall* (cancels the weather for 2 turns). Wind-Born's *Gust-Shell* halves the first hit each round; it is strong against Mortal / Wind-Kin and weak against dragons. Squall-Line: −10% accuracy, and +15% damage for Brass Rigging and Wind-Born.
- [Design the storm-kite's combat kit](issues/03-storm-kite-kit.md): A "harry and scatter" Wind-Born skirmisher: Gust Cut, Tailwind, Crosswind, Call the Squall, and Ride the Chain-Song (party-wide Gust-Shell for a round). Its Gust-Shell fails in the Becalm unless the songbird's Chain-Song covers it. Joins at party level with its full kit; sheltering it is free. Payoff: one fewer fight in Act III's descent (handed to the Act III map).
- [Design Act II's locations, storylets and side quests](issues/04-act2-locations-and-side-quests.md): The Chainhead has two stages, occupation and then seizure, with a Becalmed override if the truth is announced. The Admiralty Yards open with the summons; the Salvage Fleet is visitable, and boarding is the Duel. The Commodore has 3 optional hub chats, each with one unmasking tell. New side quests: *Pressed Hands* (+1 Guile, Pass-Token) and *Father's Shift* (+1 Grit, Wright's Chalk). All side quests stay open until the Act III descent warning. Becalm weathering: −10% starting HP with no Skylight.
- [Lock Act II's pacing, carry-over reactivity and Flashpoint trigger](issues/05-act2-pacing-and-reactivity.md): A scripted opening scene, then 3 Core Leads (*The Extra Place*, the audit, the Warden-rolls). Without the kept manifest, the audit waits for the Signal-Loft. The heirs speak, then Pillar Choice 1, then the Flashpoint, then Pillar Choice 2, then boarding opens. Act I's choices carry through, including a new *Signed in the Log* storylet. Losing the Duel makes the Admiralty Hostile (the Yards lock in Act III) and drops the Ballast Exchange to Becalmed; the loss text names both.
- [Design Act II's encounters and the Deck Duel](issues/06-act2-encounters-and-deck-duel.md): Four fights: *Squall at the Yards* (Wind-Born intro, which sets up the storm-kite), *The Lower Vaults*, *Rake's Cutters*, and the Deck Duel. The Duel has two phases, the second bringing a boarding-automaton wave; the Commodore yields at a quarter HP and uses no Bailiff powers. It can't be retried and its loss text names the costs, with one confirmation before boarding. `rank` climbs 1.3 → 1.5.
- [Check Act II's art and music against what exists](issues/07-act2-asset-checklist.md): A checklist with no prompts. The storm-kite, the Commodore, the *Long Reckoning* arena, the Deck Duel plate and every district already exist, and Act I's art is now complete. Still needed: 4 enemy units (one could reuse art), 3 arenas, 1–2 Becalmed variants, 2 optional plates, and 7 music tracks on top of Act I's 11.
- [Run the pre-spec audit and assemble the handoff spec](issues/08-pre-spec-audit-and-handoff-spec.md): All 22 guardrails were kept. The glossary was already current. [act2-handoff-spec.md](../book4/act2-handoff-spec.md) is assembled. **This closes the Book 4 Act II wayfinder.**

## Not yet specified

- **For the Act III map**: with the storm-kite, the descent skips its first stretch (one fewer fight); without it, the long way down adds that fight.
