# Design Act I's locations, storylets and side quests

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Assignee**: antigravity
- **Map**: [Book 5 Act I (*The Weighing of Ashmere*) — Handoff Spec](../map.md)
- **Blocked by**:
  - None (frontier)

## Question

Decide the spatial and storylet structure of returned **Ashmere** in Act I (*The Weighing of Ashmere*):
- How *The Tallow & Tin* / **Lantern Square** reflects each of Book 1's four Reconciliation endings (`renew` / `break` / `seat` / `merge`) — living texture, signature landmark, and returning Ashmere faces — while sharing the Foreclosure crisis;
- Which spokes are open vs. locked/teased in Act I (**The Docks / Pier**, **The Old Quarter / Lantern Ward**, **The Sluice / Master Seal Vault**), and their starting **Ledger Status** (`Named` / `Weighed` / `Blanked`);
- The Core Leads that gate the mid-Act Flashpoint (**Garrick's Post-Raid**);
- Optional Act I side quests (each with its stat reward, **True-Ink** hook if any, and unique Field Trinket);
- Where storylets, rumors, and bottleneck tags surface on Ashmere's map and hub UI.

## Resolution (2026-12-15)

1. **Book 1 Reconciliation Ending Texture in Lantern Square**:
   - All four Book 1 endings share the same districts and Foreclosure crisis, with distinct Lantern Square texture, one landmark, and returning-face callbacks (all portraits already on disk):
     - **`renew`**: Orderly blue-amber ward-lanterns on honest salt; **Maren Voss**'s ledger-post beside the Great Lantern (Maren notes the honest books you built are what the Assessors are trying to blank).
     - **`break`**: Unsealed, self-ruled square with dock-braziers and chalk town-charter boards; **Tamsin Rook**'s barge-union bell hangs where the Guild lamp sat (Tamsin & Garrick remark they threw off the Regency only for a bigger collector to arrive).
     - **`seat`**: Empty auditor's plinth beneath the Great Lantern kept polished by townsfolk (**Maren Voss** notes the town kept your seat warm, never expecting you to return with a Collector's writ).
     - **`merge`**: Quiet salt-and-fog streets shared peacefully with faint remembered dead beside glowing hearth-stones (**Sister Olenna Marrow** notes the remembered dead are the first going silent under the Chalk-Still).
2. **Act I Spoke Access & Starting Ledger Status**:
   - **Lantern Square / *The Tallow & Tin* (Hub)**: Open from arrival, starts **`Named`** (shifts to `Weighed` at the Act I Bottleneck).
   - **The Docks / Pier**: Open from arrival, starts **`Weighed`** (shifts to `Named` after defeating **The Harbour Weigh-Engine**).
   - **The Old Quarter / Lantern Ward**: Open from arrival, starts **`Weighed`** (can shift to `Blanked` or hold `Weighed` based on **Garrick's Post-Raid**).
   - **The Sluice / Master Seal Vault**: Visible on the map as **`Sealed` (Act II)** with a single non-combat perimeter inspection tease beat showing the grey-lead Surety-Seal that Darrow Slate cracks open at the Act I Bottleneck.
3. **Core Leads Gating the Mid-Act Flashpoint (*Garrick's Post-Raid*)**:
   - **2 Core Leads** (mirroring Book 3's brisk Act I pacing):
     1. **The Pierhead Tally** (*The Docks / Pier*): Inspect the Surety-Posts with **Tamsin Rook**, meet **Senior Clerk Veren Quill**, learn the posts feed **The Harbour Weigh-Engine**, and trigger **Wren Ashby**'s guaranteed Act I Margin step-out.
     2. **The Blanking Lintels** (*The Old Quarter / Lantern Ward*): Investigate the fading street-names, catch **Garrick Fenner** casing a Surety-Post, and spot the backdated Foreclosure date on an Assessor's clipboard.
   - Completing both Core Leads unlocks **Garrick's Post-Raid** (Old Quarter), which unlocks **The Harbour Weigh-Engine** boss (Docks).
4. **Optional Act I Side Quests & Hub Vignettes**:
   - **Side Quest 1 — *The Unclaimed Manifest*** (Docks ↔ Lantern Square, **Tamsin Rook** & **Veren Quill**): Cross-check three harbour manifests before the Assessors stamp them blank → **`+1 Insight`**, **`+1 True-Ink`**, unlocks **`Tithe-Scale Coin`**.
   - **Side Quest 2 — *The Quiet Lintel-Rubbings*** (Old Quarter ↔ *The Tallow & Tin*, **Nessa** & **Maren Voss / Sister Olenna**): Gather charcoal name-rubbings from three fading doors → **`+1 Resolve`**, **`+1 True-Ink`**, unlocks **`Poacher's Twine`**.
   - Both Side Quests retire cleanly when Act I turns.
   - **Hub Vignettes** at *The Tallow & Tin*: (1) **Hearthside Pets Beat** (all four carried-over pets reacting to Nessa's inn); (2) **Calling-Flavoured Collector's Audit Beat** (Ex-Warden / Archivist / Fixer lens on the Foreclosure clipboard).
5. **Map & Hub UI Surfacing**:
   - Reuses Ashmere's exact map & drawer chrome: 4 Act I–II map nodes with **Ledger Status pills** (`Named` / `Weighed` / `Blanked` / `Sealed`), **Core Lead** / **Side Quest** pips, **Flashpoint / Boss** badges, **True-Ink** counter in the top HUD bar, current Act I objective banner at the hub, and 1-line "Next step" notes in the Sheet drawer.
