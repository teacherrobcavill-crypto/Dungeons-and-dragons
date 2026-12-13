import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { AshmereBattlefield, VERSION, createBattlefieldAPI, type FetchLike } from "./index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../assets/data");

describe("AshmereBattlefield entrypoint (Milestone 2)", () => {
  it("exposes the expected public API surface", () => {
    const api = createBattlefieldAPI();
    expect(api.version).toBe(VERSION);
    expect(typeof api.start).toBe("function");
    expect(typeof api.destroy).toBe("function");
    expect(typeof api.preload).toBe("function");
    expect(typeof api.exportCampaignCode).toBe("function");
    expect(typeof api.importCampaignCode).toBe("function");
    expect(typeof api.restCompendium).toBe("function");
  });

  it("exports a singleton instance", () => {
    expect(AshmereBattlefield.version).toBe(VERSION);
  });

  it("preloads and caches core + book data packs via preload()", async () => {
    const calls: string[] = [];
    const fetchImpl: FetchLike = async (url) => {
      calls.push(url);
      const raw = JSON.parse(fs.readFileSync(path.join(dataDir, path.basename(url)), "utf8"));
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        async json() {
          return raw;
        }
      };
    };

    const api = createBattlefieldAPI({ fetchImpl });
    await api.preload("ashmere");
    await api.preload("ashmere");

    expect(calls).toEqual(["assets/data/core.json", "assets/data/ashmere.json"]);
  });
});
