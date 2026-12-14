/* Ashmere — Progression & State Module (Pure JS, dual SugarCube + Node)
 *
 * Single source of truth for:
 *  - Canonical registries (DISTRICTS, NPCS, ITEMS, CALLINGS)
 *  - Initial SugarCube state factory (preserves exact $var save schema)
 *  - Surveyor setup normalization (PrologueBarge)
 *  - Core Stats & Calling check evaluation
 *  - Act I Storylet & Active Lead catalog
 *  - Clamped state mutators (Faction Standing, Stillness Exposure, Core Stats, Key Items, Hubs)
 *  - Display formatters
 */
(function () {
  "use strict";

  var DISTRICTS = {
    "lantern-square": {
      id: "lantern-square",
      name: "Lantern Square",
      passage: "Hub_LanternSquare",
      bed: "bed-lantern-square",
      defaultWard: "lit",
      x: 170,
      y: 120,
      connections: [
        "watchtower",
        "sunken-archive",
        "salt-refinery",
        "silt-docks",
        "cloister-of-ash",
        "high-terrace",
        "drowned-vaults"
      ],
      rumor: "The Great Lantern hums above The Tallow & Tin."
    },
    "watchtower": {
      id: "watchtower",
      name: "The Watchtower",
      passage: "Hub_Watchtower",
      bed: "bed-watchtower",
      defaultWard: "lit",
      x: 74,
      y: 58,
      connections: [],
      rumor: "Estuary signal tower and Greaves's old lockbox."
    },
    "sunken-archive": {
      id: "sunken-archive",
      name: "The Sunken Archive",
      passage: "Hub_SunkenArchive",
      bed: "bed-sunken-archive",
      defaultWard: "lit",
      x: 266,
      y: 58,
      connections: [],
      rumor: "Flooded imperial ledgers and Preceptor Vane's cisterns."
    },
    "salt-refinery": {
      id: "salt-refinery",
      name: "The Salt-Refinery",
      passage: "Hub_SaltRefinery",
      bed: "bed-salt-refinery",
      defaultWard: "lit",
      x: 288,
      y: 138,
      connections: [],
      rumor: "Furnace chimneys distilling Ashmere's cinder-salt."
    },
    "silt-docks": {
      id: "silt-docks",
      name: "The Silt Docks",
      passage: "Hub_SiltDocks",
      bed: "bed-silt-docks",
      defaultWard: "rationed",
      x: 52,
      y: 146,
      connections: [],
      rumor: "Tide-slick wharves and Tamsin Rook's moored barges."
    },
    "cloister-of-ash": {
      id: "cloister-of-ash",
      name: "The Cloister of Ash",
      passage: "Hub_CloisterOfAsh",
      bed: "bed-cloister-of-ash",
      defaultWard: "lit",
      x: 96,
      y: 204,
      connections: [],
      rumor: "Sister Olenna's stone abbey and ash-urn courtyard."
    },
    "high-terrace": {
      id: "high-terrace",
      name: "The High Terrace",
      passage: "Hub_HighTerrace",
      bed: "bed-high-terrace",
      defaultWard: "lit",
      x: 244,
      y: 204,
      connections: [],
      rumor: "Guild Hall and dry merchant townhouses above the mist."
    },
    "drowned-vaults": {
      id: "drowned-vaults",
      name: "The Drowned Vaults",
      passage: "Act4_PlinthCamp",
      bed: "bed-ward-fog-surge",
      defaultWard: "dark",
      isVault: true,
      x: 170,
      y: 246,
      connections: [],
      rumor: "The Sealed Sluice beneath Ashmere."
    },

    // ---- Book 2: The Wyrmtithe Marches ----
    // No Ward Lanterns here: each district carries a Field Status instead
    // (gilded / greying / ashen). `barred` holds the map's lock line while a spoke is shut;
    // `openFromAct` lifts the bar from that Act on. `hiddenUntilFlag` keeps a spoke off the
    // map until that $flags key is set; `noField` districts sit outside the greying.
    "wyrmsfoot": {
      id: "wyrmsfoot",
      book: "book2",
      name: "Wyrmsfoot",
      passage: "Hub_Wyrmsfoot",
      art: "assets/art/wyrmtithe/districts/wyrmsfoot.webp",
      bed: "bed-wyrmsfoot",
      defaultField: "gilded",
      x: 170,
      y: 128,
      connections: ["gaunts-keep", "tourney-ground", "tithe-stone-shrine", "greenwood", "old-harrow-manor", "granary-mill"],
      rumor: "Festival bunting over the market cross, and the Hill above it all."
    },
    "gaunts-keep": {
      id: "gaunts-keep",
      book: "book2",
      name: "Gaunt's Keep",
      passage: "Hub_GauntsKeep",
      art: "assets/art/wyrmtithe/districts/gaunts-keep.webp",
      bed: "bed-gaunts-keep",
      defaultField: "gilded",
      barred: "The Knight has no cause to let you in — not yet.",
      openFromAct: 2,
      x: 78,
      y: 52,
      connections: [],
      rumor: "The Lord Marshal's banners hang straight in a wind that isn't blowing."
    },
    "tourney-ground": {
      id: "tourney-ground",
      book: "book2",
      name: "The Tourney Ground",
      passage: "Hub_TourneyGround",
      art: "assets/art/wyrmtithe/districts/tourney-ground.webp",
      bed: "bed-tourney-ground",
      defaultField: "gilded",
      barred: "Way barred.",
      openFromAct: 2,
      x: 262,
      y: 52,
      connections: [],
      rumor: "Lists being raked smooth for a tourney nobody has announced."
    },
    "tithe-stone-shrine": {
      id: "tithe-stone-shrine",
      book: "book2",
      name: "Tithe-Stone Shrine",
      passage: "Hub_TitheStoneShrine",
      art: "assets/art/wyrmtithe/districts/tithe-stone-shrine.webp",
      bed: "bed-tithe-stone-shrine",
      defaultField: "gilded",
      x: 272,
      y: 150,
      connections: [],
      rumor: "The Ring Chapter keeps the Stone, and the Stone keeps the names."
    },
    "greenwood": {
      id: "greenwood",
      book: "book2",
      name: "The Greenwood",
      passage: "Hub_Greenwood",
      art: "assets/art/wyrmtithe/districts/greenwood.webp",
      bed: "bed-greenwood",
      defaultField: "gilded",
      x: 62,
      y: 150,
      connections: ["pips-hideout"],
      rumor: "The hunt went in at dawn. Nothing it wanted has come out."
    },
    "old-harrow-manor": {
      id: "old-harrow-manor",
      book: "book2",
      name: "Old Harrow Manor",
      passage: "Hub_OldHarrowManor",
      art: "assets/art/wyrmtithe/districts/old-harrow-manor.webp",
      bed: "bed-old-harrow",
      defaultField: "greying",
      x: 104,
      y: 232,
      connections: [],
      rumor: "The oldest fields in the Marches, and the first to lose their colour."
    },
    "granary-mill": {
      id: "granary-mill",
      book: "book2",
      name: "The Granary-Mill",
      passage: "Hub_GranaryMill",
      art: "assets/art/wyrmtithe/districts/granary-mill.webp",
      bed: "bed-granary-mill",
      defaultField: "gilded",
      barred: "Way barred.",
      openFromAct: 2,
      x: 236,
      y: 232,
      connections: [],
      rumor: "The millstones turn day and night, and the sacks come out gold."
    },
    "pips-hideout": {
      id: "pips-hideout",
      book: "book2",
      name: "Pip's Hideout",
      passage: "Hub_PipsHideout",
      art: "assets/art/wyrmtithe/districts/pips-hideout.webp",
      bed: "bed-pips-hideout",
      noField: true,
      hiddenUntilFlag: "backPathsComplete",
      // Act III: sending Pip deeper into the Greenwood takes the Hideout off the map.
      hiddenWhenFlag: { key: "act3FlashpointChoice", value: "greenwood" },
      x: 40,
      y: 214,
      connections: [],
      rumor: "A charcoal-burner's hut deep in the Greenwood, where the gold never reached."
    }
  };

  var DISTRICT_ORDER = [
    "lantern-square",
    "watchtower",
    "sunken-archive",
    "salt-refinery",
    "silt-docks",
    "cloister-of-ash",
    "high-terrace"
  ];

  var DISTRICT_ORDER_BOOK2 = [
    "wyrmsfoot",
    "gaunts-keep",
    "tourney-ground",
    "tithe-stone-shrine",
    "greenwood",
    "old-harrow-manor",
    "granary-mill",
    "pips-hideout"
  ];

  var BOOKS = {
    ashmere: { chartTitle: "Ashmere Chart", dialogTitle: "Ashmere — District Chart", order: DISTRICT_ORDER, home: "lantern-square" },
    book2: { chartTitle: "Chart of the Marches", dialogTitle: "The Wyrmtithe Marches — Chart", order: DISTRICT_ORDER_BOOK2, home: "wyrmsfoot" }
  };

  function getBook(v) {
    return BOOKS[(v && v.book) || "ashmere"] || BOOKS.ashmere;
  }

  var NPCS = {
    "maren-voss": {
      name: "Maren Voss",
      faction: "Lamplighters' Guild",
      portrait: "assets/art/portraits/maren-voss.webp",
      defaultNote: "Warden-Clerk of the Great Lantern ledgers."
    },
    "corvin-hale": {
      name: "Corvin Hale",
      faction: "Lamplighters' Guild",
      portrait: "assets/art/portraits/corvin-hale.webp",
      defaultNote: "Master-Burner overseeing the Salt-Refinery."
    },
    "tamsin-rook": {
      name: "Tamsin Rook",
      faction: "Silt-Breakers",
      portrait: "assets/art/portraits/tamsin-rook.webp",
      defaultNote: "Barge-captain and Silt-Breakers voice at the Docks."
    },
    "garrick-fenner": {
      name: "Garrick Fenner",
      faction: "Silt-Breakers",
      portrait: "assets/art/portraits/garrick-fenner.webp",
      defaultNote: "Former sluice-diver haunting the Docks and Watchtower."
    },
    "olenna-marrow": {
      name: "Sister Olenna Marrow",
      faction: "Quiet Congregation",
      portrait: "assets/art/portraits/olenna-marrow.webp",
      defaultNote: "Keeper of the Cloister of Ash."
    },
    "julian-vane": {
      name: "Preceptor Julian Vane",
      faction: "Quiet Congregation",
      portrait: "assets/art/portraits/julian-vane.webp",
      defaultNote: "Fog-touched scholar of the Sunken Archive."
    },
    "nessa-kestrel": {
      name: "Nessa Kestrel",
      faction: "Lantern Square",
      portrait: "assets/art/portraits/nessa-kestrel.webp",
      defaultNote: "Proprietor of The Tallow & Tin on Lantern Square."
    },
    "alistair-greaves": {
      name: "Alistair Greaves",
      faction: "Vanished Predecessor",
      portrait: "assets/art/portraits/alistair-greaves.webp",
      defaultNote: "Your vanished Regency predecessor."
    },
    // ---- Book 2 ----
    "edric-gaunt": {
      name: "Lord Marshal Edric Gaunt",
      faction: "The Banner Council",
      portrait: "assets/art/wyrmtithe/portraits/edric-gaunt.webp",
      // Act III: aged forty years in a night by the demonstration Collection.
      agedPortrait: "assets/art/wyrmtithe/portraits/edric-gaunt-aged.webp",
      defaultNote: "Marshal of the Marches. Handed you the hunt in front of the whole town."
    },
    "ysolde-ambry": {
      name: "Mother Ysolde Ambry",
      faction: "The Ring Chapter",
      portrait: "assets/art/wyrmtithe/portraits/ysolde-ambry.webp",
      defaultNote: "Keeper of the Tithe-Stone. Believes every word carved on it."
    },
    "wren-ashby": {
      name: "Wren Ashby",
      faction: "The Hedge-Brethren",
      portrait: "assets/art/wyrmtithe/portraits/wren-ashby.webp",
      defaultNote: "Poacher, nineteen. Elder sister of the named child. Not telling you where she is."
    },
    "aveline-thorne": {
      name: "Baroness Aveline Thorne",
      faction: "The Banner Council",
      portrait: "assets/art/wyrmtithe/portraits/aveline-thorne.webp",
      defaultNote: "Keeps the Council's tithe-ledgers at Gaunt's Keep. Counts everything twice."
    },
    "cassian-dray": {
      name: "Lector Cassian Dray",
      faction: "The Ring Chapter",
      portrait: "assets/art/wyrmtithe/portraits/cassian-dray.webp",
      defaultNote: "Preaches that the greying means the Hill wants a double tithe."
    },
    "old-moll-tanner": {
      name: "Old Moll Tanner",
      faction: "The Hedge-Brethren",
      portrait: "assets/art/wyrmtithe/portraits/old-moll-tanner.webp",
      defaultNote: "Runs the Brethren's escape paths out of the Marches. Feeds everyone."
    },
    "ned-corrigan": {
      name: "Ned Corrigan",
      faction: "The Hedge-Brethren",
      portrait: "assets/art/wyrmtithe/portraits/ned-corrigan.webp",
      defaultNote: "His daughter's name is on the Stone. He wants the granaries burned."
    }
  };

  var ITEMS = {
    "regency-writ": {
      name: "Regency Audit Writ",
      note: "Sealed parchment authorizing your inspection of Ashmere's Great Lantern."
    },
    "ledger-extract": {
      name: "Ledger Extract",
      note: "Your copy of three months of fuel weights that do not add up — and Greaves's empty signature line."
    },
    "sluice-map": {
      name: "Half-Burned Sluice Map",
      note: "Greaves's charred chart of the drowned sluices, a coded margin glyph pointing at the Salt-Refinery."
    },
    "deputy-note": {
      name: "Greaves's Missing Deputy Note",
      note: "A torn ledger page: 'forty weight of ash, voluntary, from the paupers' ward' — initialled M.V."
    },
    "cask-seal": {
      name: "Cracked Cask Seal",
      note: "Amber wax stamped with the Cloister's urn-mark, prised from a cask that never came from the sluice."
    },
    "greaves-notebook": {
      name: "Greaves's Ciphered Notebook",
      note: "Oilcloth-wrapped, water-swollen, every page in Greaves's tight private cipher."
    },
    "distillation-ledger": {
      name: "Distillation Ledger",
      note: "Hale's own intake book: names, ages, debts — and a weight of ash beside each one."
    },
    "compact-rubbing": {
      name: "Imperial Compact Rubbing",
      note: "Charcoal-and-wax rubbing of the drowned treaty carved into the Sunken Archive's sluice-lintel."
    },
    "ash-urn-sigil": {
      name: "Cloister Urn-Sigil",
      note: "A blackened lead seal lifted from Sister Olenna's oldest ash-urn; it hums faintly near salt water."
    },
    // ---- Book 2 ----
    "open-account-fragment-1": {
      name: "Open Account — Fragment I",
      note: "A torn ledger slip in the Tallyman's hand: your name, your Calling, and a debt you don't remember signing."
    },
    "open-account-fragment-2": {
      name: "Open Account — Fragment II",
      note: "A second slip in the Tallyman's hand, slid over without a word. The sum owed: one world."
    },
    "tithe-stone-rubbing": {
      name: "Tithe-Stone Rubbing",
      note: "Charcoal over the last six names on the Stone. Seven years between each, until the last: four."
    },
    "falcon-jesses": {
      name: "Brass Falcon's Jesses",
      note: "Red leather tags stamped with Gaunt's hound-and-tower. The bird came down where the gold goes grey."
    },
    "thorne-ledgers": {
      name: "Thorne's Tithe-Ledgers",
      note: "Two columns to a page: each field's gold, and beside it, the name of a tithed child."
    },
    "listsmans-wax-seal": {
      name: "Listsman's Wax-Seal",
      note: "The tourney clerk's seal, lifted off the short-counted betting-books."
    },
    "millstone-shard": {
      name: "Millstone Shard",
      note: "A chip of the Granary-Mill's runner-stone. Plain grey grit, with no gold in it at all."
    },
    "soot-stained-tally-stick": {
      name: "Soot-Stained Tally-Stick",
      note: "A notched hazel tally from the seized grain-press, scorched at one end. The old count, before the gold."
    },
    "unbaked-clay-ring": {
      name: "Unbaked Clay Ring",
      note: "A potter's thumb-ring of plain grey clay, never fired. The woken sleeper gave it back to you to keep."
    }
  };

  // Book 2 Act I: the three Core Leads that gate the Flashpoint (tracked as $flags).
  var B2_ACT1_CORE_LEADS = ["book2CoreLeadWrenDone", "book2CoreLeadFalconDone", "book2CoreLeadShrineDone"];

  function getB2Act1CoreCount(v) {
    var fl = (v && v.flags) || {};
    var count = 0;
    for (var i = 0; i < B2_ACT1_CORE_LEADS.length; i++) {
      if (fl[B2_ACT1_CORE_LEADS[i]]) count++;
    }
    return count;
  }

  var CALLING_STAT_PRESETS_BOOK2 = {
    "ex-warden": { grit: 5, insight: 3, guile: 3, resolve: 3 },
    "archivist": { grit: 3, insight: 5, guile: 3, resolve: 3 },
    "fixer": { grit: 3, insight: 3, guile: 5, resolve: 3 }
  };

  var NESSA_TIER_SCORES_BOOK2 = { warm: 1, guarded: 0, strained: -1 };

  // Core Stat cap rises +3 per Book (saga bible §5).
  function getStatCap(v) {
    return v && v.book === "book2" ? 8 : 5;
  }

  var CALLINGS = {
    "ex-warden": { label: "Ex-Warden", primaryStat: "grit" },
    "archivist": { label: "Archivist", primaryStat: "insight" },
    "fixer": { label: "Fixer", primaryStat: "guile" }
  };

  var ACT1_CORE_LEADS = [
    "act1_lead_audit",
    "act1_lead_watchtower",
    "act1_lead_refinery"
  ];

  var ACT1_OPTIONAL_LEADS = [
    "act1_opt_docks_union",
    "act1_opt_archive_glyphs",
    "act1_opt_cloister_vigil",
    "act1_opt_nessa_tea",
    "act1_opt_calling_beat"
  ];

  var PRONOUN_PRESETS = {
    she: { preset: "she", subj: "she", obj: "her", poss: "her", refl: "herself", verbPlural: false, honorific: "Surveyor" },
    he: { preset: "he", subj: "he", obj: "him", poss: "his", refl: "himself", verbPlural: false, honorific: "Surveyor" },
    they: { preset: "they", subj: "they", obj: "them", poss: "their", refl: "themselves", verbPlural: true, honorific: "Surveyor" }
  };

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function upperFirst(str) {
    var s = String(str || "");
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
  }

  function createInitialState() {
    var wards = {};
    for (var i = 0; i < DISTRICT_ORDER.length; i++) {
      var did = DISTRICT_ORDER[i];
      wards[did] = DISTRICTS[did].defaultWard || "lit";
    }

    var fieldStatus = {};
    for (var f = 0; f < DISTRICT_ORDER_BOOK2.length; f++) {
      var fid = DISTRICT_ORDER_BOOK2[f];
      if (DISTRICTS[fid].noField) continue;
      fieldStatus[fid] = DISTRICTS[fid].defaultField || "gilded";
    }

    var npcs = {};
    var npcIds = Object.keys(NPCS);
    for (var j = 0; j < npcIds.length; j++) {
      var nid = npcIds[j];
      npcs[nid] = { met: false, trust: 0, note: NPCS[nid].defaultNote };
    }

    return {
      // Which Book this run is in: "ashmere" | "book2". Scopes the map, Sheet and battles.
      book: "ashmere",
      name: "",
      pronouns: Object.assign({}, PRONOUN_PRESETS.they),
      calling: "",
      customPronouns: { subj: "", obj: "", poss: "", refl: "", verbs: "plural", honorific: "" },
      stats: { grit: 1, insight: 1, guile: 1, resolve: 1 },
      secondaryStat: "resolve",
      cinderSalt: 2,
      // Book 2: Gilt-grain carried. Holding none in an Ashen district starts fights weathered.
      giltGrain: 0,
      stillness: 0,
      combat: null,
      campaign: null,
      battleEncounterId: "ashmere:refinery-skirmish",
      battleLastOutcome: null,
      act: 1,
      location: "lantern-square",
      inScene: false,
      visited: {},
      wards: wards,
      // Book 2: per-district Field Status ("gilded" | "greying" | "ashen").
      fieldStatus: fieldStatus,
      vaultsUnlocked: false,
      factions: { guild: 0, siltBreakers: 0, congregation: 0 },
      commitment: "",
      items: ["regency-writ"],
      npcs: npcs,
      leadsDone: {},
      pillars: {},
      flags: {
        recruitedCrow: false,
        recruitedJack: false,
        recruitedHound: false,
        recruitedWisp: false,
        refinerySkirmish: false,
        dockRivals: false,
        hullPeeler: false,
        recruitedNessa: false,
        recruitedTallowMoth: false,
        recruitedPierMastiff: false,
        curfewPatrol: false,
        sabotageSkirmish: false,
        terraceCellars: false,
        bunkerGovernor: false,
        garrickFate: false,
        act2Climax: false,
        archiveFlood: false,
        cloisterUrns: false,
        siltWyrm: false,
        recruitedWyrmling: false,
        wyrmFate: false,
        act3Climax: false,
        vaultSluicegate: false,
        memoryTide: false,
        drownedAuditor: false,
        // Book 2 Act I
        book2CoreLeadWrenDone: false,
        book2CoreLeadFalconDone: false,
        book2CoreLeadShrineDone: false,
        book2FlashpointFired: false,
        book2FieldsChoice: "",
        // Set on the ledger page when no completed Ashmere run was found on this device.
        book2Newcomer: false,
        // Book 2 Act II
        chaffDevilOutcome: "", // "calmed" | "dispersed"
        recruitedChaffDevil: false,
        auditComplete: false,
        backPathsComplete: false,
        ledgersChoice: "", // "read_aloud" | "given_thorne" | "kept"
        act2FlashpointChoice: "", // "expose_rigging" | "back_ambry" | "warn_brethren"
        trialOutcome: "", // "won" | "lost"
        // Book 2 Act III
        gauntAged: false,
        collectionComplete: false,
        gauntFateChoice: "", // "public_confession" | "thorne_retire" | "shrine_sanctuary"
        whatItCostsComplete: false,
        giltHareOutcome: "", // "kept" | "let_run"
        recruitedGiltHare: false,
        flankBreachKnown: false,
        act3FlashpointChoice: "", // "shrine" | "thorne" | "greenwood"
        smokeEngineDefeated: false,
        // Book 2 Act IV
        act4DescentSkirmish1: "", // "won" | "lost"
        act4DescentSkirmish2: "", // "won" | "lost"
        act4HoardFightWon: false,
        book2Ending: "" // "renew" | "break" | "seat" | "merge"
      },
      // Book 2: Ashmere's closed account, carried forward from the Tallyman's ledger page.
      // "renew" | "break" | "seat" | "merge" (mirrors Ashmere's $pillars.P8 ending key).
      ending: "renew",
      // Book 2: a one-time aside inside Act I's existing side-quest content; flavor only.
      reconciliationMark: false,
      // Book 2: the Tallyman's one unapproved fragment of the Surveyor's Open Account.
      fragment1: false,
      // Book 2: Nessa's carried Trust tier as chosen on the ledger page ("warm" | "guarded" | "strained").
      ledgerNessa: "warm"
    };
  }

  // ---- Book 2: Ashmere completion stamp ----
  // Ashmere's Final Ledger writes a small record to localStorage so Book 2's ledger page can
  // pre-select the carried ending and Nessa's tier. No record → renew + Warm.
  var COMPLETION_KEY = "ashmere.book1.completion";

  function recordAshmereCompletion(v, storage) {
    var store = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!store || !v || !v.pillars || !v.pillars.P8) return false;
    var trust = v.npcs && v.npcs["nessa-kestrel"] ? v.npcs["nessa-kestrel"].trust || 0 : 0;
    var tier = nessaTrustLabelBook2(trust).toLowerCase();
    try {
      store.setItem(COMPLETION_KEY, JSON.stringify({ ending: v.pillars.P8, nessa: tier }));
      return true;
    } catch (e) {
      return false;
    }
  }

  function readAshmereCompletion(storage) {
    var store = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    var fallback = { found: false, ending: "renew", nessa: "warm" };
    if (!store) return fallback;
    try {
      var rec = JSON.parse(store.getItem(COMPLETION_KEY) || "null");
      var okEnding = rec && ["renew", "break", "seat", "merge"].indexOf(rec.ending) !== -1;
      var okNessa = rec && Object.prototype.hasOwnProperty.call(NESSA_TIER_SCORES_BOOK2, rec.nessa);
      if (!okEnding || !okNessa) return fallback;
      return { found: true, ending: rec.ending, nessa: rec.nessa };
    } catch (e) {
      return fallback;
    }
  }

  // Applied once the Tallyman stamps the ledger page: Lv 7 preset stats, Book 2 resets
  // (bible §5: Stillness, Key Items, factions and local resources reset per Book).
  function applyBook2Start(v) {
    v.book = "book2";
    if (!CALLINGS[v.calling]) v.calling = "archivist";
    v.stats = Object.assign({}, CALLING_STAT_PRESETS_BOOK2[v.calling]);
    v.cinderSalt = 0;
    v.giltGrain = 0;
    v.stillness = 0;
    v.act = 1;
    v.location = "wyrmsfoot";
    v.visited = {};
    v.items = ["open-account-fragment-1"];
    v.factions = { guild: 0, siltBreakers: 0, congregation: 0, council: 0, brethren: 0, chapter: 0 };
    if (["renew", "break", "seat", "merge"].indexOf(v.ending) === -1) v.ending = "renew";
    if (!Object.prototype.hasOwnProperty.call(NESSA_TIER_SCORES_BOOK2, v.ledgerNessa)) v.ledgerNessa = "warm";
    v.reconciliationMark = true;
    v.fragment1 = true;
    if (v.npcs && v.npcs["nessa-kestrel"]) {
      v.npcs["nessa-kestrel"].trust = NESSA_TIER_SCORES_BOOK2[v.ledgerNessa];
      v.npcs["nessa-kestrel"].met = true;
      v.npcs["nessa-kestrel"].note = "Runs the Tithe-Knight's Pavilion. Followed you through the Breath.";
    }
    return v;
  }

  // Ashmere's Reconciliation Mark for the carried ending (saga bible §5).
  function reconciliationMarkName(ending) {
    return {
      renew: "Ashmere's Seal-Bearer",
      "break": "Ashmere's Seal-Breaker",
      seat: "Ashmere's Relieved Auditor",
      merge: "Ashmere's Fog-Remembered"
    }[ending] || "Ashmere's Seal-Bearer";
  }

  // Book 2 Gilt-grain: traded, burned or eaten; clamped 0..9. Spending it never moves Field Status.
  function adjustGiltGrain(v, delta) {
    v.giltGrain = clamp((v.giltGrain || 0) + delta, 0, 9);
    return v.giltGrain;
  }

  // Book 2 Act II: the Flashpoint opens once both Core Leads (the audit, The Back Paths) are done.
  function isB2Act2FlashpointReady(v) {
    var fl = (v && v.flags) || {};
    return Boolean(fl.auditComplete && fl.backPathsComplete);
  }

  // Book 2 Act III: the Hideout Flashpoint waits on the Collection and What It Costs.
  function isB2Act3FlashpointReady(v) {
    var fl = (v && v.flags) || {};
    return Boolean(fl.collectionComplete && fl.whatItCostsComplete);
  }

  // Book 2: Wren's Trust tier (Wary 0 → Trusting 1 via The Back Paths → Sworn 2 via What It Costs).
  function wrenTrustTier(v) {
    var t = (v && v.npcs && v.npcs["wren-ashby"] && v.npcs["wren-ashby"].trust) || 0;
    if (t >= 2) return "Sworn";
    if (t >= 1) return "Trusting";
    return "Wary";
  }

  // Book 2 Act III opening: harvest season greys every tithe-field except the Greenwood.
  // Wyrmsfoot keeps Ashen if the ledgers already made it so. A lost Trial turns the
  // commons cold and drops the Tourney Ground one tier further until the Collection.
  function applyB2Act3Opening(v) {
    var fs = v.fieldStatus || (v.fieldStatus = {});
    for (var i = 0; i < DISTRICT_ORDER_BOOK2.length; i++) {
      var id = DISTRICT_ORDER_BOOK2[i];
      if (DISTRICTS[id].noField || id === "greenwood") continue;
      if (fs[id] !== "ashen") fs[id] = "greying";
    }
    fs.greenwood = "gilded";
    if (v.flags && v.flags.trialOutcome === "lost") fs["tourney-ground"] = "ashen";
    return v;
  }

  // Book 2 Act III: after the Collection, Gaunt's Keep and Wyrmsfoot are Ashen, and a
  // lost Trial's cold Tourney Ground lifts back to Greying (the commons' faith breaks).
  function applyB2CollectionAftermath(v) {
    var fs = v.fieldStatus || (v.fieldStatus = {});
    fs["gaunts-keep"] = "ashen";
    fs.wyrmsfoot = "ashen";
    if (fs["tourney-ground"] === "ashen") fs["tourney-ground"] = "greying";
    v.flags.collectionComplete = true;
    return v;
  }

  // Book 2: Wyrmsfoot is cold while a lost Trial's commons still follow the Grey Knight.
  function isWyrmsfootCold(v) {
    var fl = (v && v.flags) || {};
    return v && v.book === "book2" && v.act >= 3 && fl.trialOutcome === "lost" && !fl.collectionComplete;
  }

  // Book 2 Act IV: is a companion in the battle roster? (pets are missable).
  function hasCompanion(v, unitId) {
    var list = v && v.campaign && Array.isArray(v.campaign.compendium) ? v.campaign.compendium : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].unitId === unitId) return true;
    }
    return false;
  }

  // Book 2's Reconciliation Mark for its ending (bible §14).
  function book2MarkName(ending) {
    return {
      renew: "The Open Tither",
      "break": "Hoard-Waker",
      seat: "Hill-Warden",
      merge: "Year-Sharer"
    }[ending] || "";
  }

  // An NPC's current portrait (Gaunt ages forty years in Act III's Collection).
  function npcPortrait(v, npcId) {
    var meta = NPCS[npcId];
    if (!meta) return "";
    if (npcId === "edric-gaunt" && v && v.flags && v.flags.gauntAged && meta.agedPortrait) {
      return meta.agedPortrait;
    }
    return meta.portrait;
  }

  // Book 2 Ashen exposure: a fight in an Ashen district with no Gilt-grain starts weathered.
  function isWeatheredBattle(v) {
    if (!v || v.book !== "book2") return false;
    var field = v.fieldStatus && v.fieldStatus[v.location];
    return field === "ashen" && !((v.giltGrain || 0) > 0);
  }

  function fieldStatusLabel(status) {
    if (status === "ashen") return "Ashen";
    if (status === "greying") return "Greying";
    return "Gilded";
  }

  // Field Status → the banner's existing Ward-mood CSS class.
  function fieldStatusMood(status) {
    if (status === "ashen") return "dark";
    if (status === "greying") return "rationed";
    return "lit";
  }

  function applySurveyorSetup(v) {
    var rawName = String(v.name || "").trim();
    v.name = rawName === "" ? "Rowan" : rawName;

    var cp = v.customPronouns || {};
    var preset = v.pronouns && v.pronouns.preset;
    if (preset === "she" || preset === "he") {
      v.pronouns = Object.assign({}, PRONOUN_PRESETS[preset]);
    } else if (preset === "custom" && String(cp.subj || "").trim() !== "") {
      v.pronouns = {
        preset: "custom",
        subj: String(cp.subj).trim().toLowerCase(),
        obj: (String(cp.obj || "").trim() || "them").toLowerCase(),
        poss: (String(cp.poss || "").trim() || "their").toLowerCase(),
        refl: (String(cp.refl || "").trim() || "themselves").toLowerCase(),
        verbPlural: cp.verbs !== "singular",
        honorific: "Surveyor"
      };
    } else {
      v.pronouns = Object.assign({}, PRONOUN_PRESETS.they);
    }

    var customHon = String(cp.honorific || "").trim();
    if (customHon !== "") {
      v.pronouns.honorific = customHon;
    }

    if (!CALLINGS[v.calling]) {
      v.calling = "archivist";
    }

    v.stats = { grit: 1, insight: 1, guile: 1, resolve: 1 };
    var primary = CALLINGS[v.calling].primaryStat;
    v.stats[primary] += 2;

    var secondary = v.secondaryStat;
    if (typeof v.stats[secondary] === "number") {
      v.stats[secondary] = clamp(v.stats[secondary] + 1, 1, 5);
    }

    v.cinderSalt = 2;
    return v;
  }

  function evaluateCheck(v, stat, need, lens) {
    var lensKey = lens || "";
    var hasLens = lensKey !== "" && v.calling === lensKey;
    var statVal = (v.stats && v.stats[stat]) || 0;
    var pass = hasLens || statVal >= need;
    var label = hasLens
      ? "[" + callingLabel(lensKey) + "]"
      : (pass ? "[" + upperFirst(stat) + "]" : "[" + upperFirst(stat) + " · Uncertain]");
    return {
      pass: pass,
      lens: hasLens,
      uncertain: !pass,
      label: label
    };
  }

  function getAct1CoreCount(v) {
    var ld = (v && v.leadsDone) || {};
    var count = 0;
    for (var i = 0; i < ACT1_CORE_LEADS.length; i++) {
      if (ld[ACT1_CORE_LEADS[i]]) count++;
    }
    return count;
  }

  function getAct1OptionalRemaining(v) {
    var ld = (v && v.leadsDone) || {};
    var left = 0;
    for (var i = 0; i < ACT1_OPTIONAL_LEADS.length; i++) {
      if (!ld[ACT1_OPTIONAL_LEADS[i]]) left++;
    }
    return left;
  }

  function hasItem(v, itemId) {
    return Array.isArray(v && v.items) && v.items.indexOf(itemId) !== -1;
  }

  // Unified Act I Storylet & Active Lead Catalog (queried by both Hubs and Region Map)
  function b2Flag(v, key) {
    return Boolean(v && v.flags && v.flags[key]);
  }

  function b2Done(v, key) {
    return Boolean(v && v.leadsDone && v.leadsDone[key]);
  }

  var STORYLETS = [
    // ---- Book 2 Act I: The Named Child ----
    {
      id: "b2a1_flashpoint",
      act: 1,
      district: "wyrmsfoot",
      passage: "B2A1_Stocks",
      choiceText: "Push through the crowd at the market cross",
      tag: "Flashpoint",
      isBottleneck: true,
      rumor: "A crowd is gathering at the Wyrmsfoot stocks.",
      isAvailable: function (v) {
        return getB2Act1CoreCount(v) === 3 && !b2Flag(v, "book2FlashpointFired");
      }
    },
    {
      id: "b2a1_lead_wren",
      act: 1,
      district: "greenwood",
      passage: "B2A1_Wren_Start",
      choiceText: "Follow the hunt's trail under the trees",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "The hunt has gone quiet somewhere past the deer-path.",
      isAvailable: function (v) {
        return !b2Flag(v, "book2CoreLeadWrenDone");
      }
    },
    {
      id: "b2a1_side_debts",
      act: 1,
      district: "greenwood",
      passage: "B2A1_Debts_Start",
      choiceText: "Answer the smallholder waving from the hedge",
      tag: "Side Quest",
      rumor: "A smallholder has lost a pig to a snare, and the hunt is close.",
      isAvailable: function (v) {
        return !b2Done(v, "b2a1_side_debts");
      }
    },
    {
      id: "b2a1_lead_shrine",
      act: 1,
      district: "tithe-stone-shrine",
      passage: "B2A1_Shrine_Start",
      choiceText: "Read the names on the Tithe-Stone",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Mother Ambry is at the Stone, recutting a name the rain has softened.",
      isAvailable: function (v) {
        return !b2Flag(v, "book2CoreLeadShrineDone");
      }
    },
    {
      id: "b2a1_side_doubt",
      act: 1,
      district: "tithe-stone-shrine",
      passage: "B2A1_Doubt_Start",
      choiceText: "Follow the novice who says the Mother wants a private word",
      tag: "Side Quest",
      rumor: "Mother Ambry has asked for you. Quietly.",
      isAvailable: function (v) {
        return !b2Done(v, "b2a1_side_doubt");
      }
    },
    {
      id: "b2a1_lead_falcon",
      act: 1,
      district: "old-harrow-manor",
      passage: "B2A1_Falcon_Start",
      choiceText: "Follow the glint out in the grey stubble",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Something bright came down in the Old Harrow fields.",
      isAvailable: function (v) {
        return !b2Flag(v, "book2CoreLeadFalconDone");
      }
    },
    {
      id: "b2a1_greyman",
      act: 1,
      district: "old-harrow-manor",
      passage: "B2A1_Harrow_Approach",
      choiceText: "Go up the lane to the manor house",
      tag: "Advances to Act II",
      isBottleneck: true,
      rumor: "Something walks the Old Harrow fields at dusk, and the stubble greys behind it.",
      isAvailable: function (v) {
        return b2Flag(v, "book2FlashpointFired") && !(v.pillars && v.pillars.W2);
      }
    },
    // ---- Book 2 Act II: Two Knights ----
    {
      id: "b2a2_lead_backpaths",
      act: 2,
      district: "greenwood",
      passage: "B2A2_BackPaths_Start",
      choiceText: "Let Wren take you up the back paths",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Wren keeps looking toward the deep wood, where the paths go.",
      isAvailable: function (v) {
        return v.book === "book2" && !b2Flag(v, "backPathsComplete");
      }
    },
    {
      id: "b2a2_lead_audit",
      act: 2,
      district: "gaunts-keep",
      passage: "B2A2_Audit_Start",
      choiceText: "Ask for Baroness Thorne and her tithe-ledgers",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Baroness Thorne keeps the Council's ledgers in the Keep's counting-room.",
      isAvailable: function (v) {
        return !b2Flag(v, "auditComplete");
      }
    },
    {
      id: "b2a2_chaff_devil",
      act: 2,
      district: "granary-mill",
      passage: "B2A2_Chaff_Start",
      choiceText: "Go and see what's boiling up out of the threshing-floor",
      tag: "Optional",
      rumor: "Something is spinning in the golden chaff at the Mill, and it won't settle.",
      isAvailable: function (v) {
        return !(v.flags && v.flags.chaffDevilOutcome);
      }
    },
    {
      id: "b2a2_side_bushel",
      act: 2,
      district: "granary-mill",
      passage: "B2A2_Bushel_Start",
      choiceText: "Answer the old woman beckoning from behind the weigh-house",
      tag: "Side Quest",
      rumor: "Old Moll Tanner wants a word, out of sight of the weigh-house.",
      isAvailable: function (v) {
        return !b2Done(v, "b2a2_side_bushel");
      }
    },
    {
      id: "b2a2_prelims",
      act: 2,
      district: "tourney-ground",
      passage: "B2A2_Prelims_Start",
      choiceText: "Take your turn in the preliminary lists",
      tag: "Optional",
      rumor: "Gaunt's retainers are testing all comers in the lists before the Trial.",
      isAvailable: function (v) {
        return !b2Done(v, "b2a2_prelims") && !(v.flags && v.flags.trialOutcome);
      }
    },
    {
      id: "b2a2_side_tiltyard",
      act: 2,
      district: "tourney-ground",
      passage: "B2A2_TiltYard_Start",
      choiceText: "Look into the betting-books that don't add up",
      tag: "Side Quest",
      rumor: "The tourney's betting-books come up short every evening.",
      isAvailable: function (v) {
        return !b2Done(v, "b2a2_side_tiltyard");
      }
    },
    {
      id: "b2a2_flashpoint",
      act: 2,
      district: "tithe-stone-shrine",
      passage: "B2A2_Naming",
      choiceText: "Push through the crowd at the Tithe-Stone",
      tag: "Flashpoint",
      isBottleneck: true,
      rumor: "Lector Dray is calling the Chapter to the Stone. He says the Hill wants a second name.",
      isAvailable: function (v) {
        return isB2Act2FlashpointReady(v) && !(v.flags && v.flags.act2FlashpointChoice);
      }
    },
    {
      id: "b2a2_trial",
      act: 2,
      district: "tourney-ground",
      passage: "B2A2_Trial_Approach",
      choiceText: "Ride out to answer the Trial of Two Knights",
      tag: "Advances to Act III",
      isBottleneck: true,
      rumor: "The lists are ready. The Grey Knight is waiting at the far end.",
      isAvailable: function (v) {
        return Boolean(v.flags && v.flags.act2FlashpointChoice) && !v.flags.trialOutcome;
      }
    },
    // ---- Book 2 Act III: The Grey Harvest ----
    {
      id: "b2a3_collection",
      act: 3,
      district: "gaunts-keep",
      passage: "B2A3_Collection_Arrive",
      choiceText: "Go up to the Keep, where the bells stopped in the night",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "The Grey Knight held a Collection at Gaunt's Keep last night. Nobody has come down since.",
      isAvailable: function (v) {
        return !b2Flag(v, "collectionComplete");
      }
    },
    {
      id: "b2a3_what_it_costs",
      act: 3,
      district: "greenwood",
      passage: "B2A3_Costs_Start",
      choiceText: "Find Wren. She walked off into the trees after the Keep",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Wren hasn't said a word since Gaunt's Keep. She's gone to the edge of the wood.",
      isAvailable: function (v) {
        return b2Flag(v, "collectionComplete") && !b2Flag(v, "whatItCostsComplete");
      }
    },
    {
      id: "b2a3_gilt_hare",
      act: 3,
      district: "old-harrow-manor",
      passage: "B2A3_Hare_Start",
      choiceText: "Look for the gleam out in the grey wheat",
      tag: "Optional",
      rumor: "Something golden is still running in the grey fields at Old Harrow.",
      isAvailable: function (v) {
        return b2Flag(v, "collectionComplete") && !(v.flags && v.flags.giltHareOutcome);
      }
    },
    {
      id: "b2a3_side_mill",
      act: 3,
      district: "granary-mill",
      passage: "B2A3_Mill_Start",
      choiceText: "Help the apprentice before the clerks burn the old press",
      tag: "Side Quest",
      rumor: "Gaunt's clerks mean to burn the seized grain-press at the Mill, and everything in it.",
      isAvailable: function (v) {
        return b2Flag(v, "collectionComplete") && !b2Done(v, "b2a3_side_mill");
      }
    },
    {
      id: "b2a3_side_shoes",
      act: 3,
      district: "tithe-stone-shrine",
      passage: "B2A3_Shoes_Start",
      choiceText: "Ask Ambry what the woken sleeper needs",
      tag: "Side Quest",
      rumor: "The girl who walked down from the Hill doesn't recognise anything in the Marches.",
      isAvailable: function (v) {
        return b2Flag(v, "collectionComplete") && !b2Done(v, "b2a3_side_shoes");
      }
    },
    {
      id: "b2a3_flashpoint",
      act: 3,
      district: "greenwood",
      passage: "B2A3_Hideout_Word",
      choiceText: "Wren's had word from the back paths. Go with her, now",
      tag: "Flashpoint",
      isBottleneck: true,
      rumor: "Men with grey ribbons are asking the charcoal-burners about a hollow in the wood.",
      isAvailable: function (v) {
        return isB2Act3FlashpointReady(v) && !(v.flags && v.flags.act3FlashpointChoice);
      }
    },
    {
      id: "b2a3_scorched_ring",
      act: 3,
      district: "wyrmsfoot",
      passage: "B2A3_Ring_Approach",
      choiceText: "Ride out to the Scorched Ring",
      tag: "Advances to Act IV",
      isBottleneck: true,
      rumor: "Gaunt's men have dragged something huge out to the Scorched Ring under tarpaulins.",
      isAvailable: function (v) {
        return Boolean(v.flags && v.flags.act3FlashpointChoice) && !v.flags.smokeEngineDefeated;
      }
    },
    {
      id: "act1_p2_surge",
      act: 1,
      district: "lantern-square",
      passage: "Act1_P2_Surge",
      choiceText: "Run for the Silt Docks",
      tag: "Advances to Act II",
      isBottleneck: true,
      rumor: "A bell is ringing down at the Silt Docks.",
      isAvailable: function (v) {
        return getAct1CoreCount(v) === 3 && !(v.pillars && v.pillars.P2);
      }
    },
    {
      id: "act1_opt_nessa_tea",
      act: 1,
      district: "lantern-square",
      passage: "Act1_Nessa_Tea",
      choiceText: "Take the seat Nessa keeps by the hearth",
      tag: "Optional",
      rumor: "Nessa has a pot on for you at The Tallow & Tin.",
      isAvailable: function (v) {
        return getAct1CoreCount(v) > 0 && !(v.leadsDone && v.leadsDone.act1_opt_nessa_tea);
      }
    },
    {
      id: "act1_lead_audit",
      act: 1,
      district: "high-terrace",
      passage: "Act1_Audit_Start",
      choiceText: "Present your writ at the Guild Hall",
      tag: "Core Lead",
      rumor: "Maren Voss expects you for the Great Lantern ledger audit.",
      isAvailable: function (v) {
        return !(v.leadsDone && v.leadsDone.act1_lead_audit);
      }
    },
    {
      id: "act1_lead_watchtower",
      act: 1,
      district: "watchtower",
      passage: "Act1_Watch_Start",
      choiceText: "Ask for Greaves's lockbox",
      tag: "Core Lead",
      rumor: "Your predecessor left a sealed lockbox in the Watchtower.",
      isAvailable: function (v) {
        return !(v.leadsDone && v.leadsDone.act1_lead_watchtower);
      }
    },
    {
      id: "act1_p1_deputy_note",
      act: 1,
      district: "watchtower",
      passage: "Act1_P1_DeputyNote",
      choiceText: "Decide what to do with the deputy note",
      tag: "Pillar",
      rumor: "Greaves's deputy note is still waiting on your decision.",
      isAvailable: function (v) {
        return !!(v.leadsDone && v.leadsDone.act1_lead_watchtower) &&
          hasItem(v, "deputy-note") &&
          !(v.pillars && v.pillars.P1);
      }
    },
    {
      id: "act1_calling_seawall",
      act: 1,
      district: "watchtower",
      passage: "Act1_Calling_Seawall",
      choiceText: "Walk the old seawall",
      tag: "Ex-Warden",
      rumor: "The seawall below the tower is crumbling.",
      isAvailable: function (v) {
        return v.calling === "ex-warden" && !(v.leadsDone && v.leadsDone.act1_opt_calling_beat);
      }
    },
    {
      id: "act1_lead_refinery",
      act: 1,
      district: "salt-refinery",
      passage: "Act1_Refinery_Start",
      choiceText: "Demand to see the Master-Burner",
      tag: "Core Lead",
      rumor: "Unexplained ash-cask weights point to Corvin Hale's refinery.",
      isAvailable: function (v) {
        return !(v.leadsDone && v.leadsDone.act1_lead_refinery);
      }
    },
    {
      id: "act1_opt_archive_glyphs",
      act: 1,
      district: "sunken-archive",
      passage: "Act1_Archive_Vane",
      choiceText: "Show Preceptor Vane the margin glyph",
      tag: "Optional",
      rumor: "Preceptor Vane could read Greaves's margin glyph.",
      isAvailable: function (v) {
        return hasItem(v, "sluice-map") && !(v.leadsDone && v.leadsDone.act1_opt_archive_glyphs);
      }
    },
    {
      id: "act1_calling_census",
      act: 1,
      district: "sunken-archive",
      passage: "Act1_Calling_Census",
      choiceText: "Examine the drowned census plates",
      tag: "Archivist",
      rumor: "Drowned census plates sit uncatalogued.",
      isAvailable: function (v) {
        return v.calling === "archivist" && !(v.leadsDone && v.leadsDone.act1_opt_calling_beat);
      }
    },
    {
      id: "act1_opt_docks_union",
      act: 1,
      district: "silt-docks",
      passage: "Act1_Docks_Barge",
      choiceText: "Climb down into Tamsin's hold",
      tag: "Optional",
      rumor: "Tamsin Rook could use a hand with a fog-damaged barge.",
      isAvailable: function (v) {
        return !(v.leadsDone && v.leadsDone.act1_opt_docks_union);
      }
    },
    {
      id: "act1_calling_pinchers",
      act: 1,
      district: "silt-docks",
      passage: "Act1_Calling_Pinchers",
      choiceText: "Follow the salt that keeps going missing",
      tag: "Fixer",
      rumor: "Someone is skimming cinder-salt off the wharf.",
      isAvailable: function (v) {
        return v.calling === "fixer" && !(v.leadsDone && v.leadsDone.act1_opt_calling_beat);
      }
    },
    {
      id: "act1_opt_cloister_vigil",
      act: 1,
      district: "cloister-of-ash",
      passage: "Act1_Cloister_Vigil",
      choiceText: "Follow the singing inside",
      tag: "Optional",
      rumor: "Sister Olenna is keeping vigil over a fog-touched dockhand.",
      isAvailable: function (v) {
        return !(v.leadsDone && v.leadsDone.act1_opt_cloister_vigil);
      }
    },

    // ── Act II: The Rationing ─────────────────────────────────────────────
    {
      id: "act2_lead_tithe_ledger",
      act: 2,
      district: "salt-refinery",
      passage: "Act2_Ledger_Start",
      choiceText: "Get onto the inner distillation floor",
      tag: "Core Lead",
      rumor: "Hale's inner floor runs all night now. Nobody says what it burns.",
      isAvailable: function (v) {
        return act2Open(v) && !done(v, "act2_lead_tithe_ledger");
      }
    },
    {
      id: "act2_notebook_handoff",
      act: 2,
      district: "lantern-square",
      passage: "Act2_Notebook_Handoff",
      choiceText: "Ask Nessa what Greaves left behind",
      tag: "Core Lead",
      rumor: "Nessa keeps glancing at her hearthstone when she thinks you aren't looking.",
      isAvailable: function (v) {
        var trust = (v.npcs && v.npcs["nessa-kestrel"] && v.npcs["nessa-kestrel"].trust) || 0;
        return act2Open(v) && !hasItem(v, "greaves-notebook") && !done(v, "act2_lead_greaves_notebook") &&
          (trust > 0 || getAct2CoreCount(v) >= 1);
      }
    },
    {
      id: "act2_lead_greaves_notebook",
      act: 2,
      district: "sunken-archive",
      passage: "Act2_Notebook_Decode",
      choiceText: "Decode Greaves's field notebook",
      tag: "Core Lead",
      rumor: "Greaves's cipher might give way under Vane's lens.",
      isAvailable: function (v) {
        return act2Open(v) && hasItem(v, "greaves-notebook") && !done(v, "act2_lead_greaves_notebook");
      }
    },
    {
      id: "act2_sabotage_start",
      act: 2,
      district: "silt-docks",
      passage: "Act2_Sabotage_Start",
      choiceText: "Find out who took the Refinery valve-key",
      tag: "Core Lead",
      rumor: "A Refinery valve-key went missing the night the curfew dropped.",
      isAvailable: function (v) {
        return act2Open(v) && !v.flags.sabotageSkirmish && !done(v, "act2_lead_sabotage_plot");
      }
    },
    {
      id: "act2_lead_sabotage_plot",
      act: 2,
      district: "watchtower",
      passage: "Act2_Sabotage_Watchtower",
      choiceText: "Confront Garrick in the beacon-cage",
      tag: "Core Lead",
      rumor: "Garrick Fenner has been seen climbing the Watchtower steps after curfew.",
      isAvailable: function (v) {
        return act2Open(v) && !!v.flags.sabotageSkirmish && !done(v, "act2_lead_sabotage_plot");
      }
    },
    {
      id: "act2_side_hulls_1",
      act: 2,
      district: "silt-docks",
      passage: "Act2_Hulls_Salvage",
      choiceText: "Help Tamsin strip the condemned hulls",
      tag: "Side Quest",
      rumor: "The Guild has condemned Tamsin's barges. She has other plans for them.",
      isAvailable: function (v) {
        return act2Open(v) && !done(v, "act2_side_hulls_1");
      }
    },
    {
      id: "act2_side_hulls",
      act: 2,
      district: "watchtower",
      passage: "Act2_Hulls_Breakout",
      choiceText: "Open the boom-chain for Tamsin's barges",
      tag: "Side Quest",
      rumor: "Next step: the Watchtower controls the harbour boom-chain.",
      isAvailable: function (v) {
        return act2Open(v) && done(v, "act2_side_hulls_1") && !done(v, "act2_side_hulls");
      }
    },
    {
      id: "act2_side_census_1",
      act: 2,
      district: "sunken-archive",
      passage: "Act2_Census_Plates",
      choiceText: "Raise the drowned census plate Vane keeps staring at",
      tag: "Side Quest",
      rumor: "Vane has found a glyph in the cistern that matches nothing on file.",
      isAvailable: function (v) {
        return act2Open(v) && !done(v, "act2_side_census_1");
      }
    },
    {
      id: "act2_side_census",
      act: 2,
      district: "salt-refinery",
      passage: "Act2_Census_Records",
      choiceText: "Match the census glyph against the Refinery intake rolls",
      tag: "Side Quest",
      rumor: "Next step: the census glyph matches a Refinery intake stamp.",
      isAvailable: function (v) {
        return act2Open(v) && done(v, "act2_side_census_1") && !done(v, "act2_side_census");
      }
    },
    {
      id: "act2_side_ledger_1",
      act: 2,
      district: "high-terrace",
      passage: "Act2_Quiet_Maren",
      choiceText: "Answer Maren Voss's unsigned summons",
      tag: "Side Quest",
      rumor: "Someone on the Terrace has left an unsigned note under your door.",
      isAvailable: function (v) {
        return act2Open(v) && !done(v, "act2_side_ledger_1");
      }
    },
    {
      id: "act2_side_ledger",
      act: 2,
      district: "lantern-square",
      passage: "Act2_Quiet_Tally",
      choiceText: "Swap the ration-tally at the chit-booth",
      tag: "Side Quest",
      rumor: "Next step: the true tally must reach the Lantern Square chit-booth.",
      isAvailable: function (v) {
        return act2Open(v) && done(v, "act2_side_ledger_1") && !done(v, "act2_side_ledger");
      }
    },
    {
      id: "act2_side_vigil_1",
      act: 2,
      district: "cloister-of-ash",
      passage: "Act2_Vigil_Olenna",
      choiceText: "Join Olenna's Dark-Ward vigil",
      tag: "Side Quest",
      rumor: "Olenna is gathering volunteers to sit with the dark wards.",
      isAvailable: function (v) {
        return act2Open(v) && !done(v, "act2_side_vigil_1");
      }
    },
    {
      id: "act2_util_nessa",
      act: 2,
      district: "lantern-square",
      passage: "Act2_Nessa_CheckIn",
      choiceText: "Sit with Nessa after closing",
      tag: "Optional",
      rumor: "Nessa stays up late now, counting bedrolls.",
      isAvailable: function (v) {
        return act2Open(v) && getAct2CoreCount(v) >= 1 && !done(v, "act2_util_nessa");
      }
    },
    {
      id: "act2_util_sanctuary",
      act: 2,
      district: "cloister-of-ash",
      passage: "Act2_Sanctuary",
      choiceText: "Ask Olenna to quiet the Stillness in you",
      tag: "Optional",
      rumor: "Olenna can draw the Stillness out, for a price.",
      isAvailable: function (v) {
        return act2Open(v) && (v.stillness || 0) > 0 && !done(v, "act2_util_sanctuary") &&
          ((v.cinderSalt || 0) >= 1 || ((v.factions && v.factions.congregation) || 0) >= 1);
      }
    },
    {
      id: "act2_climax_gate",
      act: 2,
      district: "salt-refinery",
      passage: "Act2_Climax_Gate",
      choiceText: "Go to the Refinery and end this",
      tag: "Point of No Return",
      isBottleneck: true,
      rumor: "Everything points back to the Refinery furnace.",
      isAvailable: function (v) {
        return getAct2CoreCount(v) >= 3 && !!(v.pillars && v.pillars.P3) && !v.flags.act2Climax;
      }
    },

    // ── Act III: The Long Dark ────────────────────────────────────────────
    {
      id: "act3_lead_archive_flood",
      act: 3,
      district: "sunken-archive",
      passage: "Act3_Archive_Start",
      choiceText: "Confront Vane at the flooded sluice-grates",
      tag: "Core Lead",
      rumor: "Preceptor Vane has cranked the lower Archive grates. Black tidewater is rising.",
      isAvailable: function (v) {
        return act3Open(v) && !done(v, "act3_lead_archive_flood");
      }
    },
    {
      id: "act3_lead_cloister_urns",
      act: 3,
      district: "cloister-of-ash",
      passage: "Act3_Cloister_Start",
      choiceText: "Enter the breached ossuary with Sister Olenna",
      tag: "Core Lead",
      rumor: "The ash-urns in the Cloister courtyard have started cracking from the inside.",
      isAvailable: function (v) {
        return act3Open(v) && !done(v, "act3_lead_cloister_urns");
      }
    },
    {
      id: "act3_signal_watchtower",
      act: 3,
      district: "watchtower",
      passage: "Act3_Signal_Watchtower",
      choiceText: "Triangulate Greaves's signal-lamp from the beacon-cage",
      tag: "Core Lead",
      rumor: "The Regency signal over the Sealed Sluice is still blinking in the dark.",
      isAvailable: function (v) {
        return act3Open(v) && !done(v, "act3_signal_watchtower") && !done(v, "act3_lead_greaves_signal");
      }
    },
    {
      id: "act3_lead_greaves_signal",
      act: 3,
      district: "silt-docks",
      passage: "Act3_Signal_Docks",
      choiceText: "Rig a passage-skiff for the Sealed Sluice",
      tag: "Core Lead",
      rumor: "Next step: you have Greaves's bearings — now you need a skiff from the Silt Docks.",
      isAvailable: function (v) {
        return act3Open(v) && done(v, "act3_signal_watchtower") && !done(v, "act3_lead_greaves_signal");
      }
    },
    {
      id: "act3_side_reef_1",
      act: 3,
      district: "watchtower",
      passage: "Act3_Reef_Watchtower",
      choiceText: "Recover the bronze clapper from the Watchtower stores",
      tag: "Side Quest",
      rumor: "Sergeant Brand says the outer reef-bell has gone silent in the Long Dark.",
      isAvailable: function (v) {
        return act3Open(v) && !done(v, "act3_side_reef_1");
      }
    },
    {
      id: "act3_side_reef",
      act: 3,
      district: "silt-docks",
      passage: "Act3_Reef_Bell",
      choiceText: "Re-hang the harbour fog-bell with Tamsin's crew",
      tag: "Side Quest",
      rumor: "Next step: carry the bronze clapper down to the Silt Docks outer piling.",
      isAvailable: function (v) {
        return act3Open(v) && done(v, "act3_side_reef_1") && !done(v, "act3_side_reef");
      }
    },
    {
      id: "act3_side_names_1",
      act: 3,
      district: "high-terrace",
      passage: "Act3_Names_Terrace",
      choiceText: "Collect Maren Voss's hidden pauper-roll",
      tag: "Side Quest",
      rumor: "Maren Voss is burning files on the High Terrace — except one ledger she won't touch.",
      isAvailable: function (v) {
        return act3Open(v) && !done(v, "act3_side_names_1");
      }
    },
    {
      id: "act3_side_names",
      act: 3,
      district: "cloister-of-ash",
      passage: "Act3_Names_Cloister",
      choiceText: "Deliver the uncounted names to Olenna's ossuary",
      tag: "Side Quest",
      rumor: "Next step: Olenna's urns are missing the names from Maren's pauper-roll.",
      isAvailable: function (v) {
        return act3Open(v) && done(v, "act3_side_names_1") && !done(v, "act3_side_names");
      }
    },
    {
      id: "act3_util_nessa",
      act: 3,
      district: "lantern-square",
      passage: "Act3_Nessa_Watch",
      choiceText: "Keep the last watch with Nessa by the stove",
      tag: "Optional",
      rumor: "Nessa is packing oilcloth and bandages for the descent.",
      isAvailable: function (v) {
        return act3Open(v) && getAct3CoreCount(v) >= 1 && !done(v, "act3_util_nessa");
      }
    },
    {
      id: "act3_util_sanctuary",
      act: 3,
      district: "cloister-of-ash",
      passage: "Act3_Sanctuary",
      choiceText: "Ask Olenna to quiet the Stillness in you",
      tag: "Optional",
      rumor: "Olenna's ash-basin is still lit for anyone carrying too much fog.",
      isAvailable: function (v) {
        return act3Open(v) && (v.stillness || 0) > 0 && !done(v, "act3_util_sanctuary") &&
          ((v.cinderSalt || 0) >= 1 || ((v.factions && v.factions.congregation) || 0) >= 1);
      }
    },
    {
      id: "act3_climax_gate",
      act: 3,
      district: "sunken-archive",
      passage: "Act3_Climax_Gate",
      choiceText: "Descend to the Sluice Approach and unseal the way",
      tag: "Point of No Return",
      isBottleneck: true,
      rumor: "The Great Lantern is failing. The way to Greaves lies beneath the Archive.",
      isAvailable: function (v) {
        return getAct3CoreCount(v) >= 3 && !!(v.pillars && v.pillars.P6) && !v.flags.act3Climax;
      }
    }
  ];

  // The Dark-Ward Vigil Step 2 resolves in whichever outer spoke is Dark or Rationed (P2-reactive).
  var VIGIL_CANDIDATES = ["silt-docks", "high-terrace", "watchtower", "sunken-archive", "salt-refinery"];
  for (var vc = 0; vc < VIGIL_CANDIDATES.length; vc++) {
    (function (did) {
      STORYLETS.push({
        id: "act2_side_vigil_" + did,
        act: 2,
        district: did,
        passage: "Act2_Vigil_Ward",
        choiceText: "Keep the vigil in the failing ward",
        tag: "Side Quest",
        rumor: "Next step: Olenna's vigil waits in a failing ward.",
        isAvailable: function (v) {
          return act2Open(v) && done(v, "act2_side_vigil_1") && !done(v, "act2_side_vigil") &&
            getVigilSpoke(v) === did;
        }
      });
    })(VIGIL_CANDIDATES[vc]);
  }

  function done(v, key) {
    return !!(v.leadsDone && v.leadsDone[key]);
  }

  function act2Open(v) {
    return !(v.flags && v.flags.act2Climax);
  }

  function act3Open(v) {
    return !(v.flags && v.flags.act3Climax);
  }

  var ACT2_CORE_LEADS = ["act2_lead_tithe_ledger", "act2_lead_greaves_notebook", "act2_lead_sabotage_plot"];
  var ACT3_CORE_LEADS = ["act3_lead_archive_flood", "act3_lead_cloister_urns", "act3_lead_greaves_signal"];

  function getAct2CoreCount(v) {
    var count = 0;
    for (var i = 0; i < ACT2_CORE_LEADS.length; i++) {
      if (done(v, ACT2_CORE_LEADS[i])) count++;
    }
    return count;
  }

  function getAct3CoreCount(v) {
    var count = 0;
    for (var i = 0; i < ACT3_CORE_LEADS.length; i++) {
      if (done(v, ACT3_CORE_LEADS[i])) count++;
    }
    return count;
  }

  function getVigilSpoke(v) {
    var w = v.wards || {};
    for (var i = 0; i < VIGIL_CANDIDATES.length; i++) {
      if (w[VIGIL_CANDIDATES[i]] === "dark") return VIGIL_CANDIDATES[i];
    }
    for (var j = 0; j < VIGIL_CANDIDATES.length; j++) {
      if (w[VIGIL_CANDIDATES[j]] === "rationed") return VIGIL_CANDIDATES[j];
    }
    return "silt-docks";
  }

  // Side-quest reward: +1 to the themed stat, or +1 Cinder-Salt if it is already at 5.
  function awardSideQuestStat(v, statKey) {
    if (!v.stats) v.stats = { grit: 1, insight: 1, guile: 1, resolve: 1 };
    var cap = getStatCap(v);
    if ((v.stats[statKey] || 1) >= cap) {
      if (v.book !== "book2") v.cinderSalt = clamp((v.cinderSalt || 0) + 1, 0, 5);
      return { overflow: true };
    }
    v.stats[statKey] = clamp((v.stats[statKey] || 1) + 1, 1, cap);
    return { overflow: false };
  }

  // Mid-Act squeeze: nudge the first remaining Lit outer spoke down to Rationed.
  function rationNextLitSpoke(v) {
    if (!v.wards) return "";
    for (var i = 0; i < VIGIL_CANDIDATES.length; i++) {
      var did = VIGIL_CANDIDATES[i];
      if (v.wards[did] === "lit") {
        v.wards[did] = "rationed";
        return did;
      }
    }
    return "";
  }

  // Act III squeeze: nudge the first remaining Lit spoke to Rationed, or Rationed to Dark.
  function darkenNextSpoke(v) {
    if (!v.wards) return "";
    for (var i = 0; i < VIGIL_CANDIDATES.length; i++) {
      var did = VIGIL_CANDIDATES[i];
      if (v.wards[did] === "lit") {
        v.wards[did] = "rationed";
        return did;
      }
    }
    for (var j = 0; j < VIGIL_CANDIDATES.length; j++) {
      var did2 = VIGIL_CANDIDATES[j];
      if (v.wards[did2] === "rationed") {
        v.wards[did2] = "dark";
        return did2;
      }
    }
    return "";
  }

  function getAvailableStorylets(v, districtId) {
    var out = [];
    for (var i = 0; i < STORYLETS.length; i++) {
      var s = STORYLETS[i];
      if (s.act === v.act && s.district === districtId && s.isAvailable(v)) {
        out.push(s);
      }
    }
    return out;
  }

  function getActiveLead(v, districtId) {
    var avail = getAvailableStorylets(v, districtId);
    return avail.length > 0 ? avail[0].rumor : "";
  }

  // Clamped state mutators
  function enterHub(v, districtId) {
    var first = !(v.visited && v.visited[districtId] === v.act);
    v.location = districtId;
    v.inScene = false;
    if (!v.visited) v.visited = {};
    v.visited[districtId] = v.act;
    return first;
  }

  function gainItem(v, itemId) {
    if (!Array.isArray(v.items)) v.items = [];
    if (v.items.indexOf(itemId) === -1) {
      v.items.push(itemId);
      return true;
    }
    return false;
  }

  function consumeItem(v, itemId) {
    if (!Array.isArray(v.items)) return false;
    var idx = v.items.indexOf(itemId);
    if (idx !== -1) {
      v.items.splice(idx, 1);
      return true;
    }
    return false;
  }

  function adjustFaction(v, factionKey, delta) {
    if (!v.factions) v.factions = { guild: 0, siltBreakers: 0, congregation: 0, council: 0, brethren: 0, chapter: 0 };
    v.factions[factionKey] = clamp((v.factions[factionKey] || 0) + delta, -2, 2);
    return v.factions[factionKey];
  }

  function adjustStillness(v, delta) {
    v.stillness = clamp((v.stillness || 0) + delta, 0, 3);
    return v.stillness;
  }

  function adjustStat(v, statKey, delta) {
    if (!v.stats) v.stats = { grit: 1, insight: 1, guile: 1, resolve: 1 };
    v.stats[statKey] = clamp((v.stats[statKey] || 1) + delta, 1, getStatCap(v));
    return v.stats[statKey];
  }

  function meetNpc(v, npcId) {
    if (v.npcs && v.npcs[npcId]) {
      v.npcs[npcId].met = true;
    }
  }

  function adjustNpcTrust(v, npcId, delta) {
    if (v.npcs && v.npcs[npcId]) {
      v.npcs[npcId].trust = (v.npcs[npcId].trust || 0) + delta;
      return v.npcs[npcId].trust;
    }
    return 0;
  }

  function setNpcNote(v, npcId, note) {
    if (v.npcs && v.npcs[npcId]) {
      v.npcs[npcId].note = note;
    }
  }

  // Display formatters
  function actRoman(n) {
    return ["I", "II", "III", "IV"][(n || 1) - 1] || "I";
  }

  function getDistrictLabel(id) {
    return (DISTRICTS[id] && DISTRICTS[id].name) || "Ashmere";
  }

  function callingLabel(c) {
    return (CALLINGS[c] && CALLINGS[c].label) || "Surveyor";
  }

  function stillnessLabel(tier) {
    return ["Clear", "Touched", "Frayed", "Hollowed"][clamp(tier || 0, 0, 3)];
  }

  function factionTierLabel(score) {
    if (score <= -2) return "Hostile";
    if (score === -1) return "Wary";
    if (score === 0) return "Neutral";
    if (score === 1) return "Trusted";
    return "Devoted";
  }

  // Book 2: Nessa's Trust tier for the Tallyman's ledger page, wrapping the
  // existing 5-tier factionTierLabel() scale into the bible's 3-word vocabulary
  // (Warm / Guarded / Strained) without introducing a second trust mechanic.
  function nessaTrustLabelBook2(score) {
    var tier = factionTierLabel(score);
    if (tier === "Trusted" || tier === "Devoted") return "Warm";
    if (tier === "Neutral") return "Guarded";
    return "Strained"; // Hostile or Wary
  }

  function wardLabel(status) {
    if (status === "dark") return "Dark";
    if (status === "rationed") return "Rationed";
    return "Lit";
  }

  function statPips(val, cap) {
    var max = cap || 5;
    var n = clamp(val || 0, 0, max);
    return "●".repeat(n) + "○".repeat(max - n);
  }

  var domain = {
    DISTRICTS: DISTRICTS,
    DISTRICT_ORDER: DISTRICT_ORDER,
    DISTRICT_ORDER_BOOK2: DISTRICT_ORDER_BOOK2,
    BOOKS: BOOKS,
    getBook: getBook,
    B2_ACT1_CORE_LEADS: B2_ACT1_CORE_LEADS,
    getB2Act1CoreCount: getB2Act1CoreCount,
    getStatCap: getStatCap,
    recordAshmereCompletion: recordAshmereCompletion,
    readAshmereCompletion: readAshmereCompletion,
    applyBook2Start: applyBook2Start,
    reconciliationMarkName: reconciliationMarkName,
    fieldStatusLabel: fieldStatusLabel,
    isWeatheredBattle: isWeatheredBattle,
    adjustGiltGrain: adjustGiltGrain,
    isB2Act2FlashpointReady: isB2Act2FlashpointReady,
    isB2Act3FlashpointReady: isB2Act3FlashpointReady,
    wrenTrustTier: wrenTrustTier,
    hasCompanion: hasCompanion,
    book2MarkName: book2MarkName,
    applyB2Act3Opening: applyB2Act3Opening,
    applyB2CollectionAftermath: applyB2CollectionAftermath,
    isWyrmsfootCold: isWyrmsfootCold,
    npcPortrait: npcPortrait,
    fieldStatusMood: fieldStatusMood,
    NPCS: NPCS,
    ITEMS: ITEMS,
    CALLINGS: CALLINGS,
    ACT1_CORE_LEADS: ACT1_CORE_LEADS,
    ACT1_OPTIONAL_LEADS: ACT1_OPTIONAL_LEADS,
    STORYLETS: STORYLETS,
    createInitialState: createInitialState,
    applySurveyorSetup: applySurveyorSetup,
    evaluateCheck: evaluateCheck,
    getAct1CoreCount: getAct1CoreCount,
    getAct1OptionalRemaining: getAct1OptionalRemaining,
    hasItem: hasItem,
    getAvailableStorylets: getAvailableStorylets,
    ACT2_CORE_LEADS: ACT2_CORE_LEADS,
    getAct2CoreCount: getAct2CoreCount,
    ACT3_CORE_LEADS: ACT3_CORE_LEADS,
    getAct3CoreCount: getAct3CoreCount,
    getVigilSpoke: getVigilSpoke,
    awardSideQuestStat: awardSideQuestStat,
    rationNextLitSpoke: rationNextLitSpoke,
    darkenNextSpoke: darkenNextSpoke,
    getActiveLead: getActiveLead,
    enterHub: enterHub,
    gainItem: gainItem,
    consumeItem: consumeItem,
    adjustFaction: adjustFaction,
    adjustStillness: adjustStillness,
    adjustStat: adjustStat,
    meetNpc: meetNpc,
    adjustNpcTrust: adjustNpcTrust,
    setNpcNote: setNpcNote,
    actRoman: actRoman,
    getDistrictLabel: getDistrictLabel,
    callingLabel: callingLabel,
    stillnessLabel: stillnessLabel,
    factionTierLabel: factionTierLabel,
    nessaTrustLabelBook2: nessaTrustLabelBook2,
    wardLabel: wardLabel,
    statPips: statPips
  };

  if (typeof module === "object" && module.exports) {
    module.exports = domain;
  }
  if (typeof setup !== "undefined") {
    setup.domain = domain;
    // Backward-compatible setup bindings for Twee passages & widgets
    setup.DISTRICTS = DISTRICTS;
    setup.NPCS = NPCS;
    setup.ITEMS = ITEMS;
    setup.actRoman = actRoman;
    setup.getDistrictLabel = getDistrictLabel;
    setup.callingLabel = callingLabel;
    setup.stillnessLabel = stillnessLabel;
    setup.factionTierLabel = factionTierLabel;
    setup.nessaTrustLabelBook2 = nessaTrustLabelBook2;
    setup.wardLabel = wardLabel;
    setup.statPips = statPips;
    setup.getActiveLead = function (districtId) {
      return getActiveLead(State.variables, districtId);
    };
  }
})();
