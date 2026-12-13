# Map: Book 2 Act III (*The Grey Harvest*) — Handoff Spec

- **Label**: `wayfinder:map`
- **Status**: Closed (2026-12-13)

## Destination

A build-ready **Book 2 Act III Handoff Spec** at `ashmere/docs/book2/act3-handoff-spec.md`, in three parts matching Acts I–II:
1. **Engineering milestones**: Lv 11–12 / Mastery Rank V–VI, **Hollowed Year** family + *Borrowed Time* passive, **Scorch-Smoke** and **Wyrm's Breath** weathers, and Act III state/unit data.
2. **A narrative blueprint for Opus**, prose-free: beat sheet, state flags, storylets, side quests, Act II carry-over reactivity, Gilt-hare kit, and Lv 11 unlocks.
3. **An asset and audio prompt pack**: 4 new art prompts (1 portrait variant, 3 standees) and 5 new audio tracks.

## Notes

- **Canon**: The [Book 2 Story Bible](../book2/book2-bible.md) (§13 Act III) and [ticket 11](../book2-wayfinder/issues/11-act3-beat-outline.md) are locked. Not re-litigated here.
- **Writer**: Opus writes all finished prose; everything produced here stays prose-free.
- **Combat scope**: Build **only what Act III adds** on top of Acts I–II:
  - raise `levelCap` from 10 to 12 (Mastery Rank V at Lv 11, Rank VI at Lv 12; 1 new ability unlock at Lv 11 per playable unit);
  - add **Hollowed Year** family (*Borrowed Time* phase-slip passive) — extending the family cycle from 12 to 13 nodes;
  - add **Scorch-Smoke** and **Wyrm's Breath** weathers (`core.json`);
  - add **The Smoke-Engine** two-phase boss (Brass Automaton, Scorch-Smoke, Retry on loss).
- **Deployment**: Static GitHub Pages, zero auth, zero tokens, zero accounts (inherited from Acts I–II).

## Locked Decisions

- **Combat slice**: `levelCap: 12` (Mastery Rank V `1.5` at Lv 11, Rank VI `1.6` at Lv 12; 1 new Lv 11 move per playable unit), **Scorch-Smoke** + **Wyrm's Breath** weathers, and **Hollowed Year** (*Borrowed Time*) previewed in Act III's Ashen Collection aftermath.
- **Borrowed Time passive**: Once per battle when a Hollowed Year drops below 50% HP, it slips out of the present (untargetable/evasive for 1 round) and returns the next round with a temporary Speed bump.
- **Pacing**: Demonstration Collection at Gaunt's Keep opens Act III (branches from Trial win/loss rejoin right after) → mid-act free-roam (*What It Costs*, missable Gilt-hare, 2 side quests) → Hideout-threat Flashpoint → locked closing run (Scorched Ring Guard → Smoke-Engine boss → Pip walks into the Hill → flank breach).
- **Smoke-Engine boss**: Two-phase bellows boss (Retry on loss) — Phase 1 blasts Scorch-Smoke; at 50% HP *Wound-Spring* triggers, the brass shell cracks to expose the bellows/furnace (dedicated telegraph beat), and Phase 2 hits harder until broken.
- **Gilt-hare combat role**: Speedster / Counter-Skirmisher (Beast family, Enrage passive) — fastest unit in the squad, evasion/reposition, punishes telegraphs, spikes when Enrage triggers.
- **Encounter budget (4 encounters)**: (1) Collection Aftermath (Hollowed Year, Wyrm's Breath), (2) Hideout Approach Vanguard (Human + Brass Automaton, Pip never on screen), (3) Scorched Ring Guard (Human + Brass Automaton, Scorch-Smoke preview), (4) Boss: The Smoke-Engine.
- **Art**: Aged Gaunt gets a dedicated portrait variant (`edric-gaunt-aged.webp`); Woken Sleeper stays no-art (matching Pip's precedent).
- **Pre-spec guardrail audit**: 9 guardrails audited on 2026-12-13, zero vetoes. [act3-handoff-spec.md](../book2/act3-handoff-spec.md) and [01-asset-pack-draft.md](issues/01-asset-pack-draft.md) assembled. **This closes the Book 2 Act III wayfinder.**

## Out of scope

- **Act IV content** (*The Living Hoard* descent, three collection-lines objective boss fight, Reconciliation endings, epilogue/Leap) and Ashmere-epilogue save import.
- **Finished prose** (handed to Opus).
