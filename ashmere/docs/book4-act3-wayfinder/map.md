# Map: Book 4 Act III (*Seal, Never a Name*) — Handoff Spec

- **Label**: `wayfinder:map`

## Destination

A build-ready **Book 4 Act III Handoff Spec** at `ashmere/docs/book4/act3-handoff-spec.md`, in the same three parts as [Act I's](../book4/act1-handoff-spec.md) and [Act II's](../book4/act2-handoff-spec.md):
1. **Engineering milestones**: only what Act III adds on top of the Acts I–II build.
2. **A narrative blueprint**, with no prose: beat sheet, state flags, storylets, side quests and carry-over reactivity.
3. **An asset and audio checklist** against what Rob has already made in Gemini.

## Notes

- **Canon**: The [Book 4 Story Bible](../book4/book4-bible.md) is locked, especially §9 (arc payload), §13 Act III (*Seal, Never a Name*) and the 32 guardrails (§17). The Act I and Act II specs are locked too. Don't re-litigate any of them.
- **Acts I–II are built**, so this map starts from real code, not just specs. Build decisions that carry in:
  - **Enemy `rank` was raised** above the specs' numbers to sit above Book 3: Act I 1.65 → 1.9, Deck Duel 2.0.
  - **The engine is one-on-one**, with at most 3 enemies and no mid-fight spawns. Act I's *Merrow Lark* reveal and the Deck Duel's boarding wave were staged as banners.
  - **Tile moves became status effects** (pull → stun, flank → marked, shove → dispel).
  - **The Act II ending** is a placeholder "Act III: Seal, Never a Name" card that sends the player back to the hub; Act III replaces it.
- **Writer**: Prose comes after the spec, so everything here stays prose-free.
- **How players get in**: Straight on from Act II's end card. There's no separate Act III start.
- **Book 3 is hands-off**: Gemini is writing Book 3; don't edit any Book 3 file.
- **Combat scope**: Build **only what Act III uses**: its level band and moves; the **Sky-Beast** family (the cloud-ray); **Drag-Tide** weather; the unmasked Commodore. Cloud-Surge and the Anchor-Wrought wait for Act IV.
- **Encounter and recruit budget**: **About 4 encounters** (one fewer with the storm-kite), ending with the unmasked Commodore. **Recruits**: the cloud-ray (missable). **Pell** can reach Sworn through *The Long Drop*. **New character**: the Lamplighter (they/them).
- **Structure deviation (bible §11)**: the descent is a fixed, one-way sequence. After a single warning the hub closes until the Bottleneck, so there's a stretch of play with no hub, rest or shop.
- **Baseline to keep**: Ashmere's SugarCube 2 and mobile-first iPhone UX, the 4-button combat dock, fail-forward defeats, the Normal/Hard toggle, and the `./serve.sh` / `./deploy.sh` workflow.
- **Deployment**: A static site on GitHub Pages: no accounts, no server, local saves only.
- **Assets**: Rob makes all art and music in Gemini. The asset ticket is a checklist of gaps, not prompts.
- **Standing design rule**: HITL grilling covers only product behaviour, UX and player-visible edge cases. Plumbing goes AFK, flattest option. A plain-English guardrail audit runs before the spec is assembled.

## Tickets

- [Audit what Act III needs beyond the Acts I–II build](issues/01-engine-delta-audit.md)
- [Design Book 4's Act III combat slice](issues/02-act3-combat-slice.md)
- [Design the cloud-ray's combat kit](issues/03-cloud-ray-kit.md): A "carry, then dive" Sky-Beast protector: Fin Slap, Under-Wing (half damage for 2 rounds), Cloud-Wake (−15% enemy accuracy), Sounding Dive (lands next round, can't be dodged), and the Lv 22 signature Carry Them Home (squad heals 25% and clears Foreclosed, once per battle). Joins at party level with its full kit; freeing it is free and can't fail; the Becalm only switches off Thermal-Pack.
- [Lock the descent: warning, hub closure and the scenes inside it](issues/04-descent-structure.md): A short topside free roam (side quests still open) ends at a "Go down" storylet; the locked warning lists any unfinished side quests by name, with Go down / Not yet. Inside, one way: upper-chain fight (skipped with the storm-kite, with a callout) → cloud-ray nets → *The Long Drop* (stay = Pell Sworn; offered once, can't fail) → the Lamplighter's lamp-house (the descent's one full heal) → writ and unmasking → the cutters Flashpoint → the boss → Bottleneck, back up. Losing a fight retries at the HP you went in with.
- [Lock the unmasking, the Act III Pillar Choices and carry-over reactivity](issues/05-unmasking-and-reactivity.md): The scene's content is bible-locked; newcomers get one Nessa gloss each on the Grey Knight and the Uninvited Auditor, and Pell gets one line reading her seam (Wren and Seren wait for Act IV). Writ: topside for Rowe (Admiralty +1; the way back from Hostile) / leave with the Lamplighter (Act IV lantern pin) / copy the clause (Key Item; Book 5 plant). Cutters: signalling Rowe or the heirs is clean if Act II set it up, otherwise the Chainhead or Gantries drops a tier; riding it out drops the Ballast Exchange; each outcome says which case applied. Other Act I–II payoffs are one flavour line each.
- [Design Act III's encounters and the unmasked Commodore](issues/06-act3-encounters-and-unmasked-commodore.md): Four fights (three with the storm-kite): the upper chain (Becalm), the salvage nets (introduces Drag-Tide), the cutters Flashpoint (Squall-Line) and the unmasked Commodore (Drag-Tide); `rank` 2.0 → 2.2 at Lv 22–23, and the Act III opening raises everyone to Lv 22. The boss adds telegraphed seal-strikes, drops the act at half HP, and cuts her own line at a quarter HP (a win; standard retry). Spare / Expose follows; Expose goes topside by the brass gull or by hand at the Bottleneck, and only sets a Book 5 flag.
- [Check Act III's art and music against what exists](issues/07-act3-asset-checklist.md): Act II's art is now complete (its last wiring is handed to Gemini). Act III already has its arena, the cloud-ray, the unmasked Commodore, the Lamplighter's portrait and the writ plate. Still needed: `ballast-exchange-becalmed` (top priority), a net-automaton and cutter-crew (or reuses), a lamp-house plate, a few optional pieces, and 7 music tracks after Acts I–II's 18.
- [Run the pre-spec audit and assemble the handoff spec](issues/08-pre-spec-audit-and-handoff-spec.md): All 22 guardrails were kept. The glossary gained the Act III terms. [act3-handoff-spec.md](../book4/act3-handoff-spec.md) is assembled. **This closes the Book 4 Act III wayfinder.**
- [Design the cloud-ray's combat kit](issues/03-cloud-ray-kit.md)
- [Lock the descent: warning, hub closure and the scenes inside it](issues/04-descent-structure.md)
- [Lock the unmasking, the Act III Pillar Choices and carry-over reactivity](issues/05-unmasking-and-reactivity.md)
- [Design Act III's encounters and the unmasked Commodore](issues/06-act3-encounters-and-unmasked-commodore.md)
- [Check Act III's art and music against what exists](issues/07-act3-asset-checklist.md)
- [Run the pre-spec audit and assemble the handoff spec](issues/08-pre-spec-audit-and-handoff-spec.md)

## Decisions so far

<!-- One line per resolved ticket: [Ticket Title](issues/NN-slug.md): one-line gist -->

- [Audit what Act III needs beyond the Acts I–II build](issues/01-engine-delta-audit.md): Almost everything is reuse. `$inScene` already closes the map for the descent; the Act II `yieldsBattle` phase gives "beaten, never killed"; Spare / Expose, the storm-kite shortcut and the side-quest cut-off are flag reads; Drag-Tide and Sky-Beast follow the existing weather and family patterns. Two small helpers: an Act III Bottleneck tier-drop and a third Chainhead hub stage. The one real limit is 3 enemies with no mid-fight spawns, so the boss keeps banner staging. Inherited gaps: there's no Book 4 music (missing weather visuals since fixed), and four enemies use stand-in art.
- [Design Book 4's Act III combat slice](issues/02-act3-combat-slice.md): Act III runs Lv 22 → 23 (24 is the finale). Every roster member learns a new move at Lv 22, announced by one callout at the Act III opening, with loadouts left alone. Drag-Tide: −10% speed for all, +20% Drag-Wrought damage, roots last 2 rounds. Sky-Beast is its own family (strong vs Wind-Born, weak vs Brass Rigging; *Thermal-Pack*: +20% damage in any weather but the Becalm). The Commodore's grey-lead seal-strikes stamp **Foreclosed** (no healing for 2 rounds); the Surveyor is immune, and *Seal-Ward* covers the squad.

## Not yet specified

- **For the Act IV map**: what the writ choice, Pell's tier, the cloud-ray and the Spare / Expose choice hand to the Master-Anchor finale.
