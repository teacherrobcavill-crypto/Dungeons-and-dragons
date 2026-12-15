# Lock the Warden's Sounding and Act IV's reactivity

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act IV map](../map.md)
- **Blocked by**: [04](04-caldra-structure.md) (closed)

## Question

The four endings and their Spare / Expose flavour are bible-locked (§14). Decide the **choice screen**: how the four columns are presented (one line each? a preview of who pays?), whether the player can back out once they've picked, and which cast speak before it (Ione; Linn; Rowe, or Stell if the Admiralty turned Hostile; Quell). Decide which earlier choices get a line in Act IV (the Act III writ, Pillar Choices, Chain Status, recruited pets, Wren and Seren's held-back lines), and that none change which endings are offered.

## Resolution (2026-12-15)

- **The choice screen**: as in Book 3, four options with one line each saying what you do and who pays (e.g. *"Renew the Anchorage: re-sign it each generation; consenting Caldrans stay below as counterweight, and the outer isles are lowered."*). A line above says the choice is final. Picking one commits; there's no confirm step. All four are always offered.
- **Voices at Convergence**, one line each pressing for what they want, none steering the game:
  - **Ione**: her people choosing for themselves (*renew*, or *break* if they must).
  - **Linn**: an honest, slow lowering (*seat*).
  - **Rowe**: everyone carrying a share (*merge*).
  - **Stell**, in Rowe's place: the Admiralty keeping control (*renew*, under its roll).
  - **Quell**: objects to all four.
  - **Nessa and Pell**: one line each, for the Surveyor rather than a column.
- **Rowe or Stell**: read the Admiralty's standing on arrival in Act IV. Stell appears only if it's still Hostile; the Act III writ lifting it to Wary brings Rowe back.
- **Wren and Seren**: one line each at the Halyards' table on the seal-line and Greaves (their lines held back from Act III).
- **Carry-over lines** (flavour only):
  - **Act III's writ**: Rowe holds it up at Convergence (`topside_rowe`); or the Lamplighter's lanterns light the finale (`lamplighter`); or Nessa's inked lantern-and-salt mark shows at the table (`copy_clause`).
  - **Spare / Expose**: the bible's per-ending lines (§14).
  - **Pets**, each only if recruited: the cloud-ray home, the storm-kite curled small, the brass gull's drum playing the first lantern message.
  - **Chain Status**: Convergence names the isles that ended Becalmed.
  - **Rake**: one line if he hesitated at the cutters (`b4A2Pillar2 === "stop_rake"`).
- **Plumbing (AFK)**: `$flags.book4Ending` (`renew` / `break` / `seat` / `merge`), four `B4A4_End_*` passages, and `book4MarkName()`, all copied from Book 3's pattern.
