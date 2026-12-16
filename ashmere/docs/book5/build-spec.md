# Book 5 Build Spec — *The Final Audit* (Acts I–IV)

> Assembled 2026-12-15. Rob asked for Book 5 to be written end to end with every open decision taken at the recommended option ("no interrupts, just accept all recommendations"). Canon: [Book 5 Story Bible](book5-bible.md) and the closed [Act I map tickets](../book5-act1-wayfinder/map.md). Where this spec is more specific than the bible, this spec wins.

## 0. Decisions taken here

| Question | Decision |
|---|---|
| Act I ticket 07: encounters & Weigh-Engine | 3 skirmishes (Pierhead Tally, Blanking Lintels, Garrick's Post-Raid on the *force* branch) + **The Harbour Weigh-Engine** boss. Boss is fail-forward: losing still advances, Veren Quill slips you the backdated writ. |
| Act I ticket 08: asset & audio pack | Every Book 5 art and music slot ships with an existing stand-in, so the book is playable now. §6 lists the net-new assets for Gemini by file path; dropping a file at that path replaces the stand-in with no code change for plates, portraits and district banners (they hide until the file exists). Unit sprites and arenas need a one-line path swap (§6). |
| Act I ticket 09: guardrail audit | §7 lists every guardrail. Rob pre-accepted all recommendations, so all are kept. |
| Acts II–IV per-act maps | Not run as separate wayfinders. The bible's beat outlines (§13) are built directly, with the encounter roster in §3. |
| Book 4 Mark names (bible placeholder `[Book 4 Mark]`) | Resolved by Book 4: Chain-Renewer / Sky-Settler / Anchor-Keeper / Lift-Sharer. |
| Book 4 carry-over | The Tallyman's ledger pre-fills Books I, II and IV from the completion records saved on this device (Book IV's end screen promises this). Book III has no saved record, so it defaults to `renew` / Seren Trusting. Book IV's "Commodore Spared/Exposed" is the Bailiff's Spare/Expose (she is Sera Lind). |
| Level band | Act I Lv 25 (boss 26) → Act II 26 (boss 27) → Act III 27 (boss 28) → Act IV 29 → finale 30. Level cap 30. Mastery Rank stays capped at VIII. |
| Core Stat cap | 17. Calling preset at Lv 25: primary 14, Resolve 12, other two 11. |

## 1. Engine

- `MAX_LEVEL` 25 → 30; validator level checks 25 → 30; Sheet Mastery numerals extended to VIII.
- New families (attacker strong vs / weak vs; passive):
  - **Assessor-Clerk** `assessor_clerk`: Humanoid / Critter. *Lead-Stamped*: −15% damage from an attacker carrying a debuff or DoT.
  - **Ledger-Construct** `ledger_construct`: Beast / Elemental. *Iron-Bound*: −15% direct damage; DoTs bypass.
  - **Chalk-Echo** `chalk_echo`: Magic / Aquatic. *Smudge*: +15% damage vs debuffed or DoT targets.
  - Mortal / Witness reuses Humanoid; Margin-Beast reuses Beast.
- New weathers: **Lamp-Clear** (no effect), **Chalk-Still** (−10% accuracy; Assessor-Clerk & Ledger-Construct +15%), **Lead-Squall** (5 rounds; −5% accuracy; Assessor-Clerk +20%, Beast +10%), **Vault-Hush** (Ledger-Construct & Chalk-Echo +15%), **Audit-Glare** (+5% accuracy; all three Keeping families +10%).
- Trinket **Collector's Ink-Seal**: +15% damage vs Assessor-Clerk, Ledger-Construct or Chalk-Echo.
- Finale reuses Book 4's lock machinery: three **Grey-Lead Seals** are objectives that never act; the **Triad** guardian is unharmable, swaps out after 4 rounds, is dragged back and rears back each time a Seal breaks. Phases fire at 1 and 2 Seals broken. **Sera Lind (Spare)** breaks one Seal before the fight starts (`startObjectivesBroken` 1).

## 2. State

- `$trueInk` (0–9, starts 1), `$ledgerStatus` (district → `named` / `weighed` / `blanked` / `sealed`), `$ledgerBook4Ending`, `$ledgerPell` (`trusting`/`sworn`/`wary`), `$ledgerPellStance` (`sky`/`ground`), `$ledgerBailiff` (`spare`/`expose`). Story flags live in `$flags` (`b5…`).
- Factions: **The Ashmere Remnant** `remnant`, **The Audit Bureau** `bureau`, **The Unwritten** `unwritten`.
- Districts (Book 5 ids): Acts I–II `b5-lantern-square` (hub), `b5-docks`, `b5-old-quarter`, `b5-sluice` (Sealed until Act II); Acts III–IV `margin-camp` (hub), `chalk-galleries`, `surety-vaults`, `unwritten-margin`; endgame `seat-of-the-ledger`. Crossing the breach hides the Ashmere nodes and shows the Keeping (one-way).
- **Blanked** districts: entering asks you to spend 1 True-Ink (clean) or push through (+1 Stillness). Fights in a Blanked district with 0 True-Ink start in Chalk-Still.
- Storylets now carry `book: "book5"` and only show in Book 5 (Book 1's Act I storylets would otherwise appear in Book 5's Ashmere).

## 3. Encounters

| Id | Act / where | Weather | Lv | Foes | Defeat |
|---|---|---|---|---|---|
| `book5:pierhead-tally` | I · Docks (Core Lead) | Chalk-Still if Blanked & 0 ink, else Lamp-Clear | 25 | Assessor, Surety-Post | retry |
| `book5:lintel-blankers` | I · Old Quarter (Core Lead) | as above | 25 | 2 Assessors | retry |
| `book5:post-raid` | I · Flashpoint, *force* only | Chalk-Still | 25 | 2 Assessors, Surety-Post | retry |
| `book5:weigh-engine` | I · Boss, Docks | Chalk-Still | 26 | Assessor escort, **Harbour Weigh-Engine** (phase at 50%) | **fail-forward** |
| `book5:sera-ambush` | II · Expose only | Lead-Squall | 26 | **Sera Lind** | retry |
| `book5:sluice-echoes` | II · Sluice (Core Lead) | Vault-Hush | 26 | 2 Chalk-Echoes | retry |
| `book5:roll-call` | II · Flashpoint, *ambush* only | Lead-Squall | 26 | 2 Assessors, Chalk-Echo | retry |
| `book5:darrow-slate` | II · Boss, Sluice | Lead-Squall | 27 | Assessor, Chalk-Echo, **Darrow Slate** (phase at 50%) | retry |
| `book5:gallery-echoes` | III · Chalk-Galleries | Vault-Hush | 27 | 2 Chalk-Echoes | retry |
| `book5:vault-keepers` | III · Surety-Vaults | Vault-Hush | 27 | Vault-Construct, Assessor | retry |
| `book5:sera-duel` | III · Expose only | Vault-Hush | 28 | **Sera Lind** | retry |
| `book5:blot-torch` | III · Flashpoint, *barricade* only | Chalk-Still | 27 | 2 Margin-Hounds, Chalk-Echo | retry |
| `book5:vault-censor` | III · Boss | Vault-Hush | 28 | Chalk-Echo, **Vault-Censor** (phase at 50%) | retry |
| `book5:seat-approach` | IV · skipped via margin-arch | Lead-Squall | 29 | Assessor, Margin-Hound | retry |
| `book5:seat-doors` | IV | Vault-Hush | 29 | Chalk-Echo, Vault-Construct | retry |
| `book5:final-audit` | IV · Finale | Audit-Glare | 30 | **Triad of Custodians** (guardian) + **Grey-Lead Seal** (objective ×3) | retry from scratch |

## 4. Beats (passage prefixes)

- **Start**: `PrologueSetup_Book5` → `B5_Ledger` (four-book ledger, pre-filled from saved endings; "Stamp as written" / amend drawer) → `B5_Stamp`.
- **Act I** `B5A1_`: Crossing (Fragment 5, Calling-worded terms) → Arrival (Cover, Foreclosure Writ) → Homecoming (Book I ending texture) → free roam: Core Leads *Pierhead Tally* (Veren Quill; Wren's step-out) and *Blanking Lintels* (Garrick; backdated date); side quests *Unclaimed Manifest* and *Quiet Lintel-Rubbings*; hearth vignettes; Sluice tease → Flashpoint *Garrick's Post-Raid* (ink ward / force / Cover) → Weigh-Engine → *Slate's Decree* → Act II.
- **Act II** `B5A2_`: Opening → *Legal Loophole* (Veren) → Bailiff entrance (Spare meeting / Expose ambush) → *Greaves's Survey-Tally* (Nessa's closure, 3 tiers) → Flashpoint *Roll-Call* (Tamsin's ink / Garrick's ambush / Veren's stay) → Darrow Slate → Breach farewell (Tamsin) → Act III.
- **Act III** `B5A3_`: Margin Camp → *Chalk-Galleries* (Seren's step-out; the Blank Gallery) → *Surety-Vaults* (Pell's step-out; Sera Lind's name: Spare returns it / Expose duel) → *Unwritten Margin* (Beryl & the Blot; Ink-moth; the Tallyman's trial → First Compact proof) → Flashpoint *The Blot's Torch* (Beryl's ink / let it burn / barricade fight) → Vault-Censor → All-hands beat → Act IV.
- **Act IV** `B5A4_`: Gate (main gate / margin-arch) → two approach fights → *The First Page* → *The Final Audit Hearing* (four Mark lines; Sera testifies if Spared; the Tallyman's proof) → finale → *The Master Ledger* (four columns, final) → ending → farewells (tiered) → pet roll-call → closing card *"The End — Final Account Closed"* → title.

## 5. Rewards & items

- Items: `open-account-fragment-5` (Crossing), `collectors-foreclosure-writ` (Arrival), `backdated-writ-copy` (Weigh-Engine either way), `greaves-survey-tally` (Act II), `sera-lind-name` (Act III), `first-compact-proof` (Act III).
- Side quests: *Unclaimed Manifest* → +1 Insight, +1 True-Ink, Tithe-Scale Coin. *Quiet Lintel-Rubbings* → +1 Resolve, +1 True-Ink, Poacher's Twine.
- Rest: full rest at the Tallow & Tin (Acts I–II) and at Margin Camp (Acts III–IV), any time (no per-act limit, so a run of retries can never strand a weakened squad); one-time rest at *The First Page*, a full rest after the Weigh-Engine loss, and before each Final Audit retry.
- Recruit: **Ink-moth** (Act III, optional) at the Act's level.

## 6. Assets for Gemini (all optional; stand-ins ship now)

> **Art: done (2026-12-15).** Every plate, portrait, district banner, unit sprite and arena below is in and wired. Sera Lind keeps Maren's unmasked sprite and Lantern Square keeps Book I's arena, both on purpose. The Triad sprite is scaled 1.3 so all three figures fit on a phone. **Music: done (2026-12-16).** All ten tracks are in `assets/audio/book5/` (web encodes in `book5/web/`), registered in `03-audio-tracks.js` and spotted in the Book 5 block of `04-audio-resolver.js`; `deploy.sh` ships `book5/web/`. Book 5 still borrows earlier books' cues and stingers where no new one was asked for.

**Drop-in (no code change; hidden until the file exists)** — `assets/art/book5/`:
- `plates/`: `title-book5`, `act1-crossing`, `act1-chalk-pier`, `act1-weigh-engine`, `act2-greaves-tally`, `act2-breach`, `act3-margin-camp`, `act3-blank-gallery`, `act3-tallyman-trial`, `act4-first-page`, `act4-final-audit`, `ending-renew`, `ending-break`, `ending-seat`, `ending-merge`, `closing-card`
- `portraits/`: `veren-quill`, `darrow-slate`, `archivist-beryl`, `the-blot`, `the-tallyman`, `the-triad`
- `districts/`: `margin-camp`, `chalk-galleries`, `surety-vaults`, `unwritten-margin`, `seat-of-the-ledger`

**Swap-in (change the path in `assets/data/book5.json`)** — current stand-in in brackets:
- `units/`: `assessor` [ashmere drowned-auditor], `surety-post` [ashmere vault-sentinel], `harbour-weigh-engine` [ashmere gate-engine], `chalk-echo` [ashmere stillness-eddy], `darrow-slate` [ashmere tithe-collector], `margin-hound` [ashmere brine-hound], `vault-construct` [ashmere vault-legionary], `vault-censor` [thornwinter amber-weir-sentinel], `grey-lead-seal` [book4 tension-lock], `the-triad` [thornwinter unnamed-sovereign], `ink-moth` [ashmere tallow-moth]
- `arenas/`: `chalk-pier-battle` [silt-docks], `lantern-ward-battle` [cloister-of-ash], `sluice-vault-battle` [drowned-vaults], `chalk-galleries-battle` / `surety-vaults-battle` / `unwritten-margin-battle` [sunken-archive], `seat-of-the-ledger-battle` [solstice-dais]

**Music** — current stand-in in brackets; registering the track and changing the id in the Book 5 block of `04-audio-resolver.js` swaps it in:
- beds: `bed-chalk-still` [bed-ward-fog-surge], `bed-keeping` [bed-sunken-archive], `bed-seat-of-the-ledger` [bed-solstice-dais]
- cues: `cue-the-custodians` [cue-unnamed-sovereign], `cue-sera-lind` [cue-commodore-unmasked], `cue-final-audit` [cue-grand-carillon]
- setpieces: `setpiece-book5-title` [setpiece-title-prologue], `setpiece-saga-epilogue` [setpiece-book4-epilogue]
- stingers: `stinger-surety-post` [stinger-foreclosure-writ], `stinger-name-spoken` [stinger-spoken-name]

## 7. Player-facing guardrails (all kept)

1. Three-unit squad, three moves, Lv 30 cap, Core Stat cap 17, one Trinket slot. No new Witness.
2. Crossing the Sluice breach is one-way until the epilogue: once you cross, the Ashmere districts leave the map.
3. The Collector of Surety Cover never breaks.
4. Benched Witnesses speak only in their one step-out until the all-hands beat before Act IV.
5. Entering a Blanked district costs 1 True-Ink or +1 Stillness. Ledger Status never moves on a timer.
6. The Ink-moth is missable; missing it means fighting the first Act IV approach.
7. Sera Lind is never a squad unit.
8. All four Final Audit columns are always available, and all spare Ashmere. The choice is final.
9. "Begin at Book V" is always on the title screen.
10. The Weigh-Engine is fail-forward; every other defeat is a retry. The finale retry starts from scratch.

## 8. As built (2026-12-15)

- Passages: `src/03-passages/book5-act1..4/` (117 passages, all spotted in `04-audio-resolver.js`).
- Book 5 Reconciliation Marks: Ledger-Keeper (`renew`), Ledger-Breaker (`break`), The Last Custodian (`seat`), Margin-Sharer (`merge`). Saved to `ashmere.book5.completion`.
- Pell's stance is read from Book IV's record (Sworn took the sky, otherwise the ground) and can be amended on the ledger.
- Blanked districts in play: Old Quarter (Garrick's *force* raid), Docks (Weigh-Engine loss), Chalk-Galleries (*let it burn*). Entry costs are paid once per district per act.
- The Ink-moth recruit opens the margin-arch, which skips `seat-approach`.
