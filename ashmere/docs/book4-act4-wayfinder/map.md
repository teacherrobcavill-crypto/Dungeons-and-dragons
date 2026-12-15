# Map: Book 4 Act IV (*The Warden's Sounding*) — Handoff Spec

- **Label**: `wayfinder:map`

## Destination

A build-ready **Book 4 Act IV Handoff Spec** at `ashmere/docs/book4/act4-handoff-spec.md`, in the same three parts as Acts I–III:
1. **Engineering milestones**: only what Act IV adds on top of the Acts I–III build.
2. **A narrative blueprint**, with no prose: beat sheet, state flags, the Reconciliation choice, the four endings, the epilogue and the Leap.
3. **An asset and audio checklist** against what Rob has already made in Gemini.

This is Book 4's last act: when it's built, Book 4 is finished.

## Notes

- **Canon**: The [Book 4 Story Bible](../book4/book4-bible.md) is locked, especially §13 Act IV (*The Warden's Sounding*), §14 Reconciliation choices, §15 Epilogue and Leap, §16 Planted for Book 5 and the 32 guardrails (§17). The Act I–III specs are locked too. Don't re-litigate any of them.
- **Acts I–III are built**, so this map starts from real code. Build decisions that carry in:
  - **The engine is one-on-one**, with at most 3 enemies and no mid-fight spawns; waves are staged as banners. A boss phase can end the fight as a win (`yieldsBattle`).
  - **Enemy `rank`** climbs to 2.2 for the unmasked Commodore.
  - **Drag-Tide doesn't slow anyone**: a 10% cut to both sides never changes turn order.
  - **Outside Hard Mode, HP refills after every fight**, so rests and "no free heal" rules only matter in Hard Mode.
  - **Act III's flags Act IV reads**: `longDropDone` (Pell Sworn), `b4A3Pillar1` (`lamplighter` → lanterns pin the Anchor-Wrought), `recruitedCloudRay`, `commodoreFate`, `b4UndercloudClosed`, `deckDuelOutcome`.
  - **The Act III ending** is a placeholder "Act IV" card (`B4A4_TitleCard`) that sends the player back to the hub; Act IV replaces it.
- **Writer**: Prose comes after the spec, so everything here stays prose-free.
- **How players get in**: Straight on from Act III's end card. There's no separate Act IV start.
- **Book 3 is hands-off**: Gemini is writing Book 3; don't edit any Book 3 file.
- **Combat scope**: Build only what Act IV uses: **Cloud-Surge** weather, the **Anchor-Wrought**, the cutter-automata and the tension-locks finale.
- **Encounter budget (bible)**: two approach skirmishes, then the finale. No new recruits. **New character**: Ione (she/her).
- **No Pillar Choices in Act IV**: the Reconciliation choice is the act's one decision; all four endings are always offered.
- **Baseline to keep**: Ashmere's SugarCube 2 and mobile-first iPhone UX, the 4-button combat dock, fail-forward defeats, the Normal/Hard toggle, and the `./serve.sh` / `./deploy.sh` workflow.
- **Deployment**: A static site on GitHub Pages: no accounts, no server, local saves only.
- **Assets**: Rob makes all art and music in Gemini. The asset ticket is a checklist of gaps, not prompts.
- **Standing design rule**: HITL grilling covers only product behaviour, UX and player-visible edge cases. Plumbing goes AFK, flattest option. A plain-English guardrail audit runs before the spec is assembled.

## Tickets

- [Audit what Act IV needs beyond the Acts I–III build](issues/01-engine-delta-audit.md)
- [Design Book 4's Act IV combat slice](issues/02-act4-combat-slice.md): The dive raises the squad to Lv 24 (the cap) with a callout; no new moves. Cloud-Surge: −10% accuracy for everyone, +15% damage for Sky-Beasts and Wind-Born. In the finale it replaces Drag-Tide when the second lock is set, with a banner and the surge backdrop, and holds to the end.
- [Design the three tension-locks finale](issues/03-tension-locks-finale.md): Each lock is a winch-clamp with an HP bar you drive home; the invulnerable Anchor-Wrought swaps in every other round with telegraphed slams and Undertow, and rears back after each lock. The counter reads "Locks set n / 3" with a banner per lock; Pell Sworn opens it at 1 / 3. A loss restarts from scratch. The lantern pin costs the Anchor-Wrought its first turn in, with a banner.
- [Lock Act IV's shape: the dive, Caldra and the hub](issues/04-caldra-structure.md): A short topside stretch (Chainhead, Lodge, Sheet; no side quests) ends at "Dive from Gannet Reach" with a one-tap final warning. The cloud-ray or Pell's current carries the squad down, with no penalty either way. Caldra is one fixed run: arrival → two skirmishes → the Halyards' table (the last rest) → Convergence → the finale → the Warden's Sounding. No return topside; the game ends at the Leap.
- [Lock the Warden's Sounding and Act IV's reactivity](issues/05-reconciliation-and-reactivity.md): Book 3's screen: four one-line options with who pays, final on pick, no confirm. At Convergence, Ione, Linn, Rowe (or Stell, only if the Admiralty is still Hostile on arrival) and Quell each press once, and Nessa and Pell speak for you. Wren and Seren speak at the Halyards' table. Flavour lines for the writ, Spare / Expose, pets, Becalmed isles and Rake.
- [Lock the epilogue, Pell's crossing and the Leap](issues/06-epilogue-and-leap.md): One screen per beat (ending → season → Pell crosses → pets → Tallyman and Fragment 4 → the Leap's *"Bearer."* and *To be continued*, with a stinger → end screen). Each Book 4 pet gets a line; older pets share one. The end screen shows ending and Mark, Pell's crossing, Spare / Expose and Fragment IV, and says the ending is saved on this device for Book V.
- [Design Act IV's encounters and the Anchor-Wrought](issues/07-act4-encounters-and-anchor-wrought.md): `rank` 2.25 → 2.3 → lock 2.4 / Anchor-Wrought 2.5. Skirmish 1 reuses haulers and a crawler in Cloud-Surge; skirmish 2 is a straight fight against new Cutter-Automata in Drag-Tide (no timer). The finale is only the lock (never acts) and the Anchor-Wrought: huge, with the telegraphed *Centuries' Weight*, *Haul Under* and Undertow, and a coil falls still after each lock.
- [Check Act IV's art and music against what exists](issues/08-act4-asset-checklist.md): Act IV already has its arenas (incl. the surge), the Master-Anchor, the Anchor-Wrought, Ione and two plates. Still needed: `units/tension-lock` (top priority), a cutter-automaton, the Halyards' table plate, and 6 tracks (bed-caldra, two cues, an epilogue setpiece, stinger-lock-set, stinger-bearer). Act III's art is all drawn; its wiring is handed to Gemini.
- [Run the pre-spec audit and assemble the handoff spec](issues/09-pre-spec-audit-and-handoff-spec.md): All 20 guardrails were kept. The glossary gained the Act IV terms. [act4-handoff-spec.md](../book4/act4-handoff-spec.md) is assembled. **This closes the Book 4 Act IV wayfinder.**
- [Design Book 4's Act IV combat slice](issues/02-act4-combat-slice.md)
- [Design the three tension-locks finale](issues/03-tension-locks-finale.md)
- [Lock Act IV's shape: the dive, Caldra and the hub](issues/04-caldra-structure.md)
- [Lock the Warden's Sounding and Act IV's reactivity](issues/05-reconciliation-and-reactivity.md)
- [Lock the epilogue, Pell's crossing and the Leap](issues/06-epilogue-and-leap.md)
- [Design Act IV's encounters and the Anchor-Wrought](issues/07-act4-encounters-and-anchor-wrought.md)
- [Check Act IV's art and music against what exists](issues/08-act4-asset-checklist.md)
- [Run the pre-spec audit and assemble the handoff spec](issues/09-pre-spec-audit-and-handoff-spec.md)

## Decisions so far

- [Audit what Act IV needs beyond the Acts I–III build](issues/01-engine-delta-audit.md): Mostly reuse. The tension-locks are Books 2–3's objective finale (3 objectives, an invulnerable guardian, Pell Sworn starts at 1 / 3 via `startObjectivesBroken`); the lantern pin is a second encounter whose guardian passes once. Small extensions: a boss phase triggered by locks set (for the Drag-Tide → Cloud-Surge switch), Cloud-Surge weather and visuals, `recordBook4Completion`, Fragment 4. The endgame is a fixed passage run like Book 3's Act IV.

## Not yet specified

- **Book 5's import**: how Book 5 reads Book 4's completion record is Book 5's business; this map only decides what Book 4 saves.
