# Design the fresh-Surveyor start alongside save carry-over

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-13)
- **Map**: [The Book 2 Wayfinder — World, Premise & Act Beats](../map.md)
- **Blocked by**: 
  - [Lock Book 2's rotting Compact, Cover, arrival and crisis](02-book2-compact-cover-and-crisis.md) (closed)

## Question

A player who starts at Book 2 without an Ashmere save needs default Ashmere outcomes and a way to choose the Surveyor's identity. Decide:
- which `P8` ending and Nessa Trust tier the defaults assume, or whether they are chosen at the start;
- which Ashmere pets the player gets;
- how the opening scene orients someone who never played Ashmere.

Save-import plumbing is out of scope.

## Resolution (2026-12-13)

New terms are defined in [GLOSSARY.md](../../GLOSSARY.md).

### Entry point
- The title screen always offers **"Begin at Book II"**, whether or not an Ashmere save exists.

### Flow
1. **Character creation**: Ashmere's flow unchanged (name, pronouns, honorific, Calling). The Calling also shapes Fragment 2's wording.
2. **The Tallyman's ledger page**: the closed Ashmere account, with blank lines to fill in.
   - **How it closed**: `renew` / `break` / `seat` / `merge`, each shown with its Reconciliation Mark.
   - **How Nessa left things**: Warm / Guarded / Strained.
   - **"Stamp as written"** is the one-tap default, which fills in `renew` + Warm.
   - **The recap is this page**: a short paragraph read back in the chosen ending's voice. Skipping just stamps it. There's no separate recap screen.
3. **The Wyrm's Breath arrival**: Nessa has a few **newcomer-only lines** covering who the Surveyor is and what the Ledger is. Otherwise the opening is the same as a veteran's, since every Leap arrives without a brief.

### What a newcomer starts with
- **Level**: Lv 7, the bottom of Book 2's band.
- **Stats**: a preset stat spread for each Calling, with no allocation screen.
- **Trinkets**: a small default Trinket kit.
- **Records**: the Reconciliation Mark matching the chosen ending, and Open Account fragment 1 already on record.
- **Nessa** joins at the chosen Trust tier.
- **Pets**: only the **wyrmling**, so the "Dragon's sign" thread plays.

### Deferred
- **To the combat map**: the stat spreads for each Calling and the contents of the default Trinket kit.
- **To prose authoring**: the recap paragraphs and Nessa's newcomer lines.
- **Out of scope**: save-import plumbing.
