# Book 4 Act II (*Two Seals*) — Handoff Spec

*Source: [Book 4 Act II wayfinder](../book4-act2-wayfinder/map.md), tickets 01–08. Canon: [Book 4 Story Bible](book4-bible.md), especially §13 Act II and the 32 guardrails in §17. Builds on the [Act I spec](act1-handoff-spec.md). Not re-litigated here.*

This is a build-ready spec, prose-free throughout. Finished prose is written from this document. Act II follows straight on from Act I's "Act II: Two Seals" title card; there is no separate Act II start.

---

## Part 1: Engineering milestones

*Source: [ticket 01](../book4-act2-wayfinder/issues/01-engine-delta-audit.md) (audit), with [02](../book4-act2-wayfinder/issues/02-act2-combat-slice.md), [03](../book4-act2-wayfinder/issues/03-storm-kite-kit.md), [05](../book4-act2-wayfinder/issues/05-act2-pacing-and-reactivity.md) and [06](../book4-act2-wayfinder/issues/06-act2-encounters-and-deck-duel.md). Everything assumes Act I's Part 1 has landed.*

1. **New family, `wind_born`** (code; the same attacker-only recipe as Act I's `drag_wrought`):
   - Append to `CANONICAL_FAMILY_IDS` / `CANONICAL_FAMILY_NAMES` (`battlefield/src/data/types.ts`) and the validator's family set (`battlefield/scripts/validate-data.mjs`).
   - `FAMILY_MATRIX`: `wind_born: { strongAgainst: "humanoid", weakAgainst: "dragonkin" }`; the 10-node cycle is untouched.
   - `FAMILY_COLORS`, `FAMILY_PASSIVE_BRIEF`, a `familyDisplayNames` entry ("Wind-Born") in `book4.json`.
   - **Passive, *Gust-Shell*** (new `PassiveId`; damage code in `engine/damage.ts`): halves the first hit the unit takes each round. It is **suppressed in Becalm weather**, except on a unit currently shielded by *Chain-Song*. It can be stripped for 2 turns by *Grounding Shot*.
   - Rebuild the bundle.
2. **Weather, `squall_line`** (`core.json`, after `wind_born` exists so the validator accepts the key): copy Summer Thunder's shape. `accuracyMod: -0.1`, `familyDamageBonus: { brass_automaton: 0.15, wind_born: 0.15 }`. Add a stormy alias in `EXTRA_WEATHER_VISUALS` (e.g. `cleansing_rain` or `arcane_winds`), or it will render as clear.
3. **Level band**: Act II reaches **Lv 21**, with stat growth only. Mastery Rank stays at VIII.
4. **New abilities** (`core.json`, appended to each unit's `abilityPool` in `book4.json`):
   - Wren (`book2:wren-ashby`) ***Grounding Shot*** at `unlockLevel: 19`.
   - Seren (`book3:seren-frostbell`) ***Hush the Squall*** at `unlockLevel: 19`, once per battle.
   - Storm-kite: 5-move pool at 1 / 2 / 3 / 5 / 19 (Part 2).
   - Identities in Part 2; numbers deferred to balance.
5. **New units**:
   - **`book4:storm-kite`** (`wind_born`, Gust-Shell). It joins at party level with its full kit.
   - **Enemies**: Squall-Spirit (`wind_born`); Vault-Automaton and Boarding-Automaton (`brass_automaton`); Chain-Wright Hardliner (`humanoid`). Ballast-Guard and Deck-Gunner are reused from Act I.
   - **The Commodore Maren Crane** boss (`humanoid`).
   - `rank` climbs **1.3 → 1.35 → 1.4 → 1.5** across the four fights.
6. **`noRetry` encounter flag** (about 5 lines in 4 files):
   - Add `noRetry?: boolean` to `EncounterDef` and copy it into battle state.
   - Hide Retry when `bearingDuel || noRetry` (`hud/BattleHud.ts` ~1428), and show a neutral defeat line instead of Book 2's "The Trial is decided" text.
   - Set it on the Deck Duel only. Don't use `bearingDuel`: it would skin every enemy as a Bearing duel.
7. **The Deck Duel encounter**: the Commodore plus two Boarding-Automata and Deck-Gunners, `startWeather: "squall_line"`, and `scripted` AI.
   - **Phase at 50% HP**: a TELEGRAPH beat, then a second Boarding-Automaton wave.
   - **At ~25% HP**: the fight ends as a win (a yield). Use the boss-phase/script hook to end the battle, rather than a KO.
   - Template: Book 3's `book3:trial-of-hospitality` (`book3.json:936-990`).
8. **Hub and spokes** (copy the Book 2 and 3 patterns in `01-domain.js` and the hub passage):
   - An `$act >= 2` branch in `Hub_Chainhead` for the occupation stage, a later branch for the seizure stage (after the Flashpoint flag), and the Becalmed override (if `chainStatus.chainhead === "becalmed"`).
   - An optional `applyB4Act2Opening` helper sets Act II's starting Chain Status.
   - **Admiralty Yards**: open from Act II. Its first visit routes to the summons and *Squall at the Yards*.
   - **Salvage Fleet**: open. The boarding storylet is gated on the Pillar Choice 2 flag.
   - **Undercloud**: `barred` until the post-Duel flag.
   - **Signal-Loft**: `hiddenUntilFlag: "signalLoftOpen"`, with an entry in `DISTRICT_ORDER_BOOK4` and the `book4` block in `02-region-map.js`.
9. **Storylets** (`STORYLETS` in `01-domain.js`):
   - **Act-scoped**: the storm-kite (Admiralty Yards; `stormKiteOutcome` / `recruitedStormKite`; it disappears when the act moves on); the three Commodore hub chats; *Signed in the Log* (only if Act I's Pillar Choice 1 was the hand re-tension).
   - **Not act-scoped**: Act I's and Act II's side quests. Their `isAvailable` stays true until the Act III descent warning flag is set.
10. **Becalm weathering** (copy Book 2's Ashen-district exposure and its `weathered` flag): when a fight starts in a district whose `chainStatus` is `becalmed` and `skylight === 0`, show the warning banner and start the party at −10% HP. It never blocks entry, and Skylight isn't consumed. Skylight is sold at the Ballast Exchange (shop entry).
11. **New state** (plain entries in the existing `flags` bag unless noted):
    - Core Leads: `extraPlaceDone`, `auditDone`, `wardenRollsDone`; plus `signalLoftOpen`, `heirsSpoke`.
    - Choices and outcomes: Pillar Choice 1 and Pillar Choice 2 picks, `flashpointFired`, `deckDuelOutcome` (`won` / `lost`), storm-kite flags, the three hub-chat flags.
    - Side quests: `pressedHandsDone`, `fathersShiftDone`, `signedInTheLog`.
    - Act III hook: `descentWarned` (set by Act III; closes side quests).
    - Pell's trust reaches Trusting in *The Extra Place*.
12. **Deck Duel loss** (Lost passage, Book 3 style, inline):
    - Set `$flags.deckDuelOutcome = "lost"`.
    - `adjustFaction(v, "admiralty", -2)`, which shows as Hostile.
    - Set `chainStatus["ballast-exchange"]` to `becalmed`.
    - Act III reads the flag to lock the Admiralty Yards ("Marines bar the gate").
13. **Passages**: `src/03-passages/book4-act2/`, prefix `B4A2_`.
14. **Sprites**: `prep-sprites.mjs --book book4 --size 1024` once the Part 3 standees exist.

---

## Part 2: Narrative blueprint (no prose)

### Hub and map
*[Ticket 04](../book4-act2-wayfinder/issues/04-act2-locations-and-side-quests.md)*

- **The Chainhead**:
  - **Occupation** (from the Act start until Rake's war): the salvage fleet moored around the ring, Admiralty marines on the docks, and dockhands talking quietly because the Commodore's people are listening.
  - **Seizure** (after the Flashpoint): Quell's ships stripping ballast, the Chain-Wright crews split, and rumours of cut drag-lines.
  - **Becalmed override**: if Caldra's truth is announced at Pillar Choice 1, the Becalmed hub text and `chainhead-becalmed` banner replace either stage.
- **Spokes**:
  - **Gannet Reach, the Ballast Exchange and the Gantries**: open, in whatever Chain Status Act I left them.
  - **The Admiralty Yards**: open. The first visit plays the summons (Rowe and Stell receive the Warden), then *Squall at the Yards*.
  - **The Salvage Fleet**: open, with the *Long Reckoning*'s moorings and crews. Boarding is the Deck Duel and appears after Pillar Choice 2.
  - **The Undercloud**: "Way barred." It opens after the Duel.
  - **The Signal-Loft**: hidden until *The Extra Place*, then revealed the way Book 2 revealed Pip's Hideout.
- **The Commodore's hub chats** ("The Commodore is at the rail"): three optional storylets. They are dialogue only, and declining costs nothing.
  1. After the occupation begins: all charm, with the co-seal raised lightly.
  2. After the audit: "sentiment about dead rock".
  3. After Pillar Choice 2: frank about wanting the seal, and an invitation aboard the *Long Reckoning*.
  - Each plants **one unnamed tell** for the Act III unmasking that only reads clearly in hindsight: for example, grey-lead sealing wax, a Grey Knight turn of phrase, or knowing something about Thornwinter she shouldn't.

### Beat sheet
*[Ticket 05](../book4-act2-wayfinder/issues/05-act2-pacing-and-reactivity.md)*

1. **Opening** (scripted): the fleet occupies the Chainhead, and the Commodore greets the Warden warmly in public and presses for the co-seal in front of the crowd. Her required first pressure scene. Then free roam.
2. **Three Core Leads**, any order:
   - ***The Extra Place*** (Gannet Reach, the Halyards' old perch; un-failable): Pell reaches Trusting, and the Signal-Loft appears.
   - **The audit** (the Ballast Exchange ledgers, then Linn's admission at the Gantries): proves Caldra is alive, that Skylight is its daylight, and that the guilds have over-drawn. Includes encounter 2.
     - **Dependency**: the audit needs the kept *Merrow Lark* manifest **or** the Signal-Loft's lamp-logs. Players who returned or cracked the cargo do *The Extra Place* first.
   - **The Warden-rolls** (the Warden's Lodge): seals, never names. **Seren's step-out.**
3. **Nessa's rhyme beat**: the first Lodge rest after the audit.
4. **The heirs speak** (Signal-Loft; opens after *The Extra Place* and the audit): *"We never signed."* **Wren's step-out**, then straight into **Pillar Choice 1, Caldra's truth**:
   - **Announce it on the Chainhead**: panic, and the Chainhead becomes Becalmed. The Commodore's "dead rock" case weakens.
   - **Tell Rowe privately**: Rowe becomes an Act III ally.
   - **Keep it with the Chain-Wrights**: Linn's trust, and the Commodore's story keeps working.
5. **The Flashpoint, Rake's war** (the Gantries; available once all three Core Leads and Pillar Choice 1 are done; the player triggers it): encounter 3, then **Pillar Choice 2**:
   - **Stop Rake yourself**: the Chain-Wrights split, and the Gantries stay Listing.
   - **Let the Admiralty arrest him**: Admiralty gain, Chain-Wright hit.
   - **Send a warning lantern down**: the Gantries become Becalmed, and the heirs remember it in Act III.
   - The hub switches to the seizure stage.
6. **The boarding gate**: boarding the *Long Reckoning* and the third hub chat appear. Free roam continues until the player boards, after the confirmation (*Board her* / *Not yet*).
7. **Boss and Bottleneck, the Deck Duel** (encounter 4):
   - **Win**: she yields with a smile, the co-seal demand is shelved, and Rowe keeps the Admiralty.
   - **Loss**: the Cover never breaks. The loss text names the cost: the Admiralty turns Hostile (the Yards lock in Act III), and the Ballast Exchange drops to Becalmed.
   - **Either way**: the drag-tides spike, a lantern answers from far below (the Lamplighter), and the Undercloud opens. The Commodore clips onto a salvage line to follow.
8. **Title card**: *"Act III: Seal, Never a Name."*

- **Chain Status at the Act turn**: Chainhead Listing (Becalmed if announced); Admiralty Yards Singing; Ballast Exchange Listing (Becalmed on a Duel loss); Gantries Listing (Becalmed if the lantern was sent); the Undercloud open.
- **Step-out rule** (bible §8): a benched Wren or Seren steps out of the Margin; if they're in the active squad, they deliver the same beat from the Surveyor's side. Newcomers get one intro line each at their step-out.

### Encounters
*[Ticket 06](../book4-act2-wayfinder/issues/06-act2-encounters-and-deck-duel.md)*

| # | Encounter | Where / weather | Enemies | `rank` | On loss |
|---|---|---|---|---|---|
| 1 | ***Squall at the Yards*** | Admiralty Yards / Squall-Line | Squall-Spirits (Wind-Born) tearing at the rigging; the Warden helps Rowe's crews | 1.3 | Retry |
| 2 | ***The Lower Vaults*** | Ballast Exchange / Sky-Clear | Vault-Automata (Brass Rigging), Ballast-Guards | 1.35 | Retry |
| 3 | ***Rake's Cutters*** (Flashpoint) | Gantries / Sky-Clear | Chain-Wright Hardliners (chain-axes), Squall-Spirits loosed at the cut drag-lines | 1.4 | Retry |
| 4 | **The Deck Duel** (boss) | *Long Reckoning* / Squall-Line | The Commodore, Boarding-Automata, Deck-Gunners | 1.5 | **No Retry; fails forward** |

- **After encounter 1**: the squall dies and the Becalm settles over the Yards, leaving the storm-kite dying in the rigging. Its storylet follows.
- **Encounter 3**: Pillar Choice 2 comes after the fight. "Stop Rake yourself" is a story choice, not a second fight.
- **The Deck Duel**:
  - **Phase 1**: the Commodore in Admiralty duelling rig (rapier, pistol, boarding-line), two Boarding-Automata and Deck-Gunners.
  - **The break**: at half HP she draws her Admiralty letters, and a second wave of Boarding-Automata swings over from a cutter.
  - **She never falls**: at about a quarter HP she yields with a smile, which counts as a win.
  - **Guardrail**: no grey-lead or Bailiff powers in Act II. She fights like an excellent naval officer and nothing stranger.
  - *Hush the Squall* answers the weather, but it isn't required.

### Combat additions
*Tickets [02](../book4-act2-wayfinder/issues/02-act2-combat-slice.md) and [03](../book4-act2-wayfinder/issues/03-storm-kite-kit.md)*

- **Wind-Born**: *Gust-Shell* halves the first hit each round. Wind-Born are strong against Mortal / Wind-Kin (the whole human cast) and weak against dragons (the wyrmling).
- **Squall-Line**: −10% accuracy for everyone, and +15% damage for Brass Rigging and Wind-Born.
- **Wren, *Grounding Shot*** (Lv 19): an arrow trailing a line pins a target for a turn. Against Wind-Born it also strips Gust-Shell for 2 turns.
- **Seren, *Hush the Squall*** (Lv 19, once per battle): for 2 turns the party ignores weather penalties, and enemies lose their weather bonuses.

**Storm-kite: Wind-Born skirmisher, "harry and scatter"**:
1. **Gust Cut** (Lv 1): two quick light hits, enough to break a Gust-Shell on their own.
2. **Tailwind** (Lv 2): one ally acts sooner next round.
3. **Crosswind** (Lv 3): shoves an enemy back a tile. Combos with Pell's *Cut the Rigging*.
4. **Call the Squall** (Lv 5): sets the weather to Squall-Line. It cuts both ways, because enemy Brass Rigging get stronger too.
5. **Ride the Chain-Song** (Lv 19, signature; once per battle): every ally gets a Gust-Shell for one round.

- **In the Becalm**: the kite's Gust-Shell fails unless the songbird's *Chain-Song* shields it.
- **Recruiting it**: sheltering it is free, and letting it go is the miss. Its one Act II line: it tugs toward the Undercloud once it opens.
- **Handoff to the Act III map**: with the kite, the descent skips its first stretch, so there's one fewer fight. Without it, the long way down adds that fight.

### Side quests and storylets
*Tickets [04](../book4-act2-wayfinder/issues/04-act2-locations-and-side-quests.md) and [05](../book4-act2-wayfinder/issues/05-act2-pacing-and-reactivity.md)*

- **The Admiralty Yards: *Pressed Hands***. Stell is press-ganging Gannet Reach refugees; a boy has been signed up on his dead father's debt. The Surveyor gets him released by argument, bluff or Warden's rank. Reward: **+1 Guile** and the **Admiralty Pass-Token** (bonus to bluffing and dealing with officials).
- **The Gantries: *Father's Shift***. An apprentice has inherited his father's shift on the worst stretch of chain and freezes on his first solo climb. Reward: **+1 Grit** and **Wright's Chalk** (bonus to climbing and holding footing).
- **The Gantries: *Signed in the Log*** (only if Act I's choice was the hand re-tension): the crews ask the Warden to sign their work into the tension-log. Reward: **+1 Chain-Wright standing**.
- Act I's *Last One Off* and *Short Weight* stay where they were. All side quests stay open until the **Act III descent warning**, which tells the player that unfinished errands will be lost.
- **If Gannet Reach was evacuated**: the widow refused to go and is still on her porch, now in the Becalm. Becalm weathering applies there.

### Carry-over reactivity (flavour only, unless stated)
*[Ticket 05](../book4-act2-wayfinder/issues/05-act2-pacing-and-reactivity.md)*

- **Act I, Pillar Choice 1**:
  - Forced the guild holds: Quell is cold, and the audit needs one extra persuasion step. Fairweather vouches if *Short Weight* is done. *(Mechanical.)*
  - Evacuated: Gannet Reach is Becalmed.
  - Re-tensioned by hand: *Signed in the Log*.
- **Act I, Pillar Choice 2**:
  - Kept the manifest: no gate on the audit. *(Mechanical.)*
  - Returned it: Quell is slightly warmer.
  - Cracked it: the Chainhead stays Singing through Act II.
- **Brass gull taken**: its logbook drum plays back an old upward message when the heirs speak (one added line).
- **Ledger page**:
  - Wren's and Seren's Trust tiers decide their step-out lines.
  - The Book II Mark gets an aside in *Pressed Hands*.
  - The Book III Mark gets one more wind-kin read at the Signal-Loft.
  - The Book I ending shades the tone of Nessa's rhyme beat.

### Guardrails (pre-spec audit, 22 kept, no vetoes)
*[Ticket 08](../book4-act2-wayfinder/issues/08-pre-spec-audit-and-handoff-spec.md). Act I's 17 and the bible's 32 also apply.*

**Flow and gates**
1. Act II opens with a scripted scene, the Commodore's public pressure, before free roam.
2. The first visit to the Admiralty Yards always plays the summons and *Squall at the Yards* before exploring.
3. Without the kept *Merrow Lark* manifest, the audit waits until *The Extra Place* is done.
4. "The heirs speak" opens only after *The Extra Place* and the audit; Pillar Choice 1 follows straight away.
5. The Flashpoint unlocks only after all three Core Leads and Pillar Choice 1.
6. Boarding the *Long Reckoning* appears only after Pillar Choice 2.
7. The Signal-Loft stays hidden until *The Extra Place*; the Undercloud shows "Way barred" all through Act II.
8. The storm-kite offer disappears when Act II ends.
9. Act I's and Act II's side quests close at the Act III descent warning, which says so first.

**The Deck Duel**
10. It can't be retried; a loss sticks.
11. A loss makes the Admiralty Hostile (the Yards lock in Act III) and drops the Ballast Exchange to Becalmed; the loss text names both.
12. Boarding asks for one confirmation: *Board her* / *Not yet*.
13. The other three Act II fights are retry on loss.

**Combat rules**
14. Lv 21 gives stats only; only Wren, Seren and the storm-kite get new moves in Act II.
15. Wind-Born are strong against the Surveyor, Nessa, Pell, Wren and Seren.
16. Gust-Shell halves the first hit a Wind-Born takes each round.
17. Squall-Line cuts everyone's accuracy by 10% and boosts enemy Brass Rigging.
18. The storm-kite's Gust-Shell fails in the Becalm unless the songbird covers it.
19. *Call the Squall* boosts enemy Brass Rigging as well as the kite.
20. *Hush the Squall* and *Ride the Chain-Song* are once per battle.
21. Becalm weathering: fights in a Becalmed district start at −10% HP with no Skylight carried.

**Costs**
22. Forcing the guild holds open in Act I adds one persuasion step to the audit; Fairweather can vouch if *Short Weight* is done.

---

## Part 3: Asset and audio checklist

*[Ticket 07](../book4-act2-wayfinder/issues/07-act2-asset-checklist.md). Rob makes Book 4's art and music in Gemini from his [style bible](../../art-prompts/book4/01-style-bible.md); no prompts here. Checked 2026-12-15; tick items off against the folders.*

### Already in `assets/art/book4/`
- **Districts**: all of them, including the `chainhead` and `gannet-reach` Listing and Becalmed variants, and `signal-loft`.
- **Portraits**: Crane, Rowe, Stell, Fairweather, Quell, Linn, Rake, Pell, Ione. Wren's and Seren's are in their own Book folders.
- **Units**: `storm-kite` (3 poses), `commodore-maren-crane`, and `ballast-guard` and `deck-gunner` (reused from Act I).
- **Arenas**: `long-reckoning-battle`.
- **Plates**: `act2-deck-duel`.

### Still needed for Act II
- [ ] `units/squall-spirit`, `units/chain-wright-hardliner`, `units/boarding-automaton`
- [ ] `units/vault-automaton`, **or** reuse `cargo-automaton`
- [ ] `arenas/admiralty-yards-battle`, `arenas/ballast-exchange-vaults-battle`, `arenas/chain-wright-gantries-battle`
- [ ] `districts/chain-wright-gantries-becalmed`; optional `districts/admiralty-yards-becalmed`
- [ ] Optional plates: `plates/act2-extra-place`, `plates/act2-lantern-answers`

**Music** (none exists yet; `assets/audio/book4/`). Act I's 11 tracks come first. Act II adds:
- [ ] `beds/bed-admiralty-yards`, `beds/bed-salvage-fleet`, `beds/bed-signal-loft`
- [ ] `cues/cue-the-heirs` (Caldra's theme), `cues/cue-deck-duel` (could build on `cue-commodore-crane`)
- [ ] `stingers/stinger-rakes-war`, `stingers/stinger-lantern-answers`
- The Chainhead's occupation and seizure stages are mood shifts on `bed-chainhead`.

**No new art**: the press-ganged boy, the apprentice, and the crews in *Signed in the Log*.

### Deferred, out of scope for Act II
Sky-Beast, Cloud-Surge and Drag-Tide; the cloud-ray; the party-wide Lv 22–23 moves; the Act III descent (including the storm-kite's shortcut); every Act III–IV arena, plate and cue.
