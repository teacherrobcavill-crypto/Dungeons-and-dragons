# Specify dedicated combat audio loops, stingers, and spotting rules

- **Label**: `wayfinder:grilling`
- **Status**: Open (Frontier — unblocked)
- **Map**: [Ashmere Fighting Fantasy Combat System](../map.md)

## Question

Lock the sonic direction, spotting triggers, and generation briefs (for `music-prompts/generate_audio.py`) for Ashmere's lean dedicated combat audio set:

1. **Two battle loops**: Instrumentation, tempo/energy, and tone for the **Skirmish loop** (gritty town scuffles) and the **Act Boss loop** (climactic high-stakes fights) so both fit Ashmere's dark bookish estuary soundscape without clashing with district beds.
2. **Three combat stingers**: Exact spotting triggers and restraint rules for **strike/clash**, **cinder-salt flare**, and **victory/defeat** so stingers accentuate key beats without becoming noisy or fatiguing across rapid 1-tap rounds.
3. **Crossfade & fallback behavior**: How combat loops transition out of/back into district beds and `bed-ward-fog-surge` (including when audio is muted or interrupted by Act transitions).
