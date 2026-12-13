# Map: Book 2 Act I (*The Named Child*) — Handoff Spec

- **Label**: `wayfinder:map`

## Destination

A build-ready **Book 2 Act I Handoff Spec** at `ashmere/docs/book2/act1-handoff-spec.md`, in three parts:
1. **Engineering milestones**: the Book 2 combat and engine slice that Act I needs.
2. **A narrative blueprint for Opus**, with no prose: beat sheet, state flags, storylets, side quests and carry-over reactivity.
3. **An asset and audio prompt pack**: standees, portraits, plates and music.

## Notes

- **Canon**: The [Book 2 Story Bible](../book2/book2-bible.md) is locked, especially §13 Act I. Don't re-litigate it.
- **Writer**: Opus writes all finished prose, so everything this map produces stays prose-free.
- **How players get in**: Only through **"Begin at Book II"** (the fresh start). Save carry-over from Ashmere's epilogue comes in a later map. Carried-over choices still reach Act I through the values set on the Tallyman's ledger page.
- **Combat scope**: Build **only what Act I uses**:
  - the Lv 7–8 band, plus Mastery Rank II if Act I reaches it;
  - the families Human, Brass Automaton, Harvest-Born and Beast;
  - the weathers Chaff-Gale and Gilded Noon.

  Hollowed Year, Wyrm's Breath and the other weathers wait for later acts.
- **Encounter and recruit budget**:
  - **4 encounters**:
    1. Wren's ambush (fails forward);
    2. a hunt skirmish against Gaunt's huntsmen and their hounds;
    3. a Harvest-Born skirmish at Old Harrow;
    4. the **Greyman of Old Harrow** boss.
  - **Recruits**: Wren and the brass falcon.
  - **Present from the start**: Nessa and the wyrmling.
- **Baseline to keep**: Ashmere's SugarCube 2 and mobile-first iPhone UX, the 4-button combat dock, fail-forward defeats, the Normal/Hard toggle, and the `./serve.sh` / `./deploy.sh` workflow.
- **Deployment**: The game is a static site on GitHub Pages. It has no accounts and no server, and stores no data beyond local saves.
- **Skills to consult**: `grilling`, `domain-modeling`, `research`, `prototype`.
- **Standing design rule**: HITL grilling covers only product behaviour, UX and player-visible edge cases. Internal plumbing goes to AFK tickets, using the flattest working option. A plain-English guardrail audit runs before the spec is assembled.

## Decisions so far

<!-- One line per resolved ticket: [Ticket Title](issues/NN-slug.md): one-line gist -->

- [Audit the engine and data for Book 2 support](issues/01-engine-and-data-audit.md): multi-book layout, levelCap and weather are plain data changes; the family-effectiveness matrix is hardcoded TS and needs its own AFK plumbing ticket; the ledger page needs three brand-new state fields (ending, Mark, fragment 1).
- [Design Act I's locations, storylets and side quests](issues/05-act1-location-depth-and-side-quests.md): Greenwood/Shrine/Old Harrow open, Gaunt's Keep teased locked, Tourney Ground/Granary-Mill barred; 3 Core Leads hard-gate the Flashpoint; two free-standing non-combat side quests (*The Keeper's Doubt*, *Old Debts*); storylet surfacing reuses Ashmere's existing pip/rumor/bottleneck-tag UI as-is.
- [Lock Act I's pacing, carry-over reactivity and Flashpoint trigger](issues/06-act1-pacing-and-reactivity.md): full beat sheet locked (free-roam windows, boss-to-Tithe-Day as one tight sequence, an Act II title card); all four ledger values (ending, Nessa's tier, Mark, wyrmling) now have a locked Act I payoff.
- [Design Book 2's Act I combat slice](issues/03-book2-combat-slice.md): Mastery Rank I/II exposes the engine's existing `rank` dial; "Human" and "Beast" reuse existing families unchanged; Brass Automaton (*Wound-Spring*) and Harvest-Born (*Reseeding*) are the only net-new families, routed to AFK for the matrix extension; Chaff-Gale/Gilded Noon defined as plain weather data.
- [Design Wren's and the brass falcon's combat kits](issues/04-wren-and-brass-falcon-kits.md): Wren's snare-then-execute kit and the falcon's mark-then-execute kit, both 5 moves, both joining with the full kit already known at the party's current (always Lv 7) level; Wren's ambush fight uses her real kit as a preview.
- [Design Act I's four encounters and the Greyman boss fight](issues/07-act1-encounters-and-greyman.md): hunt skirmish (Hedge-Brethren + Beast) → Wren's solo ambush → Old Harrow skirmish (cut-down Reseeding) → the Greyman (two phases split by full Reseeding, Retry on loss); rank climbs 1.0→1.3 across the four.
- [Design the "Begin at Book II" flow and the Lv 7 starting kit](issues/02-fresh-start-flow-and-kit.md): title-screen link, a one-tap ledger page (with a no-save fallback), Calling stat spreads (5/3/3/3), one new starting Trinket (Tallyman's Chalk-Mark), and Nessa's/the wyrmling's new Lv 7 moves.
- [Draft Act I's asset and audio prompt pack](issues/08-act1-asset-and-audio-pack.md): 6 new art prompts drafted ([08-asset-pack-draft.md](issues/08-asset-pack-draft.md)), 7 new audio tracks identified, Woodland Cur reuses `pier-mastiff`, the Ashby parents get no art (Pip's precedent), hub-souring and the fields-choice transition both stay single-file.
- [Run the pre-spec audit and assemble the handoff spec](issues/09-pre-spec-audit-and-handoff-spec.md): 5 guardrails audited, no vetoes; glossary updated; [act1-handoff-spec.md](../book2/act1-handoff-spec.md) assembled. **This closes the Book 2 Act I wayfinder.**

## Not yet specified

*(All 9 tickets closed. This map is done.)*

## Out of scope

- **Carrying a save over from Ashmere's epilogue**: left to a later map.
- **Act II–IV content**, and the families and weathers they introduce.
- **Finished prose**: handed to Opus after the spec.
- **Changes to the Book 2 Story Bible or to Ashmere's Acts I–IV.**
