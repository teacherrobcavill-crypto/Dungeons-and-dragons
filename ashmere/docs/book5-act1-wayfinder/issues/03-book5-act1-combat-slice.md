# Design Book 5's Act I combat slice

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: antigravity
- **Map**: [Book 5 Act I (*The Weighing of Ashmere*) — Handoff Spec](../map.md)
- **Blocked by**:
  - [Audit the engine and Books 1–3 art pipeline for Book 5 support](01-engine-and-art-pipeline-audit.md)

## Question

Decide the player-facing combat mechanics for Book 5 Act I (routing matrix/engine plumbing to AFK):
- **Lv 25–26 band** and **Mastery Rank** tier for Act I;
- Family identities and passives for **Assessor-Clerk** (*Lead-Stamped*) and **Ledger-Construct** (*Iron-Bound*) — **Mortal / Witness** reuses Humanoid;
- Weather effects for **Lamp-Clear** and **Chalk-Still**;
- How **True-Ink** and **Ledger Status** (`Named` / `Weighed` / `Blanked`) interact with exploration and Act I fights (e.g., Stillness Exposure when entering a `Blanked` zone without True-Ink).

## Resolution (2026-12-15)

1. **Lv 25–26 Band & Mastery Rank**:
   - **Mastery Rank ceiling**: Remains capped at **Rank VIII (`1.8×`)** across Book 5 (avoiding multiplier bloat at Lv 25–30 while fixing the Sheet Roman-numeral display gap in AFK plumbing).
   - **Act I level band**: Players start at **Lv 25** (Act I skirmishes at Lv 25) and reach **Lv 26** for the Act I boss (**The Harbour Weigh-Engine**), within Book 5's `levelCap: 30`.
2. **Act I Anatomy Families**:
   - **Mortal / Witness**: Reuses `humanoid` mechanically.
   - **Assessor-Clerk (`assessor_clerk`, *Lead-Stamped*)**:
     - **Passive — *Lead-Stamped***: Takes **`-15%` incoming attack damage** from any attacker currently suffering a debuff or DoT (rewarding cleanses or squad swaps).
     - **Matchup**: Strong (`1.5×`) vs **Humanoid**, Weak (`2/3×`) vs **Critter**.
   - **Ledger-Construct (`ledger_construct`, *Iron-Bound*)**:
     - **Passive — *Iron-Bound***: Takes **`-15%` incoming direct ability damage**; DoTs bypass this reduction (rewarding burns/bleeds).
     - **Matchup**: Strong (`1.5×`) vs **Beast**, Weak (`2/3×`) vs **Elemental**.
3. **Act I Weather States**:
   - **Lamp-Clear (`lamp_clear`)**: Fair-weather baseline over `Named` districts — **no combat effect** (purely a Ledger Status signal).
   - **Chalk-Still (`chalk_still`)**: Dry grey-lead dust — **`-10%` Accuracy** and **`+15%` damage for Assessor-Clerk & Ledger-Construct** (overwritable in battle by weather moves like *Cleansing Rain* or *Scorched Earth*).
4. **True-Ink & Ledger Status (`Named` / `Weighed` / `Blanked`)**:
   - **Exploration**: `Named` and `Weighed` districts are free to enter (`Weighed` storylets may offer optional True-Ink spends for clean counter-wards). Entering a **`Blanked`** district offers a choice: spend **1 True-Ink** to ink the seal cleanly, or push through without spending it and take **+1 Stillness Exposure**.
   - **Combat**: Any skirmish fought inside a **`Blanked`** district while carrying **`0` True-Ink** automatically starts under **`Chalk-Still`** weather (holding `≥1` True-Ink keeps it **Lamp-Clear**, except scripted **Chalk-Still** set-pieces such as **The Harbour Weigh-Engine**).
