# Design Book 4's Act I combat slice

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: Rob
- **Map**: [Book 4 Act I (*Your Chain, Your Fall*) — Handoff Spec](../map.md)
- **Blocked by**:
  - [Audit the engine and data for Book 4 support](01-engine-and-data-audit.md) (closed)

## Question

Decide the player-visible combat identity Act I needs: the Lv 19–20 band and any Mastery Rank it reaches; how **Islander / Wind-Kin**, **Brass Rigging** and **Drag-Wrought** feel to fight; and what **Sky-Clear** and **Becalm** do. Matrix and data plumbing route to AFK using the flattest option.

## Resolution (2026-12-15)

- **Level band**: Act I runs **Lv 19 → 20**.
- **Mastery Rank**: Stays capped at **VIII**. No engine change, and Book 3's screens are untouched. Progress is felt through new moves and stats. *Friction*: the rank badge never changes during Book 4.
- **New moves (one per playable unit at Lv 19, already learned on a fresh start; nothing new at Lv 20)**. Names and identities locked; numbers deferred to balance:
  - **Surveyor: *Warden's Call***: a rally command that lifts the party's next action. Flavour by Calling: the Ex-Warden barks it, the Archivist reads it off the chain-log, the Fixer calls in a favour.
  - **Nessa: *Galley Tonic***: a party-wide heal-over-time lasting 3 turns (changed in [ticket 02](02-fresh-start-flow-and-kit.md): the original heal-plus-cleanse duplicated her Book 2 *Measured Dose*).
  - **Wyrmling: *Updraught***: a short glide to reposition.
  - **Gilt-hare: *Sure-Foot***: immune to knockdown and being shoved for a few turns.
  - **Clockwork songbird: *Chain-Song***: shields an ally from the Becalm's healing penalty.
  - Wren's and Seren's new moves wait for the Act II map. Pell's and the brass gull's kits are [ticket 04](04-pell-and-brass-gull-kits.md).
- **Drag-Wrought** (the one new family, attacker-only per [ticket 01](01-engine-and-data-audit.md)):
  - **Strong against Flying** (drags things out of the sky); **weak against Mechanical** (saws and cutters part chain).
  - **Passive, *Undertow***: its hits **root** the target, so it can't reposition next turn. A deliberate counter to Pell's swinging and the wyrmling's Updraught.
- **Weathers**:
  - **Sky-Clear**: no combat effect; a Chain Status signal only (like Star-Clear and Gilded Noon).
  - **Becalm**: **healing −25%** and **Drag-Wrought +20% damage** (Rime-Hush's pattern). The *Merrow Lark* fight's weather.
- **Family display names in `book4.json`**:
  - `humanoid` → **"Mortal / Wind-Kin"** (as Book 3's "Mortal / Fae-Court"; keeps Nessa and the Surveyor sensibly labelled).
  - `brass_automaton` → **"Brass Rigging"** (no carried Act I unit uses it).
  - `beast` stays **"Beast"**: "Sky-Beast" is a lore name only, so the gilt-hare isn't relabelled.
  - `drag_wrought` → **"Drag-Wrought"**.
- **Plumbing (AFK)**: the Drag-Wrought family recipe, the two weathers in `core.json`, the new `unlockLevel: 19` pool entries and the display names are plain data or the ticket 01 recipe.
