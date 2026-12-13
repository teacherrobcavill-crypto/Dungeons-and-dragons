# Book 2 Act II (*Two Knights*) — Handoff Spec

*Source: [Book 2 Act II wayfinder](../book2-act2-wayfinder/map.md). Canon: [Book 2 Story Bible](book2-bible.md) §13 Act II and [ticket 10](../book2-wayfinder/issues/10-act2-beat-outline.md) — not re-litigated here.*

This is a build-ready spec, prose-free throughout. Opus writes all finished prose from this document.

---

## Part 1: Engineering milestones

1. **Level cap & Mastery Rank III–IV**: raise `assets/data/book2.json`'s `levelCap` from `8` to `10`. Extend Act I's Mastery Rank tier mapping on `rank`: Rank III at Lv 9 (`rank: 1.3`), Rank IV at Lv 10 (`rank: 1.4`). Same HUD Roman-numeral portrait badge and single Sheet line ("Mastery Rank IV — a steady boost to Power and Speed"; no raw numbers).
2. **New Lv 9 abilities** (data entries against each playable unit's `abilityPool`, `unlockLevel: 9`): Surveyor, Nessa, the wyrmling, Wren, the brass falcon, and the newly recruitable Chaff-devil. Full Chaff-devil kit and all six Lv 9 moves are specified in Part 2.
3. **New weather** (`assets/data/core.json`, shared across books): add **Summer Thunder** (`summer_thunder`) — `endOfRoundDamage` (`base: 6`, `family: "brass_automaton"`) and `familyDamageBonus: { "brass_automaton": 0.15 }` (humid lightning empowers Brass Automata while dealing light round-end chip to active units). Fits the existing weather schema with zero engine changes.
4. **Bearing / Stance duel mode** (engine + HUD plumbing, AFK): add an optional `bearingDuel: true` flag on the Trial of Two Knights encounter/boss combatant. Flattest working implementation: reuse the boss's internal HP pool as **Bearing** (no separate combat-math axis), skin the HUD bar label as `"BEARING"` (pewter/gold bar instead of red HP), suppress wound/kill log strings and death animation, and emit a formal-yield victory state when Bearing hits 0 while the Grey Knight remains visually unharmed. On squad defeat, exit directly to fail-forward outcome with **no Retry button**.
5. **Ashen-district exposure** (SugarCube bridge + engine plumbing, AFK): add an optional `weathered: true` encounter flag passed by SugarCube whenever a battle starts in a district whose Field Status is **Ashen** and the player holds `0` Gilt-grain. On battle start, apply `-10%` starting HP to active/bench player units and show a one-line HUD notice (*"The Wyrm's Breath weighs on you — no Gilt-grain carried"*). Never blocks district entry.
6. **Passage naming**: use the `Act2B2_...` prefix in `src/03-passages/` (consistent with Act I's `Act1B2_...` convention) and avoid audio/passage key collisions with Ashmere or Act I.
7. **New state fields** (plain entries in the existing `flags` / `npcs` bags):
   - Wren Trust tier bump (`wrenTrust: "trusting"`, unlocks hidden spoke `pips-hideout` on the map);
   - `flags.chaffDevilOutcome` (`"calmed"` | `"dispersed"`), `flags.recruitedChaffDevil` (boolean);
   - `flags.auditComplete` (boolean), `flags.backPathsComplete` (boolean);
   - `flags.ledgersChoice` (`"read_aloud"` | `"given_thorne"` | `"kept"`);
   - `flags.act2FlashpointChoice` (`"expose_rigging"` | `"back_ambry"` | `"warn_brethren"`);
   - `flags.trialOutcome` (`"won"` | `"lost"`).
8. **New unit data** (`assets/data/book2.json`):
   - **Chaff-devil** (Harvest-Born playable pet, joins at party level with full Lv 1–7 base kit + Lv 9 unlock);
   - **Baronial Man-at-Arms** (Human enemy);
   - **Lists Automaton** (Brass Automaton enemy, *Wound-Spring*);
   - **The Grey Knight** (Act II boss profile, `bearingDuel: true`, `rank: 1.7`).
   - Enemy `rank` climbs `1.35` → `1.45` → `1.55` → `1.7` across the four encounters.
9. **Sprites**: run `cd ashmere && node battlefield/scripts/prep-sprites.mjs --book wyrmtithe` once the 2 new standee PNGs exist (`baronial-man-at-arms`, `lists-automaton`). `chaff-devil` and `grey-knight` standees already exist.
10. **Deferred (still out of scope for Act II)**: **Hollowed Year** family (*Borrowed Time*), **Wyrm's Breath** and **Scorch-Smoke** combat weathers, and Ashmere-epilogue save import — all wait for Acts III–IV.

---

## Part 2: Narrative blueprint (no prose)

### Hub, map, and unlocks

- **Wyrmsfoot** (hub): transforms into a **tourney town** of pavilions, banners, and betting with an edge of menace (uses `bed-tourney-ground` at low volume). If the player reads Thorne's ledgers aloud in the square, Wyrmsfoot drops to **Ashen** (crossfades to `bed-wyrms-breath`; Ashen-exposure warning active if carrying 0 Gilt-grain).
- **Travelable from Act II start**: all six main spokes are now open — **Wyrmsfoot** (hub), **Greenwood**, **Tithe-Stone Shrine**, **Old Harrow Manor**, **Tourney Ground**, **Granary-Mill**, and **Gaunt's Keep** (open because the Trial is proclaimed and Thorne/Gaunt hold court).
- **Hidden spoke**: **Pip's Hideout** does not appear on the map until *The Back Paths* completes and Wren reaches **Trusting**. Once revealed, it sits inside the Greenwood with no Field Status (outside the greying).
- **Storylet surfacing**: reuses Ashmere's existing amber map-node lead pip, `rumor` field, and `choice-tag is-bottleneck` badge. No new UI.

### Beat sheet

1. **Act II opening** (Wyrmsfoot hub). The realm has split: the Grey Knight lodges at Gaunt's Keep, and the Trial of Two Knights is proclaimed for the end of the act. Free-roam opens across all six spokes.
2. **Core Leads & optional pet** (any order during free-roam):
   - ***The Back Paths*** (Greenwood — Core Lead, cannot be failed, only delayed): includes the **Back Paths skirmish** (Summer Thunder, Gaunt's road patrol). Completion raises Wren to **Trusting**, reveals **Pip's Hideout** on the map, and lets the player meet Pip (Pip is never in danger in Act II).
   - **Thorne's Audit** (Gaunt's Keep — Core Lead): reach Baroness Aveline Thorne's tithe-ledgers.
     - *Act I Old Harrow payoff*: if the player kept or blessed the grey fields in Act I, clean walk-in route; if they **burned** the fields, an alternate infiltration route is required (Guile/Insight check, or spending Gilt-grain / Banner Council standing). Either way, the player finds the exact same truth.
     - Confirms the four-year rush on Gaunt's order and reveals **the second column** (each field's gold tallied against a tithed child's name — damning, unexplained; Living Hoard not named, dragon's death held for Act III).
     - → immediately → **Nessa's guaranteed rhyme beat**: *"It's the salt again, isn't it? Someone's always paying behind the paying."* (subtly shaded by her Trust tier), followed by the Surveyor's realization line.
     - → immediately → **Pillar Choice: the ledgers**:
       - *(a) Read them out in Wyrmsfoot square*: commons enraged, Council turns Hostile, Trial crowd leans toward you, Wyrmsfoot drops to **Ashen**.
       - *(b) Give them back to Thorne as leverage*: Thorne becomes a quiet ally for the endings; Council splits away from Gaunt.
       - *(c) Keep them*: no immediate shift; becomes a strong card in Act III (Gaunt's public confession).
   - **The Chaff-devil** (Granary-Mill — optional/missable pet): boils up out of the golden threshing.
     - *Calm it* (Insight check or spend Gilt-grain): recruit the **Chaff-devil** (no fight).
     - *Disperse it*: optional combat encounter (Chaff-Gale); millers repay you in Gilt-grain, pet is missed.
     - Either way, **Granary-Mill** drops to **Greying** afterward.
   - **Tourney Prelims** (Tourney Ground — optional/pre-Trial skirmish or triggered on first Tourney Ground visit before the Trial): Gaunt's retainers and a clockwork sparring knight test the Tithe-Knight's claim in the lists.
   - **2 optional side quests** (any order, free-standing — see below).
3. Once both **Thorne's Audit** and ***The Back Paths*** are done: the **Mid-Act Flashpoint** becomes available at the hub / Tithe-Stone Shrine (lead pip + "Next step" rumor). Free-roam continues until triggered (Chaff-devil and side quests can still be finished).
4. **Mid-Act Flashpoint**: Lector Cassian Dray's double-tithe preaching catches on; the Ring Chapter gathers at the Tithe-Stone to **name a second child** (only threatened — no child is ever shown in danger). **Pillar Choice**:
   - *(a) Expose the rigging* (show the scorch-marks were made by hand): Ring Chapter splits toward Ambry; Banner Council turns Hostile.
   - *(b) Back Ambry in suspending all naming until the Trial*: Chapter standing holds, Dray is sidelined, Council standing untouched.
   - *(c) Let the naming stand and warn the Hedge-Brethren to hide the family*: Hedge-Brethren standing rises, second family flees safely, Wyrmsfoot's fear deepens.
5. Free-roam continues (finish any remaining side quests or the Chaff-devil) until the player enters the **Tourney Ground** to begin the Trial.
6. **Boss & Act Bottleneck: The Trial of Two Knights** (Tourney Ground). Full-squad **Bearing / Stance duel** against the **Grey Knight** (unharmable, speaks only formal Trial-rite words). **Losable — fails forward, no Retry button**:
   - **Win** (Bearing depleted to 0): the Grey Knight bows formally and withdraws to Gaunt's Keep; the commons follow the Tithe-Knight; Gaunt stays with the Grey Knight and the Council splits.
   - **Loss** (squad falls): the commons follow the Grey Knight; the Surveyor remains Tithe-Knight, but in Act III Wyrmsfoot is cold (some storylets close) and one extra district starts a tier lower. Wren and Hedge-Brethren beats are unaffected.
7. **Title card**: "Act III: *The Grey Harvest*" (full-bleed text, no art dependency) → Act III opens with the demonstration Collection at Gaunt's Keep (out of scope past this point).

**Field Status at the Act turn** (bible, restated):
- **Wyrmsfoot**: Greying (or **Ashen** if the ledgers were read aloud).
- **Granary-Mill**: drops to **Greying** after the Chaff-devil.
- **Gaunt's Keep**: stays **Gilded** (barons protect their own fields — evidence in itself).
- **Pip's Hideout**: no status (outside the greying).

### Encounters

| # | Encounter | Enemies | Family / weather | Rank | Notes |
|---|---|---|---|---|---|
| 1 | Chaff-devil dispersal *(optional)* | Chaff-devil (solo, Reseeding) | Harvest-Born, Chaff-Gale | 1.35 | Granary-Mill. Only fought if player chooses *Disperse* instead of *Calm*. Winnable; millers pay Gilt-grain. |
| 2 | Back Paths skirmish | Baronial Man-at-Arms ×1, Lists Automaton ×1 | Human, Brass Automaton; **Summer Thunder** | 1.45 | During *The Back Paths* in the Greenwood. Introduces Summer Thunder (DoT + Brass Automaton bonus). Winnable. |
| 3 | Tourney Prelims | Baronial Man-at-Arms ×2, Lists Automaton ×1 | Human, Brass Automaton; Gilded Noon | 1.55 | Tourney Ground lists before the Trial. Winnable; sets the tourney tone and previews the lists. |
| 4 | The Trial of Two Knights *(boss)* | The Grey Knight (solo, `bearingDuel: true`) | Boss (unharmable); Gilded Noon | 1.70 | Full-squad Bearing duel. Win = formal yield at 0 Bearing; Loss = fail-forward, no Retry. |

### Chaff-devil kit & Lv 9 unlocks

**Chaff-devil** (Harvest-Born, Disruptor / Blind & Attrition). Joins at the party's current level with its Lv 1–7 base kit already known (plus Lv 9 unlock at Lv 9):
1. **Husk Whip** (Lv 1) — basic Harvest-Born strike.
2. **Blinding Thresh** (Lv 2) — applies accuracy-down (Blind) to target for 2 turns.
3. **Winnowing Gust** (Lv 3) — area chip damage + brief accuracy-down across the enemy line.
4. **Reap the Blind** (Lv 5) — bonus damage vs. a Blinded / accuracy-debuffed target.
5. **Scatter-Husk** (Lv 7) — self-evasion for 1 turn + minor chaff DoT on attackers (synergizes with *Reseeding*).
6. **Golden Squall** (Lv 9, new) — heavy Harvest-Born finisher that refreshes accuracy-down on all foes.

**Lv 9 ability unlocks for existing squad members** (`unlockLevel: 9`):
- **Surveyor**: *Knight's Ward* — squad-wide brief damage reduction + clears 1 debuff on self.
- **Nessa**: *Salt-Ledger Critique* — applies damage-taken vulnerability (Shattered Guard) to target for 1 turn.
- **Wyrmling**: *Ember-Crest* — heavy Dragonkin strike that ignores evasion/accuracy penalties.
- **Wren**: *Dead-Fall Snare* — high-damage execution shot that extends an active Snare/Root by 1 turn.
- **Brass falcon**: *Mainspring Dive* — high-priority strike that deals bonus damage when *Wound-Spring* is active.

### Side quests

| Quest | Location | Hook | Reward |
|---|---|---|---|
| *The Tilt-Yard Ledger* | Tourney Ground | Ned Corrigan's sympathizers are skimming silver from Gaunt's tourney betting-books to fund escape wagons; settle it quietly or expose the ring | +1 Resolve, **Listsman's Wax-Seal** |
| *The Uncounted Bushel* | Granary-Mill / Pip's Hideout | Old Moll Tanner asks you to slip untithed mountain oats past the weigh-house so Pip's Hideout doesn't eat golden bread | +1 Grit, **Millstone Shard** |

Both free-standing: no ordering requirement against the Core Leads, the Flashpoint, or each other (*The Uncounted Bushel* can be turned in to Old Moll at the Granary-Mill edge if Pip's Hideout isn't unlocked yet).

### Act I & ledger carry-over reactivity

| Carried value | Act II payoff |
|---|---|
| Old Harrow fields (burned vs. kept/blessed) | Clean walk-in to Thorne's ledgers (kept/blessed) vs. alternate infiltration check or Gilt-grain/standing cost (burned) |
| Ashby parents (freed / custody / sanctuary) | Where they surface: sheltering via Old Moll's network (freed), held as quiet leverage by Gaunt at the lists (custody), or shielded by Ambry during Dray's Flashpoint (sanctuary) |
| Brass falcon (mended vs. returned) | Brief tactical/flavour nod if mended; if returned, Gaunt's falconer flies it across the Tourney Ground |
| Nessa's Trust tier | Subtly tones her guaranteed rhyme beat at Thorne's audit |
| The wyrmling | Draws hushed commons murmurs at the Tourney Ground ("Dragon's sign") opposite the Grey Knight |

### Guardrails (pre-spec audit, 2026-12-13 — all 8 kept, zero vetoes)

1. Mid-Act Flashpoint gates behind both Thorne's Audit and *The Back Paths* (Chaff-devil stays optional).
2. The Trial of Two Knights unlocks only after the Flashpoint resolves.
3. Pip's Hideout stays hidden until *The Back Paths* moves Wren to Trusting (*The Back Paths* can be delayed, never failed).
4. Burning Old Harrow's fields adds an alternate check or resource cost to reach Thorne's ledgers, never blocking the audit.
5. Calming the Chaff-devil requires an Insight check or Gilt-grain; dispersing it fights and misses the pet.
6. Entering an Ashen district with 0 Gilt-grain warns the player and starts fights slightly weathered (`-10%` starting HP), never blocking entry.
7. Losing the Trial fails forward with no Retry button; winning depletes Bearing for a formal yield while leaving the Grey Knight unharmed.
8. Zero auth/tokens/accounts (static GitHub Pages) and all bible content guardrails remain intact (no delivering Pip, no child in danger, Grey Knight ritual words only).

---

## Part 3: Asset and audio prompt pack

Full detail, including every ready-to-paste prompt, lives in [01-asset-pack-draft.md](../book2-act2-wayfinder/issues/01-asset-pack-draft.md). The Gemini handoff (paste-ready art sheet, Lyria batch, and wiring steps) is [02-gemini-asset-handoff.md](../book2-act2-wayfinder/issues/02-gemini-asset-handoff.md). Summary:

### Already exists — don't regenerate

- **Art (`assets/art/wyrmtithe/`)**: Wren Ashby, Grey Knight (portrait + boss standee), brass falcon, **chaff-devil** standee (`02-anchor-and-cast.md`), Edric Gaunt portrait, Ysolde Ambry portrait, Hedge-Brethren Scout standee (Act I pack).
- **Carried over from Ashmere**: Surveyor, Nessa Kestrel, wyrmling, `pier-mastiff`.
- **Audio (`assets/audio/wyrmtithe/`)**: `setpiece-wyrmtithe-title`, `bed-wyrms-breath`, `cue-wren-ashby`, `cue-grey-knight`, plus Act I's `bed-wyrmsfoot`, `bed-greenwood`, `bed-tithe-stone-shrine`, `bed-old-harrow`.

### New art needed (6 prompts, ready to paste)

- **Portraits** (4 speaking, non-combat faction figures): **Baroness Aveline Thorne**, **Lector Cassian Dray**, **Old Moll Tanner**, **Ned Corrigan**.
- **Standees** (2 combat-only enemies, `512×512`): **Baronial Man-at-Arms** (Human), **Lists Automaton** (Brass Automaton).
- **Pip Ashby**: deliberately no art (established precedent).

### New audio needed (7 tracks)

`bed-gaunts-keep`, `bed-tourney-ground` (also serves Wyrmsfoot's tourney-town hub state at low volume), `bed-granary-mill`, `bed-pips-hideout`, `cue-trial-of-two-knights`, `stinger-second-column`, `stinger-flashpoint-second-naming`.

### Deferred, out of scope for Act II

Hollowed Year / Smoke-Engine bestiary art, Act III–IV plates, and individual baron/faction leitmotifs remain deferred to Acts III–IV.
