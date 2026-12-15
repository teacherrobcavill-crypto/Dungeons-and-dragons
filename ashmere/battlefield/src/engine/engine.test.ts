import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  CANONICAL_FAMILY_IDS,
  createContentPack,
  type BookData,
  type ContentPack,
  type CoreData,
  type FamilyId
} from "../data/index.js";
import {
  FAMILY_MATRIX,
  MAX_LEVEL,
  NEUTRAL_MULTIPLIER,
  STRONG_MULTIPLIER,
  WEAK_MULTIPLIER,
  applyUnitXp,
  computeUnitStats,
  createBattle,
  createRng,
  cumulativeXpForLevel,
  distributeEncounterXp,
  getActiveUnit,
  getEffectiveAccuracy,
  getEffectiveSpeed,
  getEffectiveness,
  getLegalActions,
  getTypeMultiplier,
  hasStatus,
  previewAbilityDamage,
  resolveRound,
  submitForcedSwap,
  xpToNextLevel
} from "./index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function loadRealPack(): ContentPack {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "ashmere.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

/**
 * Helper to create a custom test pack with extra synthetic units/encounters
 * (e.g. Dragonkin and Beast units for testing all 10 Patch 5.4 passives).
 */
function loadExtendedPack(): ContentPack {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "ashmere.json"), "utf8")) as BookData;

  book.units["test:dragon"] = {
    id: "test:dragon",
    name: "Test Drake",
    family: "dragonkin",
    baseStats: { hp: 8, power: 10, speed: 8 },
    abilities: ["breath", "arcane_surge", "howl"]
  };
  book.units["test:beast"] = {
    id: "test:beast",
    name: "Test Hound",
    family: "beast",
    baseStats: { hp: 8, power: 10, speed: 8 },
    abilities: ["bite", "rend", "howl"]
  };
  book.units["test:dummy"] = {
    id: "test:dummy",
    name: "Training Dummy",
    family: "humanoid",
    baseStats: { hp: 10, power: 5, speed: 5 },
    abilities: ["strike", "mend", "concuss"]
  };
  book.units["test:magic-tank"] = {
    id: "test:magic-tank",
    name: "Magic Monolith",
    family: "magic",
    baseStats: { hp: 10, power: 6, speed: 5 },
    abilities: ["arcane_bolt", "arcane_winds", "arcane_surge"]
  };

  book.encounters["test:dummy-1v1"] = {
    id: "test:dummy-1v1",
    title: "Dummy Duel",
    arenaId: "salt-refinery",
    aiProfile: "wild",
    xpReward: 180,
    enemies: [{ unitId: "test:dummy", level: 1, rank: 1.0 }]
  };
  book.encounters["test:magic-1v1"] = {
    id: "test:magic-1v1",
    title: "Magic Duel",
    arenaId: "salt-refinery",
    aiProfile: "wild",
    xpReward: 180,
    enemies: [{ unitId: "test:magic-tank", level: 1, rank: 1.0 }]
  };
  book.encounters["test:critter-1v1"] = {
    id: "test:critter-1v1",
    title: "Critter Duel",
    arenaId: "salt-refinery",
    aiProfile: "wild",
    xpReward: 100,
    enemies: [{ unitId: "ashmere:salt-rat", level: 1, rank: 1.0 }]
  };
  book.encounters["test:aquatic-1v1"] = {
    id: "test:aquatic-1v1",
    title: "Aquatic Duel",
    arenaId: "salt-refinery",
    aiProfile: "wild",
    xpReward: 100,
    enemies: [{ unitId: "ashmere:brine-ooze", level: 1, rank: 1.0 }]
  };
  book.encounters["test:elemental-1v1"] = {
    id: "test:elemental-1v1",
    title: "Elemental Duel",
    arenaId: "salt-refinery",
    aiProfile: "wild",
    xpReward: 100,
    enemies: [{ unitId: "ashmere:cinder-burner", level: 1, rank: 1.0 }]
  };
  book.encounters["test:mechanical-1v1"] = {
    id: "test:mechanical-1v1",
    title: "Mechanical Duel",
    arenaId: "salt-refinery",
    aiProfile: "wild",
    xpReward: 100,
    enemies: [{ unitId: "ashmere:dredge-automaton", level: 1, rank: 1.0 }]
  };
  book.encounters["test:undead-1v1"] = {
    id: "test:undead-1v1",
    title: "Undead Duel",
    arenaId: "salt-refinery",
    aiProfile: "wild",
    xpReward: 100,
    enemies: [{ unitId: "ashmere:drowned-mariner", level: 1, rank: 1.0 }]
  };

  return createContentPack(core, book);
}

describe("Engine Architecture Hygiene", () => {
  it("has zero DOM or Three.js imports in src/engine/", () => {
    const engineDir = __dirname;
    const files = fs
      .readdirSync(engineDir)
      .filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"));
    expect(files.length).toBeGreaterThanOrEqual(6);

    for (const file of files) {
      const src = fs.readFileSync(path.join(engineDir, file), "utf8");
      expect(src).not.toMatch(/from\s+["']three["']/);
      expect(src).not.toMatch(/\bwindow\b|\bdocument\b/);
    }
  });
});

describe("Mulberry32 PRNG", () => {
  it("produces identical sequences for identical seeds and diverges for different seeds", () => {
    const a = createRng(42);
    const b = createRng(42);
    const c = createRng(43);

    const seqA = Array.from({ length: 10 }, () => a.next());
    const seqB = Array.from({ length: 10 }, () => b.next());
    const seqC = Array.from({ length: 10 }, () => c.next());

    expect(seqA).toEqual(seqB);
    expect(seqA).not.toEqual(seqC);
    for (const n of seqA) {
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThan(1);
    }
  });

  it("respects int(min, max) inclusive bounds and chance() edge cases", () => {
    const rng = createRng(1337);
    const seen = new Set<number>();
    for (let i = 0; i < 100; i++) {
      const v = rng.int(2, 3);
      expect(v).toBeGreaterThanOrEqual(2);
      expect(v).toBeLessThanOrEqual(3);
      seen.add(v);
    }
    expect(seen).toEqual(new Set([2, 3]));
    expect(rng.chance(0)).toBe(false);
    expect(rng.chance(100)).toBe(true);
  });
});

describe("10-Family Type Effectiveness Matrix", () => {
  it("covers all 10 canonical families with bijective Strong and Weak targets", () => {
    const strongTargets = new Set<FamilyId>();
    const weakTargets = new Set<FamilyId>();

    for (const fam of CANONICAL_FAMILY_IDS) {
      const entry = FAMILY_MATRIX[fam];
      expect(entry.strongAgainst).not.toBe(fam);
      expect(entry.weakAgainst).not.toBe(fam);
      expect(entry.strongAgainst).not.toBe(entry.weakAgainst);
      strongTargets.add(entry.strongAgainst);
      weakTargets.add(entry.weakAgainst);

      expect(getEffectiveness(fam, entry.strongAgainst)).toBe("strong");
      expect(getTypeMultiplier(fam, entry.strongAgainst)).toBe(STRONG_MULTIPLIER);
      expect(getEffectiveness(fam, entry.weakAgainst)).toBe("weak");
      expect(getTypeMultiplier(fam, entry.weakAgainst)).toBeCloseTo(WEAK_MULTIPLIER, 6);
      expect(getEffectiveness(fam, fam)).toBe("neutral");
      expect(getTypeMultiplier(fam, fam)).toBe(NEUTRAL_MULTIPLIER);
    }

    // The 10 original families, plus one each from Book 4's Sky-Beast, the first family whose
    // matchups name book families (strong vs Wind-Born, weak vs Brass Rigging).
    expect(strongTargets.size).toBe(11);
    expect(strongTargets.has("wind_born")).toBe(true);
    expect(weakTargets.size).toBe(11);
    expect(weakTargets.has("brass_automaton")).toBe(true);
  });
});

describe("Level 1–25 Stat Scaling & 100 * level XP Curve", () => {
  it("scales stats cleanly from Level 1 to Level 25 with rank multiplier", () => {
    const base = { hp: 8, power: 8, speed: 8 };
    expect(computeUnitStats(base, 1, 1.0)).toEqual({ maxHp: 140, power: 8, speed: 8 });
    expect(computeUnitStats(base, 25, 1.0)).toEqual({ maxHp: 1100, power: 200, speed: 200 });
    expect(computeUnitStats({ hp: 10, power: 9, speed: 5 }, 3, 1.3)).toEqual({
      maxHp: 295,
      power: 35,
      speed: 20
    });
    // Clamping
    expect(computeUnitStats(base, 0)).toEqual(computeUnitStats(base, 1));
    expect(computeUnitStats(base, 99)).toEqual(computeUnitStats(base, MAX_LEVEL));
  });

  it("implements 100 * level XP curve and even squad split (including multi-level-up)", () => {
    expect(xpToNextLevel(1)).toBe(100);
    expect(xpToNextLevel(5)).toBe(500);
    expect(cumulativeXpForLevel(6)).toBe(1500);
    expect(xpToNextLevel(MAX_LEVEL)).toBe(0);

    // Multi-level-up: Lv 1 with 0 XP + 350 XP -> Lv 3 with 50 XP (100 + 200 consumed)
    const multi = applyUnitXp(
      { unitId: "ashmere:surveyor", baseStats: { hp: 8, power: 8, speed: 8 }, level: 1, xp: 0 },
      350
    );
    expect(multi.oldLevel).toBe(1);
    expect(multi.newLevel).toBe(3);
    expect(multi.newXp).toBe(50);
    expect(multi.leveledUp).toBe(true);
    expect(multi.levelsGained).toBe(2);
    expect(multi.newStats.maxHp).toBeGreaterThan(multi.oldStats.maxHp);

    // Even split across 3 deployed units: 450 XP -> 150 each
    const split = distributeEncounterXp(
      [
        { unitId: "u1", baseStats: { hp: 8, power: 8, speed: 8 }, level: 1, xp: 0 },
        { unitId: "u2", baseStats: { hp: 8, power: 8, speed: 8 }, level: 1, xp: 50 },
        { unitId: "u3", baseStats: { hp: 8, power: 8, speed: 8 }, level: 2, xp: 0 }
      ],
      450
    );
    expect(split.map((r) => r.xpGained)).toEqual([150, 150, 150]);
    expect(split[0]!.newLevel).toBe(2);
    expect(split[0]!.newXp).toBe(50);
    expect(split[1]!.newLevel).toBe(2);
    expect(split[1]!.newXp).toBe(100);
    expect(split[2]!.newLevel).toBe(2);
    expect(split[2]!.newXp).toBe(150);
  });
});

describe("Patch 5.4 Family Passives", () => {
  const pack = loadExtendedPack();

  it("Humanoid (Recovery): heals 4% Max HP after dealing attack damage", () => {
    const state = createBattle(pack, {
      encounterId: "test:dummy-1v1",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 1, hp: 100 }],
      seed: 10
    });
    const res = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 }, // strike
      { type: "ABILITY", abilityIndex: 1 } // dummy uses mend (no damage to player)
    );
    const passiveEv = res.events.find(
      (e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "humanoid_recovery"
    );
    expect(passiveEv).toBeDefined();
    // 4% of 280 (Surveyor 2x HP) = 11.2 -> 11 HP
    expect(getActiveUnit(state, "player").hp).toBe(111);
  });

  it("Flying (Swiftness): +50% effective Speed above 50% HP, drops at <=50% HP", () => {
    const state = createBattle(pack, {
      encounterId: "test:dummy-1v1",
      playerSquad: [{ unitId: "ashmere:sluice-crow", level: 1 }],
      seed: 1
    });
    const crow = getActiveUnit(state, "player");
    expect(crow.speed).toBe(10);
    expect(getEffectiveSpeed(crow)).toBe(15);

    crow.hp = Math.floor(crow.maxHp * 0.5);
    expect(getEffectiveSpeed(crow)).toBe(10);
  });

  it("Dragonkin (Execution): +50% damage on the round after bringing a target below 50% HP", () => {
    const state = createBattle(pack, {
      encounterId: "test:dummy-1v1",
      playerSquad: [{ unitId: "test:dragon", level: 1 }],
      seed: 1
    });
    const dummy = getActiveUnit(state, "enemy");
    // Put dummy just above 50% HP (maxHp 150 -> 76 HP)
    dummy.hp = 76;

    // Round 1: breath brings dummy below 50% HP -> sets dragonkinBuffPending -> active in Round 2
    resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 }, // breath (20 base, power 10 -> 30 dmg)
      { type: "ABILITY", abilityIndex: 1 } // dummy mends
    );
    expect(getActiveUnit(state, "player").dragonkinBuffActive).toBe(true);

    // Round 2: breath deals +50% execution damage (30 * 1.5 = 45)
    dummy.hp = 150;
    const r2 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    const execPassive = r2.events.find(
      (e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "dragonkin_execution"
    );
    const dmgEv = r2.events.find(
      (e) => e.type === "DAMAGE" && e.sourceSide === "player" && e.sourceKind === "ability"
    );
    expect(execPassive).toBeDefined();
    expect(dmgEv && dmgEv.type === "DAMAGE" ? dmgEv.amount : 0).toBe(45);
  });

  it("Beast (Enrage): +25% damage while below 50% HP", () => {
    const state = createBattle(pack, {
      encounterId: "test:dummy-1v1",
      playerSquad: [{ unitId: "test:beast", level: 1 }],
      seed: 1
    });
    const beast = getActiveUnit(state, "player");
    beast.hp = Math.floor(beast.maxHp * 0.4);

    const res = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 }, // bite (20 base, power 10 -> 30 * 1.25 = 37.5 -> 38)
      { type: "ABILITY", abilityIndex: 1 }
    );
    expect(
      res.events.some((e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "beast_enrage")
    ).toBe(true);
    const dmg = res.events.find((e) => e.type === "DAMAGE" && e.sourceSide === "player");
    expect(dmg && dmg.type === "DAMAGE" ? dmg.amount : 0).toBe(38);
  });

  it("Critter (Elusive): immune to Stun", () => {
    const state = createBattle(pack, {
      encounterId: "test:critter-1v1",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 1 }],
      seed: 1
    });
    const res = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 2 }, // concuss
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(
      res.events.some(
        (e) => e.type === "STATUS_IMMUNE" && e.statusId === "stunned" && e.reason === "critter"
      )
    ).toBe(true);
    expect(hasStatus(getActiveUnit(state, "enemy"), "stunned")).toBe(false);
  });

  it("Magic (Spellshield): caps single hit at 35% Max HP, bypassed across multi-hits", () => {
    const state = createBattle(pack, {
      encounterId: "test:magic-1v1",
      playerSquad: [{ unitId: "test:dragon", level: 10 }], // Dragonkin is Strong vs Magic, huge power
      seed: 1
    });
    const magicUnit = getActiveUnit(state, "enemy");
    const cap = Math.floor(magicUnit.maxHp * 0.35);

    const res = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 }, // breath
      { type: "ABILITY", abilityIndex: 0 }
    );
    const dmg = res.events.find((e) => e.type === "DAMAGE" && e.sourceSide === "player");
    expect(dmg && dmg.type === "DAMAGE" ? dmg.amount : 0).toBe(cap);
    expect(dmg && dmg.type === "DAMAGE" ? dmg.cappedByMagic : false).toBe(true);

    // Multi-hit flurry hits 2-3 times, each capped individually
    const state2 = createBattle(pack, {
      encounterId: "test:magic-1v1",
      playerSquad: [{ unitId: "ashmere:sluice-crow", level: 15 }],
      seed: 5
    });
    const r2 = resolveRound(
      state2,
      pack,
      { type: "ABILITY", abilityIndex: 1 }, // flurry
      { type: "ABILITY", abilityIndex: 0 }
    );
    const multiHits = r2.events.filter((e) => e.type === "DAMAGE" && e.sourceSide === "player");
    expect(multiHits.length).toBeGreaterThanOrEqual(2);
    const totalDealt = multiHits.reduce(
      (sum, e) => sum + (e.type === "DAMAGE" ? e.amount : 0),
      0
    );
    expect(totalDealt).toBeGreaterThan(cap);
  });

  it("Aquatic (Purity): reduces incoming DoT damage by 50%", () => {
    const state = createBattle(pack, {
      encounterId: "test:aquatic-1v1",
      playerSquad: [{ unitId: "test:beast", level: 1 }],
      seed: 1
    });
    const res = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 1 }, // rend (bleeding DoT base 10, power 10 -> 15 * 0.5 = 7.5 -> 8)
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(
      res.events.some((e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "aquatic_purity")
    ).toBe(true);
    const dotDmg = res.events.find((e) => e.type === "DAMAGE" && e.sourceKind === "dot");
    expect(dotDmg && dotDmg.type === "DAMAGE" ? dotDmg.amount : 0).toBe(8);
  });

  it("Elemental (Weatherproof): ignores Darkness accuracy penalty and Scorched Earth EOR damage", () => {
    const state = createBattle(pack, {
      encounterId: "test:elemental-1v1",
      playerSquad: [{ unitId: "ashmere:lantern-jack", level: 1 }],
      seed: 1
    });
    // Set Scorched Earth
    const r1 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 1 }, // scorched_earth
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(
      r1.events.some(
        (e) =>
          e.type === "PASSIVE_TRIGGERED" &&
          e.passive === "elemental_weatherproof" &&
          e.side === "enemy"
      )
    ).toBe(true);
    // Elemental does NOT receive weather EOR damage
    expect(
      r1.events.some((e) => e.type === "DAMAGE" && e.sourceKind === "weather" && e.targetSide === "enemy")
    ).toBe(false);

    // Check Darkness accuracy penalty is ignored by Elemental
    state.weather = { id: "darkness", name: "Sea-Fog", roundsRemaining: 5 };
    const elem = getActiveUnit(state, "enemy");
    const nonElem = getActiveUnit(state, "player");
    const strike = pack.getAbility("strike");
    expect(getEffectiveAccuracy(state, elem, strike, pack)).toBe(100);
    expect(getEffectiveAccuracy(state, nonElem, strike, pack)).toBe(90);
  });

  it("Mechanical (Fail-Safe): revives once at 20% Max HP, then dies normally", () => {
    const state = createBattle(pack, {
      encounterId: "test:mechanical-1v1",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 10 }],
      seed: 1
    });
    const mech = getActiveUnit(state, "enemy");
    mech.hp = 5;

    const r1 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(
      r1.events.some((e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "mechanical_failsafe")
    ).toBe(true);
    expect(mech.hp).toBe(Math.round(mech.maxHp * 0.2));
    expect(mech.usedMechanicalRevive).toBe(true);
    expect(state.phase).toBe("AWAITING_ACTION");

    // Second lethal hit KOs it for real
    const r2 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(r2.events.some((e) => e.type === "UNIT_KO" && e.side === "enemy")).toBe(true);
    expect(state.phase).toBe("FINISHED");
    expect(state.winner).toBe("player");
  });

  it("Undead (Damned): survives lethal hit at 1 HP for 1 bonus round, then collapses", () => {
    const state = createBattle(pack, {
      encounterId: "test:undead-1v1",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 10 }],
      seed: 1
    });
    const undead = getActiveUnit(state, "enemy");
    undead.hp = 5;

    // Round 1: Surveyor drops Undead to 0 -> Damned triggers, survives at 1 HP with undead_immortal
    const r1 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(
      r1.events.some((e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "undead_damned")
    ).toBe(true);
    expect(undead.hp).toBe(1);
    expect(hasStatus(undead, "undead_immortal")).toBe(true);
    expect(state.phase).toBe("AWAITING_ACTION");

    // Round 2: Undead is immortal during the round, gets to act, then collapses at end of Round 2
    const r2 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(r2.events.some((e) => e.type === "ABILITY_USED" && e.side === "enemy")).toBe(true);
    expect(
      r2.events.some(
        (e) => e.type === "UNIT_KO" && e.side === "enemy" && e.reason === "undead_expired"
      )
    ).toBe(true);
    expect(state.phase).toBe("FINISHED");
    expect(state.winner).toBe("player");
  });
});

describe("Round Pipeline, Speed Ties, Stun Agency, Boss Rules & Determinism", () => {
  const pack = loadRealPack();

  it("breaks speed ties deterministically via Mulberry32 PRNG", () => {
    const winners = new Set<string>();
    for (let seed = 1; seed <= 30; seed++) {
      const state = createBattle(pack, {
        encounterId: "ashmere:dock-rivals",
        // Surveyor speed 8 Lv1 vs Dock-Enforcer speed 7 Lv2 -> let's force exact tie
        playerSquad: [{ unitId: "ashmere:surveyor", level: 2 }],
        seed
      });
      getActiveUnit(state, "player").speed = 15;
      getActiveUnit(state, "enemy").speed = 15;

      const res = resolveRound(
        state,
        pack,
        { type: "ABILITY", abilityIndex: 0 },
        { type: "ABILITY", abilityIndex: 0 }
      );
      const start = res.events.find((e) => e.type === "ROUND_START");
      expect(start && start.type === "ROUND_START" ? start.speedTie : false).toBe(true);
      if (start && start.type === "ROUND_START") {
        winners.add(start.firstSide);
      }
    }
    expect(winners).toEqual(new Set(["player", "enemy"]));
  });

  it("enforces Stunned Pass Turn / Swap with reserves, Auto-Skip without reserves, and 2-round Stun Immunity", () => {
    // Case 1: Player stunned with reserves -> abilities disabled, Swap + Pass enabled
    const state = createBattle(pack, {
      encounterId: "ashmere:dock-rivals",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 2 },
        { unitId: "ashmere:lantern-jack", level: 2 }
      ],
      seed: 7
    });
    // Force player faster so enemy concuss lands AFTER player acts -> stuns player for Round 2
    getActiveUnit(state, "player").speed = 30;
    getActiveUnit(state, "enemy").speed = 5;

    resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 }, // strike
      { type: "ABILITY", abilityIndex: 2 } // concuss
    );

    const legal = getLegalActions(state, "player", pack);
    expect(legal.isStunned).toBe(true);
    expect(legal.canUseAbility).toEqual([false, false, false]);
    expect(legal.legalSwapIndices).toEqual([1]);
    expect(legal.canPass).toBe(true);
    expect(legal.autoSkip).toBe(false);

    // Player chooses to Pass Turn (absorb hit)
    const r2 = resolveRound(
      state,
      pack,
      { type: "PASS" },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(r2.events.some((e) => e.type === "TURN_PASSED" && e.side === "player")).toBe(true);
    // Recovering from Stun grants 2 rounds of stun_immune
    expect(hasStatus(getActiveUnit(state, "player"), "stun_immune")).toBe(true);

    // Follow-up concuss on Round 3 is blocked by stun_immune
    getActiveUnit(state, "enemy").cooldowns[2] = 0;
    const r3 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 2 }
    );
    expect(
      r3.events.some(
        (e) =>
          e.type === "STATUS_IMMUNE" &&
          e.side === "player" &&
          e.statusId === "stunned" &&
          e.reason === "stun_immune"
      )
    ).toBe(true);

    // Case 2: Solo player stunned -> autoSkip = true -> TURN_SKIPPED
    const solo = createBattle(pack, {
      encounterId: "ashmere:dock-rivals",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 2 }],
      seed: 7
    });
    getActiveUnit(solo, "player").speed = 30;
    getActiveUnit(solo, "enemy").speed = 5;
    resolveRound(
      solo,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 2 }
    );
    const soloLegal = getLegalActions(solo, "player", pack);
    expect(soloLegal.autoSkip).toBe(true);

    const soloR2 = resolveRound(solo, pack, undefined, { type: "ABILITY", abilityIndex: 0 });
    expect(soloR2.events.some((e) => e.type === "TURN_SKIPPED" && e.side === "player")).toBe(true);
  });

  it("enforces Boss 50% DR and Boss Stun Immunity on Hull-Peeler", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:hull-peeler-boss",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 2 }],
      seed: 99
    });
    const boss = getActiveUnit(state, "enemy");
    expect(boss.isBoss).toBe(true);
    expect(boss.bossDamageReduction).toBe(0.5);

    const res = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 2 }, // concuss (base 15, power 16 -> 27 * 0.5 = 13.5 -> 14)
      { type: "ABILITY", abilityIndex: 0 }
    );
    const dmg = res.events.find((e) => e.type === "DAMAGE" && e.targetSide === "enemy");
    expect(dmg && dmg.type === "DAMAGE" ? dmg.reducedByBoss : false).toBe(true);
    expect(dmg && dmg.type === "DAMAGE" ? dmg.amount : 0).toBe(14);
    expect(
      res.events.some(
        (e) => e.type === "STATUS_IMMUNE" && e.side === "enemy" && e.reason === "boss"
      )
    ).toBe(true);
  });

  it("supports Deflection priority +1, Forced Swap with 2+ reserves, and Hard Mode 0-standing 1 HP rally", () => {
    // Hard Mode 0-standing rally
    const rallied = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 1, hp: 0 },
        { unitId: "ashmere:lantern-jack", level: 1, hp: 0 },
        { unitId: "ashmere:ash-wisp", level: 1, hp: 0 }
      ],
      seed: 1
    });
    expect(rallied.player.units.every((u) => u.hp === 1)).toBe(true);

    // Deflection (priority +1) acts before faster enemy and avoids attack
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 1 },
        { unitId: "ashmere:lantern-jack", level: 1 },
        { unitId: "ashmere:ash-wisp", level: 1 }
      ],
      seed: 1
    });
    getActiveUnit(state, "player").speed = 1;
    getActiveUnit(state, "enemy").speed = 50;

    const r1 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 1 }, // deflection (priority +1)
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(
      r1.events.some((e) => e.type === "ATTACK_MISSED" && e.reason === "deflected")
    ).toBe(true);

    // Forced swap when player active is KO'd with 2 living reserves
    getActiveUnit(state, "player").hp = 1;
    const r2 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(r2.phase).toBe("AWAITING_FORCED_SWAP");
    expect(
      r2.events.some((e) => e.type === "FORCED_SWAP_REQUIRED" && e.legalSwapIndices.length === 2)
    ).toBe(true);

    const swapRes = submitForcedSwap(state, 2);
    expect(swapRes.phase).toBe("AWAITING_ACTION");
    expect(state.player.activeIndex).toBe(2);
  });

  it("handles Darkness + Nocturnal Strike, Scorched Earth + Conflagrate, and Whirlpool delayed hit", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:dock-rivals",
      playerSquad: [
        { unitId: "ashmere:ash-wisp", level: 2 },
        { unitId: "ashmere:brine-hound", level: 2 }
      ],
      seed: 12
    });
    // Cast Call Darkness
    resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 1 }, // darkness
      { type: "ABILITY", abilityIndex: 1 }
    );
    expect(state.weather?.id).toBe("darkness");
    expect(state.weather?.name).toBe("Sea-Fog");

    // Nocturnal Strike has 100% accuracy and double base (50) in Darkness
    const wisp = getActiveUnit(state, "player");
    const nocturnal = pack.getAbility("nocturnal_strike");
    expect(getEffectiveAccuracy(state, wisp, nocturnal, pack)).toBe(100);

    const r2 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 2 }, // nocturnal_strike
      { type: "ABILITY", abilityIndex: 0 }
    );
    const dmg = r2.events.find((e) => e.type === "DAMAGE" && e.abilityId === "nocturnal_strike");
    expect(dmg && dmg.type === "DAMAGE" ? dmg.amount : 0).toBeGreaterThanOrEqual(80);

    // Swap to Brine-Ooze (whirlpool), clear Sea-Fog (-10% acc), and queue Whirlpool (erupts after 2 rounds)
    state.weather = null;
    state.enemy.units[0]!.hp = 500;
    state.enemy.units[0]!.maxHp = 500;
    state.player.units[1]!.abilities[2] = "whirlpool";
    resolveRound(state, pack, { type: "SWAP", targetIndex: 1 }, { type: "ABILITY", abilityIndex: 0 });
    const r4 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 2 }, // whirlpool
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(r4.events.some((e) => e.type === "DELAYED_STRIKE_QUEUED")).toBe(true);
    // Still waiting after Round 4 (1 round remaining)
    expect(r4.events.some((e) => e.type === "DAMAGE" && e.sourceKind === "delayed")).toBe(false);

    // Round 5: Whirlpool erupts!
    const r5 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(r5.events.some((e) => e.type === "DAMAGE" && e.sourceKind === "delayed")).toBe(true);
  });

  it("replays an entire battle with bit-for-bit identical TurnEvent logs given the same seed", () => {
    const runSim = (seed: number) => {
      const state = createBattle(pack, {
        encounterId: "ashmere:refinery-skirmish",
        playerSquad: [
          { unitId: "ashmere:surveyor", level: 2 },
          { unitId: "ashmere:lantern-jack", level: 2 },
          { unitId: "ashmere:brine-hound", level: 2 }
        ],
        seed
      });
      const allEvents = [];
      let safety = 0;
      while (state.phase !== "FINISHED" && safety < 50) {
        safety++;
        if (state.phase === "AWAITING_FORCED_SWAP") {
          const legal = getLegalActions(state, "player", pack);
          const res = submitForcedSwap(state, legal.legalSwapIndices[0]!);
          allEvents.push(...res.events);
          continue;
        }
        const legal = getLegalActions(state, "player", pack);
        const action = legal.autoSkip
          ? undefined
          : legal.canUseAbility[0]
            ? ({ type: "ABILITY", abilityIndex: 0 } as const)
            : ({ type: "PASS" } as const);
        const res = resolveRound(state, pack, action);
        allEvents.push(...res.events);
      }
      return {
        winner: state.winner,
        round: state.round,
        events: allEvents
      };
    };

    const run1 = runSim(20261212);
    const run2 = runSim(20261212);
    expect(run1.winner).toBe("player");
    expect(run1).toEqual(run2);
  });

  it("scales skirmish enemy levels and trims stats for undersized squads", () => {
    const fullLv2 = createBattle(pack, {
      encounterId: "ashmere:dock-rivals",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 2 },
        { unitId: "ashmere:lantern-jack", level: 2 },
        { unitId: "ashmere:sluice-crow", level: 2 }
      ],
      seed: 101
    });
    const early2UnitLv1 = createBattle(pack, {
      encounterId: "ashmere:dock-rivals",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 1 },
        { unitId: "ashmere:sluice-crow", level: 1 }
      ],
      seed: 101
    });
    expect(fullLv2.enemy.units[0]!.level).toBe(2);
    expect(early2UnitLv1.enemy.units[0]!.level).toBe(1);
    expect(early2UnitLv1.enemy.units[0]!.maxHp).toBeLessThan(fullLv2.enemy.units[0]!.maxHp);
  });

  it("grants Braced (50% DR) on voluntary swap", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 1 },
        { unitId: "ashmere:brine-hound", level: 1 },
        { unitId: "ashmere:sluice-crow", level: 1 }
      ],
      seed: 42
    });
    const r1 = resolveRound(
      state,
      pack,
      { type: "SWAP", targetIndex: 1 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(
      r1.events.some((e) => e.type === "STATUS_APPLIED" && e.statusId === "braced" && e.side === "player")
    ).toBe(true);
    // Braced halves incoming damage on the swap-in round and expires at end of round
    expect(hasStatus(getActiveUnit(state, "player"), "braced")).toBe(false);
  });

  it("supports universal Field Draught self-heal with per-companion 3-turn cooldown", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 1 },
        { unitId: "ashmere:sluice-crow", level: 1 },
        { unitId: "ashmere:brine-hound", level: 1 }
      ],
      seed: 77
    });
    const surveyor = getActiveUnit(state, "player");
    surveyor.hp = 60;

    const r1 = resolveRound(state, pack, { type: "HEAL" }, { type: "ABILITY", abilityIndex: 0 });
    const healEv = r1.events.find(
      (e) => e.type === "HEAL" && e.side === "player" && e.abilityId === "field_draught"
    );
    expect(healEv && healEv.type === "HEAL" ? healEv.amount : 0).toBe(Math.round(surveyor.maxHp * 0.35));
    expect(surveyor.healCooldown).toBe(3);
    expect(getLegalActions(state, "player", pack).canHeal).toBe(false);
    // Reserve companion still has Field Draught ready
    expect(state.player.units[1]!.healCooldown).toBe(0);
  });

  it("allows Brine-Hound Tidal Salve to heal a benched ally (The Surveyor) on the backline", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [
        { unitId: "ashmere:brine-hound", level: 1 },
        { unitId: "ashmere:surveyor", level: 1 },
        { unitId: "ashmere:sluice-crow", level: 1 }
      ],
      seed: 88
    });
    const surveyor = state.player.units[1]!;
    surveyor.hp = 70;

    // Brine-Hound casts Tidal Salve (slot 2) targeting benched Surveyor (index 1)
    const r1 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 2, allyTargetIndex: 1 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(hasStatus(surveyor, "tidal_salve")).toBe(true);
    const backlineHeal = r1.events.find(
      (e) => e.type === "HEAL" && e.unitId === "ashmere:surveyor" && e.statusId === "tidal_salve"
    );
    expect(backlineHeal && backlineHeal.type === "HEAL" ? backlineHeal.amount : 0).toBe(
      Math.round(surveyor.maxHp * 0.18)
    );
    expect(surveyor.hp).toBe(70 + Math.round(surveyor.maxHp * 0.18));
  });

  it("preserves Surveyor hpMultiplier: 2.0 across XP level-up stats in BATTLE_END", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 1 }],
      seed: 99
    });
    const surveyor = getActiveUnit(state, "player");
    expect(surveyor.maxHp).toBe(280);

    // KO all enemies on turn 1 so BATTLE_END fires with 180 XP -> Lv 1 -> Lv 2
    for (const enemy of state.enemy.units) {
      enemy.hp = 1;
    }
    state.enemy.units = [state.enemy.units[0]!];
    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 }, { type: "ABILITY", abilityIndex: 0 });
    const endEv = r1.events.find((e) => e.type === "BATTLE_END");
    expect(endEv && endEv.type === "BATTLE_END" ? endEv.winner : null).toBe("player");
    const xpRes = endEv && endEv.type === "BATTLE_END" ? endEv.xpResults[0]! : undefined;
    expect(xpRes?.oldStats.maxHp).toBe(280);
    expect(xpRes?.newStats.maxHp).toBe(360);
  });

  it("matches previewAbilityDamage with live damage against a Braced (50% DR) defender", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 2 },
        { unitId: "ashmere:lantern-jack", level: 2 },
        { unitId: "ashmere:brine-hound", level: 2 }
      ],
      seed: 123
    });
    const attacker = getActiveUnit(state, "player");
    const defender = getActiveUnit(state, "enemy");
    const strike = pack.getAbility("strike");

    const normalPreview = previewAbilityDamage(state, attacker, defender, strike, pack);
    defender.statuses.push({ id: "braced", duration: 1 });
    const bracedPreview = previewAbilityDamage(state, attacker, defender, strike, pack);

    expect(bracedPreview.estimatedDamage).toBe(Math.round(normalPreview.estimatedDamage * 0.5));

    // Verify live Strike against Braced matches bracedPreview
    const res = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 }, { type: "ABILITY", abilityIndex: 0 });
    const dmgEv = res.events.find((e) => e.type === "DAMAGE" && e.sourceSide === "player");
    expect(dmgEv && dmgEv.type === "DAMAGE" ? dmgEv.amount : 0).toBe(bracedPreview.estimatedDamage);
  });
});
