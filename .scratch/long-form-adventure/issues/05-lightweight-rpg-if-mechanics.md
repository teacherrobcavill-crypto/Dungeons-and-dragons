# Design lightweight RPG-IF mechanics (stats, items, factions, checks)

Type: grilling
Status: resolved
Assignee: robcavill
Blocked by: 04

## Question

Grounded in the setting and tone from [Define adventure premise, setting, tone, and multi-act structure](04-creative-direction-and-act-structure.md), define the lightweight RPG-IF ruleset underneath the prose:

1. **Core stats / traits**: Which 4–6 stats or personality traits exist, and how do they grow or shift?
2. **Inventory & key items**: Is inventory limited to narrative key items/clues, or also consumables/currency?
3. **Factions & relationships**: Which factions or key NPCs track standing, and how visibly is that standing surfaced to the player?
4. **Skill / stat checks**: Should checks be purely deterministic thresholds (e.g. `Lore >= 3`), light dice/probability rolls, or a mix — and should the player see stat requirements/chances on choices before clicking?

## Answer

- **Core stats (4 capabilities, no personality sliders)**:
  - **Stats (1–5 integer scale)**: **Grit** (physical toughness, threats, hazards), **Insight** (ledgers, runes, deduction), **Guile** (persuasion, streetwise, reading motives), and **Resolve** (nerve against the Stillness and fear). Moral stance is carried by faction standing and story choices rather than separate personality sliders.
  - **Starting spread**: Base `1` in all four stats, `+2` from your Calling (*Ex-Warden → Grit*, *Archivist → Insight*, *Fixer → Guile*), and `+1` to a player-chosen secondary stat during the opening barge arrival.
  - **Progression**: Milestone-based — earn **~4–6 `+1` increases** across Acts I–III (capped at `5`), so a Surveyor finishes seasoned in 1–2 specialties while preserving real weaknesses.
- **Inventory & resources (Key Items + scarce Cinder-Salt)**:
  - **Key Items & Clues**: Unique narrative evidence, keys, writs, and ciphers with 1-line flavor notes in the Sheet drawer. No currency, no shops, no consumable/potion spam.
  - **Cinder-Salt counter (`0–5` vials)**: Single scarce thematic resource, never grindable — gained and spent only at meaningful story beats (warding off fog, bribing, supplying a failing lantern). Running down to `0` **never soft-locks** progress; it simply removes the safe/generous option and forces a harder narrative trade-off (Stillness Exposure, faction debt, or abandoning a ward).
- **Factions & NPC standing**:
  - **3 Factions** (*Lamplighters' Guild*, *Silt-Breakers*, *Quiet Congregation*): Surfaced in the Sheet drawer using **named qualitative tiers** — *Hostile → Wary → Neutral → Trusted → Devoted* (no raw numbers).
  - **~6–8 recurring named NPCs**: Individual trust/disposition tracked under the hood and surfaced through prose and brief character notes in the Sheet rather than separate numeric meters.
- **Skill / stat checks & choice signposting**:
  - **Purely deterministic thresholds** (zero RNG, keeping checks handcrafted and preventing Undo from becoming save-scumming).
  - **Subtle inline bracketed tags** on choices (`[Insight]`, `[Archivist]`, `[Sluice Key]`) with no raw math on the prose page.
  - **Unmet checks & visibility**: Stat checks remain **clickable and fail-forward**, carrying a subtle qualitative cue when below threshold (e.g., `[Insight · Uncertain]`) so the player can knowingly take a gamble and accept a complication or Stillness Exposure. Calling lenses appear only for your Calling; Key Item unlocks appear when held (or as explicit narrative obstacles when missing).
- **Danger, harm, & Stillness Exposure**:
  - **Fail-forward (no HP bar, no sudden mid-campaign Game Over)**.
  - **Stillness Exposure (4 named tiers)**: *Clear → Touched → Frayed → Hollowed*. Double-edged: rising tiers warp prose and make nerve/memory checks harder while occasionally unlocking uncanny *Stillness-attuned* insights.
  - **Recovery & endgame**: Rare and costly (shedding 1 tier only at sanctuary beats, e.g., spending a Cinder-Salt vial at the Great Lantern or accepting a Congregation rite). Reaching *Hollowed* never kills the player mid-campaign, but permanently shapes Act IV endings.
- **Mobile Sheet drawer layout (Variant A — Book & Drawer)**:
  - Single vertical expandable drawer (no nested tabs) with **4 compact blocks**: (1) **Surveyor Header** (name, pronouns, Calling, Act, Stillness Exposure badge), (2) **Stats & Salt** (`●●●○○` pips + Cinder-Salt vials), (3) **Factions** (3 qualitative tier badges), and (4) **Satchel & Contacts** (collapsible lists of Key Items & Clues with 1-line flavor notes + brief recurring NPC notes).
