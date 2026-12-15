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
    },

    // ---- Book 3: The Thornwinter Court ----
    // Uses Hush Status (chimed / glazed / hushed) instead of Ward Lanterns or Field Status.
    "solstice-concourse": {
      id: "solstice-concourse",
      book: "book3",
      name: "The Solstice Concourse",
      passage: "Hub_SolsticeConcourse",
      art: "assets/art/thornwinter/districts/solstice-concourse.webp",
      stateArt: {
        glazed: "assets/art/thornwinter/districts/solstice-concourse-glazed.webp"
      },
      bed: "bed-solstice-concourse",
      defaultHush: "chimed",
      x: 170,
      y: 126,
      connections: ["crystal-palace", "thaw-border-camp", "alderwick", "season-gates", "blank-gallery", "unnamed-hamlet", "bell-vault"],
      rumor: "Neutral glass-and-slate arcade held under Solstice Hospitality."
    },
    "crystal-palace": {
      id: "crystal-palace",
      book: "book3",
      name: "The Crystal Palace",
      passage: "Hub_CrystalPalace",
      art: "assets/art/thornwinter/districts/crystal-palace.webp",
      stateArt: {
        glazed: "assets/art/thornwinter/districts/crystal-palace-glazed.webp"
      },
      bed: "bed-crystal-palace",
      defaultHush: "chimed",
      x: 170,
      y: 42,
      connections: [],
      rumor: "Queen Orlaith's winter halls, loud with silver bells and thin frost."
    },
    "thaw-border-camp": {
      id: "thaw-border-camp",
      book: "book3",
      name: "The Thaw-Border Camp",
      passage: "Hub_ThawBorderCamp",
      art: "assets/art/thornwinter/districts/thaw-border-camp.webp",
      bed: "bed-thaw-border-camp",
      defaultHush: "chimed",
      x: 274,
      y: 82,
      connections: [],
      rumor: "The Sun-Host's copper braziers smoking along the melt-line."
    },
    "alderwick": {
      id: "alderwick",
      book: "book3",
      name: "Alderwick",
      passage: "Hub_Alderwick",
      art: "assets/art/thornwinter/districts/alderwick.webp",
      stateArt: {
        glazed: "assets/art/thornwinter/districts/alderwick-glazed.webp"
      },
      bed: "bed-alderwick",
      defaultHush: "chimed",
      x: 66,
      y: 82,
      connections: [],
      rumor: "Mortal market town of oak-bound rolls and iron-ink archivists."
    },
    "season-gates": {
      id: "season-gates",
      book: "book3",
      name: "The Season-Gates",
      passage: "Hub_SeasonGates",
      art: "assets/art/thornwinter/districts/season-gates.webp",
      stateArt: {
        hushed: "assets/art/thornwinter/districts/season-gates-hushed.webp"
      },
      bed: "bed-season-gates",
      defaultHush: "glazed",
      x: 274,
      y: 186,
      connections: [],
      rumor: "The Amber-Weirs humming under nine winters of stalled frost."
    },
    "blank-gallery": {
      id: "blank-gallery",
      book: "book3",
      name: "The Blank Gallery",
      passage: "Hub_BlankGallery",
      art: "assets/art/thornwinter/districts/blank-gallery.webp",
      bed: "bed-blank-gallery",
      noField: true,
      barred: "Sealed with Winter's wax — not yet.",
      openFromAct: 3,
      x: 66,
      y: 186,
      connections: [],
      rumor: "A silent noble house where the frost stops dead at the sill."
    },
    "unnamed-hamlet": {
      id: "unnamed-hamlet",
      book: "book3",
      name: "The Unnamed Hamlet",
      passage: "Hub_UnnamedHamlet",
      art: "assets/art/thornwinter/districts/unnamed-hamlet.webp",
      bed: "bed-rime-hush",
      defaultHush: "hushed",
      x: 170,
      y: 232,
      connections: [],
      rumor: "An already-unremembered village wrapped in dead-quiet Rime-Hush."
    },
    "bell-vault": {
      id: "bell-vault",
      book: "book3",
      name: "The Bell-Vault",
      passage: "Hub_BellVault",
      art: "assets/art/thornwinter/districts/bell-vault.webp",
      bed: "bed-bell-vault",
      noField: true,
      hiddenUntilFlag: "bellVaultUnlocked",
      hiddenWhenFlag: { key: "book3CoupLedgerChoice", value: "move_alderwick" },
      x: 108,
      y: 148,
      connections: [],
      rumor: "Seren's frost-chimed belfry beneath the solstice causeway."
    },

    // ---- Book 4: The Tethered Isles ----
    // Uses Chain Status (singing / listing / becalmed) instead of Hush Status.
    "chainhead": {
      id: "chainhead",
      book: "book4",
      name: "The Chainhead",
      passage: "Hub_Chainhead",
      art: "assets/art/book4/districts/chainhead.webp",
      stateArt: {
        listing: "assets/art/book4/districts/chainhead-listing.webp",
        becalmed: "assets/art/book4/districts/chainhead-becalmed.webp"
      },
      bed: "bed-chainhead",
      defaultChain: "singing",
      x: 170,
      y: 126,
      connections: ["gannet-reach", "admiralty-yards", "ballast-exchange", "chain-wright-gantries", "salvage-fleet", "undercloud", "signal-loft"],
      rumor: "A ring of docks and markets around the top of the master chain."
    },
    "gannet-reach": {
      id: "gannet-reach",
      book: "book4",
      name: "Gannet Reach",
      passage: "Hub_GannetReach",
      art: "assets/art/book4/districts/gannet-reach.webp",
      stateArt: {
        becalmed: "assets/art/book4/districts/gannet-reach-becalmed.webp"
      },
      bed: "bed-gannet-reach",
      defaultChain: "listing",
      x: 52,
      y: 70,
      connections: [],
      rumor: "The outer isle, listing hard; its houses are sliding toward the rail."
    },
    "admiralty-yards": {
      id: "admiralty-yards",
      book: "book4",
      name: "The Admiralty Yards",
      passage: "Hub_AdmiraltyYards",
      art: "assets/art/book4/districts/admiralty-yards.webp",
      stateArt: {
        becalmed: "assets/art/book4/districts/admiralty-yards-becalmed.webp"
      },
      bed: "bed-admiralty-yards",
      defaultChain: "singing",
      barred: "The Admiralty receives Wardens by summons. You haven't been summoned — yet.",
      openFromAct: 2,
      x: 170,
      y: 36,
      connections: [],
      rumor: "Sky-navy drydocks, brass cranes and moored cutters."
    },
    "ballast-exchange": {
      id: "ballast-exchange",
      book: "book4",
      name: "The Ballast Exchange",
      passage: "Hub_BallastExchange",
      art: "assets/art/book4/districts/ballast-exchange.webp",
      stateArt: {
        becalmed: "assets/art/book4/districts/ballast-exchange-becalmed.webp"
      },
      bed: "bed-ballast-exchange",
      defaultChain: "singing",
      x: 288,
      y: 70,
      connections: [],
      rumor: "Sky-Guild vaults, racks of glowing Skylight and locked lift-holds."
    },
    "chain-wright-gantries": {
      id: "chain-wright-gantries",
      book: "book4",
      name: "The Chain-Wright Gantries",
      passage: "Hub_Gantries",
      art: "assets/art/book4/districts/chain-wright-gantries.webp",
      stateArt: {
        becalmed: "assets/art/book4/districts/chain-wright-gantries-becalmed.webp"
      },
      bed: "bed-chain-wright-gantries",
      defaultChain: "singing",
      x: 288,
      y: 186,
      connections: [],
      rumor: "Iron scaffolding and tension-winches gripping the master chain."
    },
    "salvage-fleet": {
      id: "salvage-fleet",
      book: "book4",
      name: "The Salvage Fleet",
      passage: "Hub_SalvageFleet",
      art: "assets/art/book4/districts/salvage-fleet.webp",
      bed: "bed-salvage-fleet",
      noField: true,
      barred: "Way barred.",
      openFromAct: 2,
      x: 52,
      y: 186,
      connections: [],
      rumor: "Black-and-brass chain-cutters moored around the flagship Long Reckoning."
    },
    "undercloud": {
      id: "undercloud",
      book: "book4",
      name: "The Undercloud",
      passage: "Hub_Undercloud",
      art: "assets/art/book4/districts/undercloud.webp",
      bed: "bed-undercloud",
      noField: true,
      barred: "Way barred.",
      openFromAct: 3,
      x: 170,
      y: 240,
      connections: [],
      rumor: "The master chain weeping down through the cloud ceiling."
    },
    "signal-loft": {
      id: "signal-loft",
      book: "book4",
      name: "The Signal-Loft",
      passage: "Hub_SignalLoft",
      art: "assets/art/book4/districts/signal-loft.webp",
      bed: "bed-signal-loft",
      noField: true,
      hiddenUntilFlag: "signalLoftOpen",
      x: 96,
      y: 150,
      connections: [],
      rumor: "The Halyards' old lamp-room, overlooking the cloud-sea."
    },
    // Book 4 Act IV endgame nodes: banner art only; never on the chart.
    "caldra": {
      id: "caldra",
      book: "book4",
      name: "Caldra",
      passage: "B4A4_Arrival",
      art: "assets/art/book4/districts/caldra.webp",
      bed: "bed-caldra",
      noField: true,
      hiddenUntilFlag: "b4DiveCommitted",
      x: 170,
      y: 260,
      connections: [],
      rumor: "The lantern-lit kingdom below the cloud-sea."
    },
    "master-anchor": {
      id: "master-anchor",
      book: "book4",
      name: "The Master-Anchor",
      passage: "B4A4_Convergence",
      art: "assets/art/book4/districts/master-anchor.webp",
      bed: "bed-caldra",
      noField: true,
      hiddenUntilFlag: "b4DiveCommitted",
      x: 170,
      y: 280,
      connections: [],
      rumor: "The root of the master chain, in Caldra."
    },
    // ---- Book 5: The Final Audit (Ashmere returned, then the Custodians' keeping) ----
    "b5-lantern-square": {
      id: "b5-lantern-square", book: "book5", name: "Lantern Square",
      passage: "Hub_B5Square", art: "assets/art/districts/lantern-square.webp",
      bed: "bed-lantern-square", defaultLedger: "named", hiddenWhenFlag: { key: "b5BreachCrossed", value: true },
      x: 170, y: 126, connections: ["b5-docks", "b5-old-quarter", "b5-sluice"],
      rumor: "The Tallow & Tin, the Great Lantern, and every face you left behind."
    },
    "b5-docks": {
      id: "b5-docks", book: "book5", name: "The Docks & Pier",
      passage: "Hub_B5Docks", art: "assets/art/districts/silt-docks.webp",
      bed: "bed-silt-docks", defaultLedger: "weighed", hiddenWhenFlag: { key: "b5BreachCrossed", value: true },
      x: 268, y: 186, connections: ["b5-lantern-square"],
      rumor: "Grey-lead Surety-Posts along the pier, and the Weigh-Engine's crane above them."
    },
    "b5-old-quarter": {
      id: "b5-old-quarter", book: "book5", name: "The Old Quarter",
      passage: "Hub_B5OldQuarter", art: "assets/art/districts/watchtower.webp",
      bed: "bed-watchtower", defaultLedger: "weighed", hiddenWhenFlag: { key: "b5BreachCrossed", value: true },
      x: 72, y: 186, connections: ["b5-lantern-square"],
      rumor: "The Lantern Ward, where the street-names are fading off the lintels."
    },
    "b5-sluice": {
      id: "b5-sluice", book: "book5", name: "The Sluice",
      passage: "Hub_B5Sluice", art: "assets/art/districts/drowned-vaults.webp",
      bed: "bed-ward-fog-surge", defaultLedger: "sealed", hiddenWhenFlag: { key: "b5BreachCrossed", value: true },
      x: 170, y: 236, connections: ["b5-lantern-square"],
      rumor: "The Master Seal Vault, sealed shut with a grey-lead Surety-Seal."
    },
    "margin-camp": {
      id: "margin-camp", book: "book5", name: "Margin Camp",
      passage: "Hub_MarginCamp", art: "assets/art/book5/districts/margin-camp.webp",
      bed: "bed-sunken-archive", defaultLedger: "named", hiddenUntilFlag: "b5BreachCrossed",
      x: 170, y: 126, connections: ["chalk-galleries", "surety-vaults", "unwritten-margin"],
      rumor: "A forward camp of lanterns and bedrolls just inside the breach."
    },
    "chalk-galleries": {
      id: "chalk-galleries", book: "book5", name: "The Chalk-Galleries",
      passage: "Hub_ChalkGalleries", art: "assets/art/book5/districts/chalk-galleries.webp",
      bed: "bed-blank-gallery", defaultLedger: "weighed", hiddenUntilFlag: "b5BreachCrossed",
      x: 72, y: 186, connections: ["margin-camp"],
      rumor: "Whole Foreclosed worlds banked in grey-chalk bays, holding their breath."
    },
    "surety-vaults": {
      id: "surety-vaults", book: "book5", name: "The Surety-Vaults",
      passage: "Hub_SuretyVaults", art: "assets/art/book5/districts/surety-vaults.webp",
      bed: "bed-bell-vault", defaultLedger: "weighed", hiddenUntilFlag: "b5BreachCrossed",
      x: 268, y: 186, connections: ["margin-camp"],
      rumor: "Glass vaults of signatures and seals. Somewhere in here is the Bailiff's name."
    },
    "unwritten-margin": {
      id: "unwritten-margin", book: "book5", name: "The Unwritten Margin",
      passage: "Hub_UnwrittenMargin", art: "assets/art/book5/districts/unwritten-margin.webp",
      bed: "bed-rime-hush", defaultLedger: "weighed", hiddenUntilFlag: "b5BreachCrossed",
      x: 170, y: 236, connections: ["margin-camp"],
      rumor: "The blank edge of every page, where the Unwritten live and the Tallyman is on trial."
    },
    "seat-of-the-ledger": {
      id: "seat-of-the-ledger", book: "book5", name: "The Seat of the Ledger",
      passage: "B5A4_Gate", art: "assets/art/book5/districts/seat-of-the-ledger.webp",
      bed: "bed-solstice-dais", noField: true, hiddenUntilFlag: "b5SeatOpen",
      x: 170, y: 46, connections: ["margin-camp"],
      rumor: "The Custodians' court, where the First Compact is kept."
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

  var DISTRICT_ORDER_BOOK3 = [
    "solstice-concourse",
    "crystal-palace",
    "thaw-border-camp",
    "alderwick",
    "season-gates",
    "blank-gallery",
    "unnamed-hamlet",
    "bell-vault"
  ];

  var DISTRICT_ORDER_BOOK4 = [
    "chainhead",
    "gannet-reach",
    "admiralty-yards",
    "ballast-exchange",
    "chain-wright-gantries",
    "salvage-fleet",
    "undercloud",
    "signal-loft"
  ];

  var DISTRICT_ORDER_BOOK5 = [
    "b5-lantern-square",
    "b5-docks",
    "b5-old-quarter",
    "b5-sluice",
    "margin-camp",
    "chalk-galleries",
    "surety-vaults",
    "unwritten-margin",
    "seat-of-the-ledger"
  ];

  var BOOKS = {
    ashmere: { chartTitle: "Ashmere Chart", dialogTitle: "Ashmere — District Chart", order: DISTRICT_ORDER, home: "lantern-square" },
    book2: { chartTitle: "Chart of the Marches", dialogTitle: "The Wyrmtithe Marches — Chart", order: DISTRICT_ORDER_BOOK2, home: "wyrmsfoot" },
    book3: { chartTitle: "Chart of Thornwinter", dialogTitle: "The Thornwinter Court — Chart", order: DISTRICT_ORDER_BOOK3, home: "solstice-concourse" },
    book4: { chartTitle: "Chart of the Tethered Isles", dialogTitle: "The Tethered Isles — Chart", order: DISTRICT_ORDER_BOOK4, home: "chainhead" },
    book5: { chartTitle: "The Collector's Chart", dialogTitle: "The Final Audit — Chart", order: DISTRICT_ORDER_BOOK5, home: "b5-lantern-square" }
  };

  function getBook(v) {
    return BOOKS[(v && v.book) || "ashmere"] || BOOKS.ashmere;
  }

  var NPCS = {
    "veren-quill": {
      name: "Senior Clerk Veren Quill",
      faction: "The Audit Bureau",
      portrait: "assets/art/book5/portraits/veren-quill.webp",
      defaultNote: "Follows the letter of the Ledger, and honours a valid counter-filing."
    },
    "darrow-slate": {
      name: "Chief Assessor Darrow Slate",
      faction: "The Audit Bureau",
      portrait: "assets/art/book5/portraits/darrow-slate.webp",
      defaultNote: "Wants Ashmere collected early, and doesn't much mind how."
    },
    "sera-lind": {
      name: "Sera Lind",
      faction: "The Bailiff",
      portrait: "assets/art/book4/portraits/maren-crane-unmasked.webp",
      defaultNote: "The Bailiff — once the Commodore. Her true name is banked in the Surety-Vaults."
    },
    "archivist-beryl": {
      name: "Archivist-Echo Beryl",
      faction: "The Unwritten",
      portrait: "assets/art/book5/portraits/archivist-beryl.webp",
      defaultNote: "Keeps the banked worlds' memories intact until the Final Audit."
    },
    "the-blot": {
      name: "The Blot",
      faction: "The Unwritten",
      portrait: "assets/art/book5/portraits/the-blot.webp",
      defaultNote: "Wants the whole Keeping burned, banked worlds and all."
    },
    "the-triad": {
      name: "The Triad of Custodians",
      faction: "The Custodians",
      portrait: "assets/art/book5/portraits/the-triad.webp",
      defaultNote: "The Weigher, the Sealer and the Closer. They keep the Ledger, and everything in it."
    },
    "the-tallyman": {
      name: "The Tallyman",
      faction: "The Ledger",
      portrait: "assets/art/book5/portraits/the-tallyman.webp",
      defaultNote: "The First Compact's honest clerk, bound into the Ledger's ink."
    },
    "pell-halyard": {
      name: "Pell Halyard",
      faction: "The Chain-Wrights",
      portrait: "assets/art/book4/portraits/pell-halyard.webp",
      defaultNote: "A wind-kin chain-climber who has never touched solid ground."
    },
    "maren-crane": {
      name: "Commodore Maren Crane",
      faction: "The Admiralty",
      portrait: "assets/art/book4/portraits/maren-crane.webp",
      unmaskedPortrait: "assets/art/book4/portraits/maren-crane-unmasked.webp",
      defaultNote: "Commodore of Salvage. Charming, patient, and after your seal."
    },
    "the-lamplighter": {
      name: "The Lamplighter",
      faction: "The Undercloud",
      portrait: "assets/art/book4/portraits/the-lamplighter.webp",
      defaultNote: "The Grey Knight's last apprentice, keeping a lamp lit under the cloud."
    },
    "ione": {
      name: "Ione",
      faction: "The Heirs of Caldra",
      portrait: "assets/art/book4/portraits/ione.webp",
      defaultNote: "The heirs' speaker, holding the drag-lines at the Master-Anchor."
    },
    "hesketh-rowe": {
      name: "Admiral Hesketh Rowe",
      faction: "The Admiralty",
      portrait: "assets/art/book4/portraits/hesketh-rowe.webp",
      defaultNote: "Weathered pragmatist: evacuate the outer isles before any cut."
    },
    "brannoc-stell": {
      name: "Captain-Commandant Brannoc Stell",
      faction: "The Admiralty",
      portrait: "assets/art/book4/portraits/brannoc-stell.webp",
      defaultNote: "Hardliner who backs the Commodore's cut."
    },
    "odile-fairweather": {
      name: "Guild-Mistress Odile Fairweather",
      faction: "The Sky-Guilds",
      portrait: "assets/art/book4/portraits/odile-fairweather.webp",
      defaultNote: "Rations the lift honestly, and expects you to."
    },
    "silas-quell": {
      name: "Factor Silas Quell",
      faction: "The Sky-Guilds",
      portrait: "assets/art/book4/portraits/silas-quell.webp",
      defaultNote: "Gilded hoarder of lift for the core isles."
    },
    "agathe-linn": {
      name: "Elder Wright Agathe Linn",
      faction: "The Chain-Wrights",
      portrait: "assets/art/book4/portraits/agathe-linn.webp",
      defaultNote: "Grease-stained matriarch who keeps the tension-log."
    },
    "tobin-rake": {
      name: "Bosun Tobin Rake",
      faction: "The Chain-Wrights",
      portrait: "assets/art/book4/portraits/tobin-rake.webp",
      defaultNote: "Scarred hardliner with a chain-axe and a grudge against the deep."
    },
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
    },
    // ---- Book 3 ----
    "seren-frostbell": {
      name: "Seren of the Frost-Bell",
      faction: "The Thornwinter Court",
      portrait: "assets/art/thornwinter/portraits/seren-frostbell.webp",
      unmaskedPortrait: "assets/art/thornwinter/portraits/seren-frostbell-unmasked.webp",
      defaultNote: "Frost-masked lesser winter-elf herald who met you on the frozen causeway."
    },
    "queen-orlaith": {
      name: "Queen Orlaith of Thornwinter",
      faction: "The Thornwinter Court",
      portrait: "assets/art/thornwinter/portraits/queen-orlaith.webp",
      defaultNote: "Winter's Sovereign. Has refused to yield the Solstice Crown for nine winters."
    },
    "steward-morvath": {
      name: "Steward Morvath",
      faction: "The Thornwinter Court",
      portrait: "assets/art/thornwinter/portraits/steward-morvath.webp",
      defaultNote: "Winter's hardline Steward. Wants the Season-Gates locked for good."
    },
    "lady-vespera": {
      name: "Lady Vespera",
      faction: "The Thornwinter Court",
      portrait: "assets/art/thornwinter/portraits/lady-vespera.webp",
      unfrozenPortrait: "assets/art/thornwinter/portraits/lady-vespera-unfrozen.webp",
      defaultNote: "Winter courtier who glazed into crystal mid-sentence at the Masque of Arrival."
    },
    "lady-verene": {
      name: "Lady Verene of Autumn",
      faction: "The Sun-Host",
      portrait: "assets/art/thornwinter/portraits/lady-verene.webp",
      defaultNote: "Autumn's legalistic envoy speaking for the three waiting Courts."
    },
    "sun-marshal-auren": {
      name: "Sun-Marshal Auren",
      faction: "The Sun-Host",
      portrait: "assets/art/thornwinter/portraits/sun-marshal-auren.webp",
      defaultNote: "Commander of Summer's vanguard at the thaw-border. Prefers steel to writs."
    },
    "hester-fen": {
      name: "Keeper Hester Fen",
      faction: "The Name-Keepers",
      portrait: "assets/art/thornwinter/portraits/hester-fen.webp",
      defaultNote: "Alderwick's archivist. Records every mortal name in iron-ink oak-bound rolls."
    },
    "joren-briar": {
      name: "Joren Briar",
      faction: "The Name-Keepers",
      portrait: "assets/art/thornwinter/portraits/joren-briar.webp",
      defaultNote: "Border-smith of Alderwick who wants the Amber-Weirs smashed outright."
    }
  };

  var ITEMS = {
    "open-account-fragment-5": {
      name: "Open Account — Fragment V",
      note: "The last slip: if the account defaults, Ashmere is Foreclosed whole and the Bailiff goes free."
    },
    "collectors-foreclosure-writ": {
      name: "Collector's Foreclosure Writ",
      note: "Your Cover: the Custodians' writ to weigh and collect Ashmere. The Assessors salute it."
    },
    "backdated-writ-copy": {
      name: "Backdated Writ (copy)",
      note: "The Weigh-Engine's writ was signed after the date written on it. Veren Quill has noticed."
    },
    "greaves-survey-tally": {
      name: "Greaves's Unburned Survey-Tally",
      note: "Proof Greaves drew the Stillness inward for years to hide Ashmere's name from the Custodians."
    },
    "sera-lind-name": {
      name: "A Banked Name: Sera Lind",
      note: "The Bailiff's true name, taken from the Surety-Vaults."
    },
    "first-compact-proof": {
      name: "The First Compact (original proof)",
      note: "The Tallyman's honest copy: the Custodians wrote Erasure into the bargain themselves."
    },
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
    },
    // ---- Book 3 ----
    "herald-bell-writ": {
      name: "Solstice Hospitality Writ",
      note: "A silver-inked safe-conduct naming you Mortal Herald of the Solstice across all Four Courts."
    },
    "alderwick-blank-leaf": {
      name: "Alderwick's Blank-Vellum Leaf",
      note: "A page from Hester Fen's oak-bound rolls: empty of ink, yet deep with pen-grooves of vanished names."
    },
    "weir-amber-sample": {
      name: "Whispering Weir-Amber Sample",
      note: "Warm amber-red resin tapped from the cracked Season-Gate weir; held to the ear, it murmurs names."
    },
    "writ-of-conclave": {
      name: "Writ of Conclave",
      note: "Served by Lady Verene at the thaw-border: formal summons to audit the Solstice Crown handover."
    },
    "seren-bell-ledger": {
      name: "Seren's Bell-Ledger",
      note: "A frost-bound register of silver handbell tags: every already-Unnamed hamlet Seren has logged beneath the causeway."
    },
    "solstice-roll-extract": {
      name: "Audited Solstice Roll Extract",
      note: "Cross-referenced copy of the Solstice Roll proving Hearth-Amber is distilled from Unnamed towns — with Alderwick pencilled next."
    },
    "orlaith-ice-signet": {
      name: "Orlaith's Quiet Signet",
      note: "A sliver of clear winter-glass pressed into your palm by Queen Orlaith: 'You haven't read the bottom of the page.'"
    },
    "foreclosure-writ": {
      name: "Foreclosure Writ — The Blank Gallery",
      note: "Nailed to the unfrozen hearth under an unreadable grey-lead Custodians' seal. Margin note: 'Target account not yet arrived. Continuing down the roll.'"
    },
    "open-account-fragment-4": {
      name: "Open Account — Fragment IV",
      note: "The Tallyman's fourth slip, handed over openly: \"Closed honestly. Countersigned — under protest.\""
    },
    "open-account-fragment-3": {
      name: "Open Account — Fragment III",
      note: "A third slip from the Tallyman: you signed your forgotten debt willingly, standing surety in place of an erased name."
    },
    "anchorage-writ": {
      name: "The Anchorage Writ",
      note: "The founding writ the Lamplighter kept: the master chain may be cut only under two seals, the Admiralty's and the Warden's."
    },
    "surety-clause-copy": {
      name: "The Surety Clause (Copy)",
      note: "Your copy of the clause beside the first stamp: a countersignature by the Custodians, and a lantern-and-salt mark Nessa half-knows."
    },
    "still-lit-lantern": {
      name: "The Still-Lit Lantern",
      note: "Hauled up from beneath the cloud-sea by Pell Halyard. Its wick is burning. Nothing should be burning down there."
    },
    "tension-log-extract": {
      name: "Tension-Log Extract",
      note: "Elder Linn's figures: the load on the master chain has risen every year for decades. The isles haven't grown."
    },
    "merrow-lark-manifest": {
      name: "The Merrow Lark's Manifest",
      note: "A guild cargo manifest listing more Skylight than any ballast-hold should be allowed to draw."
    },
    "signal-loft-lamp-logs": {
      name: "The Signal-Loft Lamp-Logs",
      note: "Generations of Halyard entries: lanterns seen below, lanterns answered. Someone down there has been signalling up."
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

  var CALLING_STAT_PRESETS_BOOK3 = {
    "ex-warden": { grit: 8, insight: 5, guile: 5, resolve: 6 },
    "archivist": { grit: 5, insight: 8, guile: 5, resolve: 6 },
    "fixer": { grit: 5, insight: 5, guile: 8, resolve: 6 }
  };

  var CALLING_STAT_PRESETS_BOOK4 = {
    "ex-warden": { grit: 11, insight: 8, guile: 8, resolve: 9 },
    "archivist": { grit: 8, insight: 11, guile: 8, resolve: 9 },
    "fixer": { grit: 8, insight: 8, guile: 11, resolve: 9 }
  };

  var SEREN_TIER_SCORES_BOOK4 = { trusting: 1, sworn: 2 };

  var NESSA_TIER_SCORES_BOOK2 = { warm: 1, guarded: 0, strained: -1 };
  var WREN_TIER_SCORES_BOOK3 = { trusting: 1, sworn: 2 };

  // Core Stat cap rises +3 per Book (saga bible §5: Ashmere 5, Book 2 8, Book 3 11).
  function getStatCap(v) {
    if (v && v.book === "book5") return 17;
    if (v && v.book === "book4") return 14;
    if (v && v.book === "book3") return 11;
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

    var hushStatus = {};
    for (var h = 0; h < DISTRICT_ORDER_BOOK3.length; h++) {
      var hid = DISTRICT_ORDER_BOOK3[h];
      if (DISTRICTS[hid].noField) continue;
      hushStatus[hid] = DISTRICTS[hid].defaultHush || "chimed";
    }

    var chainStatus = {};
    for (var cs = 0; cs < DISTRICT_ORDER_BOOK4.length; cs++) {
      var csid = DISTRICT_ORDER_BOOK4[cs];
      if (DISTRICTS[csid].noField) continue;
      chainStatus[csid] = DISTRICTS[csid].defaultChain || "singing";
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
      // Book 3: Hearth-Amber carried. Holding none in a Hushed district starts fights weathered.
      hearthAmber: 0,
      // Book 4: Skylight phials carried. Holding none in a Becalmed district starts fights weathered.
      skylight: 0,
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
      // Book 3: per-district Hush Status ("chimed" | "glazed" | "hushed").
      hushStatus: hushStatus,
      // Book 4: per-district Chain Status ("singing" | "listing" | "becalmed").
      chainStatus: chainStatus,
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
        book2Ending: "", // "renew" | "break" | "seat" | "merge"
        // Book 3 Act I
        book3Newcomer: false,
        book3MasqueDone: false,
        serenJoined: false,
        songbirdOutcome: "", // "pocketed" | "returned"
        recruitedSongbird: false,
        alderwickClueDone: false,
        book3FlashpointFired: false,
        book3Act1FlashpointChoice: "", // "alderwick" | "concourse" | "hospice"
        weirSentinelDefeated: false,
        book3WeirChoice: "", // "seal_alderwick" | "tap_record" | "verene_surveyors"
        book3Act1Complete: false,
        bellVaultUnlocked: false,
        // Book 3 Act II
        quietBellDone: false,
        thornfoxOutcome: "", // "shielded" | "stood_aside"
        recruitedThornfox: false,
        unnamingAuditDone: false,
        wrenStepOutDone: false,
        book3RollChoice: "", // "read_aloud" | "confront_orlaith" | "seal_vault"
        orlaithRoyalPass: false,
        book3Act2FlashpointChoice: "", // "shield_keepers" | "mediate" | "stop_joren"
        book3TrialOutcome: "", // "won" | "lost"
        book3Act2Complete: false,
        blankGalleryVisited: false,
        book3ConfessionChoice: "", // "show_verene" | "carry_hester" | "keep_sealed"
        spokenNameDone: false,
        rimeHareOutcome: "", // "kept" | "dissolved"
        recruitedRimeHare: false,
        backWayArchKnown: false,
        book3CoupLedgerChoice: "", // "move_alderwick" | "verene_seal" | "hold_vault"
        grandCarillonDefeated: false,
        book3Act3Complete: false,
        book3DaisSkirmish1: "", // "won" | "lost"
        book3DaisSkirmish2: "", // "won" | "lost"
        book3FinaleWon: false,
        book3Ending: "", // "renew" | "break" | "seat" | "merge"
        // Book 4 Act I
        book4Newcomer: false,
        b4LeadChainDone: false,
        b4LeadTensionLogDone: false,
        brassGullOutcome: "", // "taken" | "returned"
        recruitedBrassGull: false,
        b4LastOneOffDone: false,
        b4ShortWeightDone: false,
        b4A1FlashpointFired: false,
        b4A1Pillar1: "", // "force_holds" | "evacuate" | "retension"
        b4DocksideDone: false,
        b4MerrowLarkDefeated: false,
        b4A1Pillar2: "", // "return_quell" | "keep_manifest" | "crack_skylight"
        b4Act1Complete: false,
        // Book 4 Act II
        b4A2OpeningDone: false,
        b4YardsSummonsDone: false,
        stormKiteOutcome: "", // "sheltered" | "let_go"
        recruitedStormKite: false,
        b4ExtraPlaceDone: false,
        signalLoftOpen: false,
        b4AuditDone: false,
        b4WardenRollsDone: false,
        b4HeirsSpoke: false,
        b4A2Pillar1: "", // "announce" | "tell_rowe" | "keep_wrights"
        b4RhymeDone: false,
        b4A2FlashpointFired: false,
        b4A2Pillar2: "", // "stop_rake" | "arrest" | "warn_lantern"
        b4CommodoreChat1: false,
        b4CommodoreChat2: false,
        b4CommodoreChat3: false,
        b4PressedHandsDone: false,
        b4FathersShiftDone: false,
        b4SignedLogDone: false,
        deckDuelOutcome: "", // "won" | "lost"
        b4Act2Complete: false,
        descentWarned: false
      },
      // Book 2: Ashmere's closed account, carried forward from the Tallyman's ledger page.
      // "renew" | "break" | "seat" | "merge" (mirrors Ashmere's $pillars.P8 ending key).
      ending: "renew",
      // Book 2: a one-time aside inside Act I's existing side-quest content; flavor only.
      reconciliationMark: false,
      // Book 2: the Tallyman's one unapproved fragment of the Surveyor's Open Account.
      fragment1: false,
      // Book 2: Nessa's carried Trust tier as chosen on the ledger page ("warm" | "guarded" | "strained").
      ledgerNessa: "warm",
      // Book 3: Book 2's carried ending & Wren's Trust tier ("trusting" | "sworn").
      ledgerBook2Ending: "renew",
      ledgerWren: "trusting",
      // Book 4: Book 3's carried ending & Seren's Trust tier ("trusting" | "sworn").
      ledgerBook3Ending: "renew",
      ledgerSeren: "trusting",
      // Book 5: True-Ink vials carried. Holding none in a Blanked district starts fights in Chalk-Still.
      trueInk: 0,
      // Book 5: per-district Ledger Status ("named" | "weighed" | "blanked" | "sealed").
      ledgerStatus: {},
      // Book 5: Book 4's carried ending, Pell's tier & stance, and the Bailiff's fate.
      ledgerBook4Ending: "renew",
      ledgerPell: "trusting",
      ledgerPellStance: "sky",
      ledgerBailiff: "spare"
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

  // Book 3 Act II: is a companion currently slotted in the active battle squad?
  function isInActiveSquad(v, unitId) {
    var ids = v && v.campaign && Array.isArray(v.campaign.lastSquadIds) ? v.campaign.lastSquadIds : [];
    return ids.indexOf(unitId) !== -1;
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

  // An NPC's current portrait (supports Book 2 Gaunt aging + Book 3 Vespera/Seren state portraits).
  function npcPortrait(v, npcId) {
    var meta = NPCS[npcId];
    if (!meta) return "";
    if (npcId === "edric-gaunt" && v && v.flags && v.flags.gauntAged && meta.agedPortrait) {
      return meta.agedPortrait;
    }
    if (npcId === "lady-vespera" && v && v.flags && !v.flags.book3MasqueDone && meta.unfrozenPortrait) {
      return meta.unfrozenPortrait;
    }
    if (npcId === "maren-crane" && v && v.flags && v.flags.b4A3FlashpointFired && meta.unmaskedPortrait) {
      return meta.unmaskedPortrait;
    }
    if (npcId === "seren-frostbell" && serenTrustTier(v) !== "Wary" && meta.unmaskedPortrait) {
      return meta.unmaskedPortrait;
    }
    return meta.portrait;
  }

  // Book 3 State-Reactive District Art: returns primary state variant + base fallback.
  function districtArt(v, districtId) {
    var d = DISTRICTS[districtId];
    if (!d) return { src: "", fallback: "", hasStateArt: false };
    var base = d.art || ("assets/art/districts/" + districtId + ".webp");
    if (d.book === "book4" && d.stateArt) {
      var chain = (v && v.chainStatus && v.chainStatus[districtId]) || d.defaultChain || "singing";
      if (d.stateArt[chain]) {
        return { src: d.stateArt[chain], fallback: base, hasStateArt: true };
      }
    }
    if (d.book === "book3" && d.stateArt) {
      var hush = (v && v.hushStatus && v.hushStatus[districtId]) || d.defaultHush || "chimed";
      if (d.stateArt[hush]) {
        return { src: d.stateArt[hush], fallback: base, hasStateArt: true };
      }
    }
    return { src: base, fallback: "", hasStateArt: false };
  }

  // Book 2 Ashen exposure & Book 3 Hushed exposure:
  // a fight in an Ashen (Book 2) or Hushed (Book 3) district without local fuel starts weathered.
  function isWeatheredBattle(v) {
    if (!v) return false;
    if (v.book === "book2") {
      var field = v.fieldStatus && v.fieldStatus[v.location];
      return field === "ashen" && !((v.giltGrain || 0) > 0);
    }
    if (v.book === "book4") {
      var chainSt = v.chainStatus && v.chainStatus[v.location];
      return chainSt === "becalmed" && !((v.skylight || 0) > 0);
    }
    if (v.book === "book3") {
      var hush = v.hushStatus && v.hushStatus[v.location];
      return hush === "hushed" && !((v.hearthAmber || 0) > 0);
    }
    return false;
  }

  // ---- Book 3: Book 2 completion stamp & Book 3 state helpers ----
  var BOOK2_COMPLETION_KEY = "ashmere.book2.completion";

  function recordBook2Completion(v, storage) {
    var store = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!store || !v || !v.flags || !v.flags.book2Ending) return false;
    var wrenTier = wrenTrustTier(v).toLowerCase() === "sworn" ? "sworn" : "trusting";
    try {
      store.setItem(BOOK2_COMPLETION_KEY, JSON.stringify({ ending: v.flags.book2Ending, wren: wrenTier }));
      return true;
    } catch (e) {
      return false;
    }
  }

  function readBook2Completion(storage) {
    var store = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    var fallback = { found: false, ending: "renew", wren: "trusting" };
    if (!store) return fallback;
    try {
      var rec = JSON.parse(store.getItem(BOOK2_COMPLETION_KEY) || "null");
      var okEnding = rec && ["renew", "break", "seat", "merge"].indexOf(rec.ending) !== -1;
      var okWren = rec && Object.prototype.hasOwnProperty.call(WREN_TIER_SCORES_BOOK3, rec.wren);
      if (!okEnding || !okWren) return fallback;
      return { found: true, ending: rec.ending, wren: rec.wren };
    } catch (e) {
      return fallback;
    }
  }

  function applyBook3Start(v, isCarryOver) {
    v.book = "book3";
    if (!CALLINGS[v.calling]) v.calling = "archivist";
    if (!isCarryOver) {
      v.stats = Object.assign({}, CALLING_STAT_PRESETS_BOOK3[v.calling]);
    }
    v.cinderSalt = 0;
    v.giltGrain = 0;
    v.hearthAmber = 1;
    v.stillness = 0;
    v.act = 1;
    v.location = "solstice-concourse";
    v.visited = {};
    v.items = ["open-account-fragment-1", "open-account-fragment-2", "herald-bell-writ"];
    v.factions = {
      guild: 0,
      siltBreakers: 0,
      congregation: 0,
      council: 0,
      brethren: 0,
      chapter: 0,
      thornwinter: 0,
      sunHost: 0,
      nameKeepers: 0
    };
    v.hushStatus = {};
    for (var h = 0; h < DISTRICT_ORDER_BOOK3.length; h++) {
      var hid = DISTRICT_ORDER_BOOK3[h];
      if (DISTRICTS[hid].noField) continue;
      v.hushStatus[hid] = DISTRICTS[hid].defaultHush || "chimed";
    }
    if (["renew", "break", "seat", "merge"].indexOf(v.ending) === -1) v.ending = "renew";
    if (!Object.prototype.hasOwnProperty.call(NESSA_TIER_SCORES_BOOK2, v.ledgerNessa)) v.ledgerNessa = "warm";
    if (["renew", "break", "seat", "merge"].indexOf(v.ledgerBook2Ending) === -1) {
      v.ledgerBook2Ending = (v.flags && v.flags.book2Ending) || "renew";
    }
    if (!Object.prototype.hasOwnProperty.call(WREN_TIER_SCORES_BOOK3, v.ledgerWren)) v.ledgerWren = "trusting";
    v.reconciliationMark = true;
    v.fragment1 = true;
    if (v.flags) {
      v.flags.book2Ending = v.ledgerBook2Ending;
    }
    if (v.npcs && v.npcs["nessa-kestrel"]) {
      if (!isCarryOver) v.npcs["nessa-kestrel"].trust = NESSA_TIER_SCORES_BOOK2[v.ledgerNessa];
      v.npcs["nessa-kestrel"].met = true;
      v.npcs["nessa-kestrel"].note = "Keeps the Herald's Hearth-Chamber on the Solstice Concourse.";
    }
    if (v.npcs && v.npcs["wren-ashby"]) {
      if (!isCarryOver) v.npcs["wren-ashby"].trust = WREN_TIER_SCORES_BOOK3[v.ledgerWren];
      v.npcs["wren-ashby"].met = true;
      v.npcs["wren-ashby"].note = "Waiting in the Margin — allergic to court etiquette.";
    }
    return v;
  }

  function adjustHearthAmber(v, delta) {
    v.hearthAmber = clamp((v.hearthAmber || 0) + delta, 0, 9);
    return v.hearthAmber;
  }

  function hushStatusLabel(status) {
    if (status === "hushed") return "Hushed";
    if (status === "glazed") return "Glazed";
    return "Chimed";
  }

  function hushStatusMood(status) {
    if (status === "hushed") return "dark";
    if (status === "glazed") return "rationed";
    return "lit";
  }

  function serenTrustTier(v) {
    var t = (v && v.npcs && v.npcs["seren-frostbell"] && v.npcs["seren-frostbell"].trust) || 0;
    if (t >= 2) return "Sworn";
    if (t >= 1) return "Trusting";
    return "Wary";
  }

  function isB3Act1FlashpointReady(v) {
    var fl = (v && v.flags) || {};
    return Boolean(fl.book3MasqueDone && fl.alderwickClueDone);
  }

  var BOOK3_MARK_NAMES = {
    renew: "Crown-Restorer",
    "break": "Wheel-Breaker",
    seat: "Solstice-Keeper",
    merge: "Name-Bearer"
  };

  function book3MarkName(ending) {
    return BOOK3_MARK_NAMES[ending] || "Crown-Restorer";
  }

  // ---- Book 4: The Tethered Isles ----
  // Book 3 writes no completion record yet, so its ledger block always starts at the default.
  function applyBook4Start(v) {
    v.book = "book4";
    if (!CALLINGS[v.calling]) v.calling = "archivist";
    v.stats = Object.assign({}, CALLING_STAT_PRESETS_BOOK4[v.calling]);
    v.cinderSalt = 0;
    v.giltGrain = 0;
    v.hearthAmber = 0;
    v.skylight = 1;
    v.stillness = 0;
    v.act = 1;
    v.location = "chainhead";
    v.visited = {};
    v.items = ["open-account-fragment-1", "open-account-fragment-2", "open-account-fragment-3"];
    v.factions = {
      guild: 0, siltBreakers: 0, congregation: 0,
      council: 0, brethren: 0, chapter: 0,
      thornwinter: 0, sunHost: 0, nameKeepers: 0,
      admiralty: 0, skyGuilds: 0, chainWrights: 0
    };
    v.chainStatus = {};
    for (var c = 0; c < DISTRICT_ORDER_BOOK4.length; c++) {
      var cid = DISTRICT_ORDER_BOOK4[c];
      if (DISTRICTS[cid].noField) continue;
      v.chainStatus[cid] = DISTRICTS[cid].defaultChain || "singing";
    }
    var endings = ["renew", "break", "seat", "merge"];
    if (endings.indexOf(v.ending) === -1) v.ending = "renew";
    if (!Object.prototype.hasOwnProperty.call(NESSA_TIER_SCORES_BOOK2, v.ledgerNessa)) v.ledgerNessa = "warm";
    if (endings.indexOf(v.ledgerBook2Ending) === -1) v.ledgerBook2Ending = "renew";
    if (!Object.prototype.hasOwnProperty.call(WREN_TIER_SCORES_BOOK3, v.ledgerWren)) v.ledgerWren = "trusting";
    if (endings.indexOf(v.ledgerBook3Ending) === -1) v.ledgerBook3Ending = "renew";
    if (!Object.prototype.hasOwnProperty.call(SEREN_TIER_SCORES_BOOK4, v.ledgerSeren)) v.ledgerSeren = "trusting";
    v.reconciliationMark = true;
    v.fragment1 = true;
    if (v.flags) {
      v.flags.book2Ending = v.ledgerBook2Ending;
      v.flags.book3Ending = v.ledgerBook3Ending;
    }
    var people = [
      ["nessa-kestrel", NESSA_TIER_SCORES_BOOK2[v.ledgerNessa], "Keeps the galley stove going at the Warden's Lodge."],
      ["wren-ashby", WREN_TIER_SCORES_BOOK3[v.ledgerWren], "Waiting in the Margin — three miles up and pretending not to look down."],
      ["seren-frostbell", SEREN_TIER_SCORES_BOOK4[v.ledgerSeren], "Waiting in the Margin. Finds the wind deafening and the chain-song beautiful."]
    ];
    for (var i = 0; i < people.length; i++) {
      var rec = v.npcs && v.npcs[people[i][0]];
      if (!rec) continue;
      rec.trust = people[i][1];
      rec.met = true;
      rec.note = people[i][2];
    }
    return v;
  }

  function chainStatusLabel(status) {
    if (status === "becalmed") return "Becalmed";
    if (status === "listing") return "Listing";
    return "Singing";
  }

  function chainStatusMood(status) {
    if (status === "becalmed") return "dark";
    if (status === "listing") return "rationed";
    return "lit";
  }

  // Skylight never moves Chain Status; clamped 0..9.
  function adjustSkylight(v, delta) {
    v.skylight = clamp((v.skylight || 0) + delta, 0, 9);
    return v.skylight;
  }

  // Pell's Trust tier (Wary 0 → Trusting 1 via The Extra Place → Sworn 2 in Act III).
  function pellTrustTier(v) {
    var t = (v && v.npcs && v.npcs["pell-halyard"] && v.npcs["pell-halyard"].trust) || 0;
    if (t >= 2) return "Sworn";
    if (t >= 1) return "Trusting";
    return "Wary";
  }

  var B4_ACT1_CORE_LEADS = ["b4LeadChainDone", "brassGullOutcome", "b4LeadTensionLogDone"];

  function getB4Act1CoreCount(v) {
    var fl = (v && v.flags) || {};
    var n = 0;
    for (var i = 0; i < B4_ACT1_CORE_LEADS.length; i++) if (fl[B4_ACT1_CORE_LEADS[i]]) n++;
    return n;
  }

  function isB4Act1FlashpointReady(v) {
    return getB4Act1CoreCount(v) === B4_ACT1_CORE_LEADS.length;
  }

  var B4_ACT2_CORE_LEADS = ["b4ExtraPlaceDone", "b4AuditDone", "b4WardenRollsDone"];

  function getB4Act2CoreCount(v) {
    var fl = (v && v.flags) || {};
    var n = 0;
    for (var i = 0; i < B4_ACT2_CORE_LEADS.length; i++) if (fl[B4_ACT2_CORE_LEADS[i]]) n++;
    return n;
  }

  // The audit needs the kept Merrow Lark manifest, or the Signal-Loft's lamp-logs.
  function isB4AuditOpen(v) {
    var fl = (v && v.flags) || {};
    return fl.b4A1Pillar2 === "keep_manifest" || Boolean(fl.b4ExtraPlaceDone);
  }

  function isB4Act2FlashpointReady(v) {
    var fl = (v && v.flags) || {};
    return getB4Act2CoreCount(v) === B4_ACT2_CORE_LEADS.length && Boolean(fl.b4A2Pillar1);
  }

  // Act I Bottleneck: the Chainhead starts to list (unless the Skylight was cracked).
  function applyB4Act1Bottleneck(v) {
    var cs = v.chainStatus || (v.chainStatus = {});
    if (!(v.flags && v.flags.b4A1Pillar2 === "crack_skylight") && cs.chainhead !== "becalmed") {
      cs.chainhead = "listing";
    }
    return v;
  }

  // Act II opening: the salvage fleet arrives; the Exchange and Gantries start to list.
  function applyB4Act2Opening(v) {
    v.act = 2;
    var cs = v.chainStatus || (v.chainStatus = {});
    if (cs["ballast-exchange"] !== "becalmed") cs["ballast-exchange"] = "listing";
    if (cs["chain-wright-gantries"] !== "becalmed") cs["chain-wright-gantries"] = "listing";
    return v;
  }

  // A lost Deck Duel: the Admiralty turns Hostile and Quell's seizures drop the Exchange to Becalmed.
  function applyB4DeckDuelLoss(v) {
    if (v.flags) v.flags.deckDuelOutcome = "lost";
    if (!v.factions) v.factions = {};
    v.factions.admiralty = -2;
    var cs = v.chainStatus || (v.chainStatus = {});
    cs["ballast-exchange"] = "becalmed";
    return v;
  }

  // ---- Book 4 Act III: Seal, Never a Name ----
  var CHAIN_TIERS = ["singing", "listing", "becalmed"];

  // One tier down (Singing → Listing → Becalmed), never below Becalmed.
  function dropChainTier(v, districtId) {
    var cs = v.chainStatus || (v.chainStatus = {});
    var d = DISTRICTS[districtId];
    var cur = cs[districtId] || (d && d.defaultChain) || "singing";
    var i = CHAIN_TIERS.indexOf(cur);
    cs[districtId] = CHAIN_TIERS[Math.min(CHAIN_TIERS.length - 1, (i < 0 ? 0 : i) + 1)];
    return cs[districtId];
  }

  var B4_TOPSIDE = ["chainhead", "gannet-reach", "admiralty-yards", "ballast-exchange", "chain-wright-gantries"];

  // Act III Bottleneck: every topside district drops a tier, Gannet Reach is Becalmed, the Undercloud closes.
  function applyB4Act3Bottleneck(v) {
    for (var i = 0; i < B4_TOPSIDE.length; i++) dropChainTier(v, B4_TOPSIDE[i]);
    v.chainStatus["gannet-reach"] = "becalmed";
    if (v.flags) v.flags.b4UndercloudClosed = true;
    return v;
  }

  // Pillar Choice 2: does Act II's groundwork make this option clean?
  function isB4Pillar2Clean(v, pick) {
    var f = (v && v.flags) || {};
    var adm = (v && v.factions && v.factions.admiralty) || 0;
    if (pick === "signal_rowe") return f.b4A2Pillar1 === "tell_rowe" || adm >= 1;
    if (pick === "lantern_heirs") return f.b4A2Pillar2 === "warn_lantern";
    return false;
  }

  // Unfinished side quests still open topside in Act III (named in the descent warning).
  function b4UnfinishedSideQuests(v) {
    var out = [];
    for (var i = 0; i < STORYLETS.length; i++) {
      var s = STORYLETS[i];
      if (s.act === 3 && s.tag === "Side Quest" && s.id.indexOf("b4a3_") === 0 && s.isAvailable(v)) out.push(s.choiceText);
    }
    return out;
  }

  // Act III opening: the squad reaches Lv 22 and the Chainhead's third stage begins.
  function applyB4Act3Opening(v) {
    v.act = 3;
    if (v.flags) v.flags.b4A3Opened = true;
    return v;
  }

  // ---- Book 4 Act IV: The Warden's Sounding ----
  function applyB4Act4Opening(v) {
    v.act = 4;
    if (v.flags) v.flags.b4A4Opened = true;
    return v;
  }

  var BOOK4_ENDINGS = {
    renew: { title: "The Honest Anchorage", mark: "Chain-Renewer" },
    "break": { title: "The Settling", mark: "Sky-Settler" },
    seat: { title: "The Warden's Watch", mark: "Anchor-Keeper" },
    merge: { title: "The Shared Lift", mark: "Lift-Sharer" }
  };

  function book4MarkName(ending) {
    return (BOOK4_ENDINGS[ending] || BOOK4_ENDINGS.renew).mark;
  }

  function book4EndingTitle(ending) {
    return (BOOK4_ENDINGS[ending] || BOOK4_ENDINGS.renew).title;
  }

  // ---- Book 5: The Final Audit ----
  var CALLING_STAT_PRESETS_BOOK5 = {
    "ex-warden": { grit: 14, insight: 11, guile: 11, resolve: 12 },
    "archivist": { grit: 11, insight: 14, guile: 11, resolve: 12 },
    "fixer": { grit: 11, insight: 11, guile: 14, resolve: 12 }
  };
  var PELL_TIER_SCORES = { wary: 0, trusting: 1, sworn: 2 };
  var BOOK5_ENDINGS = {
    renew: { title: "The Honest Ledger", mark: "Ledger-Keeper" },
    "break": { title: "The Unbound Worlds", mark: "Ledger-Breaker" },
    seat: { title: "The Last Custodian", mark: "The Last Custodian" },
    merge: { title: "The Shared Margin", mark: "Margin-Sharer" }
  };
  var BOOK_ENDING_KEYS = ["renew", "break", "seat", "merge"];

  function book5EndingTitle(ending) {
    return (BOOK5_ENDINGS[ending] || BOOK5_ENDINGS.renew).title;
  }
  function book5MarkName(ending) {
    return (BOOK5_ENDINGS[ending] || BOOK5_ENDINGS.renew).mark;
  }

  // Pre-fills the four-book ledger from this device's completion records (Book III has none).
  function prefillBook5Ledger(v, storage) {
    var a = readAshmereCompletion(storage);
    var b2 = readBook2Completion(storage);
    var b4 = readBook4Completion(storage);
    v.ending = a.ending;
    v.ledgerNessa = a.nessa;
    v.ledgerBook2Ending = b2.ending;
    v.ledgerWren = b2.wren;
    v.ledgerBook3Ending = "renew";
    v.ledgerSeren = "trusting";
    v.ledgerBook4Ending = b4.ending;
    v.ledgerPell = b4.pell;
    v.ledgerPellStance = b4.pell === "sworn" ? "sky" : "ground";
    v.ledgerBailiff = b4.commodore === "exposed" ? "expose" : "spare";
    return { book1: a.found, book2: b2.found, book4: b4.found };
  }

  function applyBook5Start(v) {
    v.book = "book5";
    if (!CALLINGS[v.calling]) v.calling = "archivist";
    v.stats = Object.assign({}, CALLING_STAT_PRESETS_BOOK5[v.calling]);
    v.cinderSalt = 0;
    v.giltGrain = 0;
    v.hearthAmber = 0;
    v.skylight = 0;
    v.trueInk = 1;
    v.stillness = 0;
    v.act = 1;
    v.location = "b5-lantern-square";
    v.visited = {};
    v.items = ["open-account-fragment-1", "open-account-fragment-2", "open-account-fragment-3", "open-account-fragment-4"];
    v.factions = {
      guild: 0, siltBreakers: 0, congregation: 0,
      council: 0, brethren: 0, chapter: 0,
      thornwinter: 0, sunHost: 0, nameKeepers: 0,
      admiralty: 0, skyGuilds: 0, chainWrights: 0,
      remnant: 0, bureau: 0, unwritten: 0
    };
    v.ledgerStatus = {};
    for (var d = 0; d < DISTRICT_ORDER_BOOK5.length; d++) {
      var did = DISTRICT_ORDER_BOOK5[d];
      if (DISTRICTS[did].noField) continue;
      v.ledgerStatus[did] = DISTRICTS[did].defaultLedger || "named";
    }
    if (BOOK_ENDING_KEYS.indexOf(v.ending) === -1) v.ending = "renew";
    if (!Object.prototype.hasOwnProperty.call(NESSA_TIER_SCORES_BOOK2, v.ledgerNessa)) v.ledgerNessa = "warm";
    if (BOOK_ENDING_KEYS.indexOf(v.ledgerBook2Ending) === -1) v.ledgerBook2Ending = "renew";
    if (!Object.prototype.hasOwnProperty.call(WREN_TIER_SCORES_BOOK3, v.ledgerWren)) v.ledgerWren = "trusting";
    if (BOOK_ENDING_KEYS.indexOf(v.ledgerBook3Ending) === -1) v.ledgerBook3Ending = "renew";
    if (!Object.prototype.hasOwnProperty.call(SEREN_TIER_SCORES_BOOK4, v.ledgerSeren)) v.ledgerSeren = "trusting";
    if (BOOK_ENDING_KEYS.indexOf(v.ledgerBook4Ending) === -1) v.ledgerBook4Ending = "renew";
    if (!Object.prototype.hasOwnProperty.call(PELL_TIER_SCORES, v.ledgerPell)) v.ledgerPell = "trusting";
    if (v.ledgerPellStance !== "ground") v.ledgerPellStance = "sky";
    if (v.ledgerBailiff !== "expose") v.ledgerBailiff = "spare";
    v.reconciliationMark = true;
    v.fragment1 = true;
    if (v.flags) {
      v.flags.book2Ending = v.ledgerBook2Ending;
      v.flags.book3Ending = v.ledgerBook3Ending;
      v.flags.book4Ending = v.ledgerBook4Ending;
    }
    var people = [
      ["nessa-kestrel", NESSA_TIER_SCORES_BOOK2[v.ledgerNessa], "Home again — and the Tallow & Tin's stove is cold."],
      ["wren-ashby", WREN_TIER_SCORES_BOOK3[v.ledgerWren], "Waiting in the Margin. Doesn't trust a tally she didn't count herself."],
      ["seren-frostbell", SEREN_TIER_SCORES_BOOK4[v.ledgerSeren], "Waiting in the Margin. Hates the Chalk-Still more than any frost."],
      ["pell-halyard", PELL_TIER_SCORES[v.ledgerPell], "Waiting in the Margin, a long way from any sky."],
      ["tamsin-rook", 1, "Still keeping the Lantern Ward lit."],
      ["garrick-fenner", 0, "Still swinging first and counting later."]
    ];
    for (var i = 0; i < people.length; i++) {
      var rec = v.npcs && v.npcs[people[i][0]];
      if (!rec) continue;
      rec.trust = people[i][1];
      rec.met = true;
      rec.note = people[i][2];
    }
    return v;
  }

  function ledgerStatusLabel(status) {
    return { named: "Named", weighed: "Weighed", blanked: "Blanked", sealed: "Sealed" }[status] || "Named";
  }
  function ledgerStatusMood(status) {
    if (status === "blanked" || status === "sealed") return "dark";
    if (status === "weighed") return "dim";
    return "lit";
  }
  function setLedgerStatus(v, did, status) {
    if (!v.ledgerStatus) v.ledgerStatus = {};
    v.ledgerStatus[did] = status;
    return status;
  }
  function adjustTrueInk(v, delta) {
    v.trueInk = clamp((v.trueInk || 0) + delta, 0, 9);
    return v.trueInk;
  }
  function isB5Blanked(v, did) {
    return !!(v && v.ledgerStatus && v.ledgerStatus[did] === "blanked");
  }
  // Fights in a Blanked district with no True-Ink in hand start in Chalk-Still.
  function b5FightWeather(v, did, fallback) {
    if (isB5Blanked(v, did) && !((v.trueInk || 0) > 0)) return "chalk_still";
    return fallback || "lamp_clear";
  }
  function nessaTrustTierB5(v) {
    var t = (v && v.npcs && v.npcs["nessa-kestrel"] && v.npcs["nessa-kestrel"].trust) || 0;
    if (t >= 1) return "Warm";
    if (t === 0) return "Guarded";
    return "Strained";
  }
  // Every one of the four Witness tiers as a lower-case key, for the farewells.
  function b5WitnessTiers(v) {
    return {
      nessa: nessaTrustTierB5(v).toLowerCase(),
      wren: wrenTrustTier(v).toLowerCase(),
      seren: serenTrustTier(v).toLowerCase(),
      pell: pellTrustTier(v).toLowerCase()
    };
  }
  function b5Act1LeadsDone(v) {
    var f = (v && v.flags) || {};
    return !!(f.b5PierheadDone && f.b5LintelsDone);
  }

  var BOOK5_COMPLETION_KEY = "ashmere.book5.completion";
  function recordBook5Completion(v, storage) {
    var store = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!store || !v || !v.flags || !v.flags.book5Ending) return false;
    try {
      store.setItem(BOOK5_COMPLETION_KEY, JSON.stringify({ ending: v.flags.book5Ending }));
      return true;
    } catch (e) {
      return false;
    }
  }

  // Rowe stands at Convergence unless the Admiralty is still Hostile on arrival (then Stell).
  function b4AdmiraltyVoice(v) {
    var adm = (v && v.factions && v.factions.admiralty) || 0;
    return adm <= -2 ? "brannoc-stell" : "hesketh-rowe";
  }

  var BOOK4_COMPLETION_KEY = "ashmere.book4.completion";

  // Saved in this browser for Book 5: ending, Pell's tier, Spare / Expose.
  function recordBook4Completion(v, storage) {
    var store = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!store || !v || !v.flags || !v.flags.book4Ending) return false;
    try {
      store.setItem(BOOK4_COMPLETION_KEY, JSON.stringify({
        ending: v.flags.book4Ending,
        pell: pellTrustTier(v).toLowerCase(),
        commodore: v.flags.commodoreFate || "spared"
      }));
      return true;
    } catch (e) {
      return false;
    }
  }

  function readBook4Completion(storage) {
    var store = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    var fallback = { found: false, ending: "renew", pell: "trusting", commodore: "spared" };
    if (!store) return fallback;
    try {
      var rec = JSON.parse(store.getItem(BOOK4_COMPLETION_KEY) || "null");
      if (!rec || !BOOK4_ENDINGS[rec.ending]) return fallback;
      return { found: true, ending: rec.ending, pell: rec.pell === "sworn" ? "sworn" : "trusting", commodore: rec.commodore === "exposed" ? "exposed" : "spared" };
    } catch (e) {
      return fallback;
    }
  }

  // Book 3 Act III opening: eve of the Solstice Conclave.
  // Concourse, Alderwick, and Season-Gates drop to Glazed/Hushed; Crystal Palace finally glazes.
  // A lost Act II Trial drops Thaw-Border Camp to Hushed and pushes Alderwick one tier lower.
  function applyB3Act3Opening(v) {
    var hs = v.hushStatus || (v.hushStatus = {});
    hs["crystal-palace"] = "glazed";
    if (hs["solstice-concourse"] !== "hushed") hs["solstice-concourse"] = "glazed";
    if (hs["alderwick"] !== "hushed") hs["alderwick"] = "glazed";
    if (hs["season-gates"] !== "hushed") hs["season-gates"] = "hushed";
    hs["unnamed-hamlet"] = "hushed";
    if (v.flags && v.flags.book3TrialOutcome === "lost") {
      hs["thaw-border-camp"] = "hushed";
      hs["alderwick"] = "hushed";
    }
    return v;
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
    // ---- Book 5 (all carry book: "book5" and only show in Book 5) ----
    { id: "b5a1_pierhead", book: "book5", act: 1, district: "b5-docks", passage: "B5A1_Pierhead_Start",
      choiceText: "Inspect the Surety-Posts with Tamsin", tag: "Core Lead",
      rumor: "Tamsin Rook is counting the Surety-Posts on the pier.",
      isAvailable: function (v) { return !(v.flags || {}).b5PierheadDone; } },
    { id: "b5a1_lintels", book: "book5", act: 1, district: "b5-old-quarter", passage: "B5A1_Lintels_Start",
      choiceText: "Follow the fading street-names", tag: "Core Lead",
      rumor: "Names are going blank on the Lantern Ward's lintels.",
      isAvailable: function (v) { return !(v.flags || {}).b5LintelsDone; } },
    { id: "b5a1_manifest", book: "book5", act: 1, district: "b5-docks", passage: "B5_Manifest_Start",
      choiceText: "Cross-check the unclaimed manifests", tag: "Side Quest",
      rumor: "Three harbour manifests are waiting to be stamped blank.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5PierheadDone && !f.b5ManifestDone; } },
    { id: "b5a1_rubbings", book: "book5", act: 1, district: "b5-old-quarter", passage: "B5_Rubbings_Start",
      choiceText: "Take rubbings of the fading names", tag: "Side Quest",
      rumor: "Charcoal and paper might save a few names before they go.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5LintelsDone && !f.b5RubbingsDone; } },
    { id: "b5a1_sluice_tease", book: "book5", act: 1, district: "b5-sluice", passage: "B5A1_SluiceTease",
      choiceText: "Look at the Surety-Seal on the Sluice", tag: "Rumour",
      rumor: "A grey-lead seal across the Master Seal Vault's gate.",
      isAvailable: function (v) { return !(v.flags || {}).b5SluiceTeased; } },
    { id: "b5a1_postraid", book: "book5", act: 1, district: "b5-old-quarter", passage: "B5A1_PostRaid_Start",
      choiceText: "Stop Garrick before he hits a Surety-Post", tag: "Flashpoint", isBottleneck: true,
      rumor: "Garrick Fenner is going for a Surety-Post tonight.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5PierheadDone && f.b5LintelsDone && !f.b5PostRaidDone; } },
    { id: "b5a1_engine", book: "book5", act: 1, district: "b5-docks", passage: "B5A1_Engine_Start",
      choiceText: "Climb to the Weigh-Engine", tag: "Boss", isBottleneck: true,
      rumor: "The Harbour Weigh-Engine is drinking the Docks' names.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5PostRaidDone && !f.b5EngineDone; } },
    { id: "b5a2_loophole", book: "book5", act: 2, district: "b5-lantern-square", passage: "B5A2_Loophole",
      choiceText: "Hear Veren Quill out", tag: "Core Lead",
      rumor: "Veren Quill wants a quiet word about the law.",
      isAvailable: function (v) { return !(v.flags || {}).b5LoopholeDone; } },
    { id: "b5a2_bailiff", book: "book5", act: 2, district: "b5-sluice", passage: "B5A2_Bailiff",
      choiceText: "Someone is waiting at the Sluice", tag: "Core Lead",
      rumor: "Someone in a grey coat at the Sluice rim.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5LoopholeDone && !f.b5BailiffMet; } },
    { id: "b5a2_tally", book: "book5", act: 2, district: "b5-sluice", passage: "B5A2_Tally_Start",
      choiceText: "Go down into the Master Seal Vault", tag: "Core Lead",
      rumor: "Something of Greaves's is still down in the Master Seal Vault.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5BailiffMet && !f.b5TallyFound; } },
    { id: "b5a2_harbourbook", book: "book5", act: 2, district: "b5-docks", passage: "B5_HarbourBook_Start",
      choiceText: "Help the harbour-master hide her book", tag: "Side Quest",
      rumor: "The harbour-master's book has every boat's name in it.",
      isAvailable: function (v) { return !(v.flags || {}).b5HarbourBookDone; } },
    { id: "b5a2_rollcall", book: "book5", act: 2, district: "b5-lantern-square", passage: "B5A2_RollCall_Start",
      choiceText: "Stand at the Roll-Call", tag: "Flashpoint", isBottleneck: true,
      rumor: "The Assessors are sweeping Lantern Square for the master register.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5TallyFound && !f.b5RollCallDone; } },
    { id: "b5a2_slate", book: "book5", act: 2, district: "b5-sluice", passage: "B5A2_Slate_Start",
      choiceText: "Face Darrow Slate at the breach", tag: "Boss", isBottleneck: true,
      rumor: "Darrow Slate is holding the breach open with his own stamp.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5RollCallDone && !f.b5SlateDone; } },
    { id: "b5a2_breach", book: "book5", act: 2, district: "b5-sluice", passage: "B5A2_Breach", isBottleneck: true,
      choiceText: "Go to the breach", tag: "Bottleneck",
      rumor: "Tamsin is waiting at the Sluice rim with a lantern.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5SlateDone && !f.b5BreachCrossed; } },
    { id: "b5a3_galleries", book: "book5", act: 3, district: "chalk-galleries", passage: "B5A3_Galleries_Start",
      choiceText: "Walk the banked worlds", tag: "Core Lead",
      rumor: "Whole Foreclosed worlds, held in grey chalk.",
      isAvailable: function (v) { return !(v.flags || {}).b5GalleriesDone; } },
    { id: "b5a3_vaults", book: "book5", act: 3, district: "surety-vaults", passage: "B5A3_Vaults_Start",
      choiceText: "Search the seal-lines for her name", tag: "Core Lead",
      rumor: "Sera Lind's name is banked here somewhere.",
      isAvailable: function (v) { return !(v.flags || {}).b5VaultsDone; } },
    { id: "b5a3_margin", book: "book5", act: 3, district: "unwritten-margin", passage: "B5A3_Margin_Start",
      choiceText: "Find the Unwritten", tag: "Core Lead",
      rumor: "The Unwritten are holding the Tallyman's trial at the edge of the page.",
      isAvailable: function (v) { return !(v.flags || {}).b5MarginDone; } },
    { id: "b5a3_torch", book: "book5", act: 3, district: "chalk-galleries", passage: "B5A3_Torch_Start",
      choiceText: "Stop the Blot's torch", tag: "Flashpoint", isBottleneck: true,
      rumor: "The Blot has lit a torch in the Chalk-Galleries.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5GalleriesDone && f.b5VaultsDone && f.b5MarginDone && !f.b5TorchDone; } },
    { id: "b5a3_censor", book: "book5", act: 3, district: "unwritten-margin", passage: "B5A3_Censor_Start",
      choiceText: "Guard the Tallyman's proof", tag: "Boss", isBottleneck: true,
      rumor: "The Vault-Censor is coming to erase the First Compact proof.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5TorchDone && !f.b5CensorDone; } },
    { id: "b5a3_allhands", book: "book5", act: 3, district: "margin-camp", passage: "B5A3_AllHands", isBottleneck: true,
      choiceText: "Gather everyone for the Seat", tag: "Bottleneck",
      rumor: "The doors of the Seat stand shut at the top of the stair.",
      isAvailable: function (v) { var f = v.flags || {}; return f.b5CensorDone && !f.b5Route; } },
    // ---- Book 4 Acts I–II: The Tethered Isles ----
    {
      id: "b4a1_sound_chain",
      act: 1,
      district: "gannet-reach",
      passage: "B4A1_SoundChain_Start",
      choiceText: "Sound the screaming chain with Pell",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Pell wants a Warden's ear on the chain at Gannet Reach.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4LeadChainDone;
      }
    },
    {
      id: "b4a1_brass_gull",
      act: 1,
      district: "ballast-exchange",
      passage: "B4A1_BrassGull_Start",
      choiceText: "Look into the brass gull in the Exchange's lost-cargo cage",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "A guild clerk has caged a salvaged brass gull that keeps drumming at the bars.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.brassGullOutcome;
      }
    },
    {
      id: "b4a1_tension_log",
      act: 1,
      district: "chain-wright-gantries",
      passage: "B4A1_TensionLog_Start",
      choiceText: "Ask Elder Linn to show you the tension-log",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Elder Linn keeps a ledger of the master chain's load. She has been waiting for a Warden to read it.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4LeadTensionLogDone;
      }
    },
    {
      id: "b4a1_flashpoint",
      act: 1,
      district: "gannet-reach",
      passage: "B4A1_Flashpoint_Start",
      choiceText: "Go back to Gannet Reach: the drag-tide is rising",
      tag: "Flashpoint",
      isBottleneck: true,
      rumor: "The drag-tide is rising under Gannet Reach. It's time.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && isB4Act1FlashpointReady(v) && !f.b4A1FlashpointFired;
      }
    },
    {
      id: "b4a1_dockside",
      act: 1,
      district: "chainhead",
      passage: "B4A1_Dockside_Start",
      choiceText: "Face the sky-captain's crew waiting on the pier",
      tag: "Encounter",
      isBottleneck: true,
      rumor: "A sky-captain's crew is waiting on the pier, and they've been drinking to the Warden's health.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && f.b4A1FlashpointFired && !f.b4DocksideDone;
      }
    },
    {
      id: "b4a1_board_merrow",
      act: 1,
      district: "chainhead",
      passage: "B4A1_Merrow_Board",
      choiceText: "Board the Merrow Lark",
      tag: "Boss",
      isBottleneck: true,
      rumor: "The Merrow Lark rides low and silent at the end of the pier, half in the Becalm.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && f.b4DocksideDone && !f.b4MerrowLarkDefeated;
      }
    },
    {
      id: "b4a1_last_one_off",
      act: 1,
      district: "gannet-reach",
      passage: "B4_LastOneOff_Start",
      choiceText: "Talk to the widow tied to her porch rail",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "An old widow on Gannet Reach has tied herself to her porch rail and won't leave her sliding house.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4LastOneOffDone;
      }
    },
    {
      id: "b4a1_short_weight",
      act: 1,
      district: "ballast-exchange",
      passage: "B4_ShortWeight_Start",
      choiceText: "Witness Fairweather's ration count",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "Guild-Mistress Fairweather wants a Warden to witness an honest ration count.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4ShortWeightDone;
      }
    },
    {
      id: "b4a2_yards_summons",
      act: 2,
      district: "admiralty-yards",
      passage: "B4A2_Yards_Summons",
      choiceText: "Answer the Admiralty's summons",
      tag: "Summons",
      isBottleneck: true,
      rumor: "Admiral Rowe has finally sent for the Warden.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4YardsSummonsDone;
      }
    },
    {
      id: "b4a2_extra_place",
      act: 2,
      district: "gannet-reach",
      passage: "B4A2_ExtraPlace_Start",
      choiceText: "Climb to the Halyards' old perch with Pell",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Pell has gone up to the Halyards' old perch and set an extra place.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4ExtraPlaceDone;
      }
    },
    {
      id: "b4a2_audit",
      act: 2,
      district: "ballast-exchange",
      passage: "B4A2_Audit_Start",
      choiceText: "Audit the Ballast Exchange's ledgers",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "With the right evidence, the Exchange's ledgers could be made to tell the truth.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && isB4AuditOpen(v) && !f.b4AuditDone;
      }
    },
    {
      id: "b4a2_warden_rolls",
      act: 2,
      district: "chainhead",
      passage: "B4A2_WardenRolls_Start",
      choiceText: "Read the Warden-rolls at the Lodge",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "The Warden-rolls are kept in the Lodge strongroom. Nobody has read them in a long time.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4WardenRollsDone;
      }
    },
    {
      id: "b4a2_rhyme",
      act: 2,
      district: "chainhead",
      passage: "B4A2_Rhyme",
      choiceText: "Rest at the Lodge with Nessa",
      tag: "Rest",
      isBottleneck: false,
      rumor: "Nessa has the galley stove going at the Lodge, and something on her mind.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && f.b4AuditDone && !f.b4RhymeDone;
      }
    },
    {
      id: "b4a2_heirs",
      act: 2,
      district: "signal-loft",
      passage: "B4A2_Heirs_Start",
      choiceText: "Light the Signal-Loft lamp and wait for an answer",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "The lamp-logs say someone below has been signalling up for generations. Tonight, signal back.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && f.signalLoftOpen && f.b4AuditDone && !f.b4A2Pillar1;
      }
    },
    {
      id: "b4a2_flashpoint",
      act: 2,
      district: "chain-wright-gantries",
      passage: "B4A2_Flashpoint_Start",
      choiceText: "Stop Rake's cutters at the drag-lines",
      tag: "Flashpoint",
      isBottleneck: true,
      rumor: "Bosun Rake and his hardliners are going for the drag-lines with chain-axes.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && isB4Act2FlashpointReady(v) && !f.b4A2FlashpointFired;
      }
    },
    {
      id: "b4a2_board_reckoning",
      act: 2,
      district: "salvage-fleet",
      passage: "B4A2_Board_Confirm",
      choiceText: "Board the Long Reckoning",
      tag: "Boss",
      isBottleneck: true,
      rumor: "The Commodore has invited the Warden aboard the Long Reckoning.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && f.b4A2Pillar2 && !f.deckDuelOutcome;
      }
    },
    {
      id: "b4a2_commodore1",
      act: 2,
      district: "chainhead",
      passage: "B4A2_Commodore_Chat1",
      choiceText: "The Commodore is at the rail",
      tag: "Optional",
      isBottleneck: false,
      rumor: "Commodore Crane is at the rail, watching the cloud-sea.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4CommodoreChat1;
      }
    },
    {
      id: "b4a2_commodore2",
      act: 2,
      district: "chainhead",
      passage: "B4A2_Commodore_Chat2",
      choiceText: "The Commodore is at the rail",
      tag: "Optional",
      isBottleneck: false,
      rumor: "Commodore Crane is at the rail again. She has heard about the audit.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && f.b4AuditDone && !f.b4CommodoreChat2;
      }
    },
    {
      id: "b4a2_commodore3",
      act: 2,
      district: "chainhead",
      passage: "B4A2_Commodore_Chat3",
      choiceText: "The Commodore is at the rail",
      tag: "Optional",
      isBottleneck: false,
      rumor: "Commodore Crane is at the rail. She has stopped pretending to watch the clouds.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && f.b4A2Pillar2 && !f.b4CommodoreChat3;
      }
    },
    {
      id: "b4a2_pressed_hands",
      act: 2,
      district: "admiralty-yards",
      passage: "B4_PressedHands_Start",
      choiceText: "Ask about the boy on Stell's press-roll",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "Captain-Commandant Stell is pressing Gannet Reach refugees into the navy, a boy among them.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && f.b4YardsSummonsDone && !f.b4PressedHandsDone;
      }
    },
    {
      id: "b4a2_fathers_shift",
      act: 2,
      district: "chain-wright-gantries",
      passage: "B4_FathersShift_Start",
      choiceText: "Find the apprentice frozen on the chain",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "An apprentice wright has frozen on his first solo climb, on the worst stretch of chain.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4FathersShiftDone;
      }
    },
    {
      id: "b4a2_signed_log",
      act: 2,
      district: "chain-wright-gantries",
      passage: "B4_SignedLog_Start",
      choiceText: "Sign the re-tension crews' work into the log",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "The crews who re-tensioned the chain by hand want a Warden's name in the tension-log.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && f.b4A1Pillar1 === "retension" && !f.b4SignedLogDone;
      }
    },
    {
      id: "b4a2_last_one_off",
      act: 2,
      district: "gannet-reach",
      passage: "B4_LastOneOff_Start",
      choiceText: "Talk to the widow tied to her porch rail",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "The old widow on Gannet Reach is still tied to her porch rail.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4LastOneOffDone;
      }
    },
    {
      id: "b4a2_short_weight",
      act: 2,
      district: "ballast-exchange",
      passage: "B4_ShortWeight_Start",
      choiceText: "Witness Fairweather's ration count",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "Guild-Mistress Fairweather still wants a Warden to witness an honest ration count.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4ShortWeightDone;
      }
    },
    {
      id: "b4a3_go_down",
      act: 3,
      district: "undercloud",
      passage: "B4A3_Descent_Warning",
      choiceText: "Go down into the Undercloud",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "The lantern below is still burning. The way down the master chain is open.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.descentWarned;
      }
    },
    {
      id: "b4a3_pressed_hands",
      act: 3,
      district: "admiralty-yards",
      passage: "B4_PressedHands_Start",
      choiceText: "Ask about the boy on Stell's press-roll",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "Captain-Commandant Stell is pressing Gannet Reach refugees into the navy, a boy among them.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.descentWarned && f.deckDuelOutcome !== "lost" && f.b4YardsSummonsDone && !f.b4PressedHandsDone;
      }
    },
    {
      id: "b4a3_fathers_shift",
      act: 3,
      district: "chain-wright-gantries",
      passage: "B4_FathersShift_Start",
      choiceText: "Find the apprentice frozen on the chain",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "An apprentice wright has frozen on his first solo climb, on the worst stretch of chain.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.descentWarned && !f.b4FathersShiftDone;
      }
    },
    {
      id: "b4a3_signed_log",
      act: 3,
      district: "chain-wright-gantries",
      passage: "B4_SignedLog_Start",
      choiceText: "Sign the re-tension crews' work into the log",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "The crews who re-tensioned the chain by hand want a Warden's name in the tension-log.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.descentWarned && f.b4A1Pillar1 === "retension" && !f.b4SignedLogDone;
      }
    },
    {
      id: "b4a3_last_one_off",
      act: 3,
      district: "gannet-reach",
      passage: "B4_LastOneOff_Start",
      choiceText: "Talk to the widow tied to her porch rail",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "The old widow on Gannet Reach is still tied to her porch rail.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.descentWarned && !f.b4LastOneOffDone;
      }
    },
    {
      id: "b4a3_short_weight",
      act: 3,
      district: "ballast-exchange",
      passage: "B4_ShortWeight_Start",
      choiceText: "Witness Fairweather's ration count",
      tag: "Side Quest",
      isBottleneck: false,
      rumor: "Guild-Mistress Fairweather still wants a Warden to witness an honest ration count.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.descentWarned && !f.b4ShortWeightDone;
      }
    },
    {
      id: "b4a4_dive",
      act: 4,
      district: "gannet-reach",
      passage: "B4A4_Dive_Warning",
      choiceText: "Dive from Gannet Reach",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Off the edge of Gannet Reach, the back way down into Caldra.",
      isAvailable: function (v) {
        var f = v.flags || {};
        return v.book === "book4" && !f.b4DiveCommitted;
      }
    },
    // ---- Book 3 Act I: Nine Winters Late ----
    {
      id: "b3a1_masque",
      act: 1,
      district: "crystal-palace",
      passage: "B3A1_Masque_Start",
      choiceText: "Attend the Masque of Arrival in the inner court",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Queen Orlaith and the waiting envoys expect the Mortal Herald in the inner court.",
      isAvailable: function (v) {
        return v.book === "book3" && !(v.flags && v.flags.book3MasqueDone);
      }
    },
    {
      id: "b3a1_songbird",
      act: 1,
      district: "crystal-palace",
      passage: "B3A1_Songbird_Start",
      choiceText: "Inspect the glazed courtier's parlour for the chiming bird",
      tag: "Side Quest",
      rumor: "A tiny clockwork songbird is whistling a mortal lullaby inside Lady Vespera's parlour.",
      isAvailable: function (v) {
        return v.book === "book3" && Boolean(v.flags && v.flags.book3MasqueDone) && !(v.flags && v.flags.songbirdOutcome);
      }
    },
    {
      id: "b3a1_alderwick_rolls",
      act: 1,
      district: "alderwick",
      passage: "B3A1_Alderwick_Start",
      choiceText: "Examine Keeper Hester Fen's oak-bound name rolls",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Keeper Hester Fen says three pages of Alderwick's rolls went blank overnight.",
      isAvailable: function (v) {
        return v.book === "book3" && Boolean(v.flags && v.flags.book3MasqueDone) && !(v.flags && v.flags.alderwickClueDone);
      }
    },
    {
      id: "b3a1_hamlet_echoes",
      act: 1,
      district: "unnamed-hamlet",
      passage: "B3A1_Hamlet_Edge",
      choiceText: "Walk the frost-line where the Rime-Hush pools deepest",
      tag: "Side Quest",
      rumor: "Hollow-eyed shapes are circling an unremembered signpost at the edge of the Rime-Hush.",
      isAvailable: function (v) {
        return v.book === "book3" && Boolean(v.flags && v.flags.book3MasqueDone) && !done(v, "b3a1_hamlet_echoes");
      }
    },
    {
      id: "b3a1_flashpoint",
      act: 1,
      district: "solstice-concourse",
      passage: "B3A1_Flashpoint_Start",
      choiceText: "Step between Morvath's guards and the Frost-Strangers at the palace gates",
      tag: "Flashpoint",
      isBottleneck: true,
      rumor: "Nameless Frost-Strangers have drifted up to the palace gates, and Morvath's guards are moving in.",
      isAvailable: function (v) {
        return v.book === "book3" && isB3Act1FlashpointReady(v) && !(v.flags && v.flags.book3FlashpointFired);
      }
    },
    {
      id: "b3a1_weir_sentinel",
      act: 1,
      district: "season-gates",
      passage: "B3A1_Weir_Start",
      choiceText: "Inspect the cracked Amber-Weir at the Season-Gates",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "An amber-veined weir has cracked under Glass-Sleet, and something crystal is guarding the leak.",
      isAvailable: function (v) {
        return v.book === "book3" && Boolean(v.flags && v.flags.book3FlashpointFired) && !(v.flags && v.flags.book3WeirChoice);
      }
    },
    {
      id: "b3a1_ultimatum",
      act: 1,
      district: "thaw-border-camp",
      passage: "B3A1_Ultimatum_Start",
      choiceText: "Meet Sun-Marshal Auren and Lady Verene at the Hospitality line",
      tag: "Act I Bottleneck",
      isBottleneck: true,
      rumor: "Summer's vanguard has marched to the Hospitality line with a formal Writ of Conclave.",
      isAvailable: function (v) {
        return v.book === "book3" && Boolean(v.flags && v.flags.book3WeirChoice) && !(v.flags && v.flags.book3Act1Complete);
      }
    },

    // ---- Book 3 Act II: The Bell-Ledger ----
    {
      id: "b3a2_quiet_bell",
      act: 2,
      district: "solstice-concourse",
      passage: "B3A2_QuietBell_Start",
      choiceText: "Follow Seren beneath the causeway arches (The Quiet Bell)",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Seren of the Frost-Bell waits by the lower pier with their mask unclasped, asking to speak out of earshot.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 2 && !(v.flags && v.flags.quietBellDone);
      }
    },
    {
      id: "b3a2_thornfox",
      act: 2,
      district: "thaw-border-camp",
      passage: "B3A2_Thornfox_Start",
      choiceText: "Investigate Summer scouts cornering a winter-briar fox along the boundary",
      tag: "Side Quest",
      rumor: "Sun-Host border-scouts have trapped a thorn-backed winter fox near the Season-Gate culverts.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 2 && !(v.flags && v.flags.thornfoxOutcome);
      }
    },
    {
      id: "b3a2_unnaming_audit",
      act: 2,
      district: "bell-vault",
      passage: "B3A2_Audit_Start",
      choiceText: "Cross-reference Seren's Bell-Ledger against the Solstice Roll",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Seren's tagged bells and the Solstice Roll belong to the same accounting — audit them together in the Bell-Vault.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 2 && Boolean(v.flags && v.flags.quietBellDone) && !(v.flags && v.flags.book3RollChoice);
      }
    },
    {
      id: "b3a2_joren_raid",
      act: 2,
      district: "season-gates",
      passage: "B3A2_JorenRaid_Start",
      choiceText: "Intervene as Joren Briar's smiths clash with Auren's outriders at the weir",
      tag: "Flashpoint",
      isBottleneck: true,
      rumor: "Hammer-blows and bronze horns echo from the Season-Gates — Joren Briar is raiding an Amber-Weir.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 2 && Boolean(v.flags && v.flags.book3RollChoice) && !(v.flags && v.flags.book3Act2FlashpointChoice);
      }
    },
    {
      id: "b3a2_trial_hospitality",
      act: 2,
      district: "thaw-border-camp",
      passage: "B3A2_Trial_Start",
      choiceText: "Answer Sun-Marshal Auren's summons to the Trial of Hospitality",
      tag: "Act II Bottleneck",
      isBottleneck: true,
      rumor: "Sun-Marshal Auren has planted his bronze standard on the boundary-line and called the Mortal Herald to Trial.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 2 && Boolean(v.flags && v.flags.book3Act2FlashpointChoice) && !(v.flags && v.flags.book3Act2Complete);
      }
    },

    // ---- Book 3 Act III: The Queen's Refusal ----
    {
      id: "b3a3_blank_gallery",
      act: 3,
      district: "blank-gallery",
      passage: "B3A3_BlankGallery_Start",
      choiceText: "Cross the frost-free threshold to meet Queen Orlaith inside",
      tag: "Core Lead",
      isBottleneck: true,
      rumor: "Queen Orlaith has unsealed the iron doors of The Blank Gallery and summoned the Mortal Herald alone.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 3 && !(v.flags && v.flags.book3ConfessionChoice);
      }
    },
    {
      id: "b3a3_spoken_name",
      act: 3,
      district: "bell-vault",
      passage: "B3A3_SpokenName_Start",
      choiceText: "Keep vigil with Seren as they search the bell-tags for their own name (The Spoken Name)",
      tag: "Companion",
      rumor: "Seren sits beside the lowest shelf of silver bells with an untagged chime in their lap.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 3 && Boolean(v.flags && v.flags.book3ConfessionChoice) && !(v.flags && v.flags.spokenNameDone) && (v.flags && v.flags.book3CoupLedgerChoice) !== "move_alderwick";
      }
    },
    {
      id: "b3a3_rime_hare",
      act: 3,
      district: "unnamed-hamlet",
      passage: "B3A3_RimeHare_Start",
      choiceText: "Follow the frost-chipped rime-hare darting through the deep Rime-Hush",
      tag: "Side Quest",
      rumor: "A hare of clear ice and flaking frost-chips pauses at the crossroads, shedding faint whispered syllables.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 3 && Boolean(v.flags && v.flags.book3ConfessionChoice) && !(v.flags && v.flags.rimeHareOutcome);
      }
    },
    {
      id: "b3a3_crystal_coup",
      act: 3,
      district: "crystal-palace",
      passage: "B3A3_Coup_Start",
      choiceText: "Confront Steward Morvath's Crystal Coup before his wardens purge the Bell-Vault",
      tag: "Flashpoint",
      isBottleneck: true,
      rumor: "Morvath has placed Queen Orlaith under Solstice Ward and marched glazed halberdiers toward the causeway piers.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 3 && Boolean(v.flags && v.flags.book3ConfessionChoice) && !(v.flags && v.flags.book3CoupLedgerChoice);
      }
    },
    {
      id: "b3a3_grand_carillon",
      act: 3,
      district: "season-gates",
      passage: "B3A3_Carillon_Start",
      choiceText: "Break Morvath's seal-engine — The Grand Carillon — at the Season-Gates",
      tag: "Act III Boss",
      isBottleneck: true,
      rumor: "Bell-Fog rolls off the sluices as Morvath's Grand Carillon tolls to lock the Season-Gates forever.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 3 && Boolean(v.flags && v.flags.book3CoupLedgerChoice) && !(v.flags && v.flags.grandCarillonDefeated);
      }
    },
    {
      id: "b3a3_conclave_bells",
      act: 3,
      district: "solstice-concourse",
      passage: "B3A3_ConclaveBells",
      choiceText: "Answer the Conclave Bells and slip into the Solstice Dais (Act IV)",
      tag: "Act III Bottleneck",
      isBottleneck: true,
      rumor: "The Conclave Bells are ringing across the snowline — Orlaith is walking voluntarily to the Solstice Dais.",
      isAvailable: function (v) {
        return v.book === "book3" && v.act >= 3 && Boolean(v.flags && v.flags.grandCarillonDefeated) && !(v.flags && v.flags.book3Act3Complete);
      }
    },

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
      if (s.book ? v.book !== s.book : v.book === "book5") continue;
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
    if (!v.factions) v.factions = { guild: 0, siltBreakers: 0, congregation: 0, council: 0, brethren: 0, chapter: 0, thornwinter: 0, sunHost: 0, nameKeepers: 0 };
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
    DISTRICT_ORDER_BOOK3: DISTRICT_ORDER_BOOK3,
    DISTRICT_ORDER_BOOK4: DISTRICT_ORDER_BOOK4,
    DISTRICT_ORDER_BOOK5: DISTRICT_ORDER_BOOK5,
    BOOK5_ENDINGS: BOOK5_ENDINGS,
    book5EndingTitle: book5EndingTitle,
    book5MarkName: book5MarkName,
    prefillBook5Ledger: prefillBook5Ledger,
    applyBook5Start: applyBook5Start,
    ledgerStatusLabel: ledgerStatusLabel,
    ledgerStatusMood: ledgerStatusMood,
    setLedgerStatus: setLedgerStatus,
    adjustTrueInk: adjustTrueInk,
    isB5Blanked: isB5Blanked,
    b5FightWeather: b5FightWeather,
    nessaTrustTierB5: nessaTrustTierB5,
    b5WitnessTiers: b5WitnessTiers,
    b5Act1LeadsDone: b5Act1LeadsDone,
    recordBook5Completion: recordBook5Completion,
    BOOKS: BOOKS,
    getBook: getBook,
    B2_ACT1_CORE_LEADS: B2_ACT1_CORE_LEADS,
    getB2Act1CoreCount: getB2Act1CoreCount,
    getStatCap: getStatCap,
    recordAshmereCompletion: recordAshmereCompletion,
    readAshmereCompletion: readAshmereCompletion,
    applyBook2Start: applyBook2Start,
    recordBook2Completion: recordBook2Completion,
    readBook2Completion: readBook2Completion,
    applyBook3Start: applyBook3Start,
    applyBook4Start: applyBook4Start,
    chainStatusLabel: chainStatusLabel,
    chainStatusMood: chainStatusMood,
    adjustSkylight: adjustSkylight,
    pellTrustTier: pellTrustTier,
    B4_ACT1_CORE_LEADS: B4_ACT1_CORE_LEADS,
    getB4Act1CoreCount: getB4Act1CoreCount,
    isB4Act1FlashpointReady: isB4Act1FlashpointReady,
    B4_ACT2_CORE_LEADS: B4_ACT2_CORE_LEADS,
    getB4Act2CoreCount: getB4Act2CoreCount,
    isB4AuditOpen: isB4AuditOpen,
    isB4Act2FlashpointReady: isB4Act2FlashpointReady,
    applyB4Act1Bottleneck: applyB4Act1Bottleneck,
    applyB4Act2Opening: applyB4Act2Opening,
    applyB4DeckDuelLoss: applyB4DeckDuelLoss,
    dropChainTier: dropChainTier,
    applyB4Act3Bottleneck: applyB4Act3Bottleneck,
    applyB4Act3Opening: applyB4Act3Opening,
    applyB4Act4Opening: applyB4Act4Opening,
    book4MarkName: book4MarkName,
    book4EndingTitle: book4EndingTitle,
    b4AdmiraltyVoice: b4AdmiraltyVoice,
    recordBook4Completion: recordBook4Completion,
    readBook4Completion: readBook4Completion,
    isB4Pillar2Clean: isB4Pillar2Clean,
    b4UnfinishedSideQuests: b4UnfinishedSideQuests,
    adjustHearthAmber: adjustHearthAmber,
    hushStatusLabel: hushStatusLabel,
    hushStatusMood: hushStatusMood,
    serenTrustTier: serenTrustTier,
    isB3Act1FlashpointReady: isB3Act1FlashpointReady,
    book3MarkName: book3MarkName,
    applyB3Act3Opening: applyB3Act3Opening,
    reconciliationMarkName: reconciliationMarkName,
    fieldStatusLabel: fieldStatusLabel,
    isWeatheredBattle: isWeatheredBattle,
    adjustGiltGrain: adjustGiltGrain,
    isB2Act2FlashpointReady: isB2Act2FlashpointReady,
    isB2Act3FlashpointReady: isB2Act3FlashpointReady,
    wrenTrustTier: wrenTrustTier,
    hasCompanion: hasCompanion,
    isInActiveSquad: isInActiveSquad,
    book2MarkName: book2MarkName,
    applyB2Act3Opening: applyB2Act3Opening,
    applyB2CollectionAftermath: applyB2CollectionAftermath,
    isWyrmsfootCold: isWyrmsfootCold,
    npcPortrait: npcPortrait,
    districtArt: districtArt,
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
