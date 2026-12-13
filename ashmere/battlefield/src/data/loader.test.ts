import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it, vi } from "vitest";
import {
  CANONICAL_FAMILY_IDS,
  DataLoadError,
  createContentLoader,
  createContentPack,
  extractBookId,
  type FetchLike
} from "./index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function createDiskFetch(delayMs = 0): { fetchImpl: FetchLike; calls: string[] } {
  const calls: string[] = [];
  const fetchImpl: FetchLike = async (url: string) => {
    calls.push(url);
    if (delayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
    const filename = path.basename(url);
    const fullPath = path.join(dataDir, filename);
    if (!fs.existsSync(fullPath)) {
      return {
        ok: false,
        status: 404,
        statusText: "Not Found",
        async json() {
          throw new Error("Not Found");
        }
      };
    }
    const raw = JSON.parse(fs.readFileSync(fullPath, "utf8"));
    return {
      ok: true,
      status: 200,
      statusText: "OK",
      async json() {
        return raw;
      }
    };
  };
  return { fetchImpl, calls };
}

describe("battlefield/src/data content loader", () => {
  it("loads the live core.json and ashmere.json packs and resolves all references", async () => {
    const { fetchImpl } = createDiskFetch();
    const loader = createContentLoader({ fetchImpl });

    const pack = await loader.loadContentPack("ashmere");

    expect(pack.core.schemaVersion).toBe(1);
    expect(pack.book.schemaVersion).toBe(1);
    expect(pack.book.bookId).toBe("ashmere");

    // Verify canonical weather display overrides (Ashmere flavor)
    expect(pack.getWeatherDisplayName("darkness")).toBe("Sea-Fog");
    expect(pack.getWeatherDisplayName("sandstorm")).toBe("Salt-Squall");
    expect(pack.getWeatherDisplayName("scorched_earth")).toBe("Furnace Ash");
    expect(pack.getWeatherDisplayName("cleansing_rain")).toBe("Estuary Deluge");
    expect(pack.getWeatherDisplayName("arcane_winds")).toBe("Lantern Gale");

    // Verify canonical family display names by default
    for (const family of CANONICAL_FAMILY_IDS) {
      expect(pack.getFamilyDisplayName(family).length).toBeGreaterThan(0);
    }
    expect(pack.getFamilyDisplayName("humanoid")).toBe("Humanoid");
    expect(pack.getFamilyDisplayName("dragonkin")).toBe("Dragonkin");

    // Verify Book 1 level cap & 7 Field Trinkets (Acts II–III)
    expect(pack.getLevelCap()).toBe(6);
    expect(Object.keys(pack.book.trinkets ?? {})).toEqual([
      "breakwater-rivet",
      "archive-reading-lens",
      "tarnished-tally-pin",
      "cloister-ash-beads",
      "sluice-bell-clapper",
      "urn-keepers-band",
      "silt-wyrm-scale"
    ]);

    // Verify every unit's abilities & optional abilityPool exist in core.json
    const unitIds = Object.keys(pack.book.units);
    expect(unitIds).toHaveLength(32);
    for (const unitId of unitIds) {
      const unit = pack.getUnit(unitId);
      expect(unit.abilities).toHaveLength(3);
      for (const abId of unit.abilities) {
        expect(pack.getAbility(abId).id).toBe(abId);
      }
      for (const entry of unit.abilityPool ?? []) {
        expect(pack.getAbility(entry.id).id).toBe(entry.id);
      }
    }

    // Verify all Act I + Act II + Act III + Act IV encounters resolve arena & enemies
    const encounterIds = Object.keys(pack.book.encounters);
    expect(encounterIds).toEqual([
      "ashmere:refinery-skirmish",
      "ashmere:dock-rivals",
      "ashmere:hull-peeler-boss",
      "ashmere:curfew-patrol",
      "ashmere:peeler-spawn",
      "ashmere:bunker-ambush",
      "ashmere:terrace-cellars",
      "ashmere:bunker-governor-boss",
      "ashmere:archive-flood",
      "ashmere:cloister-urns",
      "ashmere:silt-wyrm-boss",
      "ashmere:vault-sluicegate",
      "ashmere:memory-tide",
      "ashmere:drowned-auditor-boss"
    ]);
    for (const encId of encounterIds) {
      const enc = pack.getEncounter(encId);
      expect(pack.getArena(enc.arenaId).id).toBe(enc.arenaId);
      for (const enemy of enc.enemies) {
        expect(pack.getUnit(enemy.unitId).id).toBe(enemy.unitId);
      }
    }
  });

  it("caches session loads and deduplicates concurrent in-flight requests", async () => {
    const { fetchImpl, calls } = createDiskFetch(15);
    const loader = createContentLoader({ fetchImpl, baseUrl: "assets/data/" });

    const [packA, packB] = await Promise.all([
      loader.loadContentPack("ashmere"),
      loader.loadContentPack("ashmere")
    ]);
    const packC = await loader.preload("ashmere");

    expect(calls).toEqual(["assets/data/core.json", "assets/data/ashmere.json"]);
    expect(packA.core).toBe(packB.core);
    expect(packA.book).toBe(packB.book);
    expect(packC).toBe(packA);
    expect(loader.getCachedBookIds()).toEqual(["ashmere"]);

    loader.clearCache();
    expect(loader.getCachedBookIds()).toEqual([]);

    await loader.loadContentPack("ashmere");
    expect(calls).toHaveLength(4);
  });

  it("evicts failed fetches from cache so subsequent retries can succeed", async () => {
    const { fetchImpl: diskFetch } = createDiskFetch();
    let failFirst = true;
    const flakyFetch: FetchLike = async (url) => {
      if (url.endsWith("ashmere.json") && failFirst) {
        failFirst = false;
        return {
          ok: false,
          status: 503,
          statusText: "Service Unavailable",
          async json() {
            throw new Error("Unavailable");
          }
        };
      }
      return diskFetch(url);
    };

    const loader = createContentLoader({ fetchImpl: flakyFetch });

    await expect(loader.loadContentPack("ashmere")).rejects.toThrow(DataLoadError);
    const pack = await loader.loadContentPack("ashmere");
    expect(pack.book.bookId).toBe("ashmere");
  });

  it("rejects invalid book IDs and malformed payloads", async () => {
    const spyFetch = vi.fn<FetchLike>();
    const loader = createContentLoader({ fetchImpl: spyFetch });

    await expect(loader.loadBook("../etc/passwd")).rejects.toThrow(DataLoadError);
    await expect(loader.loadBook("")).rejects.toThrow(DataLoadError);
    expect(spyFetch).not.toHaveBeenCalled();

    const badVersionLoader = createContentLoader({
      fetchImpl: async () => ({
        ok: true,
        status: 200,
        statusText: "OK",
        async json() {
          return { schemaVersion: 99, weathers: {}, statuses: {}, abilities: {} };
        }
      })
    });
    await expect(badVersionLoader.loadCore()).rejects.toThrow(/unsupported schemaVersion/i);
  });

  it("supports optional familyDisplayNames overrides and throws on missing IDs", async () => {
    const { fetchImpl } = createDiskFetch();
    const loader = createContentLoader({ fetchImpl });
    const core = await loader.loadCore();
    const book = await loader.loadBook("ashmere");

    const customPack = createContentPack(core, {
      ...book,
      familyDisplayNames: { mechanical: "Clockwork" }
    });

    expect(customPack.getFamilyDisplayName("mechanical")).toBe("Clockwork");
    expect(customPack.getFamilyDisplayName("humanoid")).toBe("Humanoid");
    expect(() => customPack.getUnit("ashmere:does-not-exist")).toThrow(/not found/i);
    expect(() => customPack.getAbility("does-not-exist")).toThrow(/not found/i);
    expect(() => customPack.getEncounter("ashmere:does-not-exist")).toThrow(/not found/i);
  });

  it("extracts bookId from scoped IDs", () => {
    expect(extractBookId("ashmere:refinery-skirmish")).toBe("ashmere");
    expect(extractBookId("book-2:boss")).toBe("book-2");
    expect(extractBookId("unscoped")).toBeNull();
    expect(extractBookId(":missing-book")).toBeNull();
  });
});
