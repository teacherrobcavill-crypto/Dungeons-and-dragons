# Lock Lv 25 roster kits and signature pets for Act I

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: antigravity
- **Map**: [Book 5 Act I (*The Weighing of Ashmere*) — Handoff Spec](../map.md)
- **Blocked by**:
  - [Audit the engine and Books 1–3 art pipeline for Book 5 support](01-engine-and-art-pipeline-audit.md)
  - [Design Book 5's Act I combat slice](03-book5-act1-combat-slice.md)

## Question

Book 5 starts with no new Act I recruits, but puts all four Witnesses (**Nessa Kestrel**, **Wren Ashby**, **Seren of the Frost-Bell**, **Pell Halyard**) and four signature pets (**wyrmling**, **gilt-hare**, **clockwork songbird**, **brass gull**) on the roster at Lv 25. Decide:
- How existing Book 1–4 kits scale to Lv 25 (and which Mastery Rank tier they enter at);
- Whether any Witness or signature pet gains a Lv 25 capstone / Act I move upgrade (and Pell's baseline kit for Book 5 since Book 4 is still in progress);
- How the tactical Team Select dossier presents the 8-unit roster cleanly on mobile.

## Resolution (2026-12-15)

1. **Lv 25 Scaling & Surveyor Capstone**:
   - All **9 roster units** (**Surveyor** + 4 Witnesses + 4 signature pets: **Silt-Wyrmling** `dragonkin`, **Gilt-Hare** `beast`, **Clockwork Songbird** `court_clockwork`, **Brass Gull** `mechanical`) enter Act I at **Lv 25, Mastery Rank VIII (`1.8×`)**.
   - Book 1–3 Witnesses and pets carry forward their proven `book3.json` move pools unchanged.
   - **The Surveyor** gains one Lv 25 finale capstone move: **`True-Ink Counter-Seal`** (Humanoid strike that cleanses 1 debuff on self, directly countering **Assessor-Clerk**'s *Lead-Stamped* passive).
2. **Pell Halyard Baseline Kit** (`humanoid`, `hp: 8, power: 9, speed: 10`, rigger / skirmisher):
   - **Chain-Hammer**: Reliable Humanoid strike.
   - **Hooked Line**: Humanoid strike that applies **Snared / Marked**.
   - **Chain-Drop**: Short-glide strike + brief evasion/speed boost.
   - **Anchorage Swing**: Heavy Humanoid finisher with bonus damage against Snared/Marked targets (synergises with Wren and *Tithe-Scale Coin*).
3. **Brass Gull Baseline Kit** (`mechanical`, `hp: 7, power: 9, speed: 11`, Chain-Wright signal-bird):
   - **Pinion Snap**: Reliable Mechanical strike.
   - **Signal-Drum**: Applies **Marked** to the enemy (or squad speed/accuracy boost).
   - **Updraft Relay**: Light strike + cleanses 1 debuff on the active unit (countering *Lead-Stamped* and **Chalk-Still** pressure).
   - **Dive-Bolt**: High-power Mechanical finisher (2-round cooldown).
4. **Mobile Team Select Layout**:
   - Surveyor remains fixed in slot 1.
   - The 8 swappable bench units are grouped into two compact labelled sections — **Witnesses (4)** and **Pets (4)** — each card displaying portrait, family badge, and an auto-derived 1-line **Strong / Weak matchup pip** against the current encounter's foes.
