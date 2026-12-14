# Design the fresh-Surveyor Book III start

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-14)
- **Assignee**: Rob
- **Map**: [The Book 3 Wayfinder — World, Premise & Act Beats](../map.md)
- **Blocked by**:
  - [Lock Book 3's rotting Compact, Cover, arrival and crisis](02-book3-compact-cover-and-crisis.md) (closed)

## Question

How does **"Begin at Book III"** work on the title screen alongside carry-over saves (narrative and UX only; save-import plumbing is out of scope)?
- **Tallyman's ledger page (2-book recap)**: How does the player stamp both Book 1 (Ashmere ending + Nessa's tier) and Book 2 (Wyrmtithe ending + Wren's tier) cleanly without turning setup into a chore — including a one-tap *"Stamp as written"* default?
- **Starting kit (Lv 13)**: Default Calling stat spread (cap 11), Trinket kit, Marks, Fragments 1–2, and which default pet(s) a newcomer starts with.
- **Arrival**: Newcomer-only lines from Nessa (and Wren, if applicable) on arrival.

## Resolution (2026-12-14)

### 1. Entry point
- **"Begin at Book III"** is always offered on the title screen alongside carry-over saves, regardless of whether a Book 1 or Book 2 save exists.

### 2. Flow & Tallyman's 2-book ledger page
1. **Character creation**: Ashmere's flow unchanged (name, pronouns, honorific, Calling). The Calling also formats Fragment 3.
2. **Single-page Tallyman's ledger** (no multi-step wizard, no separate recap screen): Two compact stacked account blocks, each displaying a live 2–3 sentence recap paragraph in the chosen ending's voice:
   - **Book I — Ashmere**: Closing column (`renew` / `break` / `seat` / `merge`, shown with its Reconciliation Mark) + Nessa's Trust tier (`Warm` / `Guarded` / `Strained`).
   - **Book II — The Wyrmtithe Marches**: Closing column (`renew` / `break` / `seat` / `merge`, shown with its Reconciliation Mark) + Wren's Trust tier (`Trusting` / `Sworn`; Wren never enters Book 3 at Wary).
   - **One-tap *"Stamp as written"* default**: Fills in **Book I: `renew` + Warm** and **Book II: `renew` (*The Honest Tithe*) + Trusting**, stamping both in one click.

### 3. Starting kit (Lv 13) & default pets
- **Level**: **Lv 13** (bottom of Book 3's `Lv 13–18` band), with Nessa and Wren also at Lv 13. Wren starts benched in the Margin by default.
- **Core Stats**: Preset stat spread per Calling within Book 3's cap of 11 (no allocation screen; exact spreads deferred to the combat map).
- **Trinkets**: Small default Trinket kit (exact items deferred to the combat map).
- **Records**: Both chosen **Reconciliation Marks** (Book I + Book II) and **Open Account Fragments 1 & 2** already logged.
- **Default pets**: **Wyrmling + Gilt-hare** (one iconic pet per prior world, showcasing the cross-world Companion Log and the gilt-hare / rime-hare rhyme without cluttering the roster).

### 4. Newcomer-only arrival lines
- **Nessa**: Delivers a brief set of **newcomer-only lines** on the frozen causeway orienting a fresh player on the Surveyor's role, the Ledger's *"hidden debt"* pattern, and the Bailiff's pursuit from Book 2. Otherwise the arrival matches a carry-over veteran's.
- **Wren**: Remains benched in the Margin at arrival (respecting Saga Guardrail #10) and receives **one brief newcomer-only intro line** folded into her first speaking beat (her Frost-Strangers Margin step-out, or her first active-squad banter if slotted in earlier) explaining Pip and why she rides with the Ledger.

### Deferred / Out of scope
- **To the combat map**: Exact Lv 13 Calling stat spreads and default Trinket kit contents.
- **To prose authoring**: Recap paragraphs and newcomer-only lines for Nessa and Wren.
- **Out of scope**: Multi-book save-import plumbing.

### Updated canon files
- [GLOSSARY.md](../../GLOSSARY.md): Added **Begin at Book III**.
