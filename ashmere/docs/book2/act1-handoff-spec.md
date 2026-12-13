# Book 2 Act I (*The Named Child*) — Handoff Spec

*Source: [Book 2 Act I wayfinder](../book2-act1-wayfinder/map.md), tickets 01–09. Canon: [Book 2 Story Bible](book2-bible.md), especially §13 Act I — not re-litigated here.*

This is a build-ready spec, prose-free throughout. Opus writes all finished prose from this document.

---

## Part 1: Engineering milestones

1. **New book pack**: add `assets/data/book2.json` with `"bookId": "book2"`. The loader/validator/campaign layers already support multiple books by filename stem and `bookId` parameter — no code changes needed there.
2. **Sprites**: run `prep-sprites.mjs --book book2` once art exists (art currently lives under the `wyrmtithe` art-folder slug — see the naming note in Part 3).
3. **Passage naming**: give Book 2's Twee passages a non-colliding prefix (e.g. `Act1B2_...`) in the flat `src/03-passages/` tree. No "book folder" convention exists; naming discipline is the only safeguard.
4. **Fresh-start call site**: `src/00-config/06-battle.js` hardcodes `bf.createDefaultCampaign("ashmere")` / `createStoryCampaign("ashmere")`. Book 2's "Begin at Book II" flow needs its own call site passing `"book2"`.
5. **Level cap**: set `book2.json`'s `levelCap` to 8 (a one-line data value; engine ceiling is `MAX_LEVEL = 25`, far above). Update `combat-v2.test.ts:30`, which is pinned to Ashmere's `levelCap: 6`.
6. **Mastery Rank**: expose the engine's existing `rank` multiplier (currently an invisible enemy-difficulty dial, `1.0` default for player units) as a player-facing discrete tier. Rank I at Lv 7 sets `rank` to `1.1`; Rank II at Lv 8 sets it to `1.2`. New HUD badge (Roman-numeral, on the unit portrait) and one new Sheet line ("Mastery Rank II — a small boost to Power and Speed"); no raw numbers shown.
7. **New abilities** (data entries against each unit's `abilityPool`, `unlockLevel: 7`): Surveyor, Wren, the brass falcon, Nessa ("Measured Dose" — heal + clear one negative status), the wyrmling ("Dragon's Sign" — squad-wide Power buff for a turn). Wren's and the falcon's full 5-move pools are specified in Part 2.
8. **Family matrix** (AFK, code-level, not data): `battlefield/src/data/types.ts`'s `CANONICAL_FAMILY_IDS`/`FamilyId` union and `battlefield/src/engine/families.ts`'s `FAMILY_MATRIX` are a closed single-cycle graph (one strong/one weak per family), duplicated in `validate-data.mjs`'s own family-name allowlist. Net new families: **Brass Automaton** and **Harvest-Born** only — "Human" reuses the existing "humanoid" family (displayed as "Human" via Book 2's own `weatherDisplayNames`-style per-book renaming), and "Beast" is reused unchanged (its real passive stays **Enrage**; *Pack / Quarry* is flavor text only, not a second mechanical passive). Extend the matchup cycle from 10 to 12 nodes by inserting Brass Automaton and Harvest-Born next to their nearest narrative relatives (Mechanical, Elemental); let matchups against distant Ashmere families fall out of that construction rather than hand-balancing each pair (balance is deferred, per the bible). Add `FAMILY_COLORS` and `CANONICAL_FAMILY_NAMES` entries for both, plus `PASSIVE_LABELS` for *Wound-Spring* and *Reseeding*. Rebuild the battlefield JS bundle.
9. **New passives** (engine code, not data): **Wound-Spring** (Brass Automaton) — below 50% HP, a one-time non-stacking flat Power bump for the rest of the fight. **Reseeding** (Harvest-Born) — once per battle, the first time a unit would drop to 0 HP, it survives at 1 HP instead. Both are new mechanics; Reseeding is also the Greyman's boss-phase trigger (Part 2).
10. **Weather data** (`core.json`, shared across books): add **Gilded Noon** (no modifiers — pure Field-Status/flavor signaling) and **Chaff-Gale** (`-10%` accuracy, `+10%` `familyDamageBonus` for Harvest-Born). Both fit the existing weather-data shape with no new fields.
11. **New state fields** (SugarCube `$`-variables, none exist today): `$ending` (Ashmere's closed account), a Reconciliation Mark field, and a fragment-1 field/flag — all three read by the Tallyman's ledger page and consumed by Part 2's payoff beats. Core-Lead-completion, Flashpoint-fired, and fields-choice-pick are plain boolean/enum entries in the existing `flags` bag.
12. **Ledger-page tier helper**: Nessa's trust tier isn't bucketed anywhere yet; wrap the existing generic `factionTierLabel()` helper around `npcs["nessa-kestrel"].trust` for the ledger page's display.
13. **New enemy unit data**: Hedge-Brethren Scout (Human), Woodland Cur (Beast — reuses the existing `pier-mastiff` art asset), Harrow Grounds-keeper (Harvest-Born, cut-down single-revive Reseeding), the Greyman (Harvest-Born, full two-phase Reseeding, boss). `rank` climbs 1.0 → 1.05 → 1.15 → 1.3 across the hunt skirmish → Wren's ambush → Old Harrow skirmish → the Greyman.
14. **Naming flag for a human sanity check**: existing art/audio folders use the slug `wyrmtithe`; this spec's game-data `bookId` is `book2`. Two different IDs for two different purposes — nothing here depends on them matching, but confirm before `assets/data/book2.json` is created.

---

## Part 2: Narrative blueprint (no prose)

### Fresh start — "Begin at Book II"

- Title screen: `[[Begin at Book II|PrologueSetup_Book2]]`, same position as Ashmere's `Begin the Survey`. Always available — no Book 1 completion required.
- Leads into the same Calling-selection flow as Book 1, then the Tallyman's ledger page.
- **Ledger page** (single-column, mobile-first): Ashmere's ending and Nessa's Trust tier each shown pre-selected to the detected value from a completed save; one-tap "Stamp as written" button; a "Choose differently" disclosure expands into manual radio groups. No completed save → same page, skips straight to manual selection with `renew` + Warm pre-selected.
- **Starting kit**: Lv 7. Calling stat spread — primary stat 5, other three Core Stats at 3 each (Ex-Warden: grit 5/insight 3/guile 3/resolve 3; Archivist: insight 5/grit 3/guile 3/resolve 3; Fixer: guile 5/grit 3/insight 3/resolve 3). One starting Field Trinket: the **Tallyman's Chalk-Mark**. Only the wyrmling present at the very start; Nessa and the wyrmling both carry their full existing Ashmere kits plus their new Lv 7 move (Part 1, #7).

### Hub and map

- **Wyrmsfoot** (hub): two-stage flavor text — bright festival-day through the early beats, sours visibly (text only, one audio mood-shift on the same bed) right after the Flashpoint fires, independent of which Pillar Choice is taken.
- All six spokes show as map nodes throughout Act I (Ashmere's always-show-every-node convention). **Travelable**: Greenwood, Tithe-Stone Shrine, Old Harrow Manor. **Locked**, teased: Gaunt's Keep ("The Knight has no cause to let you in — not yet."). **Barred**, generic lock text: Tourney Ground, Granary-Mill.
- Storylet surfacing reuses existing UI as-is: amber map-node lead pip, the `rumor` field as hub flavor text / map inspector "Next step: …" line, `choice-tag is-bottleneck` badge for Core Leads. No new UI.

### Beat sheet

1. **Arrival** (cutscene). Gaunt publicly hands the hunt to the Surveyor. One ending-shaded flavor line from Gaunt (renew=diplomatic, break=wary, seat=reverent, merge=uneasy). Commons' hailing reaction to the wyrmling, worded per its carried Ashmere fate.
2. **Free-roam opens** (Greenwood, Shrine, Old Harrow Manor travelable).
   - 3 Core Leads, any order: Wren's ambush (Greenwood), the brass falcon (mend/return), the Shrine anomaly (Ambry: "barely four harvests past").
   - 2 optional side quests, any order, free-standing against the main thread and each other: ***The Keeper's Doubt*** (Shrine) and ***Old Debts*** (Greenwood) — see below.
   - Nessa's opening tone keyed to her carried Trust tier (Warm/Guarded/Strained — bible §8, unchanged).
3. Once all 3 Core Leads are done: the Flashpoint becomes available at the hub (lead pip + "Next step" rumor). Free-roam continues until the player triggers it — side quests can still be finished.
4. **Flashpoint fires**: the Ashby parents in the stocks. Pillar Choice: free / baronial custody / Shrine sanctuary. Hub tone sours (see above).
5. Free-roam continues (finish any remaining side quests) until the player travels to Old Harrow Manor.
6. **Boss**: the Greyman of Old Harrow (Harvest-Born, Chaff-Gale). Two phases split by Reseeding — phase 1 is a normal fight; at 0 HP he revives at 1 HP with a dedicated telegraph beat; phase 2 follows. **Retry on loss**, not fail-forward.
7. → immediately → **Pillar Choice**: the grey fields (burn / keep / bless) — no hub return.
8. → immediately → **Bottleneck**: Tithe Day. The Grey Knight emerges; Gaunt kneels; no fight.
9. **Title card**: "Act II: *Two Knights*" (full-bleed text, no art dependency) → hub reconfigures (Tourney Ground and Granary-Mill unlock — out of scope past this point).

**Field Status at the Act turn** (bible, restated): Old Harrow goes Greying → Ashen unless the fields were burned; Wyrmsfoot goes Gilded → Greying.

### Encounters

| # | Encounter | Enemies | Family / weather | Rank | Notes |
|---|---|---|---|---|---|
| 1 | Hunt skirmish | Hedge-Brethren Scout ×N, Woodland Cur ×N | Human, Beast | 1.0 | On the path into the Greenwood, before Wren's ambush. Winnable, not fail-forward. |
| 2 | Wren's ambush | Wren Ashby (solo) | Human | 1.05 | Greenwood terrain; fails forward — outcome doesn't gate her joining. Uses her real joined kit (below) as a preview. |
| 3 | Old Harrow skirmish | Harrow Grounds-keeper ×N | Harvest-Born | 1.15 | Manor approach, immediately before the Greyman on the same visit. One Grounds-keeper has a cut-down (single-revive) Reseeding. |
| 4 | The Greyman (boss) | The Greyman of Old Harrow | Harvest-Born, Chaff-Gale | 1.3 | Two phases (full Reseeding). Retry on loss. |

### Companion kits (new to Act I)

**Wren Ashby** — poacher-skirmisher, snare-then-execute. Joins at the party's current level (always Lv 7 in Act I), full kit already known:
1. Sling Shot (Lv 1) — basic ranged attack.
2. Snare Line (Lv 2) — roots/slows a target, 2 turns.
3. Back-Path Slip (Lv 3) — reposition, a turn of evasion.
4. Culling Shot (Lv 5) — bonus damage vs. a snared/rooted target.
5. Brush the Trail (Lv 7, new) — upgrades Snare Line to hit two targets.

**Brass falcon** (Brass Automaton) — mark-then-execute. Same join-level rule as Wren:
1. Harrying Dive (Lv 1) — basic aerial attack, brief accuracy debuff.
2. Mark the Prey (Lv 2) — "Marked" tag; squad attacks vs. it get a small bonus.
3. Wind-Rider (Lv 3) — self-buff, a turn of evasion/speed (synergizes with Wound-Spring).
4. Clockwork Shriek (Lv 5) — area accuracy-down.
5. Talon Strike (Lv 7, new) — guaranteed crit vs. a Marked target.

### Side quests

| Quest | Location | Hook | Reward |
|---|---|---|---|
| *The Keeper's Doubt* | Tithe-Stone Shrine | Ambry privately questions a tithe-roll entry, unrelated to the anomaly | +1 Insight, **Tithe-Scale Coin** |
| *Old Debts* | Greenwood | A Hedge-Brethren smallholder needs a snared pig recovered before the hunt finds it | +1 Guile, **Poacher's Twine** |

Both free-standing: no ordering requirement against the Core Leads, the Flashpoint, or each other.

### Ledger-page payoffs, locked for Act I

| Carried value | Act I payoff |
|---|---|
| Nessa's Trust tier | Her Arrival/opening tone (bible §8, unchanged) |
| Ashmere's ending | One Arrival flavor line from Gaunt, tonally shaded (renew/break/seat/merge) |
| Reconciliation Mark | A one-time aside inside the existing side-quest content (Greenwood or Old Harrow); flavor only, no mechanical effect |
| The wyrmling | Wording of the commons' Arrival hailing reaction, shaded by its carried Ashmere fate |

### Guardrails (pre-spec audit, no vetoes)

1. The Flashpoint is gated behind all 3 Core Leads.
2. Gaunt's Keep, Tourney Ground, and Granary-Mill are locked/barred for all of Act I.
3. No hub return from the Greyman fight through Tithe Day — one locked sequence.
4. Losing the Greyman is a Retry, not a fail-forward or branch.
5. Lv 7 Calling stat spreads are fixed presets — no manual allocation at character creation.

No auth, no tokens, no accounts anywhere in Act I — consistent with Book 2's static, no-auth GitHub Pages deployment.

---

## Part 3: Asset and audio prompt pack

Full detail, including every ready-to-paste prompt, lives in [08-asset-pack-draft.md](../book2-act1-wayfinder/issues/08-asset-pack-draft.md). Summary:

### Already exists — don't regenerate

- **Art** (`assets/art/wyrmtithe/`): Wren Ashby and Grey Knight portraits + standees, brass falcon standee — drafted in `art-prompts/book2/02-anchor-and-cast.md`.
- **Carried over from Ashmere, unchanged**: the Surveyor, Nessa Kestrel (unit + portrait), the wyrmling (unit only — never speaks, never needs a portrait).
- **Audio** (`assets/audio/wyrmtithe/`): `setpiece-wyrmtithe-title`, `bed-wyrms-breath`, `cue-wren-ashby`, `cue-grey-knight` — all four drafted in `music-prompts/book2/02-first-batch.md`, covering Arrival and the Tithe Day Bottleneck.

### New art needed (6 prompts, ready to paste)

- **Portraits** (no standee — speaking, non-combat): Lord Marshal Edric Gaunt, Mother Ysolde Ambry.
- **Standees** (no portrait — combat-only): the Greyman of Old Harrow (boss, 768px), Hedge-Brethren Scout, Harrow Grounds-keeper.
- **Woodland Cur**: reuses Ashmere's existing `pier-mastiff` asset — no new art.
- **District banners** (4, added after implementation): Wyrmsfoot, the Greenwood, the Tithe-Stone Shrine, Old Harrow Manor. The Greenwood and Old Harrow files double as battle backdrops. Prompts: [`art-prompts/book2/03-act1-district-banners.md`](../../art-prompts/book2/03-act1-district-banners.md).
- **The Ashby parents**: no art, following Pip Ashby's established no-art precedent (unnamed, one non-violent scene, prose carries them).

### New audio needed (7 tracks)

`bed-wyrmsfoot`, `bed-greenwood`, `bed-tithe-stone-shrine`, `bed-old-harrow`, `cue-greyman`, `stinger-greyman-reseed`, `stinger-flashpoint-stocks`. The hub's souring is a mood-shift on `bed-wyrmsfoot` (one file, not two); the grey-fields choice continues `bed-old-harrow`/`cue-greyman` straight through from the boss fight (no separate stinger — it's one locked sequence with no hub return).

### Deferred, out of scope for Act I

Gaunt's and Ambry's leitmotifs stay under the sonic bible's "factions and barons" placeholder — not reopened here.
