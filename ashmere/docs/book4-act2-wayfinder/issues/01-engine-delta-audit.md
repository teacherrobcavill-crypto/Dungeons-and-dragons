# Audit what Act II needs beyond the Act I spec

- **Label**: `wayfinder:research`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act II map](../map.md)
- **Blocked by**: none

## Question

Find out, AFK, what the engine and data already support for Act II on top of [the Act I spec](../../book4/act1-handoff-spec.md), and what's missing:
- **Deck Duel**: can Book 2's Bearing / Stance duel (`battlefield/src/engine/battle.ts`, `bridge/session.ts`; used in `src/03-passages/book2-act2/40-flashpoint-and-trial.twee`) run a losable, fail-forward boss fight with an armed boss and boarding-automata adds, or does it only model an unharmable foe?
- **Wind-Born** family (*Gust-Shell*) and **Squall-Line** weather: the attacker-only family recipe and the weather data shape.
- **Wren's and Seren's Lv 19+ moves**: what their current pools reach, and where a new move slots in.
- **Pet recruit plumbing**: how the gilt-hare and songbird were made missable, to copy for the storm-kite.
- **Hub states**: how Book 2 or 3 swapped hub text and spoke availability mid-act (salvage-fleet occupation, the Signal-Loft appearing on a Trust tier).
- **Losable-boss consequences**: how Book 2's Trial loss fed later district tiers and faction hostility.

Route findings to tickets 02–06. Report gaps; don't decide behaviour.

## Resolution (2026-12-15)

Paths are relative to `ashmere/`. Facts and flattest options only; behaviour stays with tickets 02–06.

### 1. Deck Duel (→ tickets 06, 02)
- **The Bearing duel is a skin plus a no-Retry switch, not an "unharmable foe" mechanic.** `bearingDuel?: boolean` on the encounter (`battlefield/src/data/types.ts:271-275`) is copied into state (`engine/battle.ts:252`, `engine/types.ts:136-137`). The engine runs a normal HP fight. The Grey Knight's Bearing pool takes damage, and it hits back with `strike` / `knights_ward` / `concuss` (`assets/data/book2.json:522-537`, encounter at `:857-868`). Its "can't be harmed" status lives only in the prose (`src/03-passages/book2-act2/40-flashpoint-and-trial.twee:87`).
- **What the flag changes (UI only), applied to every enemy, not just the boss**:
  - The active enemy's HP bar is reskinned "BEARING n / max" (`hud/BattleHud.ts:1502, 1573-1588`).
  - The log reads "loses N Bearing" and "lowers their blade and yields" (`hud/formatters.ts:232-233, 367-371`; `BattleHud.ts:472`).
  - A KO plays a "YIELDS" callout instead of a fall (`stage/eventPlayer.ts:292-299`).
  - The victory kicker reads "Formal Yield" (`BattleHud.ts:1311`).
  - The defeat body text is hard-coded to the Trial: "The Trial is decided; the tale goes on." (`BattleHud.ts:1403-1411`).
  - **Retry is removed**, leaving only Continue (`BattleHud.ts:1428-1432`).
- **Armed boss, adds, weather and phases are already supported** by any encounter:
  - `enemies[]` takes several units (`types.ts:252-261`).
  - `startWeather` is the 5th `<<battleEncounter>>` argument (`src/03-passages/00-passage-widgets.twee:40-56`). It lasts its `duration` and then lapses (`engine/battle.ts:226-233, 1969-1970`).
  - A boss phase's `ensureWeather` re-asserts weather at an HP threshold (`battle.ts:1452-1486`).
  - `script` rules drive TELEGRAPH and weather-calling moves (`types.ts:228-250`).
- **Every fight can already fail forward.** The defeat overlay always has Continue, which writes HP back and plays `onLose` (`bridge/session.ts:371-377`). Whether a loss "fails forward" is decided entirely by what the Lost passage does. Precedents:
  - **Closest template**: Book 3's Act II Bottleneck `book3:trial-of-hospitality`. It has an armed boss and a Clockwork Bannerguard add, `scripted` AI, a phase with `ensureWeather: "thaw_gale"` (`assets/data/book3.json:936-990`), and normal HP. Its loss passage sets `$flags.book3TrialOutcome = "lost"`, drops two districts' `$hushStatus` and moves on (`src/03-passages/book3-act2/30-joren-raid-and-trial.twee:89, 105-117`). It **still shows Retry**.
  - Book 2 `hideout-vanguard` → `B2A3_Hideout_Scattered` (`book2-act3/30-hideout-ring-and-into-the-hill.twee:24, 38-48`).
  - Ashmere `Act2_Boss_Lost` (`act2/50-climax.twee:95-103`).
  - Retry-style Lost passages loop back to the fight instead (e.g. `B2A3_SmokeEngine_Retry`, `:172-180`).
- **Option (a), Bearing duel as is**: no engine change and no Retry. The cost is player-visible: the Brass Rigging adds also show a BEARING bar and "yield" instead of falling, the defeat text names "the Trial", and the victory reads "Formal Yield". Fixing that means scoping the skin to the boss unit and making the defeat copy data-driven (`BattleHud.ts`, `formatters.ts`, `eventPlayer.ts`), so it's not flat.
- **Option (b), normal HP fight + a fail-forward Lost passage** (the Book 3 Trial pattern): zero engine change. **Player-visible gap**: the defeat overlay offers **Retry Battle**, so the player only takes the loss by choosing Continue. That makes the loss opt-in.
- **Flattest way to get a real no-Retry loss without the Bearing skin**: add `noRetry?: boolean` to `EncounterDef`, copy it into state, and hide Retry when `bearingDuel || noRetry` at `BattleHud.ts:1428`, with a neutral defeat line. That's about 5 lines in 4 files plus a bundle rebuild. **Ticket 06 must pick** whether the Deck Duel shows Retry (b), shows no Retry with neutral copy (b + `noRetry`), or is skinned as a Bearing/yield duel (a).

### 2. Wind-Born / Gust-Shell and Squall-Line (→ tickets 03, 02)
- **Family recipe** (same as `drag_wrought` in [Act I spec](../../book4/act1-handoff-spec.md) Part 1 §3; mirror Hollowed Year / Unnamed Echo):
  - Append `wind_born` to `CANONICAL_FAMILY_IDS` / `CANONICAL_FAMILY_NAMES` (`battlefield/src/data/types.ts:8-46`) and the validator's `CANONICAL_FAMILIES` (`battlefield/scripts/validate-data.mjs:6-23`).
  - Add an attacker-only row to `FAMILY_MATRIX` (`engine/families.ts:21-39`; the 10-node cycle is untouched).
  - Add `FAMILY_COLORS` (`families.ts:63+`) and `FAMILY_PASSIVE_BRIEF` (`hud/formatters.ts:525-540`).
  - Add a `PassiveId` (`engine/types.ts:202-209`) and the passive code.
  - Add a `familyDisplayNames` entry in `book4.json` ("Wind-Born").
  - Rebuild.
- **Gap**: *Gust-Shell* has **no mechanical definition** anywhere (bible §10 and `docs/GLOSSARY.md:130` give only the name). Its strong/weak targets are also undecided. Where the code goes depends on the effect:
  - an attacker or defender damage modifier goes in `engine/damage.ts` (pattern: `:145-152, 232-249`);
  - a once-per-battle trigger goes in `engine/battle.ts` (pattern: Harvest-Born `:1555-1563`, Hollowed Year `:1419-1433`).
  - **Ticket 03 decides.**
- **Weather shape** (`assets/data/core.json` `weathers`): `{ id, name, duration, description }` plus any of `accuracyMod`, `healingMod`, `flatDamageReduction`, `endOfRoundDamage {family, base}`, `countsAsStatus`, `shortenHostileDotsBy`, `familyDamageBonus {family: n}`, `preventStunAndRoot` (`data/types.ts:63-70`). The validator checks that family keys are canonical (`validate-data.mjs:93-140`), so `wind_born` must land first if Squall-Line buffs it.
- **Templates to copy**:
  - **Summer Thunder** (`core.json:64`): `endOfRoundDamage` brass_automaton 6 plus `familyDamageBonus` brass_automaton 0.15. That's a natural "Squall-Line favours the Commodore's Brass Rigging" shape.
  - Chaff-Gale (`:54`): accuracy −0.1 plus a family bonus.
- **Visuals**: Summer Thunder has **no** `EXTRA_WEATHER_VISUALS` entry, so it renders as clear (`stage/weather.ts:146-219`). Squall-Line needs a one-line alias (e.g. spread `WEATHER_PRESETS.cleansing_rain` or `arcane_winds`) to look stormy. Otherwise it falls back to clear.

### 3. Wren's and Seren's pools (→ ticket 02)
- **Wren** `book2:wren-ashby` (humanoid). Pool: Lv 1/2/3/5/7/9/11, topping out at **Hill-Path Volley (11)** (`assets/data/book2.json:231+`; copied unchanged in `book3.json:243-290`). Book 3 gave her nothing new.
- **Seren** `book3:seren-frostbell` (humanoid). Pool: three Lv 1 moves plus **Shatter Chime (13)** (`book3.json:435-470`).
- Ability definitions live in `core.json` `abilities` (e.g. `hill_path_volley` `:1722`, `shatter_chime` `:2050`). Pools filter by `unlockLevel <= level` (`bridge/campaign.ts:346`; level-up learn at `engine/battle.ts:2126`; HUD lock label at `hud/BattleHud.ts:1107`).
- **Slot**: add the new ability to `core.json`, then append `{ "id": …, "unlockLevel": 19 }` to the end of each unit's `abilityPool` in `book4.json`'s re-included copy (Act I spec §1, §7 pattern). Both units have gaps between their top move and Lv 19 (Wren 12–18, Seren 14–18); there's no need to fill them.

### 4. Missable pet plumbing (→ tickets 03, 04)
- **The pattern** (identical in both books):
  - A `STORYLETS` entry in `src/00-config/01-domain.js` with an `act`, `district`, `passage` and `isAvailable` that is true until `$flags.<pet>Outcome` is set. Gilt-hare `:1798-1808`; songbird `:1359-1368`.
  - **Missability comes free**: `getAvailableStorylets` only lists storylets whose `act === v.act` (`:2437-2446`), so once the act moves on, the offer is gone.
  - **Flags**: `giltHareOutcome` / `recruitedGiltHare` (`:837-838`); `songbirdOutcome` / `recruitedSongbird` (`:851-852`).
  - **Keep passage**: sets both flags and calls `setup.battle.recruit(unitId, { scaleToMedian: true, minLevel: N })` (`book2-act3/20-costs-hare-and-side-quests.twee:69-73`; songbird `book3-act1/20-masque-and-alderwick.twee:60-65`; recruit in `src/00-config/06-battle.js:150-160`).
  - **Decline passage**: sets only the outcome (`:83-85`).
- **Later payoff** is a plain flag read. The gilt-hare's route shortcut is `$flags.flankBreachKnown && $flags.giltHareOutcome === "kept"` (`book2-act4/10-the-living-hoard.twee:6`), with hub flavour at `book2-act1/10-arrival-and-hubs.twee:207`. `setup.domain.hasCompanion` (`01-domain.js:1027+`) checks the roster.
- **For the storm-kite**: `stormKiteOutcome: "sheltered" | "let_go"` plus `recruitedStormKite`, a `b4a2_storm_kite` storylet (`act: 2`, Admiralty Yards), and the wind-path shortcut read as a flag. **Gap**: the storm-kite's unit (`book4:storm-kite`, `wind_born`) and its kit don't exist yet (ticket 03).

### 5. Hub states and spoke availability (→ tickets 04, 05)
- **Hub text** is a plain `<<if>>` ladder in the hub passage on `$act`, `$flags` and district status, newest state first. See `Hub_Wyrmsfoot` (`book2-act1/10-arrival-and-hubs.twee:64-100`), which branches on `isWyrmsfootCold`, `$act >= 3 && collectionComplete`, `$act >= 2 && trialOutcome`, `$act >= 2`, and so on. Book 3 branches on Hush Status (`book3-act1/10-arrival-and-hubs.twee:27-36`).
- **Act-wide state swaps**: an `applyB2Act3Opening` / `applyB3Act3Opening` helper (`01-domain.js:998-1007, 1225`) runs from the act's opening passage (`book2-act3/10-opening-and-collection.twee:4`). Book 4 Act II's Chainhead occupation needs only an `$act >= 2` branch in `Hub_Chainhead` plus, optionally, an `applyB4Act2Opening` setting `chainStatus`.
- **Spoke availability**: district fields in `DISTRICTS` (comment at `01-domain.js:114-118`):
  - `barred` + `openFromAct` (Granary-Mill `:201-214`; read at `02-region-map.js:69`);
  - `hiddenUntilFlag` / `hiddenWhenFlag` (Pip's Hideout `:216-228`; Book 3 Bell-Vault `:340-352`; filtered at `02-region-map.js:19-42`, one block per book, so `book4` needs its own block, as Act I spec §11 already lists).
- **Pip's Hideout did not key off a Trust tier.** The same passage that raised Wren to Trusting set `$flags.backPathsComplete = true` (`book2-act2/20-core-leads.twee:35-37`). Trust tiers are derived helpers (`wrenTrustTier` `:988-993`, `serenTrustTier` `:1199-1204`) and are never used for map visibility.
- **Flattest for the Signal-Loft**: *The Extra Place*'s passage sets `$flags.signalLoftOpen = true` alongside Pell's trust bump, and the district gets `hiddenUntilFlag: "signalLoftOpen"` plus a `DISTRICT_ORDER_BOOK4` entry.

### 6. Losable-boss consequences (→ ticket 05)
- **How Book 2 stored the Trial loss**: `$flags.trialOutcome = "lost"` plus `$pillars.W5 = "lost"` in `B2A2_Trial_Lost` (`book2-act2/40-flashpoint-and-trial.twee:107-110`). There's **no faction change on loss**; a win gives `adjustFaction("brethren", +1)` (`:95`).
- **How Book 2 read it later**:
  - `applyB2Act3Opening` drops the Tourney Ground to Ashen (`01-domain.js:1006`).
  - `applyB2CollectionAftermath` lifts it back (`:1012-1019`).
  - `isWyrmsfootCold` swaps hub text (`:1022-1025`).
  - Act III prose checks the flag directly (`book2-act3/10-opening-and-collection.twee:8, 13, 113, 139, 164`; `30-hideout-ring-and-into-the-hill.twee:8`).
- **Book 3 shortcut**: Book 3's Trial writes the district drops directly in the Lost passage, with no helper (`book3-act2/30-joren-raid-and-trial.twee:107-109`).
- **Gap: there's no "hostile district" mechanic.** Districts never gate on faction Standing. "Hostile" exists only as a Standing label (score −2, `factionTierLabel` `01-domain.js:2536-2541`; `adjustFaction` clamps to −2..2, `:2482-2486`) and as hub flavour (the cold Wyrmsfoot).
- **Flattest Deck Duel loss**: in the Lost passage, set `$flags.deckDuelOutcome = "lost"`, `adjustFaction(v, "admiralty", -2)` (shows Hostile), and drop the chosen extra district's `$chainStatus` one tier (Book 3 style, inline). Then add an `<<if>>` branch to the Admiralty Yards hub for Act III.
- **Gaps for tickets 05/06**: which "extra district" drops, and what "hostile" actually blocks, if anything beyond text and Standing.
