# Lock Act I's pacing, carry-over reactivity and Flashpoint trigger

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-13)
- **Map**: [Book 2 Act I (*The Named Child*) — Handoff Spec](../map.md)
- **Blocked by**: 
  - [Design Act I's locations, storylets and side quests](05-act1-location-depth-and-side-quests.md) (closed)

## Question

Build the beat sheet for Opus, with no prose:
- the opening through Gaunt's handover, then free-roam;
- what triggers the Flashpoint;
- the run from the Greyman to the fields choice to Tithe Day;
- the hand-off to Act II.

Choose the high-visibility payoffs for the values on the Tallyman's ledger page: the Ashmere ending, Nessa's tier, the Mark and the wyrmling. State flags and seams are plumbing; record them using the flattest option.

## Resolution (2026-12-13)

### Act I beat sheet (structure only, no prose)
1. **Arrival** (cutscene): Gaunt publicly hands the hunt to the Surveyor. One ending-shaded flavour line from Gaunt (tone: renew=diplomatic, break=wary, seat=reverent, merge=uneasy). The commons' hailing reaction to the wyrmling is worded per its carried Ashmere fate.
2. **Free-roam opens**: Greenwood, Tithe-Stone Shrine, Old Harrow Manor travelable; Gaunt's Keep locked ("not yet"); Tourney Ground/Granary-Mill barred.
   - 3 Core Leads, any order: Wren's ambush (Greenwood), the brass falcon (mend/return), the Shrine anomaly (Ambry, "four harvests").
   - 2 optional side quests, any order, free-standing: *The Keeper's Doubt* (Shrine), *Old Debts* (Greenwood).
   - Nessa's opening tone keyed to her carried Trust tier (Warm/Guarded/Strained) — already in the bible.
3. Once all 3 Core Leads are done: the Flashpoint becomes available at the hub (lead pip + "Next step" rumor). Free-roam continues until the player triggers it — side quests can still be finished.
4. **Flashpoint fires**: the Ashby parents in the stocks. Pillar Choice: free / baronial custody / Shrine sanctuary. The hub's tone sours (two-stage hub text), keyed to this beat firing, independent of which Pillar Choice was taken.
5. Free-roam continues (finish any remaining side quests) until the player travels to Old Harrow Manor.
6. **Boss**: the Greyman of Old Harrow (Harvest-Born, Chaff-Gale).
7. → immediately → **Pillar Choice**: the grey fields (burn / keep / bless) — no hub return.
8. → immediately → **Bottleneck**: Tithe Day. The Grey Knight emerges; Gaunt kneels; no fight.
9. **Title card**: "Act II: *Two Knights*" (full-bleed text, no art dependency) → hub reconfigures (Tourney Ground and Granary-Mill unlock).

Field Status at the Act turn (already in the bible, restated here for the beat sheet): Old Harrow goes Greying → Ashen unless the fields were burned; Wyrmsfoot goes Gilded → Greying.

### Ledger-page payoffs locked for Act I
- **Nessa's tier** → her Arrival/opening tone (bible §8, unchanged).
- **Ending** → Gaunt's one Arrival flavour line, tonally shaded per ending.
- **Reconciliation Mark** → a one-time aside inside the existing side-quest content (Greenwood or Old Harrow), flavour only, no mechanical effect.
- **Wyrmling** → the wording of the commons' Arrival hailing reaction, shaded by its carried Ashmere fate.

### Plumbing (flattest option; not designed further here)
- Core-Lead-completion, Flashpoint-fired, and fields-choice-pick are plain boolean/enum entries in the existing `flags` bag — no new subsystem.
- The ending/Mark/wyrmling-fate payoff lines read directly off the ledger page's carried state. That state itself — `$ending`, a Mark field, and fragment 1 — doesn't exist yet (ticket 01's finding); adding it is ticket 02's job. This ticket only consumes it once it's there.
