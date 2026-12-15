# Design Book 4's Act II combat slice

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act II map](../map.md)
- **Blocked by**:
  - [Audit what Act II needs beyond the Act I spec](01-engine-delta-audit.md) (closed)

## Question

Decide the player-visible combat Act II adds: the level band and any new move unlocks; Wren's and Seren's new moves on their step-out; how **Wind-Born** (*Gust-Shell*) feels to fight; and what **Squall-Line** does. Plumbing routes AFK.

## Resolution (2026-12-15)

- **Levels**: Act II reaches **Lv 21**. Lv 21 brings stat growth only.
  - New moves in Act II are limited to Wren, Seren and the storm-kite ([ticket 03](03-storm-kite-kit.md)).
  - A full round of new moves for the whole party waits for Act III (Lv 22–23); Lv 24 is reserved for the finale.
  - Mastery Rank stays at VIII.
- **Wren's Lv 19 move, *Grounding Shot***: an arrow trailing a line pins its target for a turn. Against Wind-Born it also strips *Gust-Shell* for 2 turns.
- **Seren's Lv 19 move, *Hush the Squall***: once per battle, for 2 turns, the party ignores the weather's penalties and enemies lose the bonuses the weather gives them. It is not the songbird's *Chain-Song*, which only shields one ally from the Becalm's healing penalty.
- Both moves are learned on the step-out (they're already above Lv 19). They're appended to each unit's `abilityPool` at `unlockLevel: 19` in `book4.json`, with the move data in `core.json`.
- **Wind-Born** (`wind_born`, an attacker-only family; recipe in [ticket 01](01-engine-delta-audit.md) §2):
  - **Passive, *Gust-Shell***: halves the first hit the unit takes each round. Players learn to hit twice, or to strip the shell with Grounding Shot.
  - **Matchups**: strong against **humanoid** (shown as Mortal / Wind-Kin), weak against **dragonkin**.
  - *Friction*: Wind-Born enemies hit the Surveyor, Nessa, Pell, Wren and Seren hard; the wyrmling is the safe answer. The storm-kite gets the same edge against enemy crews, the Commodore included.
- **Squall-Line** (`squall_line` in `core.json`, copying Summer Thunder's shape):
  - `accuracyMod: -0.1` for everyone.
  - `familyDamageBonus: { brass_automaton: 0.15, wind_born: 0.15 }`.
  - Needs a stormy visual alias in `EXTRA_WEATHER_VISUALS`, or it will look like clear weather.
  - `wind_born` must be added before the validator will accept the bonus key.
