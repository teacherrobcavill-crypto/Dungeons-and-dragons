/**
 * Mythic Chronicles Asset Catalog - Image & Audio mappings for Races, Heroes, Monsters, and Adventure Scenes
 * Uses resolveAssetUrl() so all assets load seamlessly both locally ('/') and on GitHub Pages ('/Dungeons-and-dragons/').
 */

import { CAMPAIGN_VOICE_TRACKS } from './voiceCatalog.generated.js';

export function resolveAssetUrl(rawPath) {
    if (!rawPath || typeof rawPath !== 'string') return null;
    const trimmed = rawPath.trim();
    if (!trimmed) return null;
    if (
        trimmed.startsWith('http://') ||
        trimmed.startsWith('https://') ||
        trimmed.startsWith('data:') ||
        trimmed.startsWith('blob:')
    ) {
        return trimmed;
    }

    let baseUrl = '/';
    try {
        if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) {
            baseUrl = import.meta.env.BASE_URL;
        }
    } catch {
        baseUrl = '/';
    }

    const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    let cleanRelative = trimmed.replace(/^\.\//, '').replace(/^\/+/, '');
    const basePrefix = normalizedBase.replace(/^\/+/, '');
    if (basePrefix && cleanRelative.startsWith(basePrefix)) {
        cleanRelative = cleanRelative.slice(basePrefix.length);
    }

    return `${normalizedBase}${cleanRelative}`;
}

export const RACE_IMAGES = {
    human: 'images/human.png',
    elf: 'images/elf.png',
    'high-elf': 'images/tokens/races/high_elf_portrait.jpg',
    dwarf: 'images/dwarf.png',
    'mountain-dwarf': 'images/tokens/races/mountain_dwarf_portrait.jpg',
    halfling: 'images/halfling.png',
    tiefling: 'images/teifling.png',
    dragonborn: 'images/dragonborn.png',
    gnome: 'images/gnome.png',
    'half-elf': 'images/half-elf.png',
    'half-orc': 'images/half-orc.png'
};

export const CLASS_IMAGES = {
    barbarian: 'images/classes/barbarian.png',
    bard: 'images/classes/bard.png',
    cleric: 'images/classes/cleric.png',
    druid: 'images/classes/druid.png',
    fighter: 'images/classes/fighter.png',
    monk: 'images/classes/monk.png',
    paladin: 'images/classes/paladin.png',
    ranger: 'images/classes/ranger.png',
    rogue: 'images/classes/rogue.png',
    sorcerer: 'images/classes/sorcerer.png',
    warlock: 'images/classes/warlock.png',
    wizard: 'images/classes/wizard.png'
};

export const CAMPAIGN_COVER_IMAGES = {
    'lost-mine': 'images/covers/lost_mine.png',
    'dragon-lair': 'images/covers/dragon_lair.png',
    'haunted-manor': 'images/covers/haunted_manor.png',
    'thieves-guild': 'images/covers/thieves_guild.png',
    'ancient-temple': 'images/covers/ancient_temple.png'
};

export const BACKGROUND_IMAGES = {
    soldier: 'images/backgrounds/soldier.png',
    sage: 'images/backgrounds/sage.png',
    scholar: 'images/backgrounds/sage.png',
    criminal: 'images/backgrounds/criminal.png',
    acolyte: 'images/backgrounds/acolyte.png',
    'folk-hero': 'images/backgrounds/folk_hero.png',
    noble: 'images/backgrounds/noble.png',
    outlander: 'images/backgrounds/outlander.png',
    outcast: 'images/backgrounds/outlander.png',
    urchin: 'images/backgrounds/urchin.png',
    orphan: 'images/backgrounds/urchin.png',
    entertainer: 'images/backgrounds/entertainer.png',
    charlatan: 'images/backgrounds/charlatan.png'
};

export const HERO_PRESET_IMAGES = {
    'kaelen-vanguard': 'images/kaelen_dawnshield.png',
    'kaelen-dawnshield': 'images/kaelen_dawnshield.png',
    kaelen: 'images/kaelen_dawnshield.png',
    garrick: 'images/kaelen_dawnshield.png',
    'elara-evoker': 'images/elara_starweaver.png',
    'elara-starweaver': 'images/elara_starweaver.png',
    elara: 'images/elara_starweaver.png',
    lyra: 'images/elara_starweaver.png',
    aria: 'images/elara_starweaver.png',
    'silas-trickster': 'images/silas_vane.png',
    'silas-shadowblade': 'images/silas_vane.png',
    'silas-vane': 'images/silas_vane.png',
    silas: 'images/silas_vane.png',
    vax: 'images/silas_vane.png',
    vex: 'images/silas_vane.png',
    'valerius-dragon': 'images/valerius_flameheart.png',
    'thordak-paladin': 'images/valerius_flameheart.png',
    'valerius-flameheart': 'images/valerius_flameheart.png',
    valerius: 'images/valerius_flameheart.png',
    'morgran-ironclad': 'images/morgan_battlehammer.png',
    'morgran-cleric': 'images/morgan_battlehammer.png',
    'morgran-battlehammer': 'images/morgan_battlehammer.png',
    morgran: 'images/morgan_battlehammer.png',
    thorin: 'images/morgan_battlehammer.png',
    'korgath-berserk': 'images/korgath_bloodfang.png',
    'grommash-barbarian': 'images/korgath_bloodfang.png',
    'korgath-bloodfang': 'images/korgath_bloodfang.png',
    korgath: 'images/korgath_bloodfang.png',
    'sylva-moon': 'images/sylva_moonwhisper.png',
    'sylva-ranger': 'images/sylva_moonwhisper.png',
    'sylva-moonwhisper': 'images/sylva_moonwhisper.png',
    sylva: 'images/sylva_moonwhisper.png',
    'kaelith-pact': 'images/kaelith_hellborn.png',
    'malakor-warlock': 'images/kaelith_hellborn.png',
    'kaelith-hellborn': 'images/kaelith_hellborn.png',
    kaelith: 'images/kaelith_hellborn.png'
};

export const MONSTER_IMAGES = {
    'black-spider': 'images/nezznar_black_spider.png',
    nezznar: 'images/nezznar_black_spider.png',
    'cult-fanatic': 'images/nezznar_black_spider.png',
    voranthos: 'images/voranthos.png',
    'young-red-dragon': 'images/voranthos.png',
    dragon: 'images/voranthos.png',
    vespera: 'images/vespara_assassin.png',
    assassin: 'images/vespara_assassin.png',
    spy: 'images/vespara_assassin.png',
    'bandit-captain': 'images/vespara_assassin.png',
    wight: 'images/lord_malakor_ravencrest.png',
    malakor: 'images/lord_malakor_ravencrest.png',
    'lord-malakor': 'images/lord_malakor_ravencrest.png',
    ssethra: 'images/npcs/high_priestess_ssethra.png',
    'high-priestess-ssethra': 'images/npcs/high_priestess_ssethra.png',
    'yuan-ti-malison': 'images/npcs/high_priestess_ssethra.png',
    'yuan-ti': 'images/npcs/high_priestess_ssethra.png',
    goblin: 'images/monsters/goblin.png',
    'goblin-boss': 'images/monsters/goblin.png',
    wolf: 'images/monsters/wolf.png',
    'dire-wolf': 'images/monsters/wolf.png',
    bugbear: 'images/monsters/bugbear.png',
    klarg: 'images/monsters/bugbear.png',
    bandit: 'images/monsters/bandit.png',
    'giant-spider': 'images/monsters/giant_spider.png',
    'phase-spider': 'images/monsters/giant_spider.png',
    doppelganger: 'images/monsters/doppelganger.png',
    kobold: 'images/monsters/kobold.png',
    cultist: 'images/monsters/cultist.png',
    'hell-hound': 'images/monsters/hell_hound.png',
    skeleton: 'images/monsters/skeleton.png',
    zombie: 'images/monsters/zombie.png',
    ghoul: 'images/monsters/ghoul.png',
    ghast: 'images/monsters/ghoul.png',
    banshee: 'images/monsters/banshee.png',
    ghost: 'images/monsters/banshee.png',
    specter: 'images/monsters/banshee.png',
    'animated-armor': 'images/monsters/animated_armor.png',
    mimic: 'images/monsters/mimic.png',
    gargoyle: 'images/monsters/gargoyle.png',
    'gelatinous-cube': 'images/monsters/gelatinous_cube.png',
    'helmed-horror': 'images/monsters/helmed_horror.png',
    'yuan-ti-abomination': 'images/monsters/yuan_ti_abomination.png',
    venomfang: 'images/monsters/venomfang.png',
    nothic: 'images/npcs/tresendar_nothic.png',
    'giant-rat': 'images/monsters/giant_rat.png',
    guard: 'images/monsters/guard.png',
    stirge: 'images/monsters/stirge.png',
    orc: 'images/monsters/orc.png',
    hobgoblin: 'images/monsters/hobgoblin.png',
    harpy: 'images/monsters/harpy.png',
    ogre: 'images/monsters/ogre.png',
    owlbear: 'images/monsters/owlbear.png',
    'displacer-beast': 'images/monsters/displacer_beast.png',
    'green-hag': 'images/monsters/green_hag.png',
    mummy: 'images/monsters/mummy.png',
    basilisk: 'images/monsters/basilisk.png',
    troll: 'images/monsters/troll.png',
    wraith: 'images/monsters/wraith.png',
    'mind-flayer': 'images/monsters/mind_flayer.png',
    'stone-golem': 'images/monsters/stone_golem.png',
    'vampire-spawn': 'images/monsters/vampire_spawn.png',
    beholder: 'images/monsters/beholder.png',
    lich: 'images/monsters/lich.png'
};

export const NPC_IMAGES = {
    sildar_hallwinter: 'images/npcs/sildar_hallwinter.png',
    sildar: 'images/npcs/sildar_hallwinter.png',
    elmar_barthen: 'images/npcs/elmar_barthen.png',
    elmar: 'images/npcs/elmar_barthen.png',
    barthen: 'images/npcs/elmar_barthen.png',
    toblen_stonehill: 'images/npcs/toblen_stonehill.png',
    toblen: 'images/npcs/toblen_stonehill.png',
    tresendar_nothic: 'images/npcs/tresendar_nothic.png',
    vesk: 'images/npcs/tresendar_nothic.png',
    nothic: 'images/npcs/tresendar_nothic.png',
    gundren_rockseeker_captive: 'images/npcs/gundren_rockseeker.png',
    gundren_rockseeker: 'images/npcs/gundren_rockseeker.png',
    gundren: 'images/npcs/gundren_rockseeker.png',
    sir_cassian_vance: 'images/npcs/sir_cassian_vance.png',
    cassian: 'images/npcs/sir_cassian_vance.png',
    ghost_apothecary_elias: 'images/npcs/apothecary_elias.png',
    elias: 'images/npcs/apothecary_elias.png',
    lady_evelyn_spirit: 'images/npcs/lady_evelyn_ravencrest.png',
    evelyn: 'images/npcs/lady_evelyn_ravencrest.png',
    renzo_the_fence: 'images/npcs/renzo_vane.png',
    renzo: 'images/npcs/renzo_vane.png',
    madame_belladonna: 'images/npcs/madame_belladonna.png',
    belladonna: 'images/npcs/madame_belladonna.png',
    silas_the_whisper: 'images/npcs/silas_the_whisper.png',
    silas_whisper: 'images/npcs/silas_the_whisper.png',
    loremaster_elio_vance: 'images/npcs/loremaster_elio_vance.png',
    elio: 'images/npcs/loremaster_elio_vance.png',
    archivist_savra: 'images/npcs/archivist_savra.png',
    savra: 'images/npcs/archivist_savra.png',
    explorer_mateo_vance: 'images/npcs/explorer_mateo_vance.png',
    mateo: 'images/npcs/explorer_mateo_vance.png',
    savant_oros_projection: 'images/npcs/savant_oros_projection.png',
    oros: 'images/npcs/savant_oros_projection.png',
    kaelos: 'images/npcs/savant_oros_projection.png',
    high_priestess_ssethra: 'images/npcs/high_priestess_ssethra.png',
    ssethra: 'images/npcs/high_priestess_ssethra.png'
};

export const SCENE_IMAGES = {
    // Lost Mine of Phandelver (10 / 10 Nodes)
    ambush_trail: 'images/scenes/lost-mine/ambush_trail.png',
    goblin_trail: 'images/scenes/lost-mine/goblin_trail.png',
    cragmaw_entrance: 'images/scenes/lost-mine/cragmaw_entrance.png',
    wolf_kennel: 'images/scenes/lost-mine/wolf_kennel.png',
    flood_hall: 'images/scenes/lost-mine/flood_hall.png',
    klarg_throne: 'images/scenes/lost-mine/klarg_throne.png',
    phandalin_hub: 'images/scenes/lost-mine/phandalin_hub.png',
    redbrand_cellar: 'images/scenes/lost-mine/redbrand_cellar.png',
    wave_echo_forge: 'images/scenes/lost-mine/wave_echo_forge.png',
    black_spider_sanctum: 'images/scenes/lost-mine/black_spider_sanctum.png',

    // Dragon's Lair: The Wrath of Voranthos (8 / 8 Nodes)
    ashford_gates: 'images/scenes/dragon-lair/ashford_gates.png',
    frostbite_pass: 'images/scenes/dragon-lair/frostbite_pass.png',
    kobold_gallery: 'images/scenes/dragon-lair/kobold_gallery.png',
    tiamat_shrine: 'images/scenes/dragon-lair/tiamat_shrine.png',
    magma_bridge: 'images/scenes/dragon-lair/magma_bridge.png',
    dwarven_armory: 'images/scenes/dragon-lair/dwarven_armory.png',
    obsidian_antechamber: 'images/scenes/dragon-lair/obsidian_antechamber.png',
    voranthos_caldera: 'images/scenes/dragon-lair/voranthos_caldera.png',

    // The Haunted Manor of Ravencrest (8 / 8 Nodes)
    manor_gates: 'images/scenes/haunted-manor/manor_gates.png',
    grand_foyer: 'images/scenes/haunted-manor/grand_foyer.png',
    whispering_gallery: 'images/scenes/haunted-manor/whispering_gallery.png',
    alchemist_conservatory: 'images/scenes/haunted-manor/alchemist_conservatory.png',
    master_study: 'images/scenes/haunted-manor/master_study.png',
    clocktower_belfry: 'images/scenes/haunted-manor/clocktower_belfry.png',
    sunken_crypts: 'images/scenes/haunted-manor/sunken_crypts.png',
    ritual_ossuary: 'images/scenes/haunted-manor/ritual_ossuary.png',

    // Shadows of the Thieves' Guild (8 / 8 Nodes)
    rusty_anchor: 'images/scenes/thieves-guild/rusty_anchor.png',
    smuggler_canal: 'images/scenes/thieves-guild/smuggler_canal.png',
    blackhaven_rooftops: 'images/scenes/thieves-guild/blackhaven_rooftops.png',
    poisoner_shop: 'images/scenes/thieves-guild/poisoner_shop.png',
    hall_of_whispers: 'images/scenes/thieves-guild/hall_of_whispers.png',
    rune_vault_corridor: 'images/scenes/thieves-guild/rune_vault_corridor.png',
    guild_treasury: 'images/scenes/thieves-guild/guild_treasury.png',
    shadow_sanctum: 'images/scenes/thieves-guild/shadow_sanctum.png',

    // Secrets of the Sleeping God (8 / 8 Nodes)
    ziggurat_gates: 'images/scenes/ancient-temple/ziggurat_gates.png',
    shifting_blades: 'images/scenes/ancient-temple/shifting_blades.png',
    astrolabe_chamber: 'images/scenes/ancient-temple/astrolabe_chamber.png',
    sunken_cenote: 'images/scenes/ancient-temple/sunken_cenote.png',
    azlanti_library: 'images/scenes/ancient-temple/azlanti_library.png',
    serpent_altar: 'images/scenes/ancient-temple/serpent_altar.png',
    astral_relichall: 'images/scenes/ancient-temple/astral_relichall.png',
    throne_sleeping_god: 'images/scenes/ancient-temple/throne_sleeping_god.png'
};

const ENVIRONMENT_FALLBACK_SCENES = {
    forest: 'images/scenes/lost-mine/goblin_trail.png',
    jungle: 'images/scenes/ancient-temple/ziggurat_gates.png',
    cavern: 'images/scenes/lost-mine/klarg_throne.png',
    volcano: 'images/scenes/dragon-lair/magma_bridge.png',
    manor: 'images/scenes/haunted-manor/grand_foyer.png',
    crypt: 'images/scenes/haunted-manor/ritual_ossuary.png',
    city: 'images/scenes/thieves-guild/rusty_anchor.png',
    town: 'images/scenes/lost-mine/phandalin_hub.png',
    temple: 'images/scenes/ancient-temple/throne_sleeping_god.png',
    dungeon: 'images/scenes/lost-mine/redbrand_cellar.png'
};

/**
 * Returns the resolved image URI for a character race or null
 */
export function getRaceImage(raceId) {
    if (!raceId) return null;
    const clean = raceId.toLowerCase().trim();
    const match = RACE_IMAGES[clean];
    return match ? resolveAssetUrl(match) : null;
}

/**
 * Returns the resolved image URI for a character class or null
 */
export function getClassImage(classId) {
    if (!classId) return null;
    const clean = classId.toLowerCase().trim();
    const match = CLASS_IMAGES[clean];
    return match ? resolveAssetUrl(match) : null;
}

/**
 * Returns the resolved cover art URI for a campaign module or null
 */
export function getCampaignCoverImage(adventureId) {
    if (!adventureId) return null;
    const clean = adventureId.toLowerCase().trim();
    const match = CAMPAIGN_COVER_IMAGES[clean];
    return match ? resolveAssetUrl(match) : null;
}

/**
 * Returns the resolved illustration URI for a character background or null
 */
export function getBackgroundImage(backgroundId) {
    if (!backgroundId) return null;
    const clean = backgroundId.toLowerCase().trim();
    const match = BACKGROUND_IMAGES[clean];
    return match ? resolveAssetUrl(match) : null;
}

/**
 * Returns the resolved image URI for a preset hero or null
 */
export function getHeroPresetImage(presetId) {
    if (!presetId) return null;
    const clean = presetId.toLowerCase().trim();
    if (HERO_PRESET_IMAGES[clean]) return resolveAssetUrl(HERO_PRESET_IMAGES[clean]);

    if (clean.includes('kaelen') || clean.includes('garrick')) return resolveAssetUrl(HERO_PRESET_IMAGES.kaelen);
    if (clean.includes('elara') || clean.includes('lyra') || clean.includes('aria')) return resolveAssetUrl(HERO_PRESET_IMAGES.elara);
    if (clean.includes('silas') || clean.includes('vax') || clean.includes('vex')) return resolveAssetUrl(HERO_PRESET_IMAGES.silas);
    if (clean.includes('valerius') || clean.includes('flameheart')) return resolveAssetUrl(HERO_PRESET_IMAGES.valerius);
    if (clean.includes('morgran') || clean.includes('battlehammer') || clean.includes('thorin')) return resolveAssetUrl(HERO_PRESET_IMAGES.morgran);
    if (clean.includes('korgath') || clean.includes('bloodfang')) return resolveAssetUrl(HERO_PRESET_IMAGES.korgath);
    if (clean.includes('sylva')) return resolveAssetUrl(HERO_PRESET_IMAGES.sylva);
    if (clean.includes('kaelith')) return resolveAssetUrl(HERO_PRESET_IMAGES.kaelith);

    return null;
}

/**
 * Returns the resolved image URI for a monster or boss
 */
export function getMonsterImage(monsterId, monsterName = '') {
    const idKey = (monsterId || '').toLowerCase().trim();
    if (MONSTER_IMAGES[idKey]) return resolveAssetUrl(MONSTER_IMAGES[idKey]);

    const nameKey = (monsterName || '').toLowerCase();
    if (nameKey.includes('black spider') || nameKey.includes('nezznar')) return resolveAssetUrl(MONSTER_IMAGES['black-spider']);
    if (nameKey.includes('voranthos') || nameKey.includes('dragon')) return resolveAssetUrl(MONSTER_IMAGES.voranthos);
    if (nameKey.includes('malakor') || nameKey.includes('wight')) return resolveAssetUrl(MONSTER_IMAGES.malakor);
    if (nameKey.includes('vespera') || nameKey.includes('assassin') || nameKey.includes('crimson claw')) return resolveAssetUrl(MONSTER_IMAGES.vespera);
    if (nameKey.includes('ssethra')) return resolveAssetUrl(MONSTER_IMAGES.ssethra);
    if (nameKey.includes('yuan-ti') && nameKey.includes('abomination')) return resolveAssetUrl(MONSTER_IMAGES['yuan-ti-abomination']);
    if (nameKey.includes('yuan-ti')) return resolveAssetUrl(MONSTER_IMAGES.ssethra);
    if (nameKey.includes('venomfang') || nameKey.includes('green dragon')) return resolveAssetUrl(MONSTER_IMAGES.venomfang);
    if (nameKey.includes('goblin')) return resolveAssetUrl(MONSTER_IMAGES.goblin);
    if (nameKey.includes('hell hound') || nameKey.includes('hell-hound')) return resolveAssetUrl(MONSTER_IMAGES['hell-hound']);
    if (nameKey.includes('wolf')) return resolveAssetUrl(MONSTER_IMAGES.wolf);
    if (nameKey.includes('klarg') || nameKey.includes('bugbear')) return resolveAssetUrl(MONSTER_IMAGES.bugbear);
    if (nameKey.includes('bandit') || nameKey.includes('redbrand')) return resolveAssetUrl(MONSTER_IMAGES.bandit);
    if (nameKey.includes('spider')) return resolveAssetUrl(MONSTER_IMAGES['giant-spider']);
    if (nameKey.includes('doppelganger')) return resolveAssetUrl(MONSTER_IMAGES.doppelganger);
    if (nameKey.includes('kobold')) return resolveAssetUrl(MONSTER_IMAGES.kobold);
    if (nameKey.includes('cultist')) return resolveAssetUrl(MONSTER_IMAGES.cultist);
    if (nameKey.includes('skeleton')) return resolveAssetUrl(MONSTER_IMAGES.skeleton);
    if (nameKey.includes('zombie')) return resolveAssetUrl(MONSTER_IMAGES.zombie);
    if (nameKey.includes('ghoul') || nameKey.includes('ghast')) return resolveAssetUrl(MONSTER_IMAGES.ghoul);
    if (nameKey.includes('banshee') || nameKey.includes('ghost') || nameKey.includes('specter')) return resolveAssetUrl(MONSTER_IMAGES.banshee);
    if (nameKey.includes('animated armor') || nameKey.includes('animated-armor')) return resolveAssetUrl(MONSTER_IMAGES['animated-armor']);
    if (nameKey.includes('mimic')) return resolveAssetUrl(MONSTER_IMAGES.mimic);
    if (nameKey.includes('gargoyle')) return resolveAssetUrl(MONSTER_IMAGES.gargoyle);
    if (nameKey.includes('gelatinous') || nameKey.includes('cube')) return resolveAssetUrl(MONSTER_IMAGES['gelatinous-cube']);
    if (nameKey.includes('helmed horror') || nameKey.includes('helmed-horror')) return resolveAssetUrl(MONSTER_IMAGES['helmed-horror']);
    if (nameKey.includes('nothic')) return resolveAssetUrl(MONSTER_IMAGES.nothic);
    if (nameKey.includes('rat')) return resolveAssetUrl(MONSTER_IMAGES['giant-rat']);
    if (nameKey.includes('guard')) return resolveAssetUrl(MONSTER_IMAGES.guard);
    if (nameKey.includes('stirge')) return resolveAssetUrl(MONSTER_IMAGES.stirge);
    if (nameKey.includes('hobgoblin')) return resolveAssetUrl(MONSTER_IMAGES.hobgoblin);
    if (nameKey.includes('orc')) return resolveAssetUrl(MONSTER_IMAGES.orc);
    if (nameKey.includes('harpy')) return resolveAssetUrl(MONSTER_IMAGES.harpy);
    if (nameKey.includes('ogre')) return resolveAssetUrl(MONSTER_IMAGES.ogre);
    if (nameKey.includes('owlbear')) return resolveAssetUrl(MONSTER_IMAGES.owlbear);
    if (nameKey.includes('displacer')) return resolveAssetUrl(MONSTER_IMAGES['displacer-beast']);
    if (nameKey.includes('hag')) return resolveAssetUrl(MONSTER_IMAGES['green-hag']);
    if (nameKey.includes('mummy')) return resolveAssetUrl(MONSTER_IMAGES.mummy);
    if (nameKey.includes('basilisk')) return resolveAssetUrl(MONSTER_IMAGES.basilisk);
    if (nameKey.includes('troll')) return resolveAssetUrl(MONSTER_IMAGES.troll);
    if (nameKey.includes('wraith')) return resolveAssetUrl(MONSTER_IMAGES.wraith);
    if (nameKey.includes('mind flayer') || nameKey.includes('illithid')) return resolveAssetUrl(MONSTER_IMAGES['mind-flayer']);
    if (nameKey.includes('golem')) return resolveAssetUrl(MONSTER_IMAGES['stone-golem']);
    if (nameKey.includes('vampire')) return resolveAssetUrl(MONSTER_IMAGES['vampire-spawn']);
    if (nameKey.includes('beholder')) return resolveAssetUrl(MONSTER_IMAGES.beholder);
    if (nameKey.includes('lich')) return resolveAssetUrl(MONSTER_IMAGES.lich);

    return null;
}

/**
 * Returns the resolved portrait URI for a campaign NPC or null
 */
export function getNpcImage(npcId, npcName = '') {
    const idKey = (npcId || '').toLowerCase().trim();
    if (NPC_IMAGES[idKey]) return resolveAssetUrl(NPC_IMAGES[idKey]);

    const nameKey = (npcName || '').toLowerCase();
    if (nameKey.includes('sildar')) return resolveAssetUrl(NPC_IMAGES.sildar);
    if (nameKey.includes('elmar') || nameKey.includes('barthen')) return resolveAssetUrl(NPC_IMAGES.elmar);
    if (nameKey.includes('toblen') || nameKey.includes('stonehill')) return resolveAssetUrl(NPC_IMAGES.toblen);
    if (nameKey.includes('vesk') || nameKey.includes('nothic')) return resolveAssetUrl(NPC_IMAGES.nothic);
    if (nameKey.includes('gundren') || nameKey.includes('rockseeker')) return resolveAssetUrl(NPC_IMAGES.gundren);
    if (nameKey.includes('cassian')) return resolveAssetUrl(NPC_IMAGES.cassian);
    if (nameKey.includes('elias') || nameKey.includes('apothecary')) return resolveAssetUrl(NPC_IMAGES.elias);
    if (nameKey.includes('evelyn')) return resolveAssetUrl(NPC_IMAGES.evelyn);
    if (nameKey.includes('renzo') || nameKey.includes('silver-tongue')) return resolveAssetUrl(NPC_IMAGES.renzo);
    if (nameKey.includes('belladonna')) return resolveAssetUrl(NPC_IMAGES.belladonna);
    if (nameKey.includes('silas') && nameKey.includes('whisper')) return resolveAssetUrl(NPC_IMAGES.silas_whisper);
    if (nameKey.includes('elio')) return resolveAssetUrl(NPC_IMAGES.elio);
    if (nameKey.includes('savra')) return resolveAssetUrl(NPC_IMAGES.savra);
    if (nameKey.includes('mateo')) return resolveAssetUrl(NPC_IMAGES.mateo);
    if (nameKey.includes('oros') || nameKey.includes('kaelos')) return resolveAssetUrl(NPC_IMAGES.oros);
    if (nameKey.includes('ssethra')) return resolveAssetUrl(NPC_IMAGES.ssethra);

    return null;
}
export function getMonsterVisualProfile(monster = {}) {
    const raw = `${monster.monsterId || ''} ${monster.id || ''} ${monster.name || ''} ${monster.type || ''}`.toLowerCase();
    if (raw.includes('dragon') || raw.includes('voranthos') || raw.includes('drake')) {
        return { archetype: 'dragon', bodyColor: '#b91c1c', accentColor: '#f97316', eyeColor: '#fde047', scale: 1.55, icon: '🐲' };
    }
    if (raw.includes('spider') || raw.includes('nezznar')) {
        return { archetype: 'spider', bodyColor: '#312e81', accentColor: '#a855f7', eyeColor: '#e879f9', scale: 1.25, icon: '🕷️' };
    }
    if (raw.includes('wolf') || raw.includes('hound') || raw.includes('mastiff')) {
        const isHell = raw.includes('hell') || raw.includes('magma');
        return { archetype: 'beast', bodyColor: isHell ? '#450a0a' : '#475569', accentColor: isHell ? '#f97316' : '#94a3b8', eyeColor: isHell ? '#fb923c' : '#facc15', scale: 1.0, icon: isHell ? '🔥' : '🐺' };
    }
    if (raw.includes('klarg') || raw.includes('bugbear') || raw.includes('ogre') || raw.includes('orc') || raw.includes('troll')) {
        return { archetype: 'brute', bodyColor: '#78350f', accentColor: '#d97706', eyeColor: '#ef4444', scale: 1.32, icon: '👹' };
    }
    if (raw.includes('goblin') || raw.includes('kobold')) {
        const isKobold = raw.includes('kobold');
        return { archetype: 'goblin', bodyColor: isKobold ? '#991b1b' : '#3f6212', accentColor: '#ca8a04', eyeColor: '#fde047', scale: 0.88, icon: '👺' };
    }
    if (raw.includes('skeleton') || raw.includes('zombie') || raw.includes('ghoul') || raw.includes('wight') || raw.includes('malakor') || raw.includes('undead') || raw.includes('specter') || raw.includes('ghost')) {
        return { archetype: 'undead', bodyColor: '#334155', accentColor: '#10b981', eyeColor: '#34d399', scale: 1.1, icon: '💀' };
    }
    if (raw.includes('armor') || raw.includes('guardian') || raw.includes('gargoyle') || raw.includes('construct')) {
        return { archetype: 'construct', bodyColor: '#64748b', accentColor: '#38bdf8', eyeColor: '#7dd3fc', scale: 1.2, icon: '🗿' };
    }
    return { archetype: 'humanoid', bodyColor: '#3b0764', accentColor: '#ef4444', eyeColor: '#fca5a5', scale: 1.05, icon: '🗡️' };
}

/**
 * Returns the resolved image URI for an adventure scene node (with environment fallback so every chamber has art)
 */
export function getSceneImage(nodeId, environment = null) {
    if (nodeId) {
        const clean = nodeId.toLowerCase().trim();
        if (SCENE_IMAGES[clean]) {
            return resolveAssetUrl(SCENE_IMAGES[clean]);
        }
    }
    if (environment) {
        const envClean = environment.toLowerCase().trim();
        if (ENVIRONMENT_FALLBACK_SCENES[envClean]) {
            return resolveAssetUrl(ENVIRONMENT_FALLBACK_SCENES[envClean]);
        }
    }
    return null;
}

/**
 * Resolves the best available avatar image for a player character
 */
export function getCharacterAvatar(character) {
    if (!character) return null;
    if (character.image) {
        const resolved = resolveAssetUrl(character.image);
        if (resolved) return resolved;
    }
    if (character.presetId) {
        const presetImg = getHeroPresetImage(character.presetId);
        if (presetImg) return presetImg;
    }
    if (character.name) {
        const namePresetImg = getHeroPresetImage(character.name);
        if (namePresetImg) return namePresetImg;
    }
    if (character.race) {
        const raceImg = getRaceImage(character.race);
        if (raceImg) return raceImg;
    }
    return null;
}

/**
 * Resolves the best available avatar image for a party companion
 */
export function getCompanionAvatar(companion) {
    if (!companion) return null;
    if (companion.image) {
        const resolved = resolveAssetUrl(companion.image);
        if (resolved) return resolved;
    }
    const nameMatch = getHeroPresetImage(companion.presetId || companion.name || companion.companionName);
    if (nameMatch) return nameMatch;
    const raceMatch = getRaceImage(companion.race || companion.companionRace);
    if (raceMatch) return raceMatch;
    return null;
}

/**
 * ElevenLabs Studio Voice Catalog (29 High-Immersion Narrative Audio Tracks)
 */
export const VOICE_TRACKS = {
    // 1. Adventure Intros
    'lost-mine-intro': 'audio/voices/01_lost_mine_intro.mp3',
    'lost-mine': 'audio/voices/01_lost_mine_intro.mp3',
    'dragon-lair-intro': 'audio/voices/05_dragon_lair_intro.mp3',
    'dragon-lair': 'audio/voices/05_dragon_lair_intro.mp3',
    'haunted-manor-intro': 'audio/voices/08_haunted_manor_intro.mp3',
    'haunted-manor': 'audio/voices/08_haunted_manor_intro.mp3',
    'thieves-guild-intro': 'audio/voices/11_thieves_guild_intro.mp3',
    'thieves-guild': 'audio/voices/11_thieves_guild_intro.mp3',
    'ancient-temple-intro': 'audio/voices/14_ancient_temple_intro.mp3',
    'ancient-temple': 'audio/voices/14_ancient_temple_intro.mp3',

    // 2. Boss Declarations
    'nezznar-boss': 'audio/voices/02_nezznar_boss.mp3',
    nezznar: 'audio/voices/02_nezznar_boss.mp3',
    'black-spider': 'audio/voices/02_nezznar_boss.mp3',
    'voranthos-boss': 'audio/voices/06_voranthos_boss.mp3',
    voranthos: 'audio/voices/06_voranthos_boss.mp3',
    'young-red-dragon': 'audio/voices/06_voranthos_boss.mp3',
    'malakor-boss': 'audio/voices/09_malakor_boss.mp3',
    malakor: 'audio/voices/09_malakor_boss.mp3',
    'lord-malakor': 'audio/voices/09_malakor_boss.mp3',
    wight: 'audio/voices/09_malakor_boss.mp3',
    'vespera-boss': 'audio/voices/12_vespera_boss.mp3',
    vespera: 'audio/voices/12_vespera_boss.mp3',
    assassin: 'audio/voices/12_vespera_boss.mp3',
    'ssethra-boss': 'audio/voices/15_ssethra_boss.mp3',
    ssethra: 'audio/voices/15_ssethra_boss.mp3',
    'yuan-ti': 'audio/voices/15_ssethra_boss.mp3',

    // 3. Climaxes & Visions
    'spell-forge': 'audio/voices/03_spell_forge_awakening.mp3',
    wave_echo_forge: 'audio/voices/03_spell_forge_awakening.mp3',
    'haunted-manor-purification': 'audio/voices/10_haunted_manor_purification.mp3',
    ritual_ossuary_purification: 'audio/voices/10_haunted_manor_purification.mp3',
    'ancient-temple-vision': 'audio/voices/16_ancient_temple_vision.mp3',
    astrolabe_chamber: 'audio/voices/16_ancient_temple_vision.mp3',

    // 4. Campaign Victories
    'lost-mine-victory': 'audio/voices/04_lost_mine_victory.mp3',
    'dragon-lair-victory': 'audio/voices/07_dragon_lair_victory.mp3',
    'thieves-guild-victory': 'audio/voices/13_thieves_guild_victory.mp3',
    'ancient-temple-victory': 'audio/voices/17_ancient_temple_victory.mp3',

    // 5. Tabletop & Cinematic Staples
    'combat-initiative': 'audio/voices/18_combat_initiative.mp3',
    'trap-triggered': 'audio/voices/19_trap_triggered.mp3',
    'short-rest': 'audio/voices/20_short_rest.mp3',
    'long-rest': 'audio/voices/21_long_rest.mp3',
    'nat20-triumph': 'audio/voices/22_nat20_triumph.mp3',
    'nat1-fumble': 'audio/voices/23_nat1_fumble.mp3',
    'tavern-keeper': 'audio/voices/24_tavern_keeper.mp3',
    'game-over': 'audio/voices/25_game_over.mp3',
    'level-up': 'audio/voices/26_level_up.mp3',

    // 6. Companion Barks (legacy staples)
    'cleric-heal': 'audio/voices/27_cleric_heal.mp3',
    'wizard-burst': 'audio/voices/28_wizard_burst.mp3',
    'rogue-sneak': 'audio/voices/29_rogue_sneak.mp3',

    // 7. Full-Script Campaign Narration Clips (auto-generated by scripts/generateVoices.mjs)
    ...CAMPAIGN_VOICE_TRACKS
};

export function slugifyVoiceId(value) {
    return String(value || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || 'unnamed';
}

/**
 * Returns the resolved URI of a voice track or null
 */
export function getVoiceTrack(trackKey) {
    if (!trackKey || typeof trackKey !== 'string') return null;
    const trimmed = trackKey.trim();
    const match = VOICE_TRACKS[trimmed] || VOICE_TRACKS[trimmed.toLowerCase()];
    return match ? resolveAssetUrl(match) : null;
}

export function getCampaignIntroVoiceKey(adventureId) {
    if (!adventureId) return null;
    const legacy = `${adventureId}-intro`;
    if (VOICE_TRACKS[legacy]) return legacy;
    const exact = `${adventureId}__intro`;
    return VOICE_TRACKS[exact] ? exact : null;
}

export function getNodeReadAloudVoiceKey(adventureId, nodeId) {
    if (!adventureId || !nodeId) return null;
    const exact = `${adventureId}__${nodeId}__readAloud`;
    return VOICE_TRACKS[exact] ? exact : null;
}

export function getNpcDialogueVoiceKey(adventureId, nodeId, npc) {
    if (!adventureId || !nodeId || !npc) return null;
    const npcSlug = slugifyVoiceId(npc.id || npc.name);
    const exact = `${adventureId}__${nodeId}__npc__${npcSlug}`;
    return VOICE_TRACKS[exact] ? exact : null;
}

export function getChoiceOutcomeVoiceKey(adventureId, nodeId, choice, succeeded) {
    if (!adventureId || !nodeId || !choice) return null;
    const choiceSlug = slugifyVoiceId(choice.id || choice.label);
    const exact = `${adventureId}__${nodeId}__choice__${choiceSlug}__${succeeded ? 'success' : 'fail'}`;
    return VOICE_TRACKS[exact] ? exact : null;
}

export function getCampaignEpilogueVoiceKey(adventureId, fallbackTrack = null) {
    if (fallbackTrack && getVoiceTrack(fallbackTrack)) return fallbackTrack;
    if (adventureId) {
        const exact = `${adventureId}__epilogue`;
        if (VOICE_TRACKS[exact]) return exact;
    }
    return null;
}

export function getCampaignPatronVoiceKey(adventureId) {
    if (!adventureId) return null;
    const exact = `${adventureId}__patron`;
    return VOICE_TRACKS[exact] ? exact : null;
}
