# Lock the epilogue, Pell's crossing and the Leap

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act IV map](../map.md)
- **Blocked by**: [05](05-reconciliation-and-reactivity.md) (closed)

## Question

The epilogue's beats are bible-locked (§15). Decide what the player clicks through and how long it runs: the season-passes scene per ending; Pell's sky or ground crossing; the pet roll-call (which pets get their own line); the Tallyman and **Fragment 4**; the *"Bearer."* hook and *To be continued*. Decide what the end screen shows (ending title, Mark, Pell's tier, Spare / Expose) and how the player is told their completion is saved for Book 5.

## Resolution (2026-12-15)

- **Flow**: one screen per beat, each with a single continue link (no choices, no skipping):
  1. The ending scene, with its Mark.
  2. A season passes (per ending).
  3. Pell crosses (sky if Sworn, ground if Trusting), then his lantern handover and promise.
  4. The pets.
  5. The Tallyman (*"Closed honestly. Countersigned — under protest."*), with **Fragment 4** handed over.
  6. The Leap goes wrong: *"Bearer."* set apart on its own, then *To be continued* as a heading, with a stinger cue `stinger-bearer`.
  7. The end screen.
- **Pet roll-call**: each recruited Book 4 pet (brass gull, storm-kite, cloud-ray) gets its own line, varied by ending as in the bible; then one compact line for all carried-over pets, inked into the Margin, none left behind.
- **End screen**:
  - "Book IV Complete", with the ending title and Mark (e.g. *The Settling · Sky-Settler*).
  - Pell: *Sworn — took the sky* or *Trusting — took the ground*.
  - The Commodore: *Spared* or *Exposed*.
  - *Fragment IV recovered*.
  - "Book V is coming next."
  - *"Your ending is saved on this device for Book V. On another device, Book V will ask you instead."*
  - The save-backup reminder, and Return to the title screen.
- **Plumbing (AFK)**:
  - `recordBook4Completion` writes `ashmere.book4.completion` (ending, Pell's tier, `commodoreFate`), copied from Book 2's.
  - The `open-account-fragment-4` item.
  - `stinger-bearer` added to the audio checklist (ticket 08).
