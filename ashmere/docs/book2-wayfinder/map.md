# Map: The Book 2 Wayfinder — World, Premise & Act Beats

- **Label**: `wayfinder:map`

## Destination

A **Book 2 Story Bible & handoff spec** at `ashmere/docs/book2/book2-bible.md`. It fills every [Adventure Blueprint](../saga-bible.md#6-adventure-blueprint-book-2) slot for one chosen world and adds a **beat outline for each act**: turning points, Mid-Act Flashpoints, Pillar Choices and the boss or set-piece. It also updates `GLOSSARY.md`. This is ready to hand to per-act maps.

## Notes

- **Canon**: The [Saga Bible](../saga-bible.md) is locked. Its 19 guardrails (§7) bind this map; don't re-litigate them.
- **Book 2 is the learning book**: By its end the Surveyor understands the "hidden debt" pattern, and the Bailiff debuts **in person**.
- **Structure**: Reuse Ashmere's skeleton (4 Acts, a hub with spokes, district status, storylets, side quests). Only deviations the world needs are debated.
- **Local systems**: Theme the resource, district status and factions fully. For combat, decide only the names and identity of the new Anatomy Families and Weather States; balance is deferred.
- **Openings**: Support both carry-over saves and a fresh-Surveyor start with default Ashmere outcomes. Import plumbing is out of scope.
- **Research**: None needed. The sources are the Ashmere docs, the Saga Bible and the [saga prototype](../saga-wayfinder/prototypes/05-PROTOTYPE-future-worlds-and-blueprint.md).
- **Skills to consult**: `grilling` + `domain-modeling` (updating `GLOSSARY.md` inline), and `prototype` for the world pitch.
- **Standing design rule**: Keep HITL grilling to narrative, UX and the player-visible experience. Engine and save plumbing stay out.

## Decisions so far

<!-- One line per resolved ticket: [Ticket Title](issues/NN-slug.md): one-line gist -->

- [Choose Book 2's world](issues/01-choose-book2-world.md): The **Wyrmtithe Marches**, a dragon-tithed realm whose public tithe hides a second debt. The rest of the pitch is a draft only.
- [Lock Book 2's rotting Compact, Cover, arrival and crisis](issues/02-book2-compact-cover-and-crisis.md): The Wyrmtithe's dead dragon is staged by the barons, and the named children sleep in the Hill as the **Living Hoard** whose unlived years gild the fields. It's running dry, so the barons now tithe faster. The Surveyor arrives out of the **Wyrm's Breath** as the **Tithe-Knight** (never forced to deliver) into a hunt for a fled family. The rhyme: *the past of the dead versus the future of the living.*
- [Design Book 2's Witness, pets and returning-cast beats](issues/03-book2-witness-pets-and-returning-cast.md): The Witness is **Wren Ashby**, a 19-year-old poacher (Wary → Trusting → Sworn) who always joins in Act I. Her sister Pip hides at a poacher's hideout, with no escort missions. One missable pet per act: brass falcon, chaff-devil and gilt-hare. The wyrmling gets a "Dragon's sign" thread.
- [Stage the Bailiff's in-person debut and Book 2's arc payload](issues/04-bailiff-debut-and-arc-payload.md): The Bailiff is **the Grey Knight**, visored throughout and the Hill's false "second knight". Their Foreclosure is to **collect the years** from everyone who ate the golden bread, and both knights need Pip to open the Hill. Fragment 2 reads *"one world"*. The Tallyman stamps *"Closed honestly. Foreclosure attempted — not entered."*
- [Theme Book 2's local systems](issues/05-book2-local-systems.md): The resource is **Gilt-grain** (golden bread made from the sleepers' years). Districts carry a **Field Status** of Gilded / Greying / Ashen. The factions are the **Banner Council**, **Hedge-Brethren** and **Ring Chapter**, and Lord Marshal Gaunt backs the Grey Knight. Five new Anatomy Families replace Ashmere's, with no living dragons, and there are five new Weather States, including the staged Scorch-Smoke.
- [Design the fresh-Surveyor start](issues/06-fresh-surveyor-start.md): The title screen always offers **"Begin at Book II"**. The flow is character creation, then the **Tallyman's ledger page**, where the player picks the Ashmere ending and Nessa's tier ("Stamp as written" = `renew` + Warm) and the page doubles as the recap, then arrival with newcomer-only lines from Nessa. A newcomer starts at Lv 7 with Calling presets and only the wyrmling.
- [Sign off Book 2's structural deviations](issues/07-structure-deviations.md): Book 2 keeps Ashmere's skeleton. The hub is **Wyrmsfoot**, with rest at the **Tithe-Knight's Pavilion**. Six countryside spokes are joined by **Inside the Hill** as the endgame node. The one deviation is a hidden **Pip's Hideout** spoke that unlocks at Wren's Trusting tier. There's no tourney system.
- [Outline Act I](issues/09-act1-beat-outline.md): Act I is ***The Named Child***. Gaunt hands over the hunt, Wren's ambush always recruits her at Wary, and the brass falcon can be mended or returned. The Flashpoint puts the Ashby parents in the stocks (free them / baronial custody / Shrine sanctuary). The boss is the **Greyman of Old Harrow**, followed by the burn-the-fields choice. On **Tithe Day** the Grey Knight emerges and Gaunt kneels to them.
- [Outline Act II](issues/10-act2-beat-outline.md): Act II is ***Two Knights*** and Wyrmsfoot becomes a tourney town. Wren reaches Trusting and **Pip's Hideout** appears. The audit finds the ledgers' **second column**, and Nessa's rhyme beat follows. The ledger choice is public / Thorne / keep. The Flashpoint is a threatened second naming. The **Trial** is the losable boss and Bottleneck; the Grey Knight speaks only formal words until Act IV.
- [Outline Act III](issues/11-act3-beat-outline.md): Act III is ***The Grey Harvest***. The Collection ages Gaunt and **one sleeper walks down from the Hill**, then Gaunt confesses the staged dragon and the choice of Gaunt's fate follows. Wren can become **Sworn** in *What It Costs*. The gilt-hare finds the **flank breach**. The Flashpoint decides where Pip shelters. The boss is the **Smoke-Engine**. At the Bottleneck, Pip walks up to the Grey Knight by her own choice and the party follows her through the breach.
- [Outline Act IV](issues/12-act4-beat-outline.md): Act IV is ***The Living Hoard***. The descent has two skirmishes and **the true Dragon's bones**, where the wyrmling plants a seed for a "seat"-style ending. At the Hoard, Pip stands beside the Grey Knight. The objective fight is to break **three collection-lines**; if Wren is Sworn, Pip steps away and breaks one for free, and a loss means a retry. The Grey Knight then withdraws, and the Reconciliation choice is made at the Hoard's heart.
- [Design the Reconciliation endings](issues/13-reconciliation-endings.md): Every ending wakes the sleepers, and all four are always available. **renew**: *The Honest Tithe* / *The Open Tither*. **break**: *The Waking* / *Hoard-Waker*. **seat**: *The Honest Watch* / *Hill-Warden*, with the wyrmling beside the Surveyor and released after a season. **merge**: *The Shared Reckoning* / *Year-Sharer*, where everyone who ate the bread repays a little. Pip goes home with a different mentor in each.
- [Design the epilogue and Leap](issues/14-epilogue-and-leap.md): The Leap departs from a different place in each ending after a season passes. Wren always crosses (Sworn by choice, or Trusting because Pip sends her). The pet roll-call has ending-specific lines for Book 2's pets. At the fog-line the Tallyman stamps the account uneasily and hands over **Fragment 2 ("one world")**. The Book 3 hook is a placeholder: a new title spoken by an unfamiliar voice.
- [Run Pre-Spec Audit and assemble the Book 2 Bible](issues/08-pre-spec-audit-and-book2-bible.md): All 22 guardrails were kept, and three contradictions about pets were fixed. **Destination reached**: [Book 2 Story Bible](../book2/book2-bible.md).

## Not yet specified

All three items below became tickets on 2026-12-13. The notes stay as background for those tickets:
- [Act I](issues/09-act1-beat-outline.md), [Act II](issues/10-act2-beat-outline.md), [Act III](issues/11-act3-beat-outline.md) and [Act IV](issues/12-act4-beat-outline.md) beat outlines
- [Reconciliation endings](issues/13-reconciliation-endings.md)
- [Epilogue and Leap](issues/14-epilogue-and-leap.md)

- **Act-by-act beat outline**: The four acts' turning points, Flashpoints, Pillar Choices and bosses. This can't be ticketed until the Compact, Witness, Bailiff and structure are known; it will likely graduate into one ticket per act. Placements still to decide include when the player notices the four-year tithe anomaly and where the guaranteed Nessa "someone's always paying behind the paying" rhyme beat falls, the Act I hunt, Wren's ambush and the brass falcon's recruitment, the chaff-devil (Act II) and the gilt-hare (Act III), and when the barons threaten Pip's hideout. The Grey Knight's four beats are also set: emerging on Tithe Day (Act I), the Trial of Two Knights, a losable duel (Act II), the demonstration Collection (Act III), and the objective-based fight to interrupt the Collection inside the Hill (Act IV).
- **Reconciliation endings**: The 3–4 columns echoing renew / break / seat / merge, and how each closes the Compact. Each ending also decides who takes Pip in Wren's handover. Each ending also needs its Reconciliation Mark name. This depends on the Act IV shape.
- **Epilogue + Leap hook into Book 3**: The Witness handover, pet roll-call and a Cover hook for the next world.

## Out of scope

- **Arc-vital return conditions and endgame plotting**: Left to a later endgame map. This map only sets Book 2's own saga contributions.
- **District and storylet lists, encounter roadmaps, combat balance**: Left to per-act and combat maps.
- **Prose authoring and SugarCube implementation**, including save import.
- **Changes to Saga Bible canon or Ashmere Acts I–IV.**
