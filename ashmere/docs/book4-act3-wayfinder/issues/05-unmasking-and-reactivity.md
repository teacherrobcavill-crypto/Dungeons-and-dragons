# Lock the unmasking, the Act III Pillar Choices and carry-over reactivity

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act III map](../map.md)
- **Blocked by**: 
  - [Lock the descent: warning, hub closure and the scenes inside it](04-descent-structure.md) (closed)

## Question

Decide how the unmasking lands, and how Acts I–II and the ledger page colour it:
- **The writ scene**: what the Commodore confirms (no name left; the Grey Knight; the Uninvited Auditor; the seal-line through Greaves), and how a newcomer who never played Books 2–3 reads it.
- **Nessa's Greaves reaction** (Trust-tiered; bible §8) and any Wren / Seren / Pell lines.
- **Pillar Choice 1, the Anchorage writ** (take it topside for Rowe / leave it with the Lamplighter / copy the surety clause): what each costs and pays now, and what it hands to Act IV.
- **Mid-Act Flashpoint, the cutters, and Pillar Choice 2** (signal Rowe / lantern to the heirs / go for the Commodore): how *"better if Rowe is an ally"* and *"better if warned in Act II"* show up, given that neither option is ever locked.
- **Act I–II payoffs**: Rowe as ally or hostile Admiralty, the warning lantern, the kept manifest, the brass gull, the Signal-Loft logs.

## Resolution (2026-12-15)

**The scene's content is bible-locked** (§9, §13 Act III): her seal matches the first stamp; the Custodians' countersignature and surety clause sit beside it; Nessa half-recognises the lantern-and-salt mark; she confirms no name left, the Grey Knight, the Uninvited Auditor and the seal-line through Greaves. Nessa's Greaves reaction is Trust-tiered as in bible §8.

**Newcomers**: she names the Grey Knight and the Uninvited Auditor for everyone. When `book4Newcomer` is set, Nessa adds one line each saying what they were.

**Other reactions**: Pell gets one line, his wind-kin sight reading her seam as he read the Surveyor's Cover in Act I. Wren and Seren stay quiet and save themselves for Act IV.

**Pillar Choice 1, the Anchorage writ**:
- **Take it topside for Rowe**: Admiralty +1. On the lost-duel branch this lifts the Admiralty from Hostile to Wary, the one way back. The Lamplighter grieves.
- **Leave it with the Lamplighter**: nothing changes now. In Act IV their lanterns pin the Anchor-Wrought for one round.
- **Copy the surety clause**: Key Item *The Surety Clause (Copy)*; Nessa keeps the lantern-and-salt mark. No faction change; the Book 5 plant.

**Mid-Act Flashpoint, the cutters, and Pillar Choice 2** (neither of the first two is ever locked):
- **Signal Rowe**: clean if Rowe is an ally (`b4A2Pillar1 === "tell_rowe"`) or the Admiralty is Trusted or better. Otherwise the cutters stop late and the **Chainhead drops a tier**.
- **Send a lantern to the heirs**: clean if the warning lantern was sent in Act II (`b4A2Pillar2 === "warn_lantern"`). Otherwise the heirs hesitate and the **Gantries drop a tier**.
- **Ride it out and go for the Commodore**: no faction gain; the **Ballast Exchange drops a tier**.
- Each outcome screen names which case applied (e.g. *"Rowe trusted you: the cutters stopped clean."*).
- Tier drops floor at Becalmed and stack with the Bottleneck's own drop.

**Act I–II payoffs** (flavour only, one line each):
- **Kept manifest**: its over-draw figures match the surety clause.
- **Signal-Loft lamp-logs**: the Lamplighter recognises the Halyard signal code: "I answered those."
- **Rake**: if arrested, his cutters were turned loose by the Commodore; if you stopped him, he's among the crews and hesitates.
- **Chainhead Becalmed** (truth announced in Act II): the Commodore mocks that "dead rock" lost her the crowd.
