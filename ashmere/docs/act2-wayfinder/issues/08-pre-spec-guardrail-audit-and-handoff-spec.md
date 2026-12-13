# Run Pre-Spec Guardrail Audit and assemble the Act II & Combat v2 Handoff Spec

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved — HITL)
- **Blocked by**:
  - [Draft Act II Asset & Audio Prompt Pack (Nano Banana standees + audio spotting)](07-act2-asset-and-audio-prompt-pack.md) *(Closed)*
- **Map**: [Ashmere Act II (*The Rationing*) & Combat v2](../map.md)

## Question

Final gate before handoff to implementation and Opus prose authoring:

1. **Plain-English Pre-Spec Guardrail Audit (HITL Veto)**: List every guardrail, lock, gate, warning, or extra step introduced across Tickets 01–07 (one plain-English line each stating the exact friction it adds when playing) and wait for user veto or approval.
2. **Assemble the Build-Ready Handoff Spec**: Combine all resolved tickets (`01`–`07`) into the final 3-part deliverable named in the map Destination:
   - **Part 1 — Combat v2 Engineering Milestones** (5-move pools including Act I companion Lv 3/Lv 5 unlocks, Field Trinkets, Retry → Team Select, 2-phase boss & telegraphed attacks, `Math.max(2, medianLevel - 1)` scaling, `high-terrace` arena, and `ashmere.json`/`core.json` diffs).
   - **Part 2 — Opus-Ready Act II Narrative & Reactivity Blueprint** (prose-free beat sheets, Act I carryover matrix, 4 two-step Side Quests + off-Calling stats, Nessa Kestrel interjection contract, Mid-Act Flashpoint `P3`, `P4 → Boss → P5` climax, and `:: Act3_Start` seam).
   - **Part 3 — Act II Asset & Audio Prompt Pack** (from Ticket 07).

---

## Resolution (Approved via HITL Guardrail Audit)

1. **Plain-English Pre-Spec Guardrail Audit**: All 11 player-facing gates, caps, and confirmation steps across Tickets 01–07 were reviewed and approved with zero vetoes (zero auth/token/network guardrails).
2. **Build-Ready Handoff Spec Assembled**: Published the complete 3-part deliverable at [ashmere/docs/act2-handoff-spec.md](../../act2-handoff-spec.md), including:
   - **Part 1 — Combat v2 Engineering Milestones**: Complete 8-companion 5-move pools (including Lv 3 / Lv 5 unlocks for all 5 Act I units verified against `core.json`), 3 new `core.json` abilities (`apotheca_poultice`, `salt_vial`, `steam_furnace_discharge`), 4 unique Field Trinkets, `levelCap: 6`, `Math.max(2, medianLevel - 1)` recruit scaling, `high-terrace` arena, 6 new enemy units, 2-phase boss & `TELEGRAPH` plumbing, and M1–M3 milestone sequence.
   - **Part 2 — Opus-Ready Act II Narrative & Reactivity Blueprint**: Prose-free beat sheet covering Act I carryover matrix, Nessa Kestrel contract, 3 Core Leads, 4 two-step Side Quests, Mid-Act Flashpoint `P3`, `P4 → The Bunker Governor → P5` climax, and `:: Act3_Start` seam.
   - **Part 3 — Act II Asset & Audio Prompt Pack**: 9 Nano Banana 3 standee prompts, full Act II audio spotting table (+2 optional polish tracks), and existing asset verification.
