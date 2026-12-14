import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createContentPack } from "../data/loader.js";
import type { BookData, CoreData } from "../data/types.js";
import { createBattle, resolveRound } from "./battle.js";
import { getActiveUnit } from "./queries.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function loadBook3Pack() {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "book3.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Book 3 Acts III & IV: The Queen's Refusal & The Solstice Dais", () => {
  it("supports Rime-Hare pet kit (priority kick, frost-flake echo mark, hush hop)", () => {
    const pack = loadBook3Pack();
    const state = createBattle(pack, {
      encounterId: "book3:dais-echo-skirmish",
      startWeather: "rime_hush",
      seed: 31,
      playerSquad: [
        { unitId: "book3:rime-hare", level: 16 },
        { unitId: "book3:seren-frostbell", level: 16 },
        { unitId: "ashmere:surveyor", level: 16 }
      ]
    });

    expect(state.player.units[0]!.unitId).toBe("book3:rime-hare");
    expect(state.player.units[0]!.family).toBe("glass_frozen");

    // Frost-Flake Echo (index 1) applies Marked
    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    expect(r1.events.some((e) => e.type === "STATUS_APPLIED" && e.statusId === "marked")).toBe(true);
  });

  it("triggers The Grand Carillon Phase 2 with Bell-Fog and cracked sprite under 50% HP", () => {
    const pack = loadBook3Pack();
    const state = createBattle(pack, {
      encounterId: "book3:grand-carillon",
      startWeather: "star_clear",
      seed: 77,
      playerSquad: [
        { unitId: "ashmere:wyrmling", level: 17 },
        { unitId: "book3:seren-frostbell", level: 17 },
        { unitId: "ashmere:surveyor", level: 17 }
      ]
    });

    const carillon = state.enemy.units[0]!;
    expect(carillon.isBoss).toBe(true);
    carillon.hp = Math.floor(carillon.maxHp * 0.51);
    const res = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const phaseEv = res.events.find((e) => e.type === "PHASE_CHANGED");

    expect(phaseEv).toBeDefined();
    if (phaseEv && phaseEv.type === "PHASE_CHANGED") {
      expect(phaseEv.phaseId).toBe("carillon_cracked");
    }
    expect(state.weather?.id).toBe("bell_fog");
  });

  it("supports Act IV objective finale: invulnerable Unnamed Sovereign and Sworn Seren free anchor", () => {
    const pack = loadBook3Pack();
    const state = createBattle(pack, {
      encounterId: "book3:solstice-dais-finale",
      startWeather: "rime_hush",
      startObjectivesBroken: 1,
      seed: 88,
      playerSquad: [
        {
          unitId: "ashmere:surveyor",
          level: 18,
          rank: 2.0,
          loadout: ["concuss", "strike", "deflection"]
        },
        { unitId: "book3:seren-frostbell", level: 18, rank: 2.0 }
      ]
    });

    expect(state.objectiveCount).toBe(3);
    expect(state.objectivesBroken).toBe(1);

    // Unnamed Sovereign (slot 1) is invulnerable (0 dmg) yet staggerable
    state.enemy.activeIndex = 1;
    const sovereign = getActiveUnit(state, "enemy");
    expect(sovereign.invulnerable).toBe(true);
    const startHp = sovereign.hp;

    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(sovereign.hp).toBe(startHp);
    expect(
      r1.events.some(
        (e) =>
          e.type === "PASSIVE_TRIGGERED" &&
          e.passive === "invulnerable" &&
          e.unitId === "book3:unnamed-sovereign"
      )
    ).toBe(true);

    // Ringing remaining 2 Silent Season-Anchors wins immediately
    const anchor = state.enemy.units[0]!;
    state.enemy.activeIndex = 0;
    anchor.hp = 1;
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    expect(state.objectivesBroken).toBe(2);
    expect(state.phase).toBe("AWAITING_ACTION");

    state.enemy.activeIndex = 0;
    anchor.hp = 1;
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    expect(state.objectivesBroken).toBe(3);
    expect(state.phase).toBe("FINISHED");
    expect(state.winner).toBe("player");
  });
});
