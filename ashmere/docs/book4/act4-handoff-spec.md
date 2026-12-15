# Book 4 Act IV (*The Warden's Sounding*) — Handoff Spec

*Source: [Book 4 Act IV wayfinder](../book4-act4-wayfinder/map.md), tickets 01–09. Canon: [Book 4 Story Bible](book4-bible.md), especially §13 Act IV, §14 Reconciliation choices, §15 Epilogue and Leap, §16 Planted for Book 5 and the 32 guardrails in §17. Builds on the [Act I](act1-handoff-spec.md), [Act II](act2-handoff-spec.md) and [Act III](act3-handoff-spec.md) specs **and on the Acts I–III code as built**.*

This is a build-ready spec, prose-free throughout. Finished prose is written from this document. Act IV follows straight on from Act III's end card, which it replaces (`B4A4_TitleCard` currently sends the player back to the hub as a placeholder). There is no separate Act IV start. When Act IV is built, Book 4 is finished.

---

## Part 1: Engineering milestones

*Source: [ticket 01](../book4-act4-wayfinder/issues/01-engine-delta-audit.md) (audit), with [02](../book4-act4-wayfinder/issues/02-act4-combat-slice.md), [03](../book4-act4-wayfinder/issues/03-tension-locks-finale.md), [04](../book4-act4-wayfinder/issues/04-caldra-structure.md), [06](../book4-act4-wayfinder/issues/06-epilogue-and-leap.md) and [07](../book4-act4-wayfinder/issues/07-act4-encounters-and-anchor-wrought.md).*

1. **Weather, `cloud_surge`** (`core.json`): `accuracyMod: -0.1`, `familyDamageBonus: { sky_beast: 0.15, wind_born: 0.15 }`, Squall-Line's shape. Add a visual preset to `EXTRA_WEATHER_VISUALS` in `battlefield/src/stage/weather.ts` (cloud-sea flooding the deck); without it the weather shows as clear sky.
2. **Phase trigger by locks set** (about 10 lines, `engine/battle.ts` + `BossPhaseDef` in `data/types.ts`): an optional `objectivesBrokenAtLeast: number`, checked when `OBJECTIVE_PROGRESS` fires, as an alternative to `hpBelowPct`. A phase can live on the invulnerable guardian. It reuses `banner`, `ensureWeather` and `backdrop`.
3. **Level**: the dive raises the squad to **Lv 24** (`setup.battle.raiseLevelFloor(24, …)`, built for Act III). `levelCap: 24` is already set. **No new moves.**
4. **New units** (`book4.json`):
   - **`book4:tension-lock`**: objective target. A family with no revive or survive passive (not Brass Rigging, Mechanical or Harvest-Born); its 3 abilities are never used, because its script is `PASS` every turn. Art `units/tension-lock` (fallback: `anchor-wrought` at a small `scale` until drawn).
   - **`book4:anchor-wrought`**: `drag_wrought` (Undertow), `isBoss`, `scale: 1.6`. Abilities: ***Centuries' Weight*** (heavy damage plus `rooted`; always TELEGRAPHed), ***Haul Under*** (`stunned` 1 round, per the "pull → stun" convention), and a basic chain-slam.
   - **`book4:cutter-automaton`**: `brass_automaton`; a saw move that applies `marked`. Art `units/cutter-automaton` (fallback `boarding-automaton`).
5. **Encounters** (≤3 enemies each):

   | Id | Arena | Enemies | Weather passed in | `rank` |
   |---|---|---|---|---|
   | `book4:caldra-approach` | `master-anchor` | 2 Drag-Wrought Haulers, 1 Chain-Crawler | `cloud_surge` | 2.25 |
   | `book4:abandoned-cutters` | `master-anchor` | 2 Cutter-Automata, 1 Boarding-Automaton | `drag_tide` | 2.3 |
   | `book4:tension-locks` | `master-anchor` | Tension-Lock (`isObjectiveTarget`), Anchor-Wrought (`invulnerable`) | `drag_tide` | 2.4 / 2.5 |
   | `book4:tension-locks-lanterns` | same | same, with the guardian's script opening on a one-time `PASS` and a lantern banner | `drag_tide` | 2.4 / 2.5 |

   - Add the `master-anchor` arena (`arenas/master-anchor-battle.webp`).
   - Finale: `objectiveCount: 3`, `objectiveLabel: "Locks set"`, `aiProfile: "scripted"`, `isBoss`. Template: `book3:solstice-dais-finale`.
   - **Anchor-Wrought script**: SWAP in on alternate rounds (Book 3's pattern); TELEGRAPH *Centuries' Weight*; *Haul Under* in between.
   - **Phases on the Anchor-Wrought** (via milestone 2): at 1 lock, a "coil falls still" banner; at **2 locks**, the banner *"The cloud-sea floods up over the anchor!"*, `ensureWeather: "cloud_surge"` and `backdrop` → `master-anchor-surge-battle.webp`. Cloud-Surge must hold to the end (re-ensured by the phase, or a long duration).
   - **"Rears back" after each lock**: the guardian's script skips its next action after `OBJECTIVE_PROGRESS` (a one-turn `PASS`; implement on the same trigger).
6. **Pell's free lock**: `<<battleEncounter "book4:tension-locks…" … _broken>>` with `_broken = 1` if Pell is Sworn (6th argument, `startObjectivesBroken`, as Book 2 did for Wren).
7. **Opening log line** (`battlefield/src/bridge/session.ts` ~232): add a `book4:` branch to the lead-in: *"Pell drives the first lock home before you've drawn breath"*. For the lantern encounter, a log line says the lanterns are ready.
8. **Domain** (`01-domain.js`):
   - `master-anchor` district entry (banner art `districts/master-anchor.webp`, `noField`); no map travel.
   - Act IV Chainhead stage branch in `Hub_Chainhead`; a `b4a4_dive` storylet at Gannet Reach (`act: 4`) leading to the warning.
   - `applyB4Act4Opening(v)` (sets `act = 4`).
   - `book4MarkName(ending)`: `renew` → *Chain-Renewer*, `break` → *Sky-Settler*, `seat` → *Anchor-Keeper*, `merge` → *Lift-Sharer*; and an ending-title map (*The Honest Anchorage*, *The Settling*, *The Warden's Watch*, *The Shared Lift*).
   - `recordBook4Completion(v)`: writes `ashmere.book4.completion` = `{ ending, pell: pellTrustTier, commodoreFate }`, copied from `recordBook2Completion`. `readBook4Completion` for Book 5.
   - Item `open-account-fragment-4`.
9. **New state** (in the `flags` bag): `b4A4Opened`, `b4DiveCommitted`, `b4CaldraApproachDone`, `b4CuttersDone`, `b4HalyardTableRested`, `b4LocksSet`, `book4Ending` (`renew` / `break` / `seat` / `merge`), `b4Act4Complete`.
10. **Passages**: `src/03-passages/book4-act4/`, prefix `B4A4_`, with `$inScene = true` throughout after the dive and no `<<mapTrigger>>`. Fight passages use Act III's `snapshotHp` / `restoreHp` for retries.
11. **Music spotting**: add entries to `SPOTTING` in `04-audio-resolver.js` once the tracks exist.

---

## Part 2: Narrative blueprint (no prose)

### Topside opening
*[Ticket 04](../book4-act4-wayfinder/issues/04-caldra-structure.md)*

- Replaces the Act III placeholder with the "Act IV: *The Warden's Sounding*" title card, then a short Chainhead opening (an Act IV stage: route shut, the market packing).
- **Free roam**: hub, map, Lodge rest, the Sheet. No side quests (Act III's descent closed them).
- **The gate**: "Dive from Gannet Reach" → the warning *"This is the last way down. Once you dive, it ends below."* Buttons: **Dive** / **Not yet**. **Dive** sets `b4DiveCommitted`, raises the squad to Lv 24 and shows the callout *"Your companions have grown to Lv 24."*

### Caldra (fixed, one way)
*Tickets [04](../book4-act4-wayfinder/issues/04-caldra-structure.md), [05](../book4-act4-wayfinder/issues/05-reconciliation-and-reactivity.md), [07](../book4-act4-wayfinder/issues/07-act4-encounters-and-anchor-wrought.md)*

1. **The dive** (plate `act4-caldra-dive`): the cloud-ray carries the squad (it's shown home on arrival), or Pell leads a held-breath dive down his current. Neither is better mechanically.
2. **Arrival**: Caldra, a lantern-lit kingdom, alive, in a blue twilight that never ends.
3. **Approach skirmish 1**: Drag-Wrought in Cloud-Surge.
4. **Approach skirmish 2**: the Commodore's abandoned cutter-automata, still sawing at the chain with no one aboard (prose and opening banner; no timer), in Drag-Tide.
5. **The extra place from below**: the Caldran Halyards have always laid a place "for above", and set it for Pell (his payoff at any tier). The **Raising Stone** beside their door: Caldra's record of its willing signature. **Full heal, once** (the last rest). Pet touches, each if recruited: the cloud-ray is home; the storm-kite curls up small in the windless dark; the brass gull's drum plays back the first lantern message. **Wren and Seren** get one line each on the seal-line and Greaves. On `copy_clause`, Nessa's inked lantern-and-salt mark shows here.
6. **Convergence** at the Master-Anchor: the Commodore is absent. Her cutters and the heirs' hauling collide and raise the **Anchor-Wrought**. Present: **Ione** (she/her), **Linn**, **Rowe** (or **Stell** if the Admiralty is still Hostile on arrival) and **Quell**. On `topside_rowe`, Rowe holds up the writ. Convergence names the isles that ended Becalmed. One line for Rake if he hesitated at the cutters (`b4A2Pillar2 === "stop_rake"`).
7. **The tension-locks finale** (below).
8. **Hand-off**: the Anchor-Wrought settles into still chain; the master chain hangs level and silent for the first time. Everyone looks to the Warden.
9. **The Warden's Sounding** (below), then the epilogue.

### The tension-locks finale
*[Ticket 03](../book4-act4-wayfinder/issues/03-tension-locks-finale.md), [ticket 07](../book4-act4-wayfinder/issues/07-act4-encounters-and-anchor-wrought.md)*

- Each **Tension-Lock** is a winch-clamp with an HP bar the squad drives home; at zero, *"Lock set!"*, and the next swings into place. Locks never act.
- **The Anchor-Wrought**: invulnerable; swaps in every other round; telegraphed *Centuries' Weight*; *Haul Under*; Undertow (2-round roots in Drag-Tide); rears back after each lock (a free turn), with a banner as a coil falls still.
- **Progress**: "Locks set n / 3"; a banner per lock naming who's hauling (*"Ione's heirs haul — lock one holds!"*).
- **Weather**: Drag-Tide; at the **second** lock, the banner *"The cloud-sea floods up over the anchor!"*, the surge backdrop and Cloud-Surge to the end.
- **Carry-overs**: **Pell Sworn** → the counter opens at 1 / 3 with a log line. **Writ left with the Lamplighter** → the lanterns pin the Anchor-Wrought the first time it swaps in (banner; it loses that turn).
- **Losing**: a standard retry restarts the fight from scratch, with both carry-overs applied again.

### The Warden's Sounding
*[Ticket 05](../book4-act4-wayfinder/issues/05-reconciliation-and-reactivity.md)*

- **Voices first**, one line each: **Ione** (her people choosing for themselves: *renew*, or *break* if they must); **Linn** (an honest, slow lowering: *seat*); **Rowe** (everyone carrying a share: *merge*) or **Stell** (the Admiralty keeping control: *renew* under its roll); **Quell** objects to all four. **Nessa** and **Pell** speak for the Surveyor, not for a column.
- **The screen** (plate `act4-wardens-sounding`): a line saying the choice is final, then four options with one line each saying what you do and who pays. Picking one commits; there's no confirm step. All four are always offered; earlier choices change only flavour.
- **The four endings** (bible §14):

  | `book4Ending` | Ending | Mark | Pell's lantern goes to |
  |---|---|---|---|
  | `renew` | *The Honest Anchorage* | *Chain-Renewer* | Ione |
  | `break` | *The Settling* | *Sky-Settler* | the Caldran Halyards |
  | `seat` | *The Warden's Watch* | *Anchor-Keeper* | Elder Linn |
  | `merge` | *The Shared Lift* | *Lift-Sharer* | Gannet Reach's families, at the Chainhead |

- **Spare / Expose** gets the bible's one line per ending (§14 table). **`seat`** releases the Lamplighter (their last lantern goes out); in the other endings they stay as keeper of Caldra's lanterns.

### Epilogue and the Leap
*[Ticket 06](../book4-act4-wayfinder/issues/06-epilogue-and-leap.md)*

One screen per beat, each with a single continue link (no choices, no skipping):
1. **The ending scene**, with its Mark.
2. **A season passes** (per ending, bible §15.1).
3. **Pell crosses**: **Sworn** → he climbs the chain one last time and lets go, gliding into the Becalm by choice; **Trusting** → he stands on solid ground for the first time, on the Caldran Halyards' doorstep, and walks into the fog. Then his lantern handover and *"If the Ledger settles, I come back down. Or up. Whichever's home by then."*
4. **The pets**: one line each for recruited Book 4 pets, by ending (the brass gull's last drum message; the storm-kite as the first wind over the new sea in `break` or the dawn wind in `merge`; the cloud-ray diving into daylight in `break` or circling the anchor in `seat`). Then one compact line: the older pets, inked into the Margin, none left behind.
5. **The Tallyman**: the countermark on his hand; *"Closed honestly. Countersigned — under protest."*; **Fragment 4** handed over openly; *"Four honest balances. They've stopped reading my margins, Surveyor. Now they're writing in them."*
6. **The Leap goes wrong**: the fog doesn't clear onto a horizon; the countermark burns grey; a voice addresses the Surveyor by their seal: *"Bearer."* (set apart on its own line, with `stinger-bearer`). Then *To be continued* as a heading. `recordBook4Completion` runs here.
7. **The end screen**:
   - "Book IV Complete", with the ending title and Mark (e.g. *The Settling · Sky-Settler*).
   - Pell: *Sworn — took the sky* or *Trusting — took the ground*.
   - The Commodore: *Spared* or *Exposed*.
   - *Fragment IV recovered.*
   - "Book V is coming next."
   - *"Your ending is saved on this device for Book V. On another device, Book V will ask you instead."*
   - `<<backupNudge>>`, and **Return to the title screen**.

### Carry-over reactivity (flavour only, unless stated)
*[Ticket 05](../book4-act4-wayfinder/issues/05-reconciliation-and-reactivity.md)*

- **Mechanical**: Pell Sworn (free lock); the writ left with the Lamplighter (lantern pin); the Admiralty's standing on arrival (Rowe or Stell).
- **Flavour, one line each**: the writ with Rowe (held up at Convergence); the copied clause (Nessa's inked mark); recruited pets; Becalmed isles named at Convergence; Rake; Spare / Expose in each ending.

### Guardrails (pre-spec audit, 20 kept, no vetoes)
*[Ticket 09](../book4-act4-wayfinder/issues/09-pre-spec-audit-and-handoff-spec.md). The bible's 32 guardrails also apply.*

**Entry and the dive**
1. Act IV starts only from Act III's end card; there's no separate "Begin at Act IV".
2. Topside in Act IV has no side quests: Act III's descent already closed them.
3. The dive needs one extra tap (**Dive** / **Not yet**) after a warning that it's the last way down.
4. Once you dive, there's no way back topside, ever: no hub, map, Lodge or shops for the rest of the book.
5. Caldra runs in a fixed order; you can't skip ahead or revisit a scene.
6. The Halyards' table is the only rest in Caldra.
7. Diving without the cloud-ray costs nothing, but you won't see it come home.

**The finale**
8. The tension-locks fight never ends by knocking out the Anchor-Wrought; you win only by setting all three locks.
9. The Anchor-Wrought can't be harmed at all.
10. Losing the finale restarts it from scratch; locks you'd set don't carry over.
11. Pell sets the first lock for free only if he's Sworn, which depended on *The Long Drop* in Act III.
12. The lantern pin happens only if you left the writ with the Lamplighter in Act III.
13. Cloud-Surge replaces Drag-Tide at the second lock and holds to the end; you can't choose the weather.
14. Act IV's fights give no levels: the squad is already at the cap, Lv 24.

**The ending**
15. The Warden's Sounding is a single choice: picking an ending commits immediately, with no confirm and no going back.
16. All four endings are always offered; nothing you did earlier locks one out.
17. Stell replaces Rowe at Convergence only if the Admiralty is still Hostile when you arrive.
18. The epilogue can't be skipped; it's one continue link per screen.
19. The game ends at the Leap, with only a link back to the title screen.
20. Your ending is saved only in this browser; on another device, Book V will ask you instead.

---

## Part 3: Asset and audio checklist
*[Ticket 08](../book4-act4-wayfinder/issues/08-act4-asset-checklist.md). A checklist only: Rob makes all art and music in Gemini.*

### Already in `assets/art/book4/`
- `districts/master-anchor`; `arenas/master-anchor-battle`, `arenas/master-anchor-surge-battle`; `units/anchor-wrought`; `portraits/ione`; `plates/act4-caldra-dive`, `plates/act4-wardens-sounding`.
- Reused: `drag-wrought-hauler`, `chain-crawler`, `boarding-automaton`; portraits for Linn, Rowe, Stell, Quell and Pell.

### Still needed for Act IV
- [x] `units/tension-lock` (**top priority**)
- [x] `units/cutter-automaton`, **or** keep the Boarding-Automaton stand-in
- [x] `plates/act4-extra-place-below` (the Halyards' table and the Raising Stone)
- [x] Optional: `plates/ending-renew`, `-break`, `-seat`, `-merge`; `plates/epilogue-pell-sky`, `-ground`; `districts/caldra`

**Music** (`assets/audio/book4/`):
- [ ] `beds/bed-caldra`
- [ ] `cues/cue-anchor-wrought`, `cues/cue-wardens-sounding`
- [ ] `setpieces/setpiece-book4-epilogue`
- [ ] `stingers/stinger-lock-set`, `stingers/stinger-bearer`

**No new art**: the Act IV Chainhead, Ione's family, the Lamplighter's lanterns.

### Open from earlier acts
- Act I's music is in (18 tracks). Act II's and Act III's music isn't yet.
- Act III's art is drawn but not wired: see Part 2 of [gemini-handoff-act2-art-wiring.md](gemini-handoff-act2-art-wiring.md).
