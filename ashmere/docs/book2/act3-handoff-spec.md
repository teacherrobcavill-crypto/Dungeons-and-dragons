# Book 2 Act III (*The Grey Harvest*) — Handoff Spec

*Source: [Book 2 Act III wayfinder](../book2-act3-wayfinder/map.md). Canon: [Book 2 Story Bible](book2-bible.md) §13 Act III and [ticket 11](../book2-wayfinder/issues/11-act3-beat-outline.md) — not re-litigated here.*

This is a build-ready spec, prose-free throughout. Opus writes all finished prose from this document.

---

## Part 1: Engineering milestones

1. **Level cap & Mastery Rank V–VI**: raise `assets/data/book2.json`'s `levelCap` from `10` to `12`. Extend Mastery Rank tier mapping on `rank`: Rank V at Lv 11 (`rank: 1.5`), Rank VI at Lv 12 (`rank: 1.6`). Same HUD Roman-numeral portrait badge and single Sheet line ("Mastery Rank VI — a seasoned boost to Power and Speed"; no raw numbers).
2. **New Lv 11 abilities** (data entries against each playable unit's `abilityPool`, `unlockLevel: 11`): Surveyor, Nessa, the wyrmling, Wren, the brass falcon, Chaff-devil, and the newly recruitable Gilt-hare. Full Gilt-hare kit and all seven Lv 11 moves are specified in Part 2.
3. **New family — Hollowed Year** (AFK, code-level, not data): add `"hollowed_year"` to `battlefield/src/data/types.ts` (`CANONICAL_FAMILY_IDS`/`FamilyId`) and `validate-data.mjs`'s family allowlist. Extend `FAMILY_MATRIX` in `battlefield/src/engine/families.ts` from 12 to **13 nodes** by slotting `hollowed_year` next to its nearest narrative relatives (Undead/Magic); let distant matchups fall out of that construction. Add `FAMILY_COLORS`, `CANONICAL_FAMILY_NAMES`, and `PASSIVE_LABELS` for *Borrowed Time*. Rebuild the battlefield JS bundle.
4. **New passive — Borrowed Time** (engine code, not data): once per battle, when a Hollowed Year unit drops below 50% HP, it slips out of the present — gaining 1 round of untargetable evasion (`borrowed_time_slip`, reusing `avoidsAllAttacks: true` plumbing) and returning the following round with a temporary Speed bump (`+25%` Speed for 2 rounds).
5. **New weathers** (`assets/data/core.json`, shared across books):
   - **Scorch-Smoke** (`scorch_smoke`): `endOfRoundDamage` (`base: 8`, `family: "brass_automaton"`), `accuracyMod: -0.05`, `familyDamageBonus: { "brass_automaton": 0.15 }` — fake dragon-smoke that still burns and empowers Brass Automata.
   - **Wyrm's Breath** (`wyrms_breath`): `familyDamageBonus: { "hollowed_year": 0.2 }`, `healingMod: -0.25` — cold years-fog that empowers Hollowed Years and dampens healing.
   - Both fit the existing weather schema with zero engine changes.
6. **Passage naming**: use the `Act3B2_...` prefix in `src/03-passages/` (consistent with `Act1B2_...` and `Act2B2_...`).
7. **New state fields** (plain entries in the existing `flags` / `npcs` / map bags):
   - `flags.collectionComplete` (boolean; rejoins the Trial-loss branch), `flags.gauntFateChoice` (`"public_confession"` | `"thorne_retire"` | `"shrine_sanctuary"`);
   - `flags.whatItCostsComplete` (boolean), Wren Trust tier bump (`wrenTrust: "sworn"` if Surveyor stays through *What It Costs* without dismissing her, else remains `"trusting"`);
   - `flags.giltHareOutcome` (`"kept"` | `"let_run"`), `flags.recruitedGiltHare` (boolean), `flags.flankBreachKnown` (boolean);
   - `flags.act3FlashpointChoice` (`"shrine"` | `"thorne"` | `"greenwood"`; if `"greenwood"`, hide `pips-hideout` spoke);
   - `flags.smokeEngineDefeated` (boolean).
8. **New unit data** (`assets/data/book2.json`):
   - **Gilt-hare** (Beast playable pet, Enrage passive, joins at party level with full Lv 1–9 base kit + Lv 11 unlock);
   - **Hollowed Year Wisp** (Hollowed Year enemy, *Borrowed Time*);
   - **Furnace-Tender** (Human enemy);
   - **The Smoke-Engine** (Brass Automaton boss, 768px, *Wound-Spring*, two-phase bellows reveal at 50% HP, Scorch-Smoke, Retry on loss).
   - Enemy `rank` climbs `1.75` → `1.85` → `1.95` → `2.1` across the four encounters.
9. **Sprites**: run `cd ashmere && node battlefield/scripts/prep-sprites.mjs --book wyrmtithe --boss smoke-engine` once the 3 new standee PNGs exist (`smoke-engine`, `hollowed-year-wisp`, `furnace-tender`). `gilt-hare` standee already exists.
10. **Deferred (out of scope for Act III)**: Act IV's **Inside the Hill** endgame node, the three collection-lines objective fight against the Grey Knight, the four Reconciliation endings, epilogue/Leap, and Ashmere-epilogue save import.

---

## Part 2: Narrative blueprint (no prose)

### Hub, map, and Field Status

- **Harvest season opening**: Wyrmsfoot moves into its greying/ashen state (sour bread, empty stalls). If the player **lost the Trial of Two Knights** in Act II, Wyrmsfoot starts **cold** (hub side-storylets closed) and one extra district starts a tier lower until the demonstration Collection at Gaunt's Keep breaks the commons' faith in the Grey Knight.
- **Map spokes**: all six main spokes remain travelable; **Pip's Hideout** remains visible until/unless the player chooses *Deeper into the Greenwood* at the Flashpoint (which removes the Hideout spoke). **The Greenwood** stays **Gilded** throughout Act III (poachers never ate the barons' bread).
- **Ashen exposure**: Gaunt's Keep drops to **Ashen** immediately after the Collection, and Wyrmsfoot drops to **Ashen** (if not already Ashen from Act II). Entering any combat in an Ashen district with `0` Gilt-grain applies Act II's `weathered: true` (`-10%` starting HP + warning banner) without blocking entry.

### Beat sheet

1. **Act III opening & mandatory lead — The Demonstration Collection** (Gaunt's Keep). Opens Act III before mid-act free-roam unlocks:
   - Arrive to the aftermath (`cue-collection-aftermath`, **Collection Aftermath skirmish** against Hollowed Year Wisps in **Wyrm's Breath**).
   - **Aged Gaunt** (`edric-gaunt-aged.webp`) survives, aged forty years overnight and broken; the household elders are reported *"gone to dust"* (never shown).
   - **One woken sleeper** (the oldest tithed child, unaged after generations; no art, prose carries her) walks down from the Hill.
   - **The dragon's death revealed**: Aged Gaunt confesses the dragon was staged (smoke, roars, scorched ring); the woken sleeper confirms (*"The Dragon was already dying when they walked me up."*).
   - **Pillar Choice: Gaunt's fate** (no harm shown):
     - *(a) Public confession in Wyrmsfoot*: Council collapses, commons rage; if the player **kept the ledgers** in Act II, the Council cannot deny it.
     - *(b) Thorne retires him quietly*: Council holds together; Thorne's alliance deepens.
     - *(c) Sanctuary at the Shrine*: Ambry takes him in as a penitent; Chapter keeps the confession.
   - **Branch rejoin**: If the Trial was lost in Act II, the commons' faith in the Grey Knight breaks here and Wyrmsfoot reopens; both Trial branches rejoin cleanly.
2. **Mid-act free-roam opens** (any order):
   - ***What It Costs*** (Core Lead — Wren's pull): Wren says the Collection *works* and she would gladly pay her own share. Staying with her without dismissing her raises her to **Sworn** (unlocks Pip's free line-break in Act IV); dismissing her leaves her at **Trusting** for Act IV.
   - **The Gilt-hare** (optional/missable Beast pet in the grey fields): the last bright creature in the tarnished wheat; following it reveals the **flank breach** into the Hill. **Keep it** (recruit Gilt-hare + learn the breach early) or **Let it run** (no reward; pet missed).
   - **2 optional free-standing side quests** (see below).
3. Once **the Collection** and ***What It Costs*** are resolved: the **Mid-Act Flashpoint** triggers (lead pip + rumor; Gilt-hare and side quests remain doable before triggering).
4. **Mid-Act Flashpoint — Threat to Pip's Hideout**: The Grey Knight's followers move on the Hideout (Gaunt's men, plus angry commons if the Trial was lost). Wren gets word first; Pip is never shown in danger. **Hideout Approach Vanguard skirmish** holds off the searchers on the approach path. **Pillar Choice: where Pip goes**:
   - *(a) The Tithe-Stone Shrine* (under Ambry): Chapter standing rises; Pip is in plain sight but sacrosanct.
   - *(b) Thorne's protection*: Council splits further; you trust the baroness who knew all along.
   - *(c) Deeper into the Greenwood*: Hedge-Brethren standing rises; **Pip's Hideout** spoke is removed from the map.
5. Free-roam continues (finish Gilt-hare or side quests) until the player travels to the **Scorched Ring**.
6. **Locked closing run** (no hub return from here through the Act turn):
   - **Scorched Ring Guard skirmish** (Furnace-Tenders + Lists Automaton, **Scorch-Smoke** preview).
   - **Boss: The Smoke-Engine** (Scorched Ring, Brass Automaton, **Scorch-Smoke**). Two-phase bellows boss — Phase 1 blasts Scorch-Smoke and roars; at 50% HP *Wound-Spring* triggers with a dedicated telegraph beat as the brass casing cracks to expose the timber-and-leather bellows; Phase 2 hits harder until broken. **Retry on loss**, not fail-forward.
   - → immediately → **Act Bottleneck: Into the Hill**: Moved by the woken sleeper and Wren's talk of paying the debt, **Pip slips out of her refuge by her own choice** and walks up to the Grey Knight to "wake the others." The Grey Knight walks her into the Hill (no abduction, no menace, player never delivers her). The Surveyor, Wren, and Nessa follow through the **flank breach** (immediately if Gilt-hare was kept; Wren finds the breach later in the scene if missed).
7. **Title card**: "Act IV: *The Living Hoard*" (full-bleed text, no art dependency) → **Inside the Hill** unlocks (out of scope past this point).

**Field Status at the Act turn** (bible, restated):
- Most districts: **Greying**.
- **Gaunt's Keep** and **Wyrmsfoot**: **Ashen**.
- **The Greenwood**: stays **Gilded**.

### Encounters

| # | Encounter | Enemies | Family / weather | Rank | Notes |
|---|---|---|---|---|---|
| 1 | Collection Aftermath | Hollowed Year Wisp ×2 | **Hollowed Year**, **Wyrm's Breath** | 1.75 | Gaunt's Keep courtyard during the Collection opening. Introduces *Borrowed Time* and Wyrm's Breath. Winnable. |
| 2 | Hideout Approach Vanguard | Baronial Man-at-Arms ×2, Lists Automaton ×1 | Human, Brass Automaton; Gilded Noon | 1.85 | During the Hideout Flashpoint evacuation (Pip never on screen). Winnable. |
| 3 | Scorched Ring Guard | Furnace-Tender ×2, Lists Automaton ×1 | Human, Brass Automaton; **Scorch-Smoke** | 1.95 | Start of the locked closing run. Previews Scorch-Smoke DoT + Brass Automaton bonus. Winnable. |
| 4 | The Smoke-Engine *(boss)* | The Smoke-Engine (solo, 768px) | Brass Automaton (*Wound-Spring*), **Scorch-Smoke** | 2.10 | Two-phase bellows crack at 50% HP. **Retry on loss.** |

### Gilt-hare kit & Lv 11 unlocks

**Gilt-hare** (Beast, Speedster / Counter-Skirmisher, Enrage passive). Joins at the party's current level with its Lv 1–9 base kit already known (plus Lv 11 unlock at Lv 11):
1. **Quick-Foot Kick** (Lv 1) — high-priority basic Beast strike.
2. **Gilded Feint** (Lv 2) — self-evasion for 1 turn + Speed boost.
3. **Flank-Leap** (Lv 3) — Beast strike that deals bonus damage against enemies who acted slower or are telegraphing.
4. **Hare's Turn** (Lv 5) — counter-stance: if attacked this round, retaliates with a guaranteed crit Beast strike.
5. **Briar-Sprint** (Lv 7) — clears root/slow on self and boosts squad Speed for 1 turn.
6. **Sun-Bolt Rush** (Lv 9) — heavy Beast finisher that deals bonus damage when *Enrage* is active.
7. **Golden Blur** (Lv 11, new) — two-hit priority Beast strike that grants 1 turn of evasion on kill or crit.

**Lv 11 ability unlocks for existing squad members** (`unlockLevel: 11`):
- **Surveyor**: *Tithe-Breaker's Vow* — heavy Humanoid strike that deals bonus damage vs. buffed or shielded targets.
- **Nessa**: *Clean Ledger* — squad-wide heal + clears all hostile DoTs (strong vs. Scorch-Smoke).
- **Wyrmling**: *True-Bone Roar* — Dragonkin area strike that strips enemy buffs and lowers Power for 2 turns.
- **Wren**: *Hill-Path Volley* — hits all enemies; deals bonus damage to any snared/rooted target.
- **Brass falcon**: *Gilded Pinion* — high-priority aerial strike that applies Marked and boosts falcon Speed.
- **Chaff-devil**: *Harvest Hollow* — Harvest-Born strike that extends all active accuracy-down debuffs and heals self slightly.

### Side quests

| Quest | Location | Hook | Reward |
|---|---|---|---|
| *The Last Unsalted Mill* | Granary-Mill / Old Harrow edge | A miller's apprentice wants to dismantle a seized grain-press before Gaunt's remaining clerks torch it to hide the old tallies | +1 Insight, **Soot-Stained Tally-Stick** |
| *The Sleeper's Shoes* | Tithe-Stone Shrine | Mother Ambry asks you to gather ordinary, non-gilded keepsakes from Wyrmsfoot for the woken sleeper who remembers nothing of the modern Marches | +1 Resolve, **Unbaked Clay Ring** |

Both free-standing: no ordering requirement against *What It Costs*, the Gilt-hare, or each other.

### Act II carry-over reactivity

| Carried value | Act III payoff |
|---|---|
| Trial of Two Knights (won vs. lost) | If lost: Wyrmsfoot is cold until the Collection resolves, one extra district starts a tier lower, and angry commons join Gaunt's men in the Hideout Flashpoint |
| Thorne's ledgers (kept / given / read aloud) | Kept ledgers make Gaunt's public confession undeniable; given to Thorne deepens her shelter/retirement lines; read aloud means Wyrmsfoot is already Ashen at Act III start |
| Act II Flashpoint choice | Shapes Ambry's, Dray's, and Old Moll's standing and reactions during the Collection and Hideout evacuation |
| Chaff-devil (recruited vs. dispersed) | Brief flavour nod in the greying fields / Granary-Mill |

### Guardrails (pre-spec audit, 2026-12-13 — all 9 kept, zero vetoes)

1. Demonstration Collection at Gaunt's Keep opens Act III before mid-act free-roam unlocks (rejoining Trial win/loss branches cleanly).
2. Trial loss keeps Wyrmsfoot cold until the Collection resolves and lowers one extra district by a tier; Wren and Hedge-Brethren beats stay unaffected.
3. Wren reaches Sworn only if the player completes *What It Costs* and stays with her without dismissing her.
4. Hideout Flashpoint gates behind the Collection and *What It Costs* (Gilt-hare stays optional/missable).
5. Sending Pip deeper into the Greenwood removes Pip's Hideout as a map spoke for the rest of Act III.
6. No hub return from the Scorched Ring Guard through the Smoke-Engine and Pip walking into the Hill — one locked closing run.
7. Losing the Smoke-Engine is a standard Retry, not a fail-forward.
8. Entering any Ashen-district fight with 0 Gilt-grain applies the `weathered` `-10%` starting HP tax + warning banner without blocking entry.
9. Zero auth/tokens/accounts (static GitHub Pages) and all bible content guardrails hold (elders "gone to dust" reported only; Pip never menaced/abducted and walks up by her own choice; no living dragons).

---

## Part 3: Asset and audio prompt pack

Full detail, including every ready-to-paste prompt, lives in [01-asset-pack-draft.md](../book2-act3-wayfinder/issues/01-asset-pack-draft.md). Summary:

### Already exists — don't regenerate

- **Art (`assets/art/wyrmtithe/`)**: **Gilt-hare** standee (`02-anchor-and-cast.md`), Wren, Grey Knight, brass falcon, chaff-devil, Edric Gaunt (unaged), Ysolde Ambry, Aveline Thorne, Cassian Dray, Old Moll Tanner, Ned Corrigan, Hedge-Brethren Scout, Baronial Man-at-Arms, Lists Automaton.
- **Carried over from Ashmere**: Surveyor, Nessa Kestrel, wyrmling, `pier-mastiff`.
- **Audio (`assets/audio/wyrmtithe/`)**: all Act I–II beds, cues, and `bed-wyrms-breath`.

### New art needed (4 prompts, ready to paste)

- **Portrait** (1 variant): **Aged Lord Marshal Edric Gaunt** (`edric-gaunt-aged.webp`).
- **Standees** (3 combat-only): **The Smoke-Engine** (boss, `768×768`, `--boss smoke-engine`), **Hollowed Year Wisp** (`512×512`), **Furnace-Tender** (`512×512`).
- **Woken Sleeper**: deliberately no art (matches Pip's established precedent).

### New audio needed (5 tracks)

`bed-scorched-ring`, `cue-collection-aftermath`, `cue-smoke-engine`, `stinger-dragon-staged`, `stinger-pip-into-the-hill`.

### Deferred, out of scope for Act III

Act IV's **Inside the Hill** cavern/hoard beds, the **Living Hoard** objective-fight cue, and the full **Sleepers' Lullaby** set-piece wait for Act IV.
