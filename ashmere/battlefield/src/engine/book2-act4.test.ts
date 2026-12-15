import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { createContentPack } from "../data/loader.js";
import type { BookData, CoreData } from "../data/types.js";
import { formatMasteryRankBadge, formatMasteryRankSheetLine } from "../hud/formatters.js";
import { createBattle, resolveRound } from "./battle.js";
import { getActiveUnit, hasStatus } from "./queries.js";
import { getMasteryRankMultiplier, getMasteryRankTier } from "./stats.js";

const DATA_DIR = resolve(__dirname, "../../../assets/data");
const core = JSON.parse(readFileSync(resolve(DATA_DIR, "core.json"), "utf8")) as CoreData;
const book2 = JSON.parse(readFileSync(resolve(DATA_DIR, "book2.json"), "utf8")) as BookData;
const pack = createContentPack(core, book2);

describe("Book 2 Act IV: The Living Hoard combat additions", () => {
  it("raises levelCap to 14 with Mastery Rank VII (1.7) and VIII (1.8) HUD/Sheet labels", () => {
    expect(pack.getLevelCap()).toBe(14);
    expect(getMasteryRankTier(13)).toBe(7);
    expect(getMasteryRankTier(14)).toBe(8);
    expect(getMasteryRankMultiplier(13)).toBeCloseTo(1.7);
    expect(getMasteryRankMultiplier(14)).toBeCloseTo(1.8);
    expect(formatMasteryRankBadge(13)).toBe("VII");
    expect(formatMasteryRankBadge(14)).toBe("VIII");
    expect(formatMasteryRankSheetLine(7)).toBe(
      "Mastery Rank VII — a master's boost to Power and Speed"
    );
    expect(formatMasteryRankSheetLine(8)).toBe(
      "Mastery Rank VIII — a master's boost to Power and Speed"
    );
  });

  it("loads Act IV arenas, units, and encounters cleanly", () => {
    expect(pack.getArena("inside-the-hill").backdrop).toBe(
      "assets/art/wyrmtithe/arenas/inside-the-hill-battle.webp"
    );
    expect(pack.getArena("living-hoard").backdrop).toBe(
      "assets/art/wyrmtithe/arenas/living-hoard-battle.webp"
    );
    expect(pack.getUnit("book2:harvest-root").family).toBe("harvest_born");
    expect(pack.getUnit("book2:collection-line").isObjectiveTarget).toBe(true);
    expect(pack.getEncounter("book2:hill-hollowed-skirmish").enemies).toHaveLength(3);
    expect(pack.getEncounter("book2:hill-roots-skirmish").enemies).toHaveLength(3);
    const finale = pack.getEncounter("book2:living-hoard-finale");
    expect(finale.objectiveCount).toBe(3);
    expect(finale.enemies[1]?.invulnerable).toBe(true);
  });

  it("Grey Knight is invulnerable (0 dmg) but still staggerable by concuss", () => {
    const state = createBattle(pack, {
      encounterId: "book2:living-hoard-finale",
      playerSquad: [
        {
          unitId: "ashmere:surveyor",
          level: 14,
          rank: 1.8,
          loadout: ["concuss", "strike", "deflection"]
        }
      ],
      seed: 42,
      startWeather: "wyrms_breath"
    });
    // Swap enemy active to the invulnerable Grey Knight (slot 1)
    state.enemy.activeIndex = 1;
    const knight = getActiveUnit(state, "enemy");
    expect(knight.invulnerable).toBe(true);
    const startHp = knight.hp;

    // Player uses concuss (slot 0) on the Grey Knight
    const res = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(knight.hp).toBe(startHp);
    expect(
      res.events.some(
        (e) =>
          e.type === "PASSIVE_TRIGGERED" &&
          e.passive === "invulnerable" &&
          e.unitId === "book2:grey-knight"
      )
    ).toBe(true);
    // Stun/stagger applied (concuss applies stunned for 1 round, ticked/active or reflected in events)
    expect(
      res.events.some(
        (e) => e.type === "STATUS_APPLIED" && e.statusId === "stunned" && e.side === "enemy"
      )
    ).toBe(true);
  });

  it("Collection-Line does not trigger Borrowed Time evasion and breaking 3 lines wins immediately", () => {
    const state = createBattle(pack, {
      encounterId: "book2:living-hoard-finale",
      playerSquad: [
        {
          unitId: "ashmere:surveyor",
          level: 14,
          rank: 1.8,
          loadout: ["strike", "deflection", "concuss"]
        }
      ],
      seed: 99,
      startWeather: "wyrms_breath"
    });
    expect(state.objectiveCount).toBe(3);
    expect(state.objectivesBroken).toBe(0);

    const line = state.enemy.units[0]!;
    // Drop below 50% HP: Borrowed Time must NOT trigger on objective targets
    line.hp = Math.floor(line.maxHp * 0.4);
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(hasStatus(line, "borrowed_time_slip")).toBe(false);

    // Break Line 1 -> objectivesBroken = 1, line refills & Grey Knight steps forward
    state.enemy.activeIndex = 0;
    line.hp = 1;
    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(state.objectivesBroken).toBe(1);
    expect(state.phase).toBe("AWAITING_ACTION");
    expect(r1.events.some((e) => e.type === "OBJECTIVE_PROGRESS" && e.broken === 1)).toBe(true);
    expect(state.enemy.activeIndex).toBe(1); // Grey Knight steps forward

    // Break Line 2 -> objectivesBroken = 2
    state.enemy.activeIndex = 0;
    line.hp = 1;
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(state.objectivesBroken).toBe(2);
    expect(state.phase).toBe("AWAITING_ACTION");

    // Break Line 3 -> instant Victory while Grey Knight is still at full HP
    state.enemy.activeIndex = 0;
    line.hp = 1;
    const r3 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(state.objectivesBroken).toBe(3);
    expect(state.phase).toBe("FINISHED");
    expect(state.winner).toBe("player");
    expect(state.enemy.units[1]!.hp).toBe(state.enemy.units[1]!.maxHp);
    expect(r3.events.some((e) => e.type === "BATTLE_END" && e.winner === "player")).toBe(true);
  });

  it("supports Sworn Wren startObjectivesBroken: 1 so only 2 lines remain to win", () => {
    const state = createBattle(pack, {
      encounterId: "book2:living-hoard-finale",
      playerSquad: [
        {
          unitId: "ashmere:surveyor",
          level: 14,
          rank: 1.8,
          loadout: ["strike", "deflection", "concuss"]
        }
      ],
      seed: 7,
      startWeather: "wyrms_breath",
      startObjectivesBroken: 1
    });
    expect(state.objectivesBroken).toBe(1);

    const line = state.enemy.units[0]!;
    state.enemy.activeIndex = 0;
    line.hp = 1;
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(state.objectivesBroken).toBe(2);
    expect(state.phase).toBe("AWAITING_ACTION");

    state.enemy.activeIndex = 0;
    line.hp = 1;
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(state.objectivesBroken).toBe(3);
    expect(state.phase).toBe("FINISHED");
    expect(state.winner).toBe("player");
  });
});
