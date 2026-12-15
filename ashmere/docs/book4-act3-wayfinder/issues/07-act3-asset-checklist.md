# Check Act III's art and music against what exists

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act III map](../map.md)
- **Blocked by**: 
  - [Lock the descent: warning, hub closure and the scenes inside it](04-descent-structure.md) (closed)
  - [Design Act III's encounters and the unmasked Commodore](06-act3-encounters-and-unmasked-commodore.md) (closed)

## Question

A checklist, with no prompts: what Act III needs against what's already in `assets/art/book4/`. `undercloud-chain-battle`, `cloud-ray` and `commodore-maren-crane-unmasked`, the Lamplighter's portrait and the `act3-anchorage-writ` plate already exist. Also list Act I–II's open gaps that Act III would reuse (no Book 4 music exists yet; four Act II enemy units and three arenas use stand-in art).

## Resolution (2026-12-15)

Checklist accepted; no prompts.

**Act II's art is now complete** in `assets/art/book4/`. The units and arenas are already wired; the two Becalmed district variants and the *Extra Place* plate are not. Wiring them is handed to Gemini in [gemini-handoff-act2-art-wiring.md](../../book4/gemini-handoff-act2-art-wiring.md).

**Act III, already in place**: `arenas/undercloud-chain-battle`; `units/cloud-ray` (+ attack and cast); `units/commodore-maren-crane-unmasked`; `portraits/the-lamplighter`; `plates/act3-anchorage-writ`; `districts/chainhead-listing`; reused enemies `drag-wrought-hauler`, `chain-crawler`, `boarding-automaton`.

**Act III, visual art — complete**:
- [x] `districts/ballast-exchange-becalmed` (generated & wired into `01-domain.js`)
- [x] `units/net-automaton` (generated & wired into `book4.json`)
- [x] `units/cutter-crew` (generated & wired into `book4.json`)
- [x] `plates/act3-lamp-house`
- [x] Optional (all generated): `portraits/maren-crane-unmasked`, `arenas/salvage-nets-battle` (wired into `book4.json`), `plates/act3-the-long-drop`, `plates/act3-route-closes`

**Music** (no Book 4 audio exists; Act I's 11 and Act II's 7 tracks come first). Act III adds:
- [ ] `beds/bed-undercloud`, `beds/bed-lamp-house`
- [ ] `cues/cue-the-lamplighter`, `cues/cue-commodore-unmasked` (a variation on `cue-commodore-crane`), `cues/cue-the-long-drop` (on `cue-pell-halyard`)
- [ ] `stingers/stinger-seal-strike`, `stingers/stinger-route-closes`

**No new art**: Rake's cutters, the heirs, the topside opening.
