import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createContentPack } from "../data/loader.js";
import type { BookData, CoreData } from "../data/types.js";
import { createBattle, resolveRound } from "./battle.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function loadBook3Pack() {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "book3.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Book 3 Act II: The Bell-Ledger combat additions", () => {
  it("supports Thornfox recruitment unit and snare/deflect kit", () => {
    const pack = loadBook3Pack();
    const state = createBattle(pack, {
      encounterId: "book3:joren-weir-clash",
      startWeather: "star_clear",
      seed: 42,
      playerSquad: [
        { unitId: "book3:thornfox", level: 14, trinketId: "tithe-scale-coin" },
        { unitId: "book3:seren-frostbell", level: 14 },
        { unitId: "ashmere:surveyor", level: 14 }
      ]
    });

    expect(state.player.units[0]!.unitId).toBe("book3:thornfox");
    expect(state.player.units[0]!.family).toBe("beast");

    // Use Frost-Briar Snare (abilityIndex 1) to apply Snared
    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    expect(r1.events.some((e) => e.type === "STATUS_APPLIED" && e.statusId === "snared")).toBe(true);
  });

  it("starts The Trial of Hospitality under Thaw-Gale with Auren and his Clockwork Banner-Guard", () => {
    const pack = loadBook3Pack();
    const state = createBattle(pack, {
      encounterId: "book3:trial-of-hospitality",
      startWeather: "thaw_gale",
      seed: 55,
      playerSquad: [
        { unitId: "book3:seren-frostbell", level: 15, trinketId: "solstice-bell-charm" },
        { unitId: "ashmere:surveyor", level: 15 },
        { unitId: "book2:wren-ashby", level: 15 }
      ]
    });

    expect(state.weather?.id).toBe("thaw_gale");
    expect(state.enemy.units.map((u) => u.unitId)).toEqual([
      "book3:sun-marshal-auren",
      "book3:clockwork-bannerguard"
    ]);
    expect(state.enemy.units[0]!.isBoss).toBe(true);
    expect(state.enemy.units[1]!.family).toBe("court_clockwork");
  });

  it("triggers Auren's Phase 2 banner and ensures Thaw-Gale when dropping below 50% HP", () => {
    const pack = loadBook3Pack();
    const state = createBattle(pack, {
      encounterId: "book3:trial-of-hospitality",
      startWeather: "star_clear",
      seed: 55,
      playerSquad: [
        { unitId: "ashmere:wyrmling", level: 16 },
        { unitId: "book3:seren-frostbell", level: 16 },
        { unitId: "ashmere:surveyor", level: 16 }
      ]
    });

    const auren = state.enemy.units[0]!;
    auren.hp = Math.floor(auren.maxHp * 0.51);
    const res = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const phaseEv = res.events.find((e) => e.type === "PHASE_CHANGED");

    expect(phaseEv).toBeDefined();
    if (phaseEv && phaseEv.type === "PHASE_CHANGED") {
      expect(phaseEv.phaseId).toBe("auren_solstice_fury");
    }
    expect(state.weather?.id).toBe("thaw_gale");
  });
});
