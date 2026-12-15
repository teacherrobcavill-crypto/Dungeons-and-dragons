# Check Act IV's art and music against what exists

- **Label**: `wayfinder:research`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act IV map](../map.md)
- **Blocked by**: [04](04-caldra-structure.md), [05](05-reconciliation-and-reactivity.md), [06](06-epilogue-and-leap.md) (closed), [07](07-act4-encounters-and-anchor-wrought.md) (closed)

## Question

List the art and music Act IV needs (Caldra district and plates, Ione's portrait, the Raising Stone, the four ending plates, epilogue and Leap images, the Anchor-Wrought and cutter-automata, beds, cues and stingers) against what's already in `assets/art/book4/` and `assets/audio/book4/`. A checklist of gaps only: Rob makes everything in Gemini.

## Resolution (2026-12-15)

### Already in `assets/art/book4/` for Act IV
- `districts/master-anchor`; `arenas/master-anchor-battle` and `master-anchor-surge-battle` (the finale's Cloud-Surge crossfade); `units/anchor-wrought`; `portraits/ione`; `plates/act4-caldra-dive` (arrival) and `plates/act4-wardens-sounding` (the choice).
- Reused: `drag-wrought-hauler`, `chain-crawler`, `boarding-automaton`; every Convergence portrait (Linn, Rowe, Stell, Quell, Pell).

### Still needed for Act IV
- [ ] `units/tension-lock` (**top priority**: the finale's target has no stand-in that reads as a winch-clamp)
- [ ] `units/cutter-automaton`, **or** keep the Boarding-Automaton stand-in
- [ ] `plates/act4-extra-place-below` (the Halyards' table and the Raising Stone)
- [ ] Optional: four ending plates (`plates/ending-renew`, `-break`, `-seat`, `-merge`); `plates/epilogue-pell-sky` and `-ground`; `districts/caldra` for the run's banner

**Music** (`assets/audio/book4/`):
- [ ] `beds/bed-caldra`
- [ ] `cues/cue-anchor-wrought` (the finale), `cues/cue-wardens-sounding` (the choice)
- [ ] `setpieces/setpiece-book4-epilogue`
- [ ] `stingers/stinger-lock-set`, `stingers/stinger-bearer` (the Leap, ticket 06)

**No new art**: the Act IV Chainhead (the Becalmed and listing variants exist), Ione's family, the Lamplighter's lanterns.

### State of earlier acts (found while checking)
- **Act I music is in**: 8 beds, 5 cues, the title setpiece and 4 stingers; Gemini has started registering them.
- **Act II and Act III music**: none yet (Act III's 7 are listed in its ticket 07).
- **Act III art is complete** (Net-Automaton, Cutter-Crew, salvage-nets arena, the lamp-house, Long Drop and route-closes plates, the unmasked portrait), plus `act2-lantern-answers`. It isn't wired into the game yet; exact steps for Gemini are in Part 2 of [gemini-handoff-act2-art-wiring.md](../../book4/gemini-handoff-act2-art-wiring.md).
