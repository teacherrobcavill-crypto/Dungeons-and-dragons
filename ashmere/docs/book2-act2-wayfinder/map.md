# Map: Book 2 Act II (*Two Knights*) — Handoff Spec

- **Label**: `wayfinder:map`
- **Status**: Closed (2026-12-13)

## Destination

A build-ready **Book 2 Act II Handoff Spec** at `ashmere/docs/book2/act2-handoff-spec.md`, in three parts matching Act I's structure:
1. **Engineering milestones**: the Lv 9–10 combat slice, Summer Thunder weather, Bearing-duel boss mode, and Ashen-exposure plumbing.
2. **A narrative blueprint for Opus**, prose-free: beat sheet, state flags, storylets, side quests, Act I carry-over reactivity, and Chaff-devil + Lv 9 kits.
3. **An asset and audio prompt pack**: 6 new art prompts (4 portraits, 2 standees) and 7 new audio tracks.

## Notes

- **Canon**: The [Book 2 Story Bible](../book2/book2-bible.md) (§13 Act II) and [ticket 10](../book2-wayfinder/issues/10-act2-beat-outline.md) are locked. Not re-litigated here.
- **Writer**: Opus writes all finished prose; everything produced here stays prose-free.
- **Combat scope**: Build **only what Act II adds** on top of Act I:
  - raise `levelCap` from 8 to 10 (Mastery Rank III at Lv 9, Rank IV at Lv 10; 1 new ability unlock at Lv 9 per playable unit);
  - add **Summer Thunder** weather (`core.json`);
  - add **Bearing / Stance duel** mode for the unharmable Grey Knight (full squad, fail-forward on loss);
  - add **Ashen-district exposure** (`weathered` flag when entering combat in an Ashen district with 0 Gilt-grain).
  - **Hollowed Year** family and **Wyrm's Breath** / **Scorch-Smoke** weathers remain deferred to Acts III–IV.
- **Deployment**: Static GitHub Pages, zero auth, zero tokens, zero accounts (inherited from Act I).

## Locked Decisions

- **Trial of Two Knights (Grey Knight duel)**: Full-squad **Bearing / Stance duel** — deplete the Grey Knight's Bearing bar to force a formal yield while their HP remains untouched (honouring canon: the Grey Knight cannot be harmed). Losing fails forward with no retry button.
- **Combat slice**: `levelCap: 10`, Mastery Rank III (`rank: 1.3` at Lv 9) and IV (`rank: 1.4` at Lv 10), 1 new Lv 9 ability per playable unit (Surveyor, Nessa, wyrmling, Wren, brass falcon, Chaff-devil), plus **Summer Thunder** weather (DoT + Brass Automaton bonus).
- **Map & gating**: Gaunt's Keep, Tourney Ground, and Granary-Mill are all open from Act II's start; **Pip's Hideout** remains hidden until *The Back Paths* moves Wren to Trusting. Mid-Act Flashpoint (Dray's second naming) gates behind **Thorne's Audit + *The Back Paths*** (Chaff-devil remains optional/missable). **The Trial of Two Knights** unlocks once the Flashpoint resolves.
- **Burned-fields audit friction**: If Old Harrow's fields were burned in Act I, reaching Thorne's ledgers requires an alternate infiltration route (Guile/Insight check or Gilt-grain/standing cost); keeping or blessing the fields opens a clean walk-in.
- **Encounter budget (4 encounters, mirroring Act I)**: (1) Chaff-devil (optional fight if Dispersed), (2) Back Paths skirmish (Summer Thunder), (3) Tourney Prelims (Human + Brass Automaton), (4) The Trial of Two Knights (Grey Knight, Bearing duel).
- **Chaff-devil combat role**: Disruptor / Blind & Attrition — spreads chaff (accuracy-down), punishes blinded foes, leverages *Reseeding* to survive a lethal hit and keep disrupting.
- **Ashen-district exposure**: Soft mechanical friction — warning banner + starting fights in an Ashen district slightly weathered (`-10%` starting HP) when carrying 0 Gilt-grain; never blocks entry.
- **Pre-spec guardrail audit**: 8 guardrails audited on 2026-12-13, zero vetoes. [act2-handoff-spec.md](../book2/act2-handoff-spec.md) and [01-asset-pack-draft.md](issues/01-asset-pack-draft.md) assembled. **This closes the Book 2 Act II wayfinder.**

## Out of scope

- **Act III–IV content**, Hollowed Year family, Wyrm's Breath / Scorch-Smoke weathers, and save import from Ashmere's epilogue.
- **Finished prose** (handed to Opus).
