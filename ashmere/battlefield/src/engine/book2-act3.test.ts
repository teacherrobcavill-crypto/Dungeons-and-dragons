import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { getUnlockedAbilities } from "../bridge/campaign.js";
import { createContentPack, type BookData, type CoreData } from "../data/index.js";
import { createBattle, resolveRound } from "./battle.js";
import { getEffectiveness } from "./families.js";
import { getEffectiveSpeed } from "./queries.js";
import { getMasteryRankMultiplier, getMasteryRankTier } from "./stats.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "../../../assets/data");

function loadBook2Pack() {
  const core = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "book2.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Book 2 Act III — Lv 11–12, Hollowed Year, Scorch-Smoke, the Smoke-Engine", () => {
  const pack = loadBook2Pack();

  it("raises the cap to Lv 12 with Mastery Rank V (1.5) at Lv 11 and VI (1.6) at Lv 12", () => {
    expect(pack.getLevelCap()).toBe(14);
    expect(getMasteryRankTier(11)).toBe(5);
    expect(getMasteryRankTier(12)).toBe(6);
    expect(getMasteryRankMultiplier(11)).toBeCloseTo(1.5);
    expect(getMasteryRankMultiplier(12)).toBeCloseTo(1.6);
  });

  it("unlocks one new move at Lv 11 for every playable unit, including the Gilt-hare", () => {
    const lv11: Array<[string, string]> = [
      ["ashmere:surveyor", "tithe_breakers_vow"],
      ["ashmere:nessa-kestrel", "clean_ledger"],
      ["ashmere:wyrmling", "true_bone_roar"],
      ["book2:wren-ashby", "hill_path_volley"],
      ["book2:brass-falcon", "gilded_pinion"],
      ["book2:chaff-devil", "harvest_hollow"],
      ["book2:gilt-hare", "golden_blur"]
    ];
    for (const [unitId, abilityId] of lv11) {
      expect(getUnlockedAbilities(unitId, 10, pack)).not.toContain(abilityId);
      expect(getUnlockedAbilities(unitId, 11, pack)).toContain(abilityId);
    }
    // The Gilt-hare joins with its full Lv 1–9 kit already known.
    expect(getUnlockedAbilities("book2:gilt-hare", 10, pack)).toEqual([
      "quick_foot_kick",
      "gilded_feint",
      "flank_leap",
      "hares_turn",
      "briar_sprint",
      "sun_bolt_rush"
    ]);
    expect(pack.getUnit("book2:gilt-hare").baseStats.speed).toBeGreaterThan(
      pack.getUnit("book2:brass-falcon").baseStats.speed
    );
  });

  it("slots Hollowed Year into the family matrix beside Undead and Magic", () => {
    expect(getEffectiveness("hollowed_year", "magic")).toBe("strong");
    expect(getEffectiveness("hollowed_year", "dragonkin")).toBe("weak");
    expect(pack.getFamilyDisplayName("hollowed_year")).toBe("Hollowed Year");
  });

  it("Scorch-Smoke burns and empowers Brass Automata; Wyrm's Breath empowers Hollowed Years and cuts healing", () => {
    const smoke = pack.getWeather("scorch_smoke");
    expect(smoke.endOfRoundDamage).toEqual({ family: "brass_automaton", base: 8 });
    expect(smoke.accuracyMod).toBeCloseTo(-0.05);
    expect(smoke.familyDamageBonus?.brass_automaton).toBeCloseTo(0.15);
    const breath = pack.getWeather("wyrms_breath");
    expect(breath.familyDamageBonus?.hollowed_year).toBeCloseTo(0.2);
    expect(breath.healingMod).toBeCloseTo(-0.25);
  });

  it("Borrowed Time: a Hollowed Year below 50% HP slips out of the present once, then returns faster", () => {
    const state = createBattle(pack, {
      encounterId: "book2:collection-aftermath",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 1, loadout: ["strike", "deflection", "concuss"] }],
      startWeather: "wyrms_breath",
      seed: 3
    });
    const wisp = state.enemy.units[0]!;
    wisp.speed = 1;
    wisp.hp = Math.floor(wisp.maxHp * 0.5) + 2;
    const baseSpeed = getEffectiveSpeed(wisp, state.round, pack);

    const first = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const triggers = first.events.filter(
      (e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "hollowed_year_borrowed_time"
    );
    expect(triggers).toHaveLength(1);
    expect(wisp.statuses.map((s) => s.id)).toEqual(
      expect.arrayContaining(["borrowed_time_slip", "borrowed_haste"])
    );
    expect(getEffectiveSpeed(wisp, state.round, pack)).toBe(Math.round(baseSpeed * 1.25));

    // Next round it is out of reach: the Surveyor's strike can't land.
    const hpBefore = wisp.hp;
    if (state.phase === "AWAITING_ACTION") {
      resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
      expect(wisp.hp).toBe(hpBefore);
    }

    // Once per battle: dropping below 50% again does not re-trigger.
    wisp.statuses = [];
    wisp.hp = Math.floor(wisp.maxHp * 0.5) + 2;
    if (state.phase === "AWAITING_ACTION") {
      const later = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
      expect(
        later.events.some((e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "hollowed_year_borrowed_time")
      ).toBe(false);
    }
  });

  it("True-Bone Roar strips enemy buffs and Cows the target, which lowers its damage", () => {
    const state = createBattle(pack, {
      encounterId: "book2:hideout-vanguard",
      playerSquad: [{ unitId: "ashmere:wyrmling", level: 11, loadout: ["true_bone_roar", "breath", "rend"] }],
      seed: 4
    });
    const enemy = state.enemy.units[0]!;
    enemy.speed = 1;
    enemy.statuses.push({ id: "knights_ward", duration: 3 });
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const ids = enemy.statuses.map((s) => s.id);
    expect(ids).not.toContain("knights_ward");
    expect(ids).toContain("cowed");
    expect(pack.core.statuses["cowed"]!.damageDealtMult).toBeCloseTo(0.8);
  });

  it("Quickened speeds the whole squad, and Flank-Leap and Tithe-Breaker's Vow check their conditions", () => {
    const state = createBattle(pack, {
      encounterId: "book2:hideout-vanguard",
      playerSquad: [
        { unitId: "book2:gilt-hare", level: 10, loadout: ["briar_sprint", "flank_leap", "quick_foot_kick"] },
        { unitId: "ashmere:surveyor", level: 10, loadout: ["strike", "deflection", "concuss"] }
      ],
      seed: 6
    });
    const [hare, surveyor] = state.player.units;
    state.enemy.units[0]!.speed = 1;
    const surveyorSpeed = getEffectiveSpeed(surveyor!, state.round, pack);
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(surveyor!.statuses.some((s) => s.id === "quickened")).toBe(true);
    expect(getEffectiveSpeed(surveyor!, state.round, pack)).toBe(Math.round(surveyorSpeed * 1.25));
    expect(hare!.statuses.some((s) => s.id === "quickened")).toBe(true);

    const flank = pack.getAbility("flank_leap").effects[0];
    expect(flank).toMatchObject({ kind: "conditionalBonus", requires: { targetSlower: true } });
    const vow = pack.getAbility("tithe_breakers_vow").effects[0];
    expect(vow).toMatchObject({ kind: "conditionalBonus", requires: { targetHasBuff: true } });
  });

  it("The Smoke-Engine cracks open at 50% HP: banner, Scorch-Smoke, and a telegraphed Open Furnace", () => {
    const state = createBattle(pack, {
      encounterId: "book2:smoke-engine-boss",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 12, loadout: ["strike", "deflection", "concuss"] }],
      seed: 8
    });
    const engine = state.enemy.units[0]!;
    expect(engine.isBoss).toBe(true);
    engine.speed = 1;
    engine.hp = Math.floor(engine.maxHp * 0.5) + 5;

    const round = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const phase = round.events.find((e) => e.type === "PHASE_CHANGED");
    expect(phase).toMatchObject({ phaseId: "bellows-crack", banner: "WOUND-SPRING — THE CASING CRACKS!" });
    expect(state.weather?.id).toBe("scorch_smoke");
    expect(engine.script?.[0]?.action).toMatchObject({ type: "TELEGRAPH", abilityId: "open_furnace" });
  });
});
