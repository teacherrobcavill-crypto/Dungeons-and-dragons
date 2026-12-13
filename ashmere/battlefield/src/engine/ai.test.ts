import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createContentPack, type BookData, type ContentPack, type CoreData } from "../data/index.js";
import {
  chooseAiAction,
  createBattle,
  getActiveUnit,
  resolveRound
} from "./index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function loadRealPack(): ContentPack {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "ashmere.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("AI Profiles (wild, tactical, scripted)", () => {
  const pack = loadRealPack();

  it("wild AI selects uniformly among legal abilities deterministically", () => {
    const chosen = new Set<number>();
    for (let seed = 1; seed <= 40; seed++) {
      const state = createBattle(pack, {
        encounterId: "ashmere:refinery-skirmish",
        playerSquad: [{ unitId: "ashmere:surveyor", level: 1 }],
        seed
      });
      const act = chooseAiAction(state, "enemy", pack);
      expect(act.type).toBe("ABILITY");
      if (act.type === "ABILITY") chosen.add(act.abilityIndex);
    }
    expect(chosen).toEqual(new Set([0, 1, 2]));
  });

  it("tactical AI prioritizes healing when low HP and lethal finishes when opponent is low", () => {
    // Low HP Dock-Enforcer (abilities: strike, mend, concuss) should choose mend (slot 1)
    const state = createBattle(pack, {
      encounterId: "ashmere:dock-rivals",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 2 }],
      seed: 10
    });
    const enforcer = getActiveUnit(state, "enemy");
    enforcer.hp = Math.floor(enforcer.maxHp * 0.25);

    const lowHpChoice = chooseAiAction(state, "enemy", pack);
    expect(lowHpChoice).toEqual({ type: "ABILITY", abilityIndex: 1 });

    // When opponent is at 5 HP, tactical AI prioritizes lethal strike (slot 0) over heal
    getActiveUnit(state, "player").hp = 5;
    const lethalChoice = chooseAiAction(state, "enemy", pack);
    expect(lethalChoice).toEqual({ type: "ABILITY", abilityIndex: 0 });
  });

  it("scripted AI executes Hull-Peeler Boss script rules and falls back to tactical", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:hull-peeler-boss",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 3 },
        { unitId: "ashmere:lantern-jack", level: 3 }
      ],
      seed: 42
    });

    // Turn 1: rule { when: { turn: 1 }, action: darkness } -> slot 1
    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(
      r1.events.some(
        (e) => e.type === "ABILITY_USED" && e.side === "enemy" && e.abilityId === "darkness"
      )
    ).toBe(true);
    expect(state.weather?.id).toBe("darkness");

    // Turn 2: no script rule matches (darkness is active, turn != 1, 2 % 3 != 0) -> tactical fallback
    const r2 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(
      r2.events.some((e) => e.type === "ABILITY_USED" && e.side === "enemy")
    ).toBe(true);

    // Turn 3: ensure nocturnal_strike is off cooldown and verify rule { turnMod: 3, remainder: 0 }
    getActiveUnit(state, "enemy").cooldowns[2] = 0;
    const r3 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(
      r3.events.some(
        (e) =>
          e.type === "ABILITY_USED" &&
          e.side === "enemy" &&
          e.abilityId === "nocturnal_strike"
      )
    ).toBe(true);
  });

  it("scripted AI supports hpBelowPct + once: true rules", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:hull-peeler-boss",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 3 }],
      seed: 1
    });
    const boss = getActiveUnit(state, "enemy");
    boss.script = [
      {
        when: { hpBelowPct: 50, once: true },
        action: { type: "ABILITY", abilityId: "darkness" }
      }
    ];
    boss.hp = Math.floor(boss.maxHp * 0.4);

    // First time below 50% -> fires darkness
    const first = chooseAiAction(state, "enemy", pack);
    expect(first).toEqual({ type: "ABILITY", abilityIndex: 1 });
    expect(boss.firedScriptRules).toEqual([0]);

    // Second time -> rule already fired, falls back to tactical (not forced to darkness if weather active)
    state.weather = { id: "darkness", name: "Sea-Fog", roundsRemaining: 5 };
    const second = chooseAiAction(state, "enemy", pack);
    expect(second).not.toEqual({ type: "ABILITY", abilityIndex: 1 });
  });
});
