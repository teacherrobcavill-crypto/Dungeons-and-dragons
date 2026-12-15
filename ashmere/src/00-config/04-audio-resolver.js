/* Ashmere — Pure Soundscape Resolver & Audio HUD View-Model (Pure JS, dual SugarCube + Node)
 *
 * Owns:
 *  - Act I passage spotting table
 *  - Dynamic narrative pivots (reading Core Stats & Active Lead state from setup.domain)
 *  - Ward Lantern Status filter/overlay rules (Lit -> Rationed -> Dark)
 *  - Audio HUD presentation view-model (shared by HudTop and syncUI)
 */
(function () {
  "use strict";

  var SPOTTING = {
    // 1. Title & Prologue
    "Title": { bed: null, cue: "setpiece-title-prologue" },
    "PrologueSetup": { bed: null, cue: "setpiece-title-prologue" },
    "PrologueBarge": { bed: null, cue: "setpiece-title-prologue" },
    "Prologue_Crow": { bed: null, cue: "setpiece-title-prologue" },
    "PrologueArrival": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth" },

    // 2. District Hubs (Bed Solo)
    "Hub_LanternSquare": { bed: "bed-lantern-square", district: "lantern-square", cue: null },
    "Hub_TallowRest": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth" },
    "Hub_Watchtower": { bed: "bed-watchtower", district: "watchtower", cue: null },
    "Hub_SunkenArchive": { bed: "bed-sunken-archive", district: "sunken-archive", cue: null },
    "Hub_SaltRefinery": { bed: "bed-salt-refinery", district: "salt-refinery", cue: null },
    "Hub_SiltDocks": { bed: "bed-silt-docks", district: "silt-docks", cue: null },
    "Hub_CloisterOfAsh": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: null },
    "Hub_HighTerrace": { bed: "bed-high-terrace", district: "high-terrace", cue: null },

    // 3. Core Lead 1: Guild Hall Audit
    "Act1_Audit_Start": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit" },
    "Act1_Audit_Weights": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit" },
    "Act1_Audit_Press": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit" },
    "Act1_Audit_Signature": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit", stinger: "stinger-clue-discovery" },

    // 4. Core Lead 2: Watchtower Lockbox
    "Act1_Watch_Start": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },
    "Act1_Watch_Lean": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },
    "Act1_Watch_Talk": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },
    "Act1_Watch_Writ": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },
    "Act1_Watch_Lockbox": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation", stinger: "stinger-clue-discovery" },
    "Act1_Watch_Jack": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation", stinger: "stinger-clue-discovery" },
    // Pivot #2: Hard silence cut + dread stinger
    "Act1_Watch_Lining": { bed: "bed-watchtower", district: "watchtower", cue: null, hardCutCue: true, stinger: "stinger-dread-reveal" },
    "Act1_Watch_Knife": { bed: "bed-watchtower", district: "watchtower", cue: null, hardCutCue: true, stinger: "stinger-dread-reveal" },

    // 5. Core Lead 3: Salt-Refinery
    "Act1_Refinery_Start": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    "Act1_Refinery_Standoff": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    "Act1_Refinery_Carters": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    // Pivot #3: Duck sharply (-10 dB + low-pass) to taut pp sub-bass quiet
    "Act1_Refinery_Figures": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery", cueDuck: "subbass" },
    "Act1_Refinery_Casks": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery", stinger: "stinger-dread-reveal" },
    "Act1_Refinery_SkirmishLeadIn": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    "Act1_Refinery_Skirmish": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    "Act1_Refinery_SkirmishWon": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery", stinger: "stinger-clue-discovery" },
    "Act1_Refinery_SkirmishLost": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery", stinger: "stinger-dread-reveal" },

    // 6. Optional Storylets & Calling Beats
    "Act1_Docks_Barge": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks" },
    "Act1_Docks_Hound": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-clue-discovery" },
    "Act1_Docks_Haul": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks" },
    "Act1_Docks_Hull": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks" },
    "Act1_Docks_Garrick": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-dread-reveal" },
    "Act1_Docks_RivalsLeadIn": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks" },
    "Act1_Docks_Rivals": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks" },
    "Act1_Docks_RivalsWon": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-clue-discovery" },
    "Act1_Docks_RivalsLost": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-dread-reveal" },
    "Act1_Archive_Vane": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness" },
    "Act1_Archive_Translate": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness", stinger: "stinger-clue-discovery" },
    "Act1_Archive_Listen": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness" },
    "Act1_Archive_Wisp": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness", stinger: "stinger-clue-discovery" },
    "Act1_Cloister_Vigil": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister" },
    "Act1_Cloister_Tend": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister" },
    "Act1_Cloister_Lore": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister" },
    "Act1_Nessa_Tea": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth" },
    // Pivot #4: Strip cue down to bare warm hearth stillness
    "Act1_Nessa_Truth": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth", cueDuck: "strip" },
    "Act1_Nessa_Gossip": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth" },
    "Act1_Calling_Seawall": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },
    "Act1_Calling_SeawallEnd": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-greaves-investigation", stinger: "stinger-clue-discovery" },
    "Act1_Calling_Census": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness" },
    "Act1_Calling_CensusEnd": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness", stinger: "stinger-clue-discovery" },
    "Act1_Calling_Pinchers": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks" },
    "Act1_Calling_PinchersEnd": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-clue-discovery" },

    // 7. Pillars (P1, P2) & Act II Handoff
    "Act1_P1_DeputyNote": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },
    // Pivot #5: Drop cue to dry room stillness + pillar weight stinger
    "Act1_P1_Maren": { bed: "bed-high-terrace", district: "high-terrace", cue: null, hardCutCue: true, stinger: "stinger-pillar-weight" },
    "Act1_P1_Tamsin": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-pillar-weight" },
    "Act1_P1_Sealed": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation", stinger: "stinger-pillar-weight" },
    // Pivot #6: Breakwater gutter stinger + looping crisis set-piece over fog surge
    "Act1_P2_Surge": { bed: "bed-silt-docks", district: "silt-docks", fogOverlay: true, cue: "setpiece-p2-surge", stinger: "stinger-breakwater-gutter", surgeDuck: true },
    "Act1_P2_Divert": { bed: "bed-silt-docks", district: "silt-docks", cue: "setpiece-p2-divert" },
    "Act1_P2_Hold": { bed: "bed-ward-fog-surge", cue: "setpiece-p2-hold" },
    "Act1_P2_Rite": { bed: "bed-ward-fog-surge", cue: "setpiece-p2-rite", stinger: "stinger-stillness-exposure" },
    "Act1_Boss_LeadIn": { bed: "bed-ward-fog-surge", district: "silt-docks", fogOverlay: true, cue: "setpiece-p2-surge" },
    "Act1_Boss_HullPeeler": { bed: "bed-ward-fog-surge", district: "silt-docks", fogOverlay: true, cue: "setpiece-p2-surge" },
    "Act1_Boss_Won": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-pillar-weight" },
    "Act1_Boss_Lost": { bed: "bed-ward-fog-surge", district: "silt-docks", cue: "setpiece-p2-hold", stinger: "stinger-stillness-exposure" },
    "Act2_Start": { bed: "bed-lantern-square", fogOverlay: true, cue: "setpiece-act2-handoff" },

    // Act II: Opening & Utility
    "Act2_Curfew_Catalyst": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-maren-audit", stinger: "stinger-breakwater-gutter" },
    "Act2_Curfew_Battle": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-maren-audit" },
    "Act2_Curfew_Won": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth", stinger: "stinger-clue-discovery" },
    "Act2_Curfew_Lost": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth", stinger: "stinger-dread-reveal" },
    "Act2_Nessa_CheckIn": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth" },
    "Act2_Sanctuary": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister" },

    // Act II: Core Leads
    "Act2_Ledger_Start": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    "Act2_Ledger_Writ": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    "Act2_Ledger_Cart": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    "Act2_Ledger_Floor": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery", stinger: "stinger-dread-reveal" },
    "Act2_Notebook_Handoff": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth" },
    "Act2_Notebook_Decode": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness", stinger: "stinger-clue-discovery" },
    "Act2_Sabotage_Start": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks" },
    "Act2_Sabotage_Battle": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", fogOverlay: true },
    "Act2_Sabotage_Won": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-clue-discovery" },
    "Act2_Sabotage_Lost": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-dread-reveal" },
    "Act2_Sabotage_Watchtower": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },

    // Act II: Side Quests
    "Act2_Hulls_Salvage": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks" },
    "Act2_Hulls_Breakout": { bed: "bed-watchtower", district: "watchtower", cue: "cue-tamsin-docks", stinger: "stinger-clue-discovery" },
    "Act2_Census_Plates": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness" },
    "Act2_Census_Records": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery", stinger: "stinger-clue-discovery" },
    "Act2_Quiet_Maren": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit" },
    "Act2_Quiet_Tally": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-maren-audit", stinger: "stinger-clue-discovery" },
    "Act2_Vigil_Olenna": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister" },
    "Act2_Vigil_Ward": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "cue-olenna-cloister", stinger: "stinger-clue-discovery" },

    // Act II: Mid-Act Flashpoint (P3)
    "Act2_P3_Raid": { bed: "bed-high-terrace", district: "high-terrace", cue: "setpiece-p2-surge", fogOverlay: true, stinger: "stinger-breakwater-gutter" },
    "Act2_P3_Battle": { bed: "bed-high-terrace", district: "high-terrace", cue: "setpiece-p2-surge", fogOverlay: true },
    "Act2_P3_Won": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit" },
    "Act2_P3_Lost": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit", stinger: "stinger-stillness-exposure" },
    "Act2_P3_Verdict": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit" },
    "Act2_P3_Shutdown": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit", stinger: "stinger-pillar-weight" },
    "Act2_P3_Quota": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit", stinger: "stinger-pillar-weight" },
    "Act2_P3_Smuggle": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-olenna-cloister", stinger: "stinger-pillar-weight" },

    // Act II: Refinery Climax (P4 -> Boss -> P5) & Act III handoff
    "Act2_Climax_Gate": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    "Act2_Climax_P4": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery" },
    "Act2_P4_Surgical": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery", stinger: "stinger-pillar-weight" },
    "Act2_P4_Detain": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery", stinger: "stinger-pillar-weight" },
    "Act2_P4_Blast": { bed: "bed-ward-fog-surge", cue: "setpiece-p2-surge", stinger: "stinger-breakwater-gutter" },
    "Act2_Boss_Battle": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "setpiece-bunker-governor", fogOverlay: true },
    "Act2_Boss_Won": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-hale-refinery", stinger: "stinger-pillar-weight" },
    "Act2_Boss_Lost": { bed: "bed-ward-fog-surge", cue: "setpiece-p2-hold", stinger: "stinger-stillness-exposure" },
    "Act2_P5_Choice": { bed: "bed-salt-refinery", district: "salt-refinery", cue: "cue-greaves-investigation" },
    "Act2_P5_Publish": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-greaves-investigation", stinger: "stinger-pillar-weight" },
    "Act2_P5_Suppress": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-hale-refinery", stinger: "stinger-pillar-weight" },
    "Act2_P5_Congregation": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister", stinger: "stinger-pillar-weight" },
    "Act3_Start": { bed: "bed-ward-fog-surge", district: "lantern-square", fogOverlay: true, cue: "setpiece-p2-hold", stinger: "stinger-dread-reveal" },

    // Act III: Opening & Utility
    "Act3_LanternCrack": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-greaves-investigation", fogOverlay: true },
    "Act3_Nessa_Watch": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-nessa-hearth" },
    "Act3_Sanctuary": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister" },
    "Act3_Sanctuary_Salt": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister" },
    "Act3_Sanctuary_Cleanse": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister", stinger: "stinger-clue-discovery" },

    // Act III: Core Leads
    "Act3_Archive_Start": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness", fogOverlay: true },
    "Act3_Archive_Battle": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "setpiece-p2-surge", fogOverlay: true },
    "Act3_Archive_Won": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness", stinger: "stinger-clue-discovery" },
    "Act3_Archive_Lost": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness", stinger: "stinger-stillness-exposure" },
    "Act3_Cloister_Start": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister", fogOverlay: true },
    "Act3_Cloister_Battle": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "setpiece-p2-surge", fogOverlay: true },
    "Act3_Cloister_Won": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister", stinger: "stinger-clue-discovery" },
    "Act3_Cloister_Lost": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister", stinger: "stinger-stillness-exposure" },
    "Act3_Signal_Watchtower": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },
    "Act3_Signal_Watchtower_Echo": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },
    "Act3_Signal_Watchtower_Salt": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation" },
    "Act3_Signal_Watchtower_Resolve": { bed: "bed-watchtower", district: "watchtower", cue: "cue-greaves-investigation", stinger: "stinger-clue-discovery" },
    "Act3_Signal_Docks": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks" },
    "Act3_Signal_Docks_Done": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-clue-discovery" },

    // Act III: Side Quests
    "Act3_Reef_Watchtower": { bed: "bed-watchtower", district: "watchtower", cue: "cue-tamsin-docks" },
    "Act3_Reef_Bell": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-clue-discovery" },
    "Act3_Names_Terrace": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit" },
    "Act3_Names_Cloister": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister", stinger: "stinger-clue-discovery" },

    // Act III: Mid-Act Flashpoint (P6)
    "Act3_P6_Schism": { bed: "bed-ward-fog-surge", district: "lantern-square", cue: "setpiece-p2-surge", fogOverlay: true, stinger: "stinger-breakwater-gutter" },
    "Act3_P6_Olenna": { bed: "bed-cloister-of-ash", district: "cloister-of-ash", cue: "cue-olenna-cloister", stinger: "stinger-pillar-weight" },
    "Act3_P6_Vane": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness", stinger: "stinger-pillar-weight" },
    "Act3_P6_Seal": { bed: "bed-high-terrace", district: "high-terrace", cue: "cue-maren-audit", stinger: "stinger-pillar-weight" },

    // Act III: Climax (P7 -> Boss -> Wyrmling/Scale) & Act IV handoff
    "Act3_Climax_Gate": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-vane-stillness" },
    "Act3_Climax_P7": { bed: "bed-lantern-square", district: "lantern-square", cue: "setpiece-p2-hold", fogOverlay: true },
    "Act3_P7_Square": { bed: "bed-lantern-square", district: "lantern-square", cue: "cue-maren-audit", stinger: "stinger-pillar-weight" },
    "Act3_P7_Docks": { bed: "bed-silt-docks", district: "silt-docks", cue: "cue-tamsin-docks", stinger: "stinger-pillar-weight" },
    "Act3_P7_Gutter": { bed: "bed-ward-fog-surge", cue: "cue-vane-stillness", fogOverlay: true, stinger: "stinger-breakwater-gutter" },
    "Act3_Boss_Battle": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "setpiece-bunker-governor", fogOverlay: true },
    "Act3_Boss_Won": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-greaves-investigation", stinger: "stinger-pillar-weight" },
    "Act3_Boss_Lost": { bed: "bed-ward-fog-surge", cue: "setpiece-p2-hold", stinger: "stinger-stillness-exposure" },
    "Act3_Wyrmling_Spare": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-olenna-cloister", stinger: "stinger-clue-discovery" },
    "Act3_Wyrmling_Scale": { bed: "bed-sunken-archive", district: "sunken-archive", cue: "cue-greaves-investigation", stinger: "stinger-pillar-weight" },
    "Act4_Start": { bed: "bed-ward-fog-surge", district: "drowned-vaults", fogOverlay: true, cue: "setpiece-p2-hold", stinger: "stinger-dread-reveal" },

    // Act IV: Descent & Plinth Camp
    "Act4_Greaves_Talk": { bed: "bed-ward-fog-surge", cue: "cue-greaves-investigation" },
    "Act4_Greaves_Demand": { bed: "bed-ward-fog-surge", cue: "cue-greaves-investigation" },
    "Act4_PlinthCamp": { bed: "bed-ward-fog-surge", cue: "cue-nessa-hearth", cueDuck: "strip" },
    "Act4_PlinthCamp_Wyrmling": { bed: "bed-ward-fog-surge", cue: "cue-olenna-cloister", stinger: "stinger-clue-discovery" },

    // Act IV: Chambers
    "Act4_Sluicegate_Start": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "cue-greaves-investigation", stinger: "stinger-dread-reveal" },
    "Act4_Sluicegate_Echo": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "cue-vane-stillness", stinger: "stinger-stillness-exposure" },
    "Act4_Sluicegate_Battle": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "setpiece-p2-surge" },
    "Act4_Sluicegate_Battle_Echo": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "setpiece-p2-surge" },
    "Act4_Sluicegate_Won": { bed: "bed-ward-fog-surge", cue: "cue-greaves-investigation", stinger: "stinger-clue-discovery" },
    "Act4_Sluicegate_Lost": { bed: "bed-ward-fog-surge", cue: "setpiece-p2-hold", stinger: "stinger-stillness-exposure" },
    "Act4_MemoryTide_Start": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "cue-vane-stillness" },
    "Act4_MemoryTide_Battle": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "setpiece-p2-surge" },
    "Act4_MemoryTide_Won": { bed: "bed-ward-fog-surge", cue: "cue-olenna-cloister", stinger: "stinger-clue-discovery" },
    "Act4_MemoryTide_Lost": { bed: "bed-ward-fog-surge", cue: "setpiece-p2-hold", stinger: "stinger-stillness-exposure" },

    // Act IV: Final Boss
    "Act4_Auditor_Intro": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "cue-greaves-investigation", stinger: "stinger-dread-reveal" },
    "Act4_Auditor_Uncanny": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: null, hardCutCue: true, stinger: "stinger-stillness-exposure" },
    "Act4_Auditor_Battle": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "setpiece-bunker-governor" },
    "Act4_Auditor_Won": { bed: "bed-ward-fog-surge", cue: "cue-greaves-investigation", stinger: "stinger-pillar-weight" },
    "Act4_Auditor_Lost": { bed: "bed-ward-fog-surge", cue: "setpiece-p2-hold", stinger: "stinger-stillness-exposure" },

    // Act IV: P8 & Endings
    "Act4_P8_Seal": { bed: "bed-ward-fog-surge", cue: null, hardCutCue: true },
    "Act4_End_Renew": { bed: "bed-cloister-of-ash", cue: "cue-olenna-cloister", stinger: "stinger-pillar-weight" },
    "Act4_End_Break": { bed: "bed-ward-fog-surge", cue: "setpiece-p2-rite", stinger: "stinger-breakwater-gutter" },
    "Act4_End_Seat": { bed: "bed-ward-fog-surge", cue: "cue-greaves-investigation", stinger: "stinger-pillar-weight" },
    "Act4_End_Merge": { bed: "bed-ward-fog-surge", fogOverlay: true, cue: "cue-vane-stillness", stinger: "stinger-stillness-exposure" },
    "Ending_FinalLedger": { bed: "bed-lantern-square", cue: "cue-nessa-hearth" },

    // ---- Book 2 Act I: The Named Child ----
    "PrologueSetup_Book2": { bed: null, cue: "setpiece-wyrmtithe-title" },
    "B2_Ledger": { bed: null, cue: "setpiece-wyrmtithe-title" },
    "B2_Stamp": { bed: null, cue: "setpiece-wyrmtithe-title" },
    "B2A1_Arrival": { bed: "bed-wyrms-breath", district: "wyrmsfoot", cue: null },
    "B2A1_Gaunt": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: null },
    "B2A1_Pavilion": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: null },
    "B2A1_Pavilion_Rest": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: null },
    "Hub_Wyrmsfoot": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: null },
    "Hub_Greenwood": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "Hub_TitheStoneShrine": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null },
    "Hub_OldHarrowManor": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A1_Wren_Start": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A1_Wren_Skirmish": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A1_Wren_SkirmishLost": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A1_Wren_Track": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A1_Wren_Ambush": { bed: "bed-greenwood", district: "greenwood", cue: "cue-wren-ashby" },
    "B2A1_Wren_Won": { bed: "bed-greenwood", district: "greenwood", cue: "cue-wren-ashby" },
    "B2A1_Wren_Lost": { bed: "bed-greenwood", district: "greenwood", cue: "cue-wren-ashby" },
    "B2A1_Wren_Joins": { bed: "bed-greenwood", district: "greenwood", cue: "cue-wren-ashby" },
    "B2A1_Falcon_Start": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A1_Falcon_Mend": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A1_Falcon_Return": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A1_Shrine_Start": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null },
    "B2A1_Shrine_Anomaly": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null, stinger: "stinger-clue-discovery" },
    "B2A1_Doubt_Start": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null },
    "B2A1_Doubt_Roll": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null, stinger: "stinger-clue-discovery" },
    "B2A1_Debts_Start": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A1_Debts_Pig": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A1_Stocks": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: "cue-wren-ashby", stinger: "stinger-flashpoint-stocks" },
    "B2A1_Stocks_Free": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: "cue-wren-ashby", stinger: "stinger-pillar-weight" },
    "B2A1_Stocks_Custody": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: "cue-wren-ashby", stinger: "stinger-pillar-weight" },
    "B2A1_Stocks_Sanctuary": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: "cue-wren-ashby", stinger: "stinger-pillar-weight" },
    "B2A1_Harrow_Approach": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A1_Harrow_Skirmish": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A1_Harrow_Retry": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A1_Greyman": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: "cue-greyman" },
    "B2A1_Greyman_Retry": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: "cue-greyman", stinger: "stinger-greyman-reseed" },
    "B2A1_Greyman_Falls": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: "cue-greyman" },
    "B2A1_GreyFields": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: "cue-greyman" },
    "B2A1_Fields_Burn": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: "cue-greyman", stinger: "stinger-pillar-weight" },
    "B2A1_Fields_Keep": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: "cue-greyman", stinger: "stinger-pillar-weight" },
    "B2A1_Fields_Bless": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: "cue-greyman", stinger: "stinger-pillar-weight" },
    "B2A1_TitheDay": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: "cue-grey-knight" },
    "B2A1_TitheDay_Knight": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: "cue-grey-knight", stinger: "stinger-dread-reveal" },
    "B2A2_TitleCard": { bed: null, cue: "setpiece-wyrmtithe-title" },
    // ---- Book 2 Act II: Two Knights ----
    "B2A2_Opening": { bed: "bed-tourney-ground", district: "wyrmsfoot", cue: null },
    "Hub_GauntsKeep": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null },
    "Hub_TourneyGround": { bed: "bed-tourney-ground", district: "tourney-ground", cue: null },
    "Hub_GranaryMill": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "Hub_PipsHideout": { bed: "bed-pips-hideout", district: "pips-hideout", cue: "cue-wren-ashby" },
    "B2A2_BackPaths_Start": { bed: "bed-greenwood", district: "greenwood", cue: "cue-wren-ashby" },
    "B2A2_BackPaths_Skirmish": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A2_BackPaths_Lost": { bed: "bed-greenwood", district: "greenwood", cue: "cue-wren-ashby" },
    "B2A2_BackPaths_Pip": { bed: "bed-pips-hideout", district: "pips-hideout", cue: "cue-wren-ashby", stinger: "stinger-clue-discovery" },
    "B2A2_Audit_Start": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null },
    "B2A2_Audit_Slip": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null },
    "B2A2_Audit_Copy": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null },
    "B2A2_Audit_Bribe": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null },
    "B2A2_Audit_Rank": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null },
    "B2A2_Audit_Ledgers": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null, stinger: "stinger-second-column" },
    "B2A2_Audit_Rhyme": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null },
    "B2A2_Ledgers_Choice": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null },
    "B2A2_Ledgers_Read": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: null, stinger: "stinger-pillar-weight" },
    "B2A2_Ledgers_Thorne": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null, stinger: "stinger-pillar-weight" },
    "B2A2_Ledgers_Keep": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null, stinger: "stinger-pillar-weight" },
    "B2A2_Chaff_Start": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "B2A2_Chaff_Calm": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "B2A2_Chaff_Offer": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "B2A2_Chaff_Fight": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "B2A2_Chaff_Retry": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "B2A2_Chaff_Dispersed": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "B2A2_Prelims_Start": { bed: "bed-tourney-ground", district: "tourney-ground", cue: null },
    "B2A2_Prelims_Fight": { bed: "bed-tourney-ground", district: "tourney-ground", cue: null },
    "B2A2_Prelims_Lost": { bed: "bed-tourney-ground", district: "tourney-ground", cue: null },
    "B2A2_Prelims_Won": { bed: "bed-tourney-ground", district: "tourney-ground", cue: null },
    "B2A2_TiltYard_Start": { bed: "bed-tourney-ground", district: "tourney-ground", cue: null },
    "B2A2_TiltYard_Quiet": { bed: "bed-tourney-ground", district: "tourney-ground", cue: null },
    "B2A2_TiltYard_Expose": { bed: "bed-tourney-ground", district: "tourney-ground", cue: null },
    "B2A2_Bushel_Start": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "B2A2_Bushel_Run": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "B2A2_Naming": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null, stinger: "stinger-flashpoint-second-naming" },
    "B2A2_Naming_Expose": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null, stinger: "stinger-pillar-weight" },
    "B2A2_Naming_Suspend": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null, stinger: "stinger-pillar-weight" },
    "B2A2_Naming_Warn": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null, stinger: "stinger-pillar-weight" },
    "B2A2_Trial_Approach": { bed: "bed-tourney-ground", district: "tourney-ground", cue: "cue-trial-of-two-knights" },
    "B2A2_Trial": { bed: "bed-tourney-ground", district: "tourney-ground", cue: "cue-trial-of-two-knights" },
    "B2A2_Trial_Won": { bed: "bed-tourney-ground", district: "tourney-ground", cue: "cue-trial-of-two-knights", stinger: "stinger-pillar-weight" },
    "B2A2_Trial_Lost": { bed: "bed-tourney-ground", district: "tourney-ground", cue: "cue-trial-of-two-knights", stinger: "stinger-dread-reveal" },
    "B2A3_TitleCard": { bed: null, cue: "setpiece-wyrmtithe-title" },
    // ---- Book 2 Act III: The Grey Harvest ----
    "B2A3_Opening": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: null },
    "B2A3_Hare_Start": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A3_Hare_Follow": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null, stinger: "stinger-clue-discovery" },
    "B2A3_Hare_Keep": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A3_Hare_Run": { bed: "bed-old-harrow", district: "old-harrow-manor", cue: null },
    "B2A3_Mill_Start": { bed: "bed-granary-mill", district: "granary-mill", cue: null },
    "B2A3_Mill_Press": { bed: "bed-granary-mill", district: "granary-mill", cue: null, stinger: "stinger-clue-discovery" },
    "B2A3_Shoes_Start": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null },
    "B2A3_Shoes_Gather": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: null },
    "B2A3_Shoes_Give": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null },
    "B2A3_Collection_Arrive": { bed: "bed-wyrms-breath", district: "gaunts-keep", cue: "cue-collection-aftermath", fogOverlay: true },
    "B2A3_Collection_Fight": { bed: "bed-wyrms-breath", district: "gaunts-keep", cue: null, fogOverlay: true },
    "B2A3_Collection_Lost": { bed: "bed-wyrms-breath", district: "gaunts-keep", cue: "cue-collection-aftermath", fogOverlay: true },
    "B2A3_Collection_Won": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: "cue-collection-aftermath" },
    "B2A3_Gaunt_Confession": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: "cue-collection-aftermath", stinger: "stinger-dragon-staged" },
    "B2A3_Sleeper": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: "cue-collection-aftermath" },
    "B2A3_Gaunt_Public": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: null, stinger: "stinger-pillar-weight" },
    "B2A3_Gaunt_Retire": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null, stinger: "stinger-pillar-weight" },
    "B2A3_Gaunt_Sanctuary": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null, stinger: "stinger-pillar-weight" },
    "B2A3_Costs_Start": { bed: "bed-greenwood", district: "greenwood", cue: "cue-wren-ashby" },
    "B2A3_Costs_Stay": { bed: "bed-greenwood", district: "greenwood", cue: "cue-wren-ashby" },
    "B2A3_Costs_Dismiss": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A3_Hideout_Word": { bed: "bed-greenwood", district: "greenwood", cue: "cue-wren-ashby" },
    "B2A3_Hideout_Fight": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A3_Hideout_Held": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A3_Hideout_Scattered": { bed: "bed-greenwood", district: "greenwood", cue: null },
    "B2A3_Hideout_Choice": { bed: "bed-pips-hideout", district: "greenwood", cue: null },
    "B2A3_Pip_Shrine": { bed: "bed-tithe-stone-shrine", district: "tithe-stone-shrine", cue: null, stinger: "stinger-pillar-weight" },
    "B2A3_Pip_Thorne": { bed: "bed-gaunts-keep", district: "gaunts-keep", cue: null, stinger: "stinger-pillar-weight" },
    "B2A3_Pip_Greenwood": { bed: "bed-greenwood", district: "greenwood", cue: null, stinger: "stinger-pillar-weight" },
    "B2A3_Ring_Approach": { bed: "bed-scorched-ring", district: "wyrmsfoot", cue: null },
    "B2A3_Ring_Guard": { bed: "bed-scorched-ring", district: "wyrmsfoot", cue: null },
    "B2A3_Ring_Guard_Lost": { bed: "bed-scorched-ring", district: "wyrmsfoot", cue: null },
    "B2A3_Ring_Engine": { bed: "bed-scorched-ring", district: "wyrmsfoot", cue: "cue-smoke-engine" },
    "B2A3_SmokeEngine": { bed: "bed-scorched-ring", district: "wyrmsfoot", cue: "cue-smoke-engine" },
    "B2A3_SmokeEngine_Retry": { bed: "bed-scorched-ring", district: "wyrmsfoot", cue: "cue-smoke-engine", stinger: "stinger-stillness-exposure" },
    "B2A3_SmokeEngine_Falls": { bed: "bed-scorched-ring", district: "wyrmsfoot", cue: null, stinger: "stinger-pillar-weight" },
    "B2A3_IntoTheHill": { bed: "bed-scorched-ring", district: "wyrmsfoot", cue: null, stinger: "stinger-pip-into-the-hill" },
    "B2A3_Breach": { bed: "bed-wyrms-breath", district: "wyrmsfoot", cue: "cue-wren-ashby", fogOverlay: true },
    "B2A4_TitleCard": { bed: "bed-inside-the-hill", cue: null, fogOverlay: true },
    // ---- Book 2 Act IV: The Living Hoard ----
    "B2A4_Descent": { bed: "bed-inside-the-hill", cue: null, fogOverlay: true },
    "B2A4_Gallery": { bed: "bed-inside-the-hill", cue: null, fogOverlay: true },
    "B2A4_Gallery_Won": { bed: "bed-inside-the-hill", cue: null },
    "B2A4_Gallery_Lost": { bed: "bed-inside-the-hill", cue: null, stinger: "stinger-stillness-exposure" },
    "B2A4_Bones": { bed: "bed-inside-the-hill", cue: null, stinger: "stinger-clue-discovery" },
    "B2A4_Bones_Wren": { bed: "bed-inside-the-hill", cue: "cue-wren-ashby" },
    "B2A4_Bones_Nessa": { bed: "bed-inside-the-hill", cue: null },
    "B2A4_Roots": { bed: "bed-inside-the-hill", cue: null },
    "B2A4_Roots_Lost": { bed: "bed-inside-the-hill", cue: null },
    "B2A4_Hoard": { bed: "bed-inside-the-hill", cue: "cue-living-hoard-finale", stinger: "stinger-dread-reveal" },
    "B2A4_Hoard_Wren": { bed: "bed-inside-the-hill", cue: "cue-living-hoard-finale" },
    "B2A4_Finale": { bed: "bed-inside-the-hill", cue: "cue-living-hoard-finale", fogOverlay: true },
    "B2A4_Finale_Retry": { bed: "bed-inside-the-hill", cue: "cue-living-hoard-finale", stinger: "stinger-stillness-exposure" },
    "B2A4_Withdrawal": { bed: "bed-inside-the-hill", cue: "cue-grey-knight" },
    "B2A4_Reconciliation": { bed: null, cue: "setpiece-sleepers-lullaby" },
    "B2A4_End_Renew": { bed: null, cue: "setpiece-sleepers-lullaby", stinger: "stinger-pillar-weight" },
    "B2A4_End_Break": { bed: null, cue: "setpiece-sleepers-lullaby", stinger: "stinger-pillar-weight" },
    "B2A4_End_Seat": { bed: null, cue: "setpiece-sleepers-lullaby", stinger: "stinger-pillar-weight" },
    "B2A4_End_Merge": { bed: null, cue: "setpiece-sleepers-lullaby", stinger: "stinger-pillar-weight" },
    "B2A4_Season": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: null },
    "B2A4_Wren": { bed: "bed-wyrmsfoot", district: "wyrmsfoot", cue: "cue-wren-ashby" },
    "B2A4_Pets": { bed: "bed-wyrms-breath", cue: null, fogOverlay: true },
    "B2A4_Tallyman": { bed: "bed-wyrms-breath", cue: null, fogOverlay: true, stinger: "stinger-tallyman-stamp" },
    "B2A4_Leap": { bed: "bed-wyrms-breath", cue: null, fogOverlay: true },

    // ---- Book 3 Act I: Nine Winters Late (Lyria 3.5 / 3 Clip Thornwinter score) ----
    "PrologueSetup_Book3": { bed: "bed-rime-hush", cue: null, fogOverlay: true },
    "B3_Ledger": { bed: "bed-rime-hush", cue: null, fogOverlay: true },
    "B3_Stamp": { bed: "bed-rime-hush", cue: null, fogOverlay: true, stinger: "stinger-tallyman-stamp" },
    "B3_CarryOver": { bed: "bed-rime-hush", cue: null, fogOverlay: true },
    "B3A1_Arrival": { bed: "bed-rime-hush", cue: null, fogOverlay: true },
    "Hub_SolsticeConcourse": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null },
    "B3A1_HearthChamber": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: "cue-nessa-hearth" },
    "Hub_CrystalPalace": { bed: "bed-crystal-palace", district: "crystal-palace", cue: null },
    "Hub_Alderwick": { bed: "bed-alderwick", district: "alderwick", cue: null },
    "Hub_SeasonGates": { bed: "bed-season-gates", district: "season-gates", cue: null },
    "Hub_ThawBorderCamp": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: null },
    "Hub_UnnamedHamlet": { bed: "bed-rime-hush", district: "unnamed-hamlet", cue: null, fogOverlay: true },
    "Hub_BlankGallery": { bed: "bed-blank-gallery", district: "blank-gallery", cue: null },
    "Hub_BellVault": { bed: "bed-bell-vault", district: "bell-vault", cue: null },
    "B3A1_Masque_Start": { bed: "bed-crystal-palace", district: "crystal-palace", cue: null },
    "B3A1_Masque_Freeze": { bed: "bed-crystal-palace", district: "crystal-palace", cue: null, stinger: "stinger-glass-freeze" },
    "B3A1_Masque_Refusal": { bed: "bed-crystal-palace", district: "crystal-palace", cue: null },
    "B3A1_Songbird_Start": { bed: "bed-crystal-palace", district: "crystal-palace", cue: null },
    "B3A1_Songbird_Pocket": { bed: "bed-crystal-palace", district: "crystal-palace", cue: null, stinger: "stinger-clue-discovery" },
    "B3A1_Songbird_Return": { bed: "bed-crystal-palace", district: "crystal-palace", cue: null },
    "B3A1_Alderwick_Start": { bed: "bed-alderwick", district: "alderwick", cue: null },
    "B3A1_Alderwick_Rolls": { bed: "bed-alderwick", district: "alderwick", cue: null, stinger: "stinger-clue-discovery" },
    "B3A1_Hamlet_Edge": { bed: "bed-rime-hush", district: "unnamed-hamlet", cue: null, fogOverlay: true },
    "B3A1_Hamlet_Battle": { bed: "bed-rime-hush", district: "unnamed-hamlet", cue: "cue-amber-weir-sentinel", fogOverlay: true },
    "B3A1_Hamlet_Win": { bed: "bed-rime-hush", district: "unnamed-hamlet", cue: null },
    "B3A1_Hamlet_Lose": { bed: "bed-rime-hush", district: "unnamed-hamlet", cue: null, stinger: "stinger-stillness-exposure" },
    "B3A1_Flashpoint_Start": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-glass-freeze" },
    "B3A1_Flashpoint_Alderwick": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-pillar-weight" },
    "B3A1_Flashpoint_Concourse": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-pillar-weight" },
    "B3A1_Flashpoint_Hospice": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-pillar-weight" },
    "B3A1_Weir_Start": { bed: "bed-season-gates", district: "season-gates", cue: "cue-amber-weir-sentinel" },
    "B3A1_Weir_Battle": { bed: "bed-season-gates", district: "season-gates", cue: "cue-amber-weir-sentinel", fogOverlay: true },
    "B3A1_Weir_Defeat": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-stillness-exposure" },
    "B3A1_Weir_Victory": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-pillar-weight" },
    "B3A1_Weir_Seal": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-pillar-weight" },
    "B3A1_Weir_Tap": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-pillar-weight" },
    "B3A1_Weir_Verene": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-pillar-weight" },
    "B3A1_Ultimatum_Start": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: null, stinger: "stinger-dread-reveal" },
    "B3A1_Act1_End": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-pillar-weight" },

    // ---- Book 3 Act II: The Bell-Ledger ----
    "B3A2_TitleCard": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null },
    "B3A2_Opening": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null },
    "B3A2_QuietBell_Start": { bed: "bed-bell-vault", district: "bell-vault", cue: null },
    "B3A2_QuietBell_Unmask": { bed: "bed-bell-vault", district: "bell-vault", cue: null, stinger: "stinger-clue-discovery" },
    "B3A2_Thornfox_Start": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: null },
    "B3A2_Thornfox_Shield": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: null, stinger: "stinger-clue-discovery" },
    "B3A2_Thornfox_StandAside": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: null },
    "B3A2_Audit_Start": { bed: "bed-bell-vault", district: "bell-vault", cue: null },
    "B3A2_Audit_Reveal": { bed: "bed-bell-vault", district: "bell-vault", cue: null, stinger: "stinger-dread-reveal" },
    "B3A2_Wren_StepOut": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-wren-stepout" },
    "B3A2_Roll_Choice": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null },
    "B3A2_Roll_ReadAloud": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-pillar-weight" },
    "B3A2_Roll_Orlaith": { bed: "bed-crystal-palace", district: "crystal-palace", cue: null, stinger: "stinger-pillar-weight" },
    "B3A2_Roll_SealVault": { bed: "bed-bell-vault", district: "bell-vault", cue: null, stinger: "stinger-pillar-weight" },
    "B3A2_JorenRaid_Start": { bed: "bed-season-gates", district: "season-gates", cue: "cue-trial-of-hospitality" },
    "B3A2_JorenRaid_Battle": { bed: "bed-season-gates", district: "season-gates", cue: "cue-trial-of-hospitality" },
    "B3A2_JorenRaid_Shield": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-pillar-weight" },
    "B3A2_JorenRaid_Defeat": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-stillness-exposure" },
    "B3A2_JorenRaid_Mediate": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-pillar-weight" },
    "B3A2_JorenRaid_Stop": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-pillar-weight" },
    "B3A2_Trial_Start": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: "cue-trial-of-hospitality" },
    "B3A2_Trial_Battle": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: "cue-trial-of-hospitality" },
    "B3A2_Trial_Won": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: null, stinger: "stinger-pillar-weight" },
    "B3A2_Trial_Lost": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: null, stinger: "stinger-stillness-exposure" },
    "B3A2_Act2_End": { bed: "bed-rime-hush", district: "solstice-concourse", cue: null, stinger: "stinger-dread-reveal" },

    // ---- Book 3 Act III: The Queen's Refusal ----
    "B3A3_Opening": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-glass-freeze" },
    "B3A3_BlankGallery_Start": { bed: "bed-blank-gallery", district: "blank-gallery", cue: null, stinger: "stinger-foreclosure-writ" },
    "B3A3_Nessa_Rhyme": { bed: "bed-blank-gallery", district: "blank-gallery", cue: null },
    "B3A3_Confession_Verene": { bed: "bed-thaw-border-camp", district: "thaw-border-camp", cue: null, stinger: "stinger-pillar-weight" },
    "B3A3_Confession_Hester": { bed: "bed-alderwick", district: "alderwick", cue: null, stinger: "stinger-pillar-weight" },
    "B3A3_Confession_Sealed": { bed: "bed-blank-gallery", district: "blank-gallery", cue: null, stinger: "stinger-pillar-weight" },
    "B3A3_SpokenName_Start": { bed: "bed-bell-vault", district: "bell-vault", cue: null },
    "B3A3_SpokenName_Stay": { bed: "bed-bell-vault", district: "bell-vault", cue: null, stinger: "stinger-spoken-name" },
    "B3A3_SpokenName_Leave": { bed: "bed-bell-vault", district: "bell-vault", cue: null },
    "B3A3_RimeHare_Start": { bed: "bed-rime-hush", district: "unnamed-hamlet", cue: null, fogOverlay: true },
    "B3A3_RimeHare_Keep": { bed: "bed-rime-hush", district: "unnamed-hamlet", cue: null, stinger: "stinger-clue-discovery" },
    "B3A3_RimeHare_Dissolve": { bed: "bed-rime-hush", district: "unnamed-hamlet", cue: null },
    "B3A3_Coup_Start": { bed: "bed-crystal-palace", district: "crystal-palace", cue: null, stinger: "stinger-glass-freeze" },
    "B3A3_Coup_Alderwick": { bed: "bed-alderwick", district: "alderwick", cue: null, stinger: "stinger-pillar-weight" },
    "B3A3_Coup_Verene": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-pillar-weight" },
    "B3A3_Coup_HoldVault": { bed: "bed-bell-vault", district: "bell-vault", cue: null, stinger: "stinger-pillar-weight" },
    "B3A3_Carillon_Start": { bed: "bed-season-gates", district: "season-gates", cue: "cue-grand-carillon" },
    "B3A3_Carillon_Battle": { bed: "bed-season-gates", district: "season-gates", cue: "cue-grand-carillon", fogOverlay: true },
    "B3A3_Carillon_Won": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-pillar-weight" },
    "B3A3_Carillon_Lost": { bed: "bed-season-gates", district: "season-gates", cue: null, stinger: "stinger-stillness-exposure" },
    "B3A3_ConclaveBells": { bed: "bed-solstice-concourse", district: "solstice-concourse", cue: null, stinger: "stinger-dread-reveal" },

    // ---- Book 3 Act IV: The Solstice Dais & Epilogue ----
    "B3A4_Approach": { bed: "bed-solstice-dais", cue: null, fogOverlay: true },
    "B3A4_Echoes_Battle": { bed: "bed-solstice-dais", cue: "cue-unnamed-sovereign", fogOverlay: true },
    "B3A4_Echoes_Won": { bed: "bed-solstice-dais", cue: null },
    "B3A4_Echoes_Lost": { bed: "bed-solstice-dais", cue: null, stinger: "stinger-stillness-exposure" },
    "B3A4_FoundingRing": { bed: "bed-solstice-dais", cue: null, stinger: "stinger-clue-discovery" },
    "B3A4_FoundingRing_Seren": { bed: "bed-solstice-dais", cue: null },
    "B3A4_FoundingRing_Nessa": { bed: "bed-solstice-dais", cue: "cue-nessa-hearth" },
    "B3A4_Wardens": { bed: "bed-solstice-dais", cue: null },
    "B3A4_Wardens_Battle": { bed: "bed-solstice-dais", cue: "cue-grand-carillon", fogOverlay: true },
    "B3A4_Wardens_Lost": { bed: "bed-solstice-dais", cue: null, stinger: "stinger-stillness-exposure" },
    "B3A4_Convergence": { bed: "bed-solstice-dais", cue: "cue-unnamed-sovereign", stinger: "stinger-dread-reveal" },
    "B3A4_Convergence_Seren": { bed: "bed-solstice-dais", cue: "cue-unnamed-sovereign", stinger: "stinger-spoken-name" },
    "B3A4_Finale": { bed: "bed-solstice-dais", cue: "cue-unnamed-sovereign", fogOverlay: true },
    "B3A4_Finale_Retry": { bed: "bed-solstice-dais", cue: null, stinger: "stinger-stillness-exposure" },
    "B3A4_SovereignDissolves": { bed: "bed-solstice-dais", cue: null, stinger: "stinger-spoken-name" },
    "B3A4_Reconciliation": { bed: "bed-solstice-dais", cue: null },
    "B3A4_End_Renew": { bed: "bed-alderwick", cue: null, stinger: "stinger-pillar-weight" },
    "B3A4_End_Break": { bed: "bed-alderwick", cue: null, stinger: "stinger-pillar-weight" },
    "B3A4_End_Seat": { bed: "bed-solstice-dais", cue: null, stinger: "stinger-pillar-weight" },
    "B3A4_End_Merge": { bed: "bed-rime-hush", cue: null, stinger: "stinger-spoken-name" },
    "B3A4_Season": { bed: "bed-alderwick", district: "alderwick", cue: null },
    "B3A4_Seren": { bed: "bed-bell-vault", cue: null, stinger: "stinger-spoken-name" },
    "B3A4_Pets": { bed: "bed-rime-hush", cue: null, fogOverlay: true },
    "B3A4_Tallyman": { bed: "bed-rime-hush", cue: null, fogOverlay: true, stinger: "stinger-tallyman-stamp" },
    "B3A4_Leap": { bed: "bed-rime-hush", cue: null, fogOverlay: true },
    /* Book 4 — The Tethered Isles */
    "PrologueSetup_Book4": { bed: null, cue: "setpiece-book4-title" },
    "B4_Ledger": { bed: "bed-becalm", cue: null, fogOverlay: true },
    "B4_Stamp": { bed: "bed-becalm", cue: null, stinger: "stinger-tallyman-stamp", fogOverlay: true },
    "B4A1_Arrival": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A1_ToGannet": { bed: "bed-gannet-reach", district: "gannet-reach", cue: "cue-pell-halyard" },
    "Hub_Chainhead": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4_Lodge": { bed: "bed-chainhead", district: "chainhead", cue: "cue-nessa-hearth" },
    "Hub_GannetReach": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "Hub_BallastExchange": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "Hub_Gantries": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "Hub_AdmiraltyYards": { bed: "bed-admiralty-yards", district: "admiralty-yards", cue: null },
    "Hub_SalvageFleet": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: null },
    "Hub_SignalLoft": { bed: "bed-signal-loft", district: "signal-loft", cue: null },
    "Hub_Undercloud": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A1_SoundChain_Start": { bed: "bed-gannet-reach", district: "gannet-reach", cue: "cue-pell-halyard" },
    "B4A1_SoundChain_Battle": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null, stinger: "stinger-drag-wrought-reveal" },
    "B4A1_SoundChain_Defeat": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4A1_SoundChain_Victory": { bed: "bed-gannet-reach", district: "gannet-reach", cue: "cue-pell-halyard" },
    "B4A1_BrassGull_Start": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "B4A1_BrassGull_Take": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "B4A1_BrassGull_Return": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "B4A1_TensionLog_Start": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4_LastOneOff_Start": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4_LastOneOff_Done": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4_ShortWeight_Start": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "B4_ShortWeight_Done": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "B4A1_Flashpoint_Start": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null, stinger: "stinger-drag-tide" },
    "B4A1_Flashpoint_Battle": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4A1_Flashpoint_Defeat": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4A1_Flashpoint_Choice": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4A1_Pillar1_Holds": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4A1_Pillar1_Evacuate": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4A1_Pillar1_Retension": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4A1_Dockside_Start": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A1_Dockside_Battle": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A1_Dockside_Defeat": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A1_Dockside_Victory": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A1_Merrow_Board": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: "cue-merrow-lark" },
    "B4A1_Merrow_Battle": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: "cue-merrow-lark" },
    "B4A1_Merrow_Defeat": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: null },
    "B4A1_Merrow_Victory": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: null },
    "B4A1_Pillar2_Return": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: null },
    "B4A1_Pillar2_Keep": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: null },
    "B4A1_Pillar2_Crack": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: null },
    "B4A1_Bottleneck": { bed: "bed-chainhead", district: "chainhead", cue: "cue-commodore-crane" },
    "B4A1_Act1_End": { bed: "bed-chainhead", district: "chainhead", cue: null, stinger: "stinger-pillar-weight" },
    "B4A2_TitleCard": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A2_Opening": { bed: "bed-chainhead", district: "chainhead", cue: "cue-commodore-crane" },
    "B4A2_Commodore_Chat1": { bed: "bed-chainhead", district: "chainhead", cue: "cue-commodore-crane" },
    "B4A2_Commodore_Chat2": { bed: "bed-chainhead", district: "chainhead", cue: "cue-commodore-crane" },
    "B4A2_Commodore_Chat3": { bed: "bed-chainhead", district: "chainhead", cue: "cue-commodore-crane" },
    "B4A2_Yards_Summons": { bed: "bed-admiralty-yards", district: "admiralty-yards", cue: null },
    "B4A2_Squall_Battle": { bed: "bed-admiralty-yards", district: "admiralty-yards", cue: null },
    "B4A2_Squall_Defeat": { bed: "bed-admiralty-yards", district: "admiralty-yards", cue: null },
    "B4A2_Squall_Victory": { bed: "bed-admiralty-yards", district: "admiralty-yards", cue: null },
    "B4A2_StormKite_Shelter": { bed: "bed-admiralty-yards", district: "admiralty-yards", cue: null },
    "B4A2_StormKite_LetGo": { bed: "bed-admiralty-yards", district: "admiralty-yards", cue: null },
    "B4_PressedHands_Start": { bed: "bed-admiralty-yards", district: "admiralty-yards", cue: null },
    "B4_PressedHands_Done": { bed: "bed-admiralty-yards", district: "admiralty-yards", cue: null },
    "B4A2_ExtraPlace_Start": { bed: "bed-gannet-reach", district: "gannet-reach", cue: "cue-pell-halyard" },
    "B4A2_ExtraPlace_Done": { bed: "bed-gannet-reach", district: "gannet-reach", cue: "cue-the-heirs" },
    "B4A2_Audit_Start": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "B4A2_Audit_Vouch": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "B4A2_Audit_Ledgers": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null, stinger: "stinger-clue-discovery" },
    "B4A2_Vaults_Battle": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "B4A2_Vaults_Defeat": { bed: "bed-ballast-exchange", district: "ballast-exchange", cue: null },
    "B4A2_Audit_Linn": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4A2_WardenRolls_Start": { bed: "bed-chainhead", district: "chainhead", cue: "cue-nessa-hearth" },
    "B4A2_Rhyme": { bed: "bed-chainhead", district: "chainhead", cue: "cue-nessa-hearth" },
    "B4A2_Heirs_Start": { bed: "bed-signal-loft", district: "signal-loft", cue: "cue-the-heirs" },
    "B4A2_Pillar1_Announce": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A2_Pillar1_Rowe": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A2_Pillar1_Wrights": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A2_Flashpoint_Start": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null, stinger: "stinger-rakes-war" },
    "B4A2_Flashpoint_Battle": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4A2_Flashpoint_Defeat": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4A2_Flashpoint_Choice": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4A2_Pillar2_Stop": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4A2_Pillar2_Arrest": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4A2_Pillar2_Lantern": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4_FathersShift_Start": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4_FathersShift_Done": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4_SignedLog_Start": { bed: "bed-chain-wright-gantries", district: "chain-wright-gantries", cue: null },
    "B4A2_Board_Confirm": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: "cue-deck-duel" },
    "B4A2_Duel_Battle": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: "cue-deck-duel" },
    "B4A2_Duel_Victory": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: "cue-commodore-crane" },
    "B4A2_Duel_Defeat": { bed: "bed-salvage-fleet", district: "salvage-fleet", cue: "cue-commodore-crane" },
    "B4A2_Bottleneck": { bed: "bed-chainhead", district: "chainhead", cue: null, stinger: "stinger-lantern-answers" },
    "B4A2_Act2_End": { bed: "bed-chainhead", district: "chainhead", cue: null, stinger: "stinger-pillar-weight" },
    "B4A3_TitleCard": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A3_Opening": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A3_Descent_Warning": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_UpperChain": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_UpperChain_Battle": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_UpperChain_Victory": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_UpperChain_Defeat": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Nets_Start": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Nets_Battle": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Nets_Defeat": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Nets_Victory": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_CloudRay_Freed": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_CloudRay_Left": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_LongDrop": { bed: "bed-undercloud", district: "undercloud", cue: "cue-the-long-drop" },
    "B4A3_LongDrop_Stay": { bed: "bed-undercloud", district: "undercloud", cue: "cue-the-long-drop" },
    "B4A3_LongDrop_Move": { bed: "bed-undercloud", district: "undercloud", cue: "cue-the-long-drop" },
    "B4A3_LampHouse": { bed: "bed-lamp-house", cue: "cue-the-lamplighter" },
    "B4A3_Writ": { bed: "bed-lamp-house", cue: "cue-the-lamplighter", stinger: "stinger-clue-discovery" },
    "B4A3_Unmasking": { bed: "bed-lamp-house", cue: "cue-commodore-unmasked", stinger: "stinger-seal-strike" },
    "B4A3_Pillar1": { bed: "bed-lamp-house", cue: null },
    "B4A3_Pillar1_Rowe": { bed: "bed-lamp-house", cue: null },
    "B4A3_Pillar1_Lamplighter": { bed: "bed-lamp-house", cue: "cue-the-lamplighter" },
    "B4A3_Pillar1_Copy": { bed: "bed-lamp-house", cue: null },
    "B4A3_Cutters_Start": { bed: "bed-undercloud", district: "undercloud", cue: "cue-commodore-unmasked" },
    "B4A3_Cutters_Battle": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Cutters_Defeat": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Cutters_Choice": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Cutters_Outcome": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Boss_Start": { bed: "bed-undercloud", district: "undercloud", cue: "cue-commodore-unmasked" },
    "B4A3_Boss_Battle": { bed: "bed-undercloud", district: "undercloud", cue: "cue-commodore-unmasked" },
    "B4A3_Boss_Defeat": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Boss_Victory": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Spare": { bed: "bed-undercloud", district: "undercloud", cue: null },
    "B4A3_Expose": { bed: "bed-undercloud", district: "undercloud", cue: null, stinger: "stinger-seal-strike" },
    "B4A3_Bottleneck": { bed: "bed-undercloud", district: "undercloud", cue: null, stinger: "stinger-route-closes" },
    "B4A3_Act3_End": { bed: "bed-chainhead", district: "chainhead", cue: null, stinger: "stinger-pillar-weight" },
    "B4A4_TitleCard": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A4_Opening": { bed: "bed-chainhead", district: "chainhead", cue: null },
    "B4A4_Dive_Warning": { bed: "bed-gannet-reach", district: "gannet-reach", cue: null },
    "B4A4_Dive": { bed: "bed-becalm", cue: "cue-pell-halyard", fogOverlay: true },
    "B4A4_Arrival": { bed: "bed-caldra", district: "caldra", cue: null },
    "B4A4_Approach_Start": { bed: "bed-caldra", district: "caldra", cue: null },
    "B4A4_Approach_Battle": { bed: "bed-caldra", district: "caldra", cue: null },
    "B4A4_Approach_Defeat": { bed: "bed-caldra", district: "caldra", cue: null },
    "B4A4_Approach_Victory": { bed: "bed-caldra", district: "caldra", cue: null },
    "B4A4_Cutters_Start": { bed: "bed-caldra", district: "caldra", cue: null },
    "B4A4_Cutters_Battle": { bed: "bed-caldra", district: "caldra", cue: null },
    "B4A4_Cutters_Defeat": { bed: "bed-caldra", district: "caldra", cue: null },
    "B4A4_Cutters_Victory": { bed: "bed-caldra", district: "caldra", cue: null },
    "B4A4_HalyardTable": { bed: "bed-caldra", district: "caldra", cue: "cue-the-heirs" },
    "B4A4_Convergence": { bed: "bed-caldra", district: "master-anchor", cue: "cue-anchor-wrought", stinger: "stinger-drag-wrought-reveal" },
    "B4A4_Finale": { bed: "bed-caldra", district: "master-anchor", cue: "cue-anchor-wrought" },
    "B4A4_Finale_Retry": { bed: "bed-caldra", district: "master-anchor", cue: null },
    "B4A4_HandOff": { bed: "bed-caldra", district: "master-anchor", cue: null, stinger: "stinger-lock-set" },
    "B4A4_Voices": { bed: "bed-caldra", district: "master-anchor", cue: "cue-wardens-sounding" },
    "B4A4_Sounding": { bed: "bed-caldra", district: "master-anchor", cue: "cue-wardens-sounding" },
    "B4A4_End_Renew": { bed: "bed-caldra", district: "caldra", cue: null, stinger: "stinger-pillar-weight" },
    "B4A4_End_Break": { bed: "bed-caldra", district: "caldra", cue: null, stinger: "stinger-pillar-weight" },
    "B4A4_End_Seat": { bed: "bed-caldra", district: "master-anchor", cue: null, stinger: "stinger-pillar-weight" },
    "B4A4_End_Merge": { bed: "bed-caldra", district: "caldra", cue: null, stinger: "stinger-pillar-weight" },
    "B4A4_Season": { bed: null, cue: "setpiece-book4-epilogue" },
    "B4A4_Pell": { bed: "bed-chainhead", district: "chainhead", cue: "cue-pell-halyard" },
    "B4A4_Pets": { bed: "bed-becalm", cue: null, fogOverlay: true },
    "B4A4_Tallyman": { bed: "bed-becalm", cue: null, stinger: "stinger-tallyman-stamp", fogOverlay: true },
    "B4A4_Leap": { bed: "bed-becalm", cue: null, fogOverlay: true, stinger: "stinger-bearer" },
    "B4A4_EndScreen": { bed: "bed-becalm", cue: null, fogOverlay: true }
  };

  function resolveDistrictBed(districtId, domain) {
    var d = domain && domain.DISTRICTS && domain.DISTRICTS[districtId];
    return (d && d.bed) || "bed-lantern-square";
  }

  function resolvePassageAudio(passageName, state, domain) {
    var v = state || {};
    var base = SPOTTING[passageName];
    var spec = base ? Object.assign({}, base) : {
      bed: resolveDistrictBed(v.location, domain),
      district: v.location,
      cue: null
    };

    var coreCount = domain.getAct1CoreCount(v);

    // Dynamic Hub_LanternSquare pre-climax alarm (all 3 Core Leads complete)
    if (passageName === "Hub_LanternSquare" && coreCount === 3 && !(v.pillars && v.pillars.P2)) {
      spec.fogOverlay = true;
      spec.stinger = "stinger-breakwater-gutter";
    }

    // Dynamic Pivot #1: Act1_Audit_Press pass drops cue-maren-audit to dry Terrace stillness
    if (passageName === "Act1_Audit_Press") {
      if (domain.evaluateCheck(v, "guile", 3, "fixer").pass) {
        spec.cue = null;
        spec.hardCutCue = true;
      }
    }

    // Dynamic Stillness Exposure stingers on failed Resolve checks
    if (passageName === "Act1_Archive_Listen" || passageName === "Act1_Cloister_Tend") {
      if (!domain.evaluateCheck(v, "resolve", 3).pass) {
        spec.stinger = "stinger-stillness-exposure";
      }
    }

    // Ward Lantern Status Shift Rules (Lit -> Rationed -> Dark)
    var wardStatus = (spec.district && v.wards && v.wards[spec.district]) || "lit";
    spec.bedGain = 0.55;
    spec.bedFilter = 20000;
    spec.fogTrack = spec.fogOverlay ? "bed-ward-fog-surge" : null;
    spec.fogGain = 0.22;

    if (spec.bed && spec.district) {
      var districtMeta = domain && domain.DISTRICTS && domain.DISTRICTS[spec.district];
      var defaultWard = (districtMeta && districtMeta.defaultWard) || "lit";
      if (wardStatus === "dark") {
        spec.bed = "bed-ward-fog-surge";
        spec.fogTrack = null;
      } else if (wardStatus === "rationed" && defaultWard !== "rationed") {
        spec.bedGain = 0.44;
        spec.bedFilter = 1400;
        spec.fogTrack = "bed-ward-fog-surge";
      }
    }

    // Dynamic Hub_Wyrmsfoot in Book 2 Act II+: distant tourney ground, or Wyrm's Breath if Ashen
    if (passageName === "Hub_Wyrmsfoot" && v.book === "book2" && (v.act || 1) >= 2) {
      if (v.fieldStatus && v.fieldStatus.wyrmsfoot === "ashen") {
        spec.bed = "bed-wyrms-breath";
      } else {
        spec.bed = "bed-tourney-ground";
        spec.bedGain = 0.35;
      }
    }

    // Cue mix & Pivot #3 / #4 ducks
    spec.cueGain = 0.85;
    spec.cueFilter = 20000;
    if (spec.cueDuck === "subbass") {
      spec.cueGain = 0.27;
      spec.cueFilter = 420;
    } else if (spec.cueDuck === "strip") {
      spec.cueGain = 0.18;
      spec.cueFilter = 650;
    }

    return spec;
  }

  function getAudioHudModel(audio) {
    var audible = Boolean(audio && typeof audio.isAudible === "function" ? audio.isAudible() : (audio && audio.audible));
    var muted = Boolean(audio && audio.muted);
    var vol = audio && typeof audio.volume === "number" ? audio.volume : 0.75;
    var volumePct = Math.round(Math.max(0, Math.min(1, vol)) * 100);

    return {
      audible: audible,
      volumePct: volumePct,
      btnClass: "audio-toggle " + (audible ? "is-playing" : "is-muted"),
      ariaPressed: audible ? "true" : "false",
      ariaLabel: audible ? "Mute sound" : "Enable sound",
      icon: audible ? "🔊" : "🔇",
      label: audible ? "On" : "Off",
      volumeLabel: audible ? (volumePct + "%") : (muted ? "Muted" : "Tap to enable")
    };
  }

  var resolver = {
    SPOTTING: SPOTTING,
    resolveDistrictBed: resolveDistrictBed,
    resolvePassageAudio: resolvePassageAudio,
    getAudioHudModel: getAudioHudModel
  };

  if (typeof module === "object" && module.exports) {
    module.exports = resolver;
  }
  if (typeof setup !== "undefined") {
    setup.audioResolver = resolver;
  }
})();
