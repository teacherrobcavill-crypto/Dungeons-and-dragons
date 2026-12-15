# Map: Book 4 Act I (*Your Chain, Your Fall*) — Handoff Spec

- **Label**: `wayfinder:map`

## Destination

A build-ready **Book 4 Act I Handoff Spec** at `ashmere/docs/book4/act1-handoff-spec.md`, in the same three parts as [Book 2's](../book2/act1-handoff-spec.md):
1. **Engineering milestones**: the Book 4 combat and engine slice that Act I needs.
2. **A narrative blueprint for the prose writer**, with no prose: beat sheet, state flags, storylets, side quests and carry-over reactivity.
3. **An asset and audio prompt pack**: standees, portraits, plates and music.

## Notes

- **Canon**: The [Book 4 Story Bible](../book4/book4-bible.md) is locked, especially §13 Act I (*Your Chain, Your Fall*) and its 32 guardrails (§17). Don't re-litigate it.
- **Writer**: Prose is written after the spec, so everything this map produces stays prose-free.
- **How players get in**: Only through **"Begin at Book IV"** (the fresh start). Carrying a save over from Book 3's epilogue comes in a later map. Carried-over choices still reach Act I through the values set on the Tallyman's 3-book ledger page.
- **Book 3 is being built alongside**: `book3.json` and the `book3-act*` passage folders exist. Book 4 reuses whatever engine work Book 3 has landed (levels, families, weathers, ledger fields) rather than redoing it; ticket 01 finds out what that is.
- **Combat scope**: Build **only what Act I uses**:
  - the Lv 19–20 band, plus any Mastery Rank Act I reaches;
  - the families **Islander / Wind-Kin** (reuses Humanoid), **Brass Rigging** and **Drag-Wrought**;
  - the weathers **Sky-Clear** and **Becalm**.

  Wind-Born, Sky-Beast, Squall-Line, Cloud-Surge and Drag-Tide wait for later acts.
- **Encounter and recruit budget**:
  - **About 4 encounters**, ending with the **Hulk of the *Merrow Lark*** boss. The exact list is ticket 07's.
  - **Recruits**: Pell Halyard and the brass gull.
  - **Present from the start**: Nessa (active), Wren and Seren (benched in the Margin, silent until Act II), and the wyrmling, gilt-hare and clockwork songbird.
- **Baseline to keep**: Ashmere's SugarCube 2 and mobile-first iPhone UX, the 4-button combat dock, fail-forward defeats, the Normal/Hard toggle, and the `./serve.sh` / `./deploy.sh` workflow.
- **Deployment**: The game is a static site on GitHub Pages. It has no accounts and no server, and stores no data beyond local saves.
- **Skills to consult**: `grilling`, `domain-modeling`, `research`, `prototype`.
- **Standing design rule**: HITL grilling covers only product behaviour, UX and player-visible edge cases. Internal plumbing goes to AFK tickets, using the flattest working option. A plain-English guardrail audit runs before the spec is assembled.

## Decisions so far

<!-- One line per resolved ticket: [Ticket Title](issues/NN-slug.md): one-line gist -->

- [Audit the engine and data for Book 4 support](issues/01-engine-and-data-audit.md): Book 3's pack, fresh-start flow and helpers are reusable; Lv 19–24 fits; Islander and Brass Rigging are renames of existing families, and Drag-Wrought is one new attacker-only family. Sky-Clear and Becalm are pure data. Gaps: no Lv 19–24 moves, Mastery Rank stops at VIII, and no Book 3 completion record, so the ledger can't pre-fill Book III. Adding that record means touching Book 3, which is out of scope.
- [Design the "Begin at Book IV" flow and the Lv 19 starting kit](issues/02-fresh-start-flow-and-kit.md): A title link, then Book 3's ledger page extended to three Books. Books I–II pre-fill from the device; Book III always shows the default. Stat spreads are 11/8/8/9 by Calling. Trinkets: Chalk-Mark, Bell-Charm and the new Warden's Sounding-Line. Starting pets: wyrmling, gilt-hare, songbird. Nessa's *Galley Tonic* is now a party heal-over-time.
- [Design Book 4's Act I combat slice](issues/03-book4-combat-slice.md): Lv 19→20, with Mastery Rank staying at VIII. One new Lv 19 move each: *Warden's Call*, *Galley Tonic*, *Updraught*, *Sure-Foot*, *Chain-Song*. Drag-Wrought is strong against Flying and weak against Mechanical, with *Undertow* rooting its target. Sky-Clear is neutral; Becalm is −25% healing and +20% Drag-Wrought damage. Display names: Mortal / Wind-Kin and Brass Rigging, with Beast left unchanged.
- [Design Pell's and the brass gull's combat kits](issues/04-pell-and-brass-gull-kits.md): Pell is "pull, then punish" (Chain-Hammer, Grapple-Line, Swing Around, Cut the Rigging, Glide-Dodge, which Undertow can block). The brass gull is a "record, then relay" support (Brass Beak, Relay, Logbook Drum, Ballast Drop, Message from Below, which frees allies from Undertow). Both join at party level with their full kit.
- [Design Act I's locations, storylets and side quests](issues/05-act1-location-depth-and-side-quests.md): The Chainhead goes from noon panic to public blame after the Flashpoint. Gannet Reach, the Ballast Exchange and the Gantries are open; the Admiralty Yards are locked with a custom line; the Salvage Fleet and the Undercloud are barred. A scripted arrival, then 3 Core Leads (sound the chain with Pell, the brass gull, the tension-log) hard-gate the Flashpoint. Two non-combat side quests: *Last One Off* (+1 Resolve, Rail-Knot Charm) and *Short Weight* (+1 Insight, Assayer's Plumb).
- [Lock Act I's pacing, carry-over reactivity and Flashpoint trigger](issues/06-act1-pacing-and-reactivity.md): The beat sheet runs scripted arrival → free roam with 3 leads → Flashpoint → free roam → *Merrow Lark* → cargo Pillar → salvage fleet → the *Two Seals* title card. Payoffs: Book I ending in *Last One Off*, Book II Mark in *Short Weight*, Book III Mark read by Pell, Book III ending in the Commodore's tease. Wren and Seren get wordless Margin impressions at the first rest. One line each for the carried pets.
- [Design Act I's encounters and the *Merrow Lark* boss fight](issues/07-act1-encounters-and-merrow-lark.md): Chain-crawlers on the chain → ballast-guards at the drag-tide → a dockside brawl → the *Merrow Lark* (Brass Rigging, then a Drag-Wrought reveal, in the Becalm). All four retry on loss; rank climbs 1.0 → 1.3.
- [Draft Act I's asset and audio prompt pack](issues/08-act1-asset-and-audio-pack.md): No prompts drafted, because Rob is making Book 4's art and music in Gemini from his own style bible. Recorded as a checklist: districts, 7 portraits, 2 arenas and the title plate exist. Still needed: Pell and gull poses, the hulk (plus phase 2), 6 enemy standees, 3–4 plates, a pier arena (or reuse), and all 11 music tracks.
- [Run the pre-spec audit and assemble the handoff spec](issues/09-pre-spec-audit-and-handoff-spec.md): All 17 guardrails were kept, and unfinished side quests stay open into Act II. Glossary updated. [act1-handoff-spec.md](../book4/act1-handoff-spec.md) is assembled. **This closes the Book 4 Act I wayfinder.**

## Not yet specified

*(All 9 tickets closed. This map is done.)*

## Out of scope

- **Carrying a save over from Book 3's epilogue**: left to a later map.
- **Act II–IV content**, and the families and weathers they introduce.
- **Finished prose**: handed over after the spec.
- **Changes to the Book 4 Story Bible, or to any Book 1–3 file.**
