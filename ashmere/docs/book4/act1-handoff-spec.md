# Book 4 Act I (*Your Chain, Your Fall*) — Handoff Spec

*Source: [Book 4 Act I wayfinder](../book4-act1-wayfinder/map.md), tickets 01–09. Canon: [Book 4 Story Bible](book4-bible.md), especially §13 Act I and the 32 guardrails in §17. Not re-litigated here.*

This is a build-ready spec, prose-free throughout. Finished prose is written from this document.

---

## Part 1: Engineering milestones

*Source: [ticket 01](../book4-act1-wayfinder/issues/01-engine-and-data-audit.md) (audit), with [02](../book4-act1-wayfinder/issues/02-fresh-start-flow-and-kit.md), [03](../book4-act1-wayfinder/issues/03-book4-combat-slice.md), [04](../book4-act1-wayfinder/issues/04-pell-and-brass-gull-kits.md) and [07](../book4-act1-wayfinder/issues/07-act1-encounters-and-merrow-lark.md). Book 3's implementation is the template throughout; copy it rather than inventing new structure.*

1. **New book pack**: add `assets/data/book4.json` with `"bookId": "book4"`, `"levelCap": 24`. Like `book3.json`, it **re-includes every carried unit** (Surveyor, Nessa, wyrmling, Wren, gilt-hare, Seren, clockwork songbird, plus any other carried pets) alongside the new `book4:*` units.
2. **Family display names** (`familyDisplayNames` in `book4.json`): `humanoid` → "Mortal / Wind-Kin"; `brass_automaton` → "Brass Rigging"; `beast` stays "Beast" (not renamed, so the gilt-hare keeps its label); `drag_wrought` → "Drag-Wrought". Renames are per book and relabel carried units of that family.
3. **New family, `drag_wrought`** (code; the attacker-only recipe Book 2's Hollowed Year and Book 3's Unnamed Echo used):
   - Append to `CANONICAL_FAMILY_IDS` / `CANONICAL_FAMILY_NAMES` (`battlefield/src/data/types.ts`) and the validator's family set (`battlefield/scripts/validate-data.mjs`).
   - `FAMILY_MATRIX` (`engine/families.ts`): `drag_wrought: { strongAgainst: "flying", weakAgainst: "mechanical" }`. The 10-node cycle is untouched; the `strongTargets.size === 10` test stays green.
   - `FAMILY_COLORS`, `FAMILY_PASSIVE_BRIEF` (`hud/formatters.ts`).
   - **Passive, *Undertow*** (`engine/damage.ts` / `engine/battle.ts`): its hits **root** the target, which can't reposition next turn.
   - Rebuild the battlefield bundle.
4. **Weathers** (`core.json`, data only): **`sky_clear`** "Sky-Clear" (no modifiers; a Chain Status signal, copy `star_clear`) and **`becalm`** "Becalm" (`healingMod: -0.25`, `familyDamageBonus: { "drag_wrought": 0.2 }`, the Rime-Hush pattern). Visuals optional (fall back to clear) or a one-line alias in `EXTRA_WEATHER_VISUALS`.
5. **Levels and stats**: `getStatCap` gets `book4` → 14 (`src/00-config/01-domain.js`). Add `CALLING_STAT_PRESETS_BOOK4`: Ex-Warden grit 11 / insight 8 / guile 8 / resolve 9; Archivist insight 11 / grit 8 / guile 8 / resolve 9; Fixer guile 11 / grit 8 / insight 8 / resolve 9. Add `BOOK4_FRESH_START_LEVEL = 19`.
6. **Mastery Rank**: **no change**. It stays capped at VIII; don't touch `getMasteryRankTier` or `MASTERY_ROMAN`.
7. **New Lv 19 abilities** (`abilityPool` entries, `unlockLevel: 19`, already learned on a fresh start; nothing at Lv 20): Surveyor *Warden's Call*, Nessa *Galley Tonic*, wyrmling *Updraught*, gilt-hare *Sure-Foot*, clockwork songbird *Chain-Song*. Identities in Part 2; numbers deferred to balance.
8. **New units**:
   - **`book4:pell-halyard`** (`humanoid`) and **`book4:brass-gull`** (`brass_automaton`, keeps Wound-Spring), 5-move pools per Part 2 (nominal `unlockLevel` 1 / 2 / 3 / 5 / 19); both join at the party's current level with the full kit.
   - **Enemies**: Chain-Crawler, Cargo-Loader, Seized Cargo-Automaton (`brass_automaton`); Ballast-Guard, Dock Brawler, Deck-Gunner (`humanoid`); Drag-Wrought Hauler (`drag_wrought`); and the **Merrow Lark** boss encounter. `rank` climbs **1.0 → 1.1 → 1.15 → 1.3** across the four fights.
9. **Fresh-start plumbing** (copy Book 3's): `applyBook4Start`; `createBook4FreshStartCampaign` (seeding **wyrmling, gilt-hare and clockwork songbird**; Book 3's version omits the songbird), its export in `index.ts`; `resetBook4Campaign`, a `"book4"` branch in `ensureCampaignWith` and `preload("book4")` in `src/00-config/06-battle.js`.
10. **New state**: `ledgerBook3Ending`, `ledgerSeren` (plus a `SEREN_TIER_SCORES` map for the ledger), a `book4Newcomer` flag, Pell's `NPCS` entry and a brass-gull recruit flag, `skylight`, a `chainStatus` map and `DISTRICT_ORDER_BOOK4`, and Standing for the three Book 4 factions. The Book 3 Mark is derived from the ending (`book3MarkName`); Fragment 3 is the existing item.
11. **Book branches**: add `book4` wherever code checks `v.book === "book3"`: `02-region-map.js` (lines ~30, 49, 64, 163), `01-domain.js` (~1073, 1090), `widgets.twee` (~35), `hud-and-map.twee` (~10).
12. **Act I flags** (plain entries in the existing `flags` bag): the three Core Leads done, Flashpoint fired, Pillar Choice 1 pick, Pillar Choice 2 pick, brass gull taken / handed back, both side quests done.
13. **Title screen and passages**: add `[[Begin at Book IV|PrologueSetup_Book4]]` after "Begin at Book III" in `src/03-passages/00-title-and-prologue.twee`. Put Book 4 passages in `src/03-passages/book4-act1/`, starting with `00-book4-start.twee` modelled on `00-book3-start.twee`, with a non-colliding `B4_` / `B4A1_` prefix.
14. **Sprites**: `node battlefield/scripts/prep-sprites.mjs --book book4 --size 1024` once standees exist. Art and audio both use the `book4` slug.
15. **Known gap, outside this spec**: Book 3 stores no completion record, so the Book IV ledger can't pre-fill Book III. Fixing it means adding a `recordBook3Completion` call to Book 3's ending passage, which this map doesn't touch. Flag to whoever builds Book 3.

---

## Part 2: Narrative blueprint (no prose)

### Fresh start: "Begin at Book IV"
*[Ticket 02](../book4-act1-wayfinder/issues/02-fresh-start-flow-and-kit.md)*

- Title link → Ashmere's Calling-selection flow, unchanged → the **3-book Tallyman ledger page** → the anchor-pier.
- **Ledger page**: Book 3's page extended to three blocks. Books I and II pre-fill from this device if their completion records exist; **Book III always shows the default** (`renew` + Seren Trusting). One-tap **"Stamp as written"** (defaults: Book I `renew` + Warm; Book II `renew` (*The Honest Tithe*) + Trusting; Book III `renew` (*The Founding Toll*) + Trusting); an **"Amend"** disclosure, then **"Stamp with my amendments"**.
- **Confirmation box**: *Lv 19 start: Surveyor, Nessa, Wren and Seren (in the Margin), Silt-Wyrmling, Gilt-Hare and Clockwork Songbird. Trinkets: Chalk-Mark, Bell-Charm and Sounding-Line.*
- **Kit**: Lv 19; Nessa active, Wren and Seren benched; preset Calling stats (Part 1 §5); Trinkets **Tallyman's Chalk-Mark**, **Solstice Bell-Charm** and the new **Warden's Sounding-Line** (small bonus to spotting strain, hidden hazards and unsafe footing); all three Marks; Fragments 1–3.
- **Newcomer-only lines**: Nessa's short orientation on the anchor-pier; one intro line each for Wren and Seren at their Act II step-outs.

### Hub and map
*[Ticket 05](../book4-act1-wayfinder/issues/05-act1-location-depth-and-side-quests.md)*

- **The Chainhead**, two-stage hub text:
  - **Arrival → Flashpoint: noon panic.** Captains shouting, families hauling trunks to the berths, the chain screaming overhead.
  - **After the Flashpoint: public blame.** Chatter names the Warden outright (*"your chain, your fall"*); dockhands spit as the Surveyor passes. Keyed to the Flashpoint firing, not the Pillar pick.
- **Region map** (all six spokes always shown):
  - **Open**: Gannet Reach, the Ballast Exchange, the Chain-Wright Gantries.
  - **Locked, custom line**: the Admiralty Yards: *"The Admiralty receives Wardens by summons. You haven't been summoned — yet."*
  - **"Way barred."**: the Salvage Fleet, the Undercloud.
  - **Hidden**: the Signal-Loft.
- **Storylet surfacing**: existing UI as-is (map pips, the hub's "Next step" rumour, `choice-tag is-bottleneck` on the three Core Leads).
- **Rest**: the Warden's Lodge.

### Beat sheet
*[Ticket 06](../book4-act1-wayfinder/issues/06-act1-pacing-and-reactivity.md)*

1. **Arrival** (cutscene): out of the Becalm onto the anchor-pier; a captain blames the Surveyor on sight; Nessa's Trust-tiered line (+ newcomer lines).
2. **Scripted run to Gannet Reach** (no free roam): the screaming chain, the first Warden's call, the lantern, **Pell joins at Wary**.
3. **Free roam**: 3 Core Leads + 2 side quests, any order.
   - **Sound the chain with Pell** (Gannet Reach): encounter 1.
   - **The brass gull** (Ballast Exchange): take it (small Sky-Guilds standing hit) or hand it back (small gain). Non-combat.
   - **The tension-log** (Chain-Wright Gantries): Linn shows the load rising for decades.
4. All three Core Leads done → the **Flashpoint becomes available** (pip + "Next step"). Free roam continues until the player triggers it.
5. **Flashpoint** (Gannet Reach): the drag-tide; encounter 2; then **Pillar Choice 1**: force the guild holds open (Sky-Guilds −; Gannet Reach stays Listing) / evacuate onto Admiralty ships (Admiralty +; Gannet Reach → Becalmed) / Chain-Wrights re-tension by hand (Chain-Wrights +; stays Listing; one Gantries storylet comes later in Act II). The hub switches to public blame.
6. Free roam continues. **Encounter 3** (the dockside reckoning) fires on the Chainhead pier after the Flashpoint, before boarding.
7. **Boarding the *Merrow Lark*** → **boss** (encounter 4) → immediately → **Pillar Choice 2**, the over-drawn Skylight cargo: return it to Quell (Sky-Guilds +; one audit lead lost) / keep the manifest (strong Act II audit lead; Sky-Guilds −) / crack it to blow the Becalm off the pier (Chainhead holds Singing one more Act; evidence lost; faces glimpsed from below) → immediately → **Bottleneck**: the salvage fleet. No hub return in between.
   - **Bottleneck**: Commodore Maren Crane out of the Becalm with Admiralty letters demanding the co-seal to cut Gannet Reach; Stell backs her, Rowe hesitates; her parting line *"Two seals, Warden. One of them is mine. Take your time; the chain won't."*
8. **Title card**: *"Act II: Two Seals"* (full-bleed text, no art dependency). The hub reconfigures: the Salvage Fleet spoke appears; the Admiralty Yards unlock.

- **Chain Status at the Act turn**: Gannet Reach Listing (Becalmed if evacuated); Chainhead Singing → Listing at the Bottleneck (holds Singing one more Act if the Skylight was cracked); Undercloud sealed; Signal-Loft hidden.
- **Unfinished side quests stay available into Act II.**

### Encounters
*[Ticket 07](../book4-act1-wayfinder/issues/07-act1-encounters-and-merrow-lark.md)*

All four are standard winnable fights with **retry on loss**; none fail forward.

| # | Encounter | Where / weather | Enemies | `rank` |
|---|---|---|---|---|
| 1 | Sounding the chain | Gannet Reach / Sky-Clear | Chain-Crawlers (Brass Rigging). Pell's first fight; Grapple-Line can pull a crawler off the chain | 1.0 |
| 2 | The drag-tide (Flashpoint) | Gannet Reach / Sky-Clear | Ballast-Guards (Mortal / Wind-Kin) and Cargo-Loaders (Brass Rigging) holding the locked holds | 1.1 |
| 3 | The dockside reckoning | Chainhead pier / Sky-Clear | Dock Brawlers and a Deck-Gunner or two (Mortal / Wind-Kin), a sky-captain's crew | 1.15 |
| 4 | **The Hulk of the *Merrow Lark*** (boss) | The *Merrow Lark* / **Becalm** | Two phases, below | 1.3 |

- **The *Merrow Lark***:
  - **Phase 1**: seized cargo-automata (Brass Rigging) on a tilting deck; a normal fight.
  - **The break**: a telegraph beat once the automata fall: the anchor-line goes taut, the deck lurches, chain-wrapped **Drag-Wrought** haul themselves over the rail. The player's first sight of the Drag-Wrought, staged as a reveal.
  - **Phase 2**: Drag-Wrought Haulers with Undertow and the Becalm's +20% damage, plus the surviving automata at half strength. The brass gull's *Message from Below* and the songbird's *Chain-Song* answer it; neither is required.

### Companion kits and new moves
*[Tickets 03](../book4-act1-wayfinder/issues/03-book4-combat-slice.md) and [04](../book4-act1-wayfinder/issues/04-pell-and-brass-gull-kits.md)*

**Pell Halyard: rigger / skirmisher, "pull, then punish"** (Mortal / Wind-Kin):
1. **Chain-Hammer** (Lv 1): basic melee hit, low cost.
2. **Grapple-Line** (Lv 2): pulls an enemy toward the party; yanked off a ledge or rail, it takes bonus damage and loses its next turn.
3. **Swing Around** (Lv 3): swings behind a target; his next hit on it is **flanked**.
4. **Cut the Rigging** (Lv 5): drops a spar on a tile; anything ending its turn there takes damage, for 2 turns.
5. **Glide-Dodge** (Lv 19, signature): evasion plus a reposition. **Blocked by Undertow.**

**Brass gull: "record, then relay"** (Brass Rigging, Wound-Spring):
1. **Brass Beak** (Lv 1): basic aerial peck.
2. **Relay** (Lv 2): copies the last buff one ally received onto another ally.
3. **Logbook Drum** (Lv 3): records an enemy's last move; the party gets bonus evasion the next time it's used.
4. **Ballast Drop** (Lv 5): damage and a knockdown.
5. **Message from Below** (Lv 19, signature): once per battle, frees every ally from Undertow.

**Lv 19 moves for the carried roster**: Surveyor ***Warden's Call*** (a rally lifting the party's next action; Ex-Warden barks it, Archivist reads it off the chain-log, Fixer calls in a favour); Nessa ***Galley Tonic*** (party-wide heal-over-time, 3 turns); wyrmling ***Updraught*** (short glide reposition; blocked by Undertow); gilt-hare ***Sure-Foot*** (immune to knockdown and shoves for a few turns); clockwork songbird ***Chain-Song*** (shields an ally from the Becalm's healing penalty). Wren's and Seren's new moves wait for the Act II map.

### Side quests
*[Ticket 05](../book4-act1-wayfinder/issues/05-act1-location-depth-and-side-quests.md)*

Both optional, non-combat and free-standing; unfinished, both stay available into Act II.
- **Gannet Reach: *Last One Off***. An old widow has tied herself to her porch rail and won't leave her sliding house; the Surveyor talks her round. Reward: **+1 Resolve**, **Rail-Knot Charm** (bonus against knockdown and being shoved off ledges).
- **Ballast Exchange: *Short Weight***. Fairweather asks the Warden to witness an honest ration count; the scales are rigged (foreshadows the over-drawing). Reward: **+1 Insight**, **Assayer's Plumb** (bonus to spotting false weights and lies).

### Ledger-page and carry-over payoffs (flavour only)
*[Ticket 06](../book4-act1-wayfinder/issues/06-act1-pacing-and-reactivity.md)*

- **Nessa's tier** → her arrival tone (bible §8).
- **Book I ending** → shades the persuasion lines in *Last One Off*.
- **Book II Mark** → one aside in *Short Weight* (Fairweather knows the Surveyor's tithe reputation).
- **Book III Mark** → Pell's wind-kin true-sight reads it on the Cover when he joins.
- **Book III ending** → shades the Commodore's Bottleneck line; she teases what the Surveyor did in Thornwinter without giving herself away (e.g. *"I hear you're good with crowns."*). Pays off at the Act III unmasking.
- **Wren and Seren** → at the first rest at the Warden's Lodge, one wordless Margin impression each: **Sworn**, something of theirs turns up (Wren's snare-knot on the bunk; a bell-chime in Seren's stove-pipe); **Trusting**, their name glows in the Companion Log.
- **Carried pets** → one line each: the wyrmling strains toward the open sky at arrival; the songbird harmonises with the chain-song at the screaming chain; the gilt-hare scrabbles on the sliding deck at Gannet Reach.

### Guardrails (pre-spec audit, 17 kept, no vetoes)
*[Ticket 09](../book4-act1-wayfinder/issues/09-pre-spec-audit-and-handoff-spec.md). The bible's 32 guardrails also apply.*

**Entry and setup**
1. The only way into Act I is "Begin at Book IV"; carrying a Book 3 save over waits for a later map.
2. The ledger page never fills in the Book III result; a player who ended Book 3 differently sets it through "Amend".
3. "Stamp as written" accepts the whole ledger page in one tap.
4. Starting stats are preset for the Calling (11/8/8/9); there's no allocation screen.

**Flow and gates**
5. Boarding the *Merrow Lark* runs straight through the boss, the cargo choice and the salvage fleet with no hub return; unfinished side quests stay available in Act II.
6. The opening is scripted; there's no free roam until Pell joins.
7. The Flashpoint only unlocks after all three Core Leads.
8. The Admiralty Yards are locked all through Act I with the "summons" line; the Salvage Fleet and the Undercloud show "Way barred."
9. Wren and Seren stay silent in Act I; one wordless moment at the first rest.

**Combat**
10. All four Act I fights are retry on loss; none fail forward.
11. The Mastery Rank badge stays at VIII for the whole of Book 4.
12. Undertow roots its target for a turn, blocking Pell's Glide-Dodge and the wyrmling's Updraught.
13. The Becalm cuts all healing by 25% in the *Merrow Lark* fight.
14. Book 4's display names relabel carried people, the Surveyor and Nessa included, as "Mortal / Wind-Kin".

**Costs and rewards**
15. Taking the brass gull costs a little Sky-Guilds standing.
16. Each side quest gives +1 to one Core Stat and a unique Trinket; the one-Trinket-per-unit limit still applies.
17. Every payoff from Books I–III is flavour only.

---

## Part 3: Asset and audio checklist

*[Ticket 08](../book4-act1-wayfinder/issues/08-act1-asset-and-audio-pack.md). Rob is producing Book 4's art and music in Gemini from his own [style bible](../../art-prompts/book4/01-style-bible.md); no prompts are drafted here. Checked 2026-12-15; tick off against the folders, since files were landing during the check.*

### Already in `assets/art/book4/`
- **Districts**: `chainhead` (+ `-listing`, `-becalmed`), `gannet-reach` (+ `-becalmed`), `ballast-exchange`, `chain-wright-gantries`, `admiralty-yards`, `salvage-fleet`, `undercloud`.
- **Portraits**: `pell-halyard`, `maren-crane`, `agathe-linn`, `odile-fairweather`, `silas-quell`, `hesketh-rowe`, `brannoc-stell`.
- **Arenas**: `gannet-reach-battle`, `merrow-lark-battle`.
- **Plates**: `title-book4`.
- **Carried units** already have art in their own Book folders.

### Still needed for Act I

> **Art status 2026-12-15 (later)**: every Act I art item below now exists in `assets/art/book4/`, the Chainhead pier arena and the drag-tide plate included. **Music is still all outstanding.**
**On the style bible's list**
- [x] `units/pell-halyard` (idle, `-attack`, `-cast`)
- [x] `units/brass-gull` (idle, `-attack`, `-cast`)
- [x] `units/merrow-lark-hulk`
- [x] `plates/act1-becalm-arrival`, `plates/act1-lit-lantern`, `plates/act1-salvage-fleet`

**Not on the style bible's list**
- [x] `units/chain-crawler`, `units/ballast-guard`, `units/dock-brawler`, `units/deck-gunner`, `units/cargo-automaton` (one image for both Cargo-Loader and Seized Cargo-Automaton), `units/drag-wrought-hauler`
- [x] `units/merrow-lark-hulk-phase2`
- [x] `arenas/chainhead-pier-battle`, **or** reuse `gannet-reach-battle` for encounter 3
- [x] `plates/act1-drag-tide` (optional)

**Music** (none exists yet; `assets/audio/book4/`). Suggested direction: beatless open-air maritime ambience, bowed-metal "chain-song" drones, warm brass, and wind; the Becalm is that wind suddenly cut out.
- [ ] `setpieces/setpiece-book4-title`
- [ ] `beds/bed-becalm`, `beds/bed-chainhead` (the blame stage is a mood shift on this file), `beds/bed-gannet-reach`, `beds/bed-ballast-exchange`, `beds/bed-chain-wright-gantries`
- [ ] `cues/cue-pell-halyard`, `cues/cue-commodore-crane` (a variation on `wyrmtithe/cues/cue-grey-knight`), `cues/cue-merrow-lark`
- [ ] `stingers/stinger-drag-tide`, `stingers/stinger-drag-wrought-reveal`

**No art**: the Gannet Reach widow and the captain who blames the Warden (the prose carries them).

### Deferred, out of scope for Act I
Wind-Born, Sky-Beast, Squall-Line, Cloud-Surge and Drag-Tide; Wren's and Seren's Lv 19+ moves; the storm-kite and cloud-ray; every later-act arena, plate and cue.
