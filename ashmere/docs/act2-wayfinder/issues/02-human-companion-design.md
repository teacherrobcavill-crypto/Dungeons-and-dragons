# Design the Act II human companion (identity, story role, and squad fit)

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved — HITL)
- **Map**: [Ashmere Act II (*The Rationing*) & Combat v2](../map.md)

## Question

Define the **human companion** who joins the Surveyor's side in Act II:

1. **Identity**: Is this an existing Ashmere character stepping up beside the Surveyor (e.g., Garrick Fenner, Maren Voss, Tamsin Rook, or Nessa Kestrel), or a **new recurring character** introduced in Act II?
2. **Joining Trigger & Loyalty**: How and when do they join (guaranteed Act II beat vs. optional/trust-gated side quest, and what happens if the player's choices clash with their faction/values)?
3. **Narrative Presence**: How do they show up across Act II districts, conversations, and Pillar Choices (`P3`–`P5`) so Opus can write rich companion interjections without exploding branching?
4. **Combat Squad Fit**: Do they join `campaign.compendium` as a playable **Humanoid** unit alongside *Tallow-Moth* and *Pier-Mastiff* (bringing the Act II roster to 8 units), or act as a non-combat/support presence?

---

## Resolution (Locked via HITL Grilling)

### 1. Identity
- **Nessa Kestrel** (existing recurring cast member — proprietor of *The Tallow & Tin* boarding-house and apotheca on Lantern Square).
- Reuses existing portrait (`assets/art/portraits/nessa-kestrel.webp`); requires **1 new combat standee** (`assets/art/ashmere/units/nessa-kestrel.webp`: rolled wool sleeves, brass-buckled apron, apotheca belt-satchel, glowing amber tincture vial, heavy iron hearth-bar).

### 2. Joining Trigger, Continuity & Loyalty
- **Guaranteed Early Act II Join**: Right as Guild curfew drops on Lantern Square and wardens shake down *The Tallow & Tin*'s shelter boarders, Nessa leaves an off-screen regular/kitchen-hand watching the hearth, grabs her apotheca satchel and iron hearth-bar, and joins the Surveyor's squad before the first Act II skirmish. *The Tallow & Tin* remains open as the Lantern Square rest/heal hub.
- **No Mid-Act Departure**: Nessa stays in the squad throughout Act II so players are never locked out of a combat unit mid-Act.
- **Townsfolk-First Moral Compass (`Warm / Guarded / Strained`)**: Uses `$npcs["nessa-kestrel"].trust` mapped to three narrative commentary tiers. Neutral across all three factions so all four Act III/IV routes remain viable:
  - **Warms**: Shutting down or smuggling the `P3` Pauper Tithe List, surgical `P4` valve shutoff, exposing the fuel truth in `P5` (Publish / Congregation).
  - **Strains** (sharper, cooler pushback while remaining in squad): Endorsing Hale's reduced `P3` tithe quota, letting Garrick blow the main furnace in `P4`, or suppressing the fuel truth under martial rationing in `P5`.
- **Greaves's Ciphered Field Notebook (`act2_lead_greaves_notebook`)**: Act I trust controls timing — if `$npcs["nessa-kestrel"].trust > 0` (e.g., took tea in Act I / stood up for the Docks), she reveals the hidden hearthstone notebook early at the Act II check-in; otherwise she holds it back until the Surveyor proves they aren't a Guild rubber-stamp via an Act II lead (guaranteed before the Act II bottleneck).

### 3. Narrative Presence (Opus Beat-Sheet Contract)
- **Targeted Interjections**: 1–2 short trust-tiered reactive lines during the **3 Core Leads**, **Pillar Choices (`P3`–`P5`)**, the **mid-Act flashpoint**, and **combat victory/defeat wraps**.
- **Lantern Square Check-In**: One optional Act II check-in beat at *The Tallow & Tin* (no extra dialogue trees bolted onto optional district side quests).

### 4. Combat Squad Fit
- Joins `campaign.compendium` as a full playable **Humanoid** unit (`ashmere:nessa-kestrel`, bringing the Act II roster to **8 playable units** alongside *Tallow-Moth* and *Pier-Mastiff*, joining at `Math.max(1, medianLevel - 1)`).
- **Tactical Niche**: **Agile Apotheca Support / Disruptor** (target stat feel: `HP 7 / Power 8 / Speed 9`) — distinct from the Surveyor (`8/8/8` frontline bruiser) and Brine-Hound (pure HoT healer). Kit leans on thrown salt-vials, tinctures, and iron hearth-bar strikes to disrupt/debuff foes and provide light team utility (cleanse/shield/light mend). Exact 6-move ability pool to be finalized in [Design Combat v2 swappable ability loadouts and battle-usable side-quest enhancements](03-combat-v2-loadouts-and-battle-items.md) and [Design Act II's 4 encounters, new recruit kits, and The Bunker Governor boss fight](06-act2-encounters-recruits-and-bunker-governor.md).
