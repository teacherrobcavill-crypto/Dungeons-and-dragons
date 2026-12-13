# Audit the engine and data for Book 2 support

- **Label**: `wayfinder:research`
- **Status**: Open (Unclaimed)
- **Map**: [Book 2 Act I (*The Named Child*) — Handoff Spec](../map.md)
- **Blocked by**: 
  - None (frontier)

## Question

AFK research. Gather the live facts from `ashmere/` before any design is locked:
1. **Multiple books**: How would a second book's data, story passages, art and audio sit alongside Ashmere's (`assets/data/*.json`, `src/`, `build.sh`, `prep-sprites.mjs --book`, the audio resolver)? What's the flattest working layout?
2. **Levels**: Where is `levelCap: 6` enforced, and what would Lv 7+ and Mastery Ranks touch (ability pools, `unlockLevel`, recruit scaling)?
3. **Families and weather**: How are Anatomy Families, the effectiveness matrix and Weather States defined, and what has to change to add Book 2's?
4. **Fresh-start seams**: What does a new game set up (Calling, stats, Trinkets, companions, `$campaign`)? Which Ashmere end-state values would the Tallyman's ledger page have to set (ending, Nessa's tier, Mark, fragment 1, wyrmling)?
5. **Title screen**: Where would "Begin at Book II" hook in?
