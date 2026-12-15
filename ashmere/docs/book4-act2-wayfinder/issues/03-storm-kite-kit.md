# Design the storm-kite's combat kit

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act II map](../map.md)
- **Blocked by**:
  - [Design Book 4's Act II combat slice](02-act2-combat-slice.md) (closed)

## Question

Decide the storm-kite's 5-move kit (Wind-Born, dies in the Becalm, lives near the chains' song), how it joins (level, full kit or not), and how its wind-path shortcut shows up outside combat.

## Resolution (2026-12-15)

**Storm-kite: Wind-Born skirmisher, "harry and scatter"** (`wind_born`, Gust-Shell passive). Pell pulls; the kite pushes.
1. **Gust Cut** (Lv 1): two quick light hits. Two hits are enough to break a Gust-Shell on their own.
2. **Tailwind** (Lv 2): one ally acts sooner next round.
3. **Crosswind** (Lv 3): shoves an enemy back a tile. Combos with Pell's *Cut the Rigging* (shove an enemy onto the spar).
4. **Call the Squall** (Lv 5): sets the weather to Squall-Line. It cuts both ways: the kite gets stronger, and so do enemy Brass Rigging.
5. **Ride the Chain-Song** (Lv 19, signature): once per battle, every ally gets a Gust-Shell for one round, so the first hit on each is halved.

**"Dies in the Becalm"**: in Becalm weather the kite's own Gust-Shell stops working. If the clockwork songbird's *Chain-Song* shields it, the Gust-Shell comes back.
*Friction*: the kite is easier to hurt in Becalm fights unless the songbird covers it.

**Joining**:
- It joins at the party's current level with its full kit; the nominal unlocks are 1 / 2 / 3 / 5 / 19, as for the brass gull.
- Sheltering it is free; letting it go is the miss.
- Plumbing: the gilt-hare/songbird storylet pattern ([ticket 01](01-engine-delta-audit.md) §4). An act-scoped storylet at the Admiralty Yards with `stormKiteOutcome` / `recruitedStormKite` flags. The offer disappears when Act II ends.

**The safe wind-path**: the payoff lands in **Act III's descent**, and is handed off to the Act III map.
- **With the kite**, it finds a gust that skips the first stretch of the climb down, so there's one fewer fight.
- **Without it**, the party takes the long way down, with that extra fight.
- In Act II the only sign is one line: the kite tugs toward the Undercloud once it opens.

Numbers are deferred to balance.
