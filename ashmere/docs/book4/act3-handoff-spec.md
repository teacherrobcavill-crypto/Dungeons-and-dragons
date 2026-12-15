# Book 4 Act III (*Seal, Never a Name*) — Handoff Spec

*Source: [Book 4 Act III wayfinder](../book4-act3-wayfinder/map.md), tickets 01–08. Canon: [Book 4 Story Bible](book4-bible.md), especially §9 (arc payload), §13 Act III and the 32 guardrails in §17. Builds on the [Act I](act1-handoff-spec.md) and [Act II](act2-handoff-spec.md) specs **and on the Acts I–II code as built**.*

This is a build-ready spec, prose-free throughout. Finished prose is written from this document. Act III follows straight on from Act II's end card, which it replaces (`B4A3_TitleCard` currently sends the player back to the hub as a placeholder). There is no separate Act III start.

---

## Part 1: Engineering milestones

*Source: [ticket 01](../book4-act3-wayfinder/issues/01-engine-delta-audit.md) (audit), with [02](../book4-act3-wayfinder/issues/02-act3-combat-slice.md), [03](../book4-act3-wayfinder/issues/03-cloud-ray-kit.md), [04](../book4-act3-wayfinder/issues/04-descent-structure.md), [05](../book4-act3-wayfinder/issues/05-unmasking-and-reactivity.md) and [06](../book4-act3-wayfinder/issues/06-act3-encounters-and-unmasked-commodore.md).*

1. **New family, `sky_beast`** (the same recipe used for `drag_wrought` and `wind_born`):
   - Append to `CANONICAL_FAMILY_IDS` / `CANONICAL_FAMILY_NAMES` (`battlefield/src/data/types.ts`, "Sky-Beast") and `CANONICAL_FAMILIES` in `battlefield/scripts/validate-data.mjs`.
   - `FAMILY_MATRIX` (`engine/families.ts`): `sky_beast: { strongAgainst: "wind_born", weakAgainst: "brass_automaton" }`. Add a colour, a passive label and a HUD brief (`hud/formatters.ts`).
   - **Passive, *Thermal-Pack*** (new `PassiveId`): +20% damage dealt while `state.weather` is set and is not `becalm`.
   - `familyDisplayNames` in `book4.json`: "Sky-Beast".
2. **Weather, `drag_tide`** (`core.json`; its visual preset already exists in `stage/weather.ts`):
   - `familyDamageBonus: { drag_wrought: 0.2 }` and a speed modifier of ×0.9 for every unit. If weathers can't modify speed yet, add an optional `speedMult` to `WeatherDef` and apply it where `getEffectiveSpeed` reads statuses.
   - **Undertow** roots for **2 rounds** instead of 1 while `state.weather.id === "drag_tide"` (`applyAttackDamage` in `engine/battle.ts`).
3. **New status, `foreclosed`** (`core.json` plus one engine flag):
   - Add `blocksHealing?: boolean` to `StatusDef`; `applyHeal` and heal-over-time skip a unit holding a `blocksHealing` status.
   - `foreclosed`: debuff, `blocksHealing: true`, 2 rounds.
   - **Surveyor immunity**: `tryApplyStatus` refuses `foreclosed` on `ashmere:surveyor` (reason `"seal_bearer"`, a new `STATUS_IMMUNE` reason) and on any unit holding the `seal_warded` status.
4. **Level band**: Act III runs **Lv 22 → 23**; Lv 24 stays for Act IV. The Act III opening raises every compendium unit below Lv 22 to 22 (a small bridge helper, e.g. `raiseCompendiumFloor(campaign, 22, pack)`). Mastery Rank stays at VIII.
5. **New abilities at `unlockLevel: 22`** (`core.json`; appended to each unit's `abilityPool` in `book4.json`). Numbers are deferred to balance:
   - Surveyor ***Seal-Ward***: priority, once per battle (`cooldown: 99`), `seal_warded` on all allies for 2 rounds.
   - Nessa ***Ballast Broth***: `cleanse` 1 (Rooted counts) plus heal 15%.
   - Wyrmling ***Thermal Dive***: heavy damage that ignores Gust-Shell (apply `grounded` to the target before the hit, or add an `ignoresGustShell` effect flag).
   - Gilt-hare ***Deck-Skip***: priority; removes `rooted` from self and applies `quickened` for 2 rounds.
   - Songbird ***True Note***: `dispel` 1 plus `marked` for 2 rounds.
   - Wren ***Line and Pulley***: `multiHit` ×2 with a `conditionalBonus` of +50% against a `rooted` target.
   - Seren ***Toll of Names***: damage plus `cowed` for 2 rounds.
   - Pell ***Drop-Strike***: one big hit, cooldown 4.
   - Brass gull ***Signal Flare***: `accuracyMod +0.15` on all allies for 2 rounds (a new `flare_sighted` status).
   - Storm-kite ***Downdraught***: damage plus `rooted` for 1 round (2 in Drag-Tide, via milestone 2).
6. **New units** (`book4.json`):
   - **`book4:cloud-ray`** (`sky_beast`): 5-move pool at 1 / 2 / 3 / 5 / 22: *Fin Slap*; *Under-Wing* (an `under_wing` status, `damageTakenMult 0.5`, 2 rounds); *Cloud-Wake* (damage plus an `accuracyMod -0.15` status on the enemy, 2 rounds); *Sounding Dive* (`delayedHit`, can't be dodged); *Carry Them Home* (once per battle: `heal` 25% on all living allies, active and benched, and `cleanse` Foreclosed). It joins at party level with its full kit.
   - **Enemies**: Admiralty Net-Automaton (`brass_automaton`; art falls back to `cargo-automaton`); Salvage Cutter-Crew (`humanoid`; falls back to `deck-gunner`). Reused: Drag-Wrought Hauler, Chain-Crawler, Boarding-Automaton.
   - **The unmasked Commodore** (`humanoid`, boss; sprite `units/commodore-maren-crane-unmasked`) with a ***Grey-Lead Seal-Strike*** ability: damage plus `foreclosed`, always TELEGRAPHed a round ahead.
7. **Encounters** (≤3 enemies each, all standard retry; no `noRetry`):

   | Id | Arena | Enemies | `startWeather` | `rank` |
   |---|---|---|---|---|
   | `book4:upper-chain` | `undercloud-chain` | 2 Drag-Wrought Haulers, 1 Chain-Crawler | `becalm` | 2.0 |
   | `book4:salvage-nets` | `undercloud-chain` (or `salvage-nets` if drawn) | 2 Net-Automata, 1 Drag-Wrought Hauler | `drag_tide` | 2.05 |
   | `book4:the-cutters` | `undercloud-chain` | 2 Cutter-Crews, 1 Boarding-Automaton | `squall_line` | 2.1 |
   | `book4:commodore-unmasked` | `undercloud-chain` | The Commodore, 2 Boarding-Automata | `drag_tide` | 2.2 |

   Levels 22–23. Add the `undercloud-chain` arena (backdrop `arenas/undercloud-chain-battle.webp`).
8. **The boss script** (`scripted` AI, Deck Duel pattern):
   - **Phase 1**: Deck Duel kit plus a TELEGRAPHed seal-strike every 3rd round.
   - **Phase at 50%**: banner (the act drops; grey lead runs down her blade), `purgeDebuffs: true`, `ensureWeather: "drag_tide"`; seal-strikes every 2nd round.
   - **Phase at 25%**: `yieldsBattle: true`, with a banner as she cuts her own salvage line and drops into the cloud. Counts as a win.
9. **Topside opening and the descent gate** (`01-domain.js`, passages):
   - `Hub_Chainhead` gets an `$act >= 3` stage (listing, Becalm at the rails); `chainhead-listing` art already exists.
   - **Side quests stay open topside in Act III until `descentWarned`**: add Act 3 storylet entries for each unfinished Act I–II side quest (the build's act-scoping would otherwise drop them), gated on `!f.descentWarned`.
   - On `deckDuelOutcome === "lost"` and while the Admiralty is Hostile, the Admiralty Yards show *"Way barred"* with a closed-gates line (`barred` text read conditionally, or a guard in `Hub_AdmiraltyYards`).
   - A **"Go down into the Undercloud"** storylet at the Undercloud (make `undercloud` travel-open in Act III) leads to the warning passage, which lists unfinished side quests by name. **Go down** sets `descentWarned`; every descent passage keeps `$inScene = true` and omits `<<mapTrigger>>` and hub links, which already blocks map travel.
10. **The descent passages** (`src/03-passages/book4-act3/`, prefix `B4A3_`), in fixed order per Part 2. The storm-kite skip reads `recruitedStormKite`. The lamp-house runs `setup.battle.restAll` once. Defeat passages offer only "go again" (no heal).
11. **Domain helpers** (`01-domain.js`):
    - `dropChainTier(v, districtId)`: Singing → Listing → Becalmed, floor Becalmed.
    - `applyB4Act3Bottleneck(v)`: drop every topside district one tier, set Gannet Reach to Becalmed, close the Undercloud (flag), set `$act` for Act IV's entry (left to the Act IV map).
12. **New state** (in the `flags` bag): `b4A3Opened`, `descentWarned` (exists), `cloudRayOutcome` (`freed` / `left`), `recruitedCloudRay`, `longDropDone` (Pell's trust → 2, Sworn), `lampHouseRested`, `b4A3Pillar1` (`topside_rowe` / `lamplighter` / `copy_clause`), `b4A3FlashpointFired`, `b4A3Pillar2` (`signal_rowe` / `lantern_heirs` / `ride_out`), `b4A3Pillar2Clean` (boolean), `commodoreUnmaskedDefeated`, `commodoreFate` (`spared` / `exposed`), `b4Act3Complete`. Items: `anchorage-writ`, `surety-clause-copy`.
13. **Region map**: the `book4` branch needs nothing new beyond the Undercloud opening in Act III and closing again at the Bottleneck.
14. **Music spotting**: add Book 4 entries to `SPOTTING` in `04-audio-resolver.js` once the tracks exist; until then the linter's warnings are expected.

---

## Part 2: Narrative blueprint (no prose)

### Topside opening
*[Ticket 04](../book4-act3-wayfinder/issues/04-descent-structure.md), [ticket 06](../book4-act3-wayfinder/issues/06-act3-encounters-and-unmasked-commodore.md)*

- Replaces the Act II placeholder end card with the "Act III: *Seal, Never a Name*" title card, then an opening scene at the Chainhead (third hub stage: listing, the Becalm creeping in at the rails).
- **Callout**: *"Your companions have grown to Lv 22 and learned new moves."* Loadouts are never changed.
- **Free roam**: hub, map, Lodge rest, any unfinished Act I–II side quests.
- **Lost-duel branch**: identical, except the Admiralty Yards are barred with a closed-gates line.
- **The gate**: "Go down into the Undercloud" at the Undercloud → the warning: the locked line *"Once you go down, there's no coming back up until it's done."*, plus the names of any unfinished side quests ("You'll lose: …"). Buttons: **Go down** / **Not yet**.

### The descent (fixed, one way)
*[Ticket 04](../book4-act3-wayfinder/issues/04-descent-structure.md)*

1. **The upper chain**: encounter 1 (Becalm).
   - **With the storm-kite**: skipped. A prose beat (it finds a wind-path down) and the callout *"Shortcut: the storm-kite's wind-path skips the upper chain."*
2. **The salvage nets**: encounter 2 (Drag-Tide; its first appearance). Then the cloud-ray: **free it** (free, can't fail; it joins at party level) or **leave it** (missed; Pell finds the dive at the Bottleneck).
3. **The ledge, *The Long Drop***: Pell freezes in a drag-tide. **Stay with him** → Sworn (short scene). **Keep moving** → he stays Trusting, and Act IV loses his free tension-lock. Offered once.
4. **The Lamplighter's lamp-house**: the seal-line's history; the hint *"He went to stand guard over a town by the water. He never said which."*; the writ is kept here. **One full heal**, the descent's only rest.
5. **The writ and the unmasking** (Part 2, below).
6. **Mid-Act Flashpoint, the cutters**: encounter 3 (Squall-Line), then Pillar Choice 2.
7. **Boss**: encounter 4, the unmasked Commodore (Drag-Tide), then **Spare / Expose**.
8. **Bottleneck, the route closes**: she escapes up her salvage line; the heirs haul the chain route shut; the Lamplighter sends the party back up; the hub reopens. The cloud-ray (if freed) shows the back way, the cloud-sea dive off Gannet Reach; otherwise Pell finds it here.

- **Defeat in the descent**: retry at the HP the squad went in with; no free heal.
- **Chain Status at the Act turn**: every topside district drops one tier (floor Becalmed), on top of any Pillar Choice 2 drop; Gannet Reach is Becalmed; the Undercloud closes.

### The unmasking
*[Ticket 05](../book4-act3-wayfinder/issues/05-unmasking-and-reactivity.md)*

- **Locked content** (bible §9, §13): the Commodore arrives on her salvage line. Her seal matches the first stamp; the Custodians' countersignature and surety clause sit beside it; Nessa half-recognises the lantern-and-salt mark. She drops the act: no name left; the Grey Knight; the Uninvited Auditor; the seal-line through Greaves.
- **Newcomers** (`book4Newcomer`): Nessa adds one line each saying what the Grey Knight and the Uninvited Auditor were.
- **Nessa's Greaves reaction**, Trust-tiered (bible §8): Warm / Guarded / Strained.
- **Pell**: one line, his wind-kin sight reading her seam as he read the Surveyor's Cover in Act I. Wren and Seren stay quiet (saved for Act IV).
- **Pillar Choice 1, the Anchorage writ**:
  - **Take it topside for Rowe**: Admiralty +1 (on the lost-duel branch, the one way back from Hostile to Wary); the Lamplighter grieves.
  - **Leave it with the Lamplighter**: nothing now; in Act IV their lanterns pin the Anchor-Wrought for a round.
  - **Copy the surety clause**: Key Item *The Surety Clause (Copy)*; Nessa keeps the lantern-and-salt mark; the Book 5 plant. No faction change.

### The cutters and Pillar Choice 2
*[Ticket 05](../book4-act3-wayfinder/issues/05-unmasking-and-reactivity.md)*

The Commodore signals her fleet to cut topside without the co-seal (illegal); the heirs haul back. Neither of the first two options is ever locked.
- **Signal Rowe**: clean if Rowe is an ally (Act II `tell_rowe`) or the Admiralty is Trusted or better; otherwise the cutters stop late and the **Chainhead drops a tier**.
- **Send a lantern to the heirs**: clean if the warning lantern was sent in Act II (`warn_lantern`); otherwise they hesitate and the **Gantries drop a tier**.
- **Ride it out and go for the Commodore**: no faction gain; the **Ballast Exchange drops a tier**.
- Each outcome screen names which case applied (e.g. *"Rowe trusted you: the cutters stopped clean."*).

### The boss: Commodore Maren Crane, unmasked
*[Ticket 06](../book4-act3-wayfinder/issues/06-act3-encounters-and-unmasked-commodore.md)*

- **Phase 1**: rapier, pistol and boarding-line as in the Deck Duel, plus a telegraphed **grey-lead seal-strike** (Foreclosed: no healing for 2 rounds; the Surveyor is immune).
- **The break, at half HP**: she drops the act; grey lead runs down her blade; debuffs purged; seal-strikes every 2 rounds.
- **Beaten, never killed, at about a quarter HP**: she cuts her own salvage line and drops into the cloud. It counts as a win. Standard retry.
- **Answers, none required**: *Seal-Ward*, the cloud-ray's *Carry Them Home*, the brass gull's *Message from Below* and Wright's Chalk against Drag-Tide roots.
- **Spare / Expose**, straight after, while she hangs on her line:
  - **Spare**: offer to carry the account honestly; she laughs, cuts free, and remembers it.
  - **Expose**: take her seal in wax. With the brass gull, it flies topside at once; otherwise the Surveyor hands it over at the Bottleneck (to Stell on the lost-duel branch).
  - Both set `commodoreFate` for Book 5; in Book 4 the only change is one Bottleneck line.

### Combat additions
*Tickets [02](../book4-act3-wayfinder/issues/02-act3-combat-slice.md) and [03](../book4-act3-wayfinder/issues/03-cloud-ray-kit.md)*

- **Drag-Tide**: everyone 10% slower, Drag-Wrought +20% damage, Undertow roots last 2 rounds.
- **Sky-Beast**: strong against Wind-Born, weak against Brass Rigging; *Thermal-Pack* +20% damage in any weather but the Becalm.
- **Foreclosed**: no healing for 2 rounds; the Surveyor is immune; *Seal-Ward* covers the squad; *Carry Them Home* clears it.
- **Lv 22 moves**: *Seal-Ward* (Surveyor), *Ballast Broth* (Nessa), *Thermal Dive* (wyrmling), *Deck-Skip* (gilt-hare), *True Note* (songbird), *Line and Pulley* (Wren), *Toll of Names* (Seren), *Drop-Strike* (Pell), *Signal Flare* (brass gull), *Downdraught* (storm-kite).
- **Cloud-ray, "carry, then dive"**: *Fin Slap* (1), *Under-Wing* (2), *Cloud-Wake* (3), *Sounding Dive* (5), *Carry Them Home* (22, signature).

### Carry-over reactivity (flavour only, unless stated)
*[Ticket 05](../book4-act3-wayfinder/issues/05-unmasking-and-reactivity.md)*

- **Mechanical**: Rowe as ally and the Act II warning lantern (Pillar Choice 2's clean outcomes); the storm-kite (skips encounter 1); the brass gull (the instant Expose route); a lost Deck Duel (Yards barred; the writ can lift Hostile to Wary).
- **Flavour, one line each**:
  - **Kept manifest**: its over-draw figures match the surety clause.
  - **Signal-Loft lamp-logs**: the Lamplighter: "I answered those."
  - **Rake**: arrested → his cutters were turned loose by the Commodore; stopped by you → he's among the crews and hesitates.
  - **Chainhead Becalmed** (truth announced): the Commodore mocks that "dead rock" lost her the crowd.

### Guardrails (pre-spec audit, 22 kept, no vetoes)
*[Ticket 08](../book4-act3-wayfinder/issues/08-pre-spec-audit-and-handoff-spec.md). The bible's 32 guardrails also apply.*

**Entry and the descent**
1. Act III starts only from Act II's end card; there's no separate "Begin at Act III".
2. Act I–II side quests stay open topside only until you choose **Go down**; after that they're gone for good.
3. The descent warning needs one extra tap (**Go down** / **Not yet**) and lists any unfinished side quests by name.
4. Once you go down, the hub, map, Lodge and shops are closed until the Bottleneck.
5. The descent runs in a fixed order; you can't skip ahead or revisit a scene.
6. The lamp-house's full heal is the only rest in the descent.
7. On the lost-duel branch the Admiralty Yards stay closed to you topside.

**Choices and gates**
8. *The Long Drop* is offered once; keep moving and Pell stays Trusting for the rest of Book 4.
9. Leaving the cloud-ray netted means you lose it for good.
10. In Pillar Choice 2, signalling Rowe or the heirs only works cleanly if Act II set it up; otherwise a district drops a tier.
11. Riding out the cutters always drops the Ballast Exchange a tier.
12. Taking the writ topside is the only way to lift the Admiralty back from Hostile.
13. Spare / Expose is a single choice, made immediately after the boss, with no going back.
14. At the Bottleneck every topside district drops one tier (never below Becalmed), and the Undercloud closes.

**Combat**
15. A lost fight in the descent retries at the HP you went in with, never with a free heal.
16. The unmasked Commodore can be beaten but never killed; she always escapes at about a quarter HP.
17. Seal-strikes make their target Foreclosed (no healing for 2 rounds); only the Surveyor is immune, unless you use *Seal-Ward* or *Carry Them Home*.
18. Drag-Tide makes everyone 10% slower, and roots last 2 rounds instead of 1.
19. Fights hold at most 3 enemies; reinforcements appear only as banners, never as new units.
20. The Act III opening raises the squad to Lv 22 but never changes your loadouts; you equip the new moves yourself.

**Costs and rewards**
21. Freeing the cloud-ray is free and can't fail; pets are only missed by choosing to leave them.
22. Every Act I–II payoff in Act III is flavour only, except Rowe's alliance, the warning lantern, the brass gull's Expose route and the writ's Admiralty lift.

---

## Part 3: Asset and audio checklist
*[Ticket 07](../book4-act3-wayfinder/issues/07-act3-asset-checklist.md). A checklist only: Rob makes all art and music in Gemini.*

### Already in `assets/art/book4/`
- `arenas/undercloud-chain-battle`; `units/cloud-ray` (+ attack and cast); `units/commodore-maren-crane-unmasked`; `portraits/the-lamplighter`; `plates/act3-anchorage-writ`; `districts/chainhead-listing`.
- Reused enemies: `drag-wrought-hauler`, `chain-crawler`, `boarding-automaton`.

### Still needed for Act III
- [ ] `districts/ballast-exchange-becalmed` (highest priority: already used after a lost Deck Duel)
- [ ] `units/net-automaton`, **or** reuse `cargo-automaton`
- [ ] `units/cutter-crew`, **or** reuse `deck-gunner` / `dock-brawler`
- [ ] `plates/act3-lamp-house`
- [ ] Optional: `portraits/maren-crane-unmasked`, `arenas/salvage-nets-battle`, `plates/act3-the-long-drop`, `plates/act3-route-closes`

**Music** (none exists yet; `assets/audio/book4/`). Act I's 11 and Act II's 7 tracks come first. Act III adds:
- [ ] `beds/bed-undercloud`, `beds/bed-lamp-house`
- [ ] `cues/cue-the-lamplighter`, `cues/cue-commodore-unmasked` (a variation on `cue-commodore-crane`), `cues/cue-the-long-drop` (on `cue-pell-halyard`)
- [ ] `stingers/stinger-seal-strike`, `stingers/stinger-route-closes`

**No new art**: Rake's cutters, the heirs, the topside opening.

### Open from Act II
- Two Becalmed district variants and the *Extra Place* plate are drawn but not wired: see [gemini-handoff-act2-art-wiring.md](gemini-handoff-act2-art-wiring.md).

### Deferred, out of scope for Act III
- **Act IV**: Cloud-Surge weather, the Anchor-Wrought, Ione, the Raising Stone, the three tension-locks, the Master-Anchor (`arenas/master-anchor-battle`, `master-anchor-surge-battle` and `units/anchor-wrought` already exist).
