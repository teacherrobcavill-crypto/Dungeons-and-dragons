# Design Book 2's Act I combat slice: Lv 7–8, Mastery Ranks, families, weather

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-13)
- **Map**: [Book 2 Act I (*The Named Child*) — Handoff Spec](../map.md)
- **Blocked by**: 
  - [Audit the engine and data for Book 2 support](01-engine-and-data-audit.md) (closed)

## Question

Settle the player-visible combat rules Act I needs:
- what Lv 7–8 brings, and what a Mastery Rank looks like in the HUD and on the Sheet;
- the passives (*Wound-Spring*, *Reseeding*, *Pack / Quarry*) and effectiveness matchups for Human, Brass Automaton, Harvest-Born and Beast;
- what **Chaff-Gale** and **Gilded Noon** do;
- how Ashmere's families (on carried-over pets) sit alongside Book 2's.

## Resolution (2026-12-13)

- **Lv 7–8**: each playable unit (Surveyor, Wren, the falcon, Nessa, the wyrmling) gets exactly one new ability unlock at Lv 7; nothing new at Lv 8, which feeds Mastery Rank instead. Specific move names/effects for Wren and the falcon are ticket 04's job; Surveyor/Nessa/wyrmling unlocks are plain data entry.
- **Mastery Rank**: the player-facing skin on the engine's existing `rank` multiplier (today an invisible enemy-difficulty dial, never shown to players). **Rank I** at Lv 7 bumps `rank` 1.0→1.1; **Rank II** at Lv 8 bumps it 1.1→1.2. **HUD**: a Roman-numeral badge on the unit's portrait. **Sheet**: one plain line under Level ("Mastery Rank II — a small boost to Power and Speed"), no raw numbers — matches the no-extra-HUD-clutter convention already used for Trinkets.
- **"Human"**: reuses Ashmere's existing canonical "humanoid" family unchanged, displayed as "Human" only in Book 2's flavor/display text (the same pattern as `weatherDisplayNames`). No new family node.
- **Beast**: reuses the existing "Enrage" mechanical passive unchanged. "Pack / Quarry" from the bible is flavor-text framing for the family's story identity, not a second mechanical passive — don't touch a mechanic carried-over Ashmere Beast pets already rely on.
- **Wound-Spring** (Brass Automaton, new): rage-under-pressure — below 50% HP, a one-time (non-stacking) flat Power bump for the rest of the fight.
- **Reseeding** (Harvest-Born, new): once per battle, the first time a Harvest-Born unit would drop to 0 HP, it survives at 1 HP instead. New engine mechanic, not a data-only passive — flag for whoever implements it.
- **Weather**: **Gilded Noon** is mechanically neutral (no modifiers at all) — pure Field-Status/flavor signaling. **Chaff-Gale** is `-10%` accuracy and a `+10%` `familyDamageBonus` for Harvest-Born (home-turf advantage during the Greyman fight); both fields already exist in the weather data shape.
- **Ashmere's families alongside Book 2's**: no hand-balancing against Ashmere's other 8 families — "balance is deferred" per the bible. Brass Automaton and Harvest-Born slot into the existing 10-node matchup cycle next to their nearest narrative relatives (Mechanical, Elemental), extending it to 12 nodes; distant matchups fall out of that construction rather than being hand-picked. This is AFK engineering work for the handoff spec's engineering-milestones part (ticket 09), not a further design decision — net new-family footprint is exactly 2 (Brass Automaton, Harvest-Born), since Human and Beast both reuse existing families unchanged.
