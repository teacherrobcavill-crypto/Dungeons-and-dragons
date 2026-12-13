import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { validateBookData, validateCoreData, validateDataDir } from "./validate-data.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ashmereRoot = path.resolve(__dirname, "../..");
const dataDir = path.join(ashmereRoot, "assets/data");

describe("validate-data.mjs", () => {
  it("validates the live ashmere/assets/data directory with zero errors", () => {
    const result = validateDataDir(dataDir, { ashmereRoot });
    expect(result.errors).toEqual([]);
    expect(result.filesChecked).toContain("core.json");
    expect(result.filesChecked).toContain("ashmere.json");
  });

  it("rejects broken ability effect references in core.json", () => {
    const badCore = {
      schemaVersion: 1,
      weathers: {
        darkness: { id: "darkness", name: "Darkness", duration: 5, description: "Dark." }
      },
      statuses: {
        stunned: { id: "stunned", name: "Stunned", kind: "debuff", description: "Stunned." }
      },
      abilities: {
        broken: {
          id: "broken",
          name: "Broken",
          family: "not_a_family",
          style: "spell",
          priority: 0,
          accuracy: 100,
          cooldown: 0,
          description: "Bad.",
          effects: [{ kind: "setWeather", weatherId: "missing_weather", duration: 3 }]
        }
      }
    };

    const { errors } = validateCoreData(badCore);
    expect(errors.some((e) => e.includes('invalid family "not_a_family"'))).toBe(true);
    expect(errors.some((e) => e.includes('weatherId "missing_weather"'))).toBe(true);
  });

  it("rejects broken referential integrity in book data", () => {
    const core = {
      schemaVersion: 1,
      weathers: {
        darkness: { id: "darkness", name: "Darkness", duration: 5, description: "Dark." }
      },
      statuses: {},
      abilities: {
        strike: {
          id: "strike",
          name: "Strike",
          family: "humanoid",
          style: "melee",
          priority: 0,
          accuracy: 100,
          cooldown: 0,
          description: "Hit.",
          effects: [{ kind: "damage", base: 20 }]
        }
      }
    };

    const badBook = {
      schemaVersion: 1,
      bookId: "wrong-id",
      title: "Test Book",
      arenas: {
        dock: { id: "dock", name: "Dock", backdrop: "assets/art/districts/silt-docks.webp" }
      },
      units: {
        hero: {
          id: "hero",
          name: "Hero",
          family: "humanoid",
          baseStats: { hp: 8, power: 8, speed: 8 },
          abilities: ["strike", "nonexistent_ability", "strike"]
        }
      },
      encounters: {
        fight: {
          id: "fight",
          title: "Fight",
          arenaId: "missing_arena",
          aiProfile: "wild",
          xpReward: 100,
          enemies: [{ unitId: "missing_unit", level: 1, rank: 1 }]
        }
      }
    };

    const { errors } = validateBookData(badBook, core, { expectedBookId: "testbook" });
    expect(errors.some((e) => e.includes('does not match filename "testbook"'))).toBe(true);
    expect(errors.some((e) => e.includes('"nonexistent_ability"'))).toBe(true);
    expect(errors.some((e) => e.includes('arenaId "missing_arena"'))).toBe(true);
    expect(errors.some((e) => e.includes('unitId "missing_unit"'))).toBe(true);
  });
});
