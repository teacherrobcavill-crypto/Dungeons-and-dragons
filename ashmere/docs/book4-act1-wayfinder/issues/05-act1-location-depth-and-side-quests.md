# Design Act I's locations, storylets and side quests

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act I (*Your Chain, Your Fall*) — Handoff Spec](../map.md)
- **Blocked by**:
  - None (frontier)

## Question

Decide:
- how **the Chainhead** looks and reacts in its noon-panic state, and when it shifts;
- which spokes open in Act I (Gannet Reach, the Ballast Exchange and the Chain-Wright Gantries are in the beat outline; the Admiralty Yards, Salvage Fleet and Undercloud aren't);
- the Core Leads that trigger the Flashpoint;
- the side quests, each with its stat reward and unique Field Trinket;
- where storylets surface (map pips and "Next step" notes).

## Resolution (2026-12-15)

- **The Chainhead's Act I states** (two-stage hub text, as Book 2's Wyrmsfoot):
  - **Arrival → Flashpoint: noon panic.** Captains shouting, families hauling trunks to the berths, the chain screaming overhead.
  - **After the Flashpoint: the blame turns public.** Ambient text and chatter name the Warden outright (*"your chain, your fall"*); dockhands spit as the Surveyor passes. Keyed to the drag-tide scene firing, not to which Pillar option was chosen.
  - At the Bottleneck the hub tips into its occupied Act II state.
- **Spokes in Act I** (all six always shown on the region map):
  - **Open**: Gannet Reach, the Ballast Exchange, the Chain-Wright Gantries.
  - **Locked, custom line**: the Admiralty Yards: *"The Admiralty receives Wardens by summons. You haven't been summoned — yet."*
  - **Locked, generic "Way barred."**: the Salvage Fleet (appears at the Bottleneck) and the Undercloud.
  - **Hidden**: the Signal-Loft.
- **Arrival sequence**: Scripted, with no free roam yet: the anchor-pier, then straight to Gannet Reach, the screaming chain, the lantern, and Pell joining at Wary.
- **Core Leads that trigger the Flashpoint**: A hard gate of three, in any order (tagged with the existing `choice-tag is-bottleneck` styling):
  1. **Sound the chain with Pell** (Gannet Reach): the first trip down the chain, with the first skirmish.
  2. **The brass gull** (Ballast Exchange): take it or hand it back.
  3. **The tension-log** (Chain-Wright Gantries): Linn's rising-load clue.
  - Once all three are done, the hub's "Next step" rumour points at the Flashpoint, which fires on the next hub visit.
- **Side quests**: Two, both optional, non-combat and free-standing (Act I's ~4-encounter budget goes to the main thread):
  - **Gannet Reach: *Last One Off***. An old widow has tied herself to her porch rail and won't leave her sliding house; the Surveyor talks her round. Reward: **+1 Resolve**, **Rail-Knot Charm** Field Trinket (bonus against knockdown and being shoved off ledges).
  - **Ballast Exchange: *Short Weight***. Guild-Mistress Fairweather asks the Warden to witness an honest ration count, and the scales turn out rigged (foreshadows the guilds' over-drawing). Reward: **+1 Insight**, **Assayer's Plumb** Field Trinket (bonus to spotting false weights and lies; echoes Book 2's Tithe-Scale Coin).
- **Storylet surfacing**: Ashmere's existing UI as-is: map pips on spokes with something new, the hub's "Next step" rumour line, and the `is-bottleneck` tag on the three Core Leads. The Commodore's hub pressure scenes start in Act II, so Act I has none.
