# Lock Branch-and-Bottleneck spine, Hub-and-Spoke storylets, and ending matrix

Type: grilling
Status: resolved
Assignee: robcavill
Blocked by: 04, 05

## Question

**(Architectural gate — required before Act 1 writing)** Lock the long-form narrative architecture so a 10–20+ hour (~100k–200k words) campaign stays deeply reactive *and* authorable without combinatorial explosion:

1. **Branch-and-Bottleneck spine**: Define the major act bottlenecks where diverging plotlines reconverge while carrying forward player state and consequences.
2. **Hub-and-Spoke storylets**: Define how quality-gated scenes (storylets) live inside revisit-able hubs — what gates unlock/retire them, how players discover active leads, and how hubs evolve across acts.
3. **Consequence budgets & ending matrix**: Decide which major choices echo across acts as persistent world-state flags vs. local flavor, and map out the ending structure and requirements before Act 1 prose begins.

## Answer

- **Branch-and-Bottleneck Spine**:
  - **Bottleneck unlock condition**: Each Act's bottleneck is **soft-gated by 2–3 core mystery leads** in that Act. Once those core leads are completed, the bottleneck scene unlocks and can be triggered whenever the player is ready—even if optional spoke storylets remain unfinished (signposted via the inline `[Advances to Act II/III/IV]` tag and an in-prose cue if leads remain, with no modal confirmation popup).
  - **Act-to-Act world reshaping (modular overlays)**: Ashmere keeps the **same shared Lantern Square hub + 6 spokes** across Acts I–III, visibly reshaped after each bottleneck via **modular world-state overlays** (flipping Ward Lantern Statuses between *Lit / Rationed / Dark*, changing who patrols Lantern Square, and shifting key NPC presence/fates). True structural route divergence is reserved for **how you enter Act IV** (distinct ally/entry route into the Drowned Vaults based on your Act III commitment).
  - **Faction tension & Act III Commitment Beat**: Acts I–II allow fluid multi-faction maneuvering (working across all three factions, with selected Act II trade-offs preventing easy simultaneous *Devoted* standing with all three). Act III features a clearly signposted **Commitment Beat** where backing one faction's endgame plan closes the other two faction routes—while the **Independent / Surveyor's Verdict** path remains **always reachable** even if bridges are burned with every faction.
- **Hub-and-Spoke Storylets**:
  - **Storylet cadence & per-spoke density**: Acts I–III each target roughly **8–12 storylets** (**3–4 core mystery storylets** + **3–6 optional faction/character/Calling storylets** + **1–2 Lantern Square hub events**), scaling thickest in Act II and tightest in Act III, while Act IV is a tight linear-branching descent with no free-roam. Any single spoke surfaces **at most 1–2 active storylets at a time** so districts never feel like cluttered quest menus.
  - **Act expiration & anti-soft-lock fallback**: Crossing an Act Bottleneck **retires unfinished Act-specific optional/faction storylets** (occasionally leaving brief narrative fallout, e.g., an unhelped contact growing colder), while **essential mystery clues and keys always have fallback discovery paths** in the next Act so the player can never miss the core truth or soft-lock.
  - **Lead discovery UX**: Active leads remain strictly on the **Map** (warm Active Lead pips + 1-line rumor on the tap-to-inspect card) and in prose/hub reminders—**no 5th Quest Log block** in the 4-block mobile Sheet drawer.
- **Consequence Budget & Ending Matrix**:
  - **Cross-Act Consequence Budget**: Cap major cross-act **Pillar Choices** (decisions that visibly reshape later Acts and the ending) to **~2–3 per Act (~7–9 total across Acts I–III)**: each Act's Bottleneck decision plus 1–2 flagship faction or NPC turning points. All other spoke choices stay scoped to local outcomes, stat/Cinder-Salt/standing shifts, or single-NPC callbacks.
  - **4 Core Endings × 3 Modular Epilogue Layers**:
    - **4 Core Endings**: (1) *Lamplighters' Guild* (Sustain the Lanterns), (2) *Silt-Breakers* (Evacuate Ashmere), (3) *Quiet Congregation* (Unseal & Renegotiate), and (4) *Independent / Surveyor's Verdict* (refusing to hand Ashmere to any faction).
    - **3 Modular Epilogue Layers**: (1) **Your & Your Predecessor's Fate** (shaped by *Stillness Exposure*), (2) **Ashmere's Toll** (which wards survived *Lit* vs. fell *Dark*), and (3) **Recurring Cast Epilogues** (short tailored vignettes for the ~6–8 key NPCs).
  - **The *Hollowed* Endgame Twist**: Entering Act IV *Hollowed* stays double-edged—it unlocks a unique, uncanny **Stillness-attuned climax option** inside the Drowned Vaults while imposing a bittersweet **personal cost** on whichever Core Ending is chosen, never acting as a flat bad-ending override.
  - **Post-Ending Recap (*Surveyor's Final Ledger*)**: After the final epilogue prose, display a compact, bookish, **spoiler-free Final Ledger** summarizing the Core Ending reached, Ashmere's Ward toll, Final Faction Standings, Stillness tier, and key Pillar Choices—with `Saves` and `New Survey` buttons (no "1 of 4 unlocked" spoiler checklist).
