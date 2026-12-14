import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createContentPack } from "../data/loader.js";
import type { BookData, CoreData } from "../data/types.js";
import { createBattle, resolveRound } from "./battle.js";
import {
  BOOK3_FRESH_START_LEVEL,
  createBook3FreshStartCampaign,
  prepareBook3CarryOverCampaign,
  createBook2FreshStartCampaign
} from "../bridge/campaign.js";
import { getEffectiveness } from "./families.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function loadBook3Pack() {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "book3.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Book 3 Act I: Thornwinter Court combat pack", () => {
  it("builds a Lv 13 fresh-start campaign with Wren benched in the Margin", () => {
    const pack = loadBook3Pack();
    const campaign = createBook3FreshStartCampaign(pack);

    expect(campaign.bookId).toBe("book3");
    expect(campaign.compendium.map((u) => u.unitId)).toEqual([
      "ashmere:surveyor",
      "ashmere:nessa-kestrel",
      "ashmere:wyrmling",
      "book2:wren-ashby",
      "book2:gilt-hare"
    ]);
    for (const u of campaign.compendium) {
      expect(u.level).toBe(BOOK3_FRESH_START_LEVEL);
    }
    expect(campaign.lastSquadIds).not.toContain("book2:wren-ashby");
    expect(campaign.unlockedTrinkets).toContain("tallymans-chalk-mark");
    expect(campaign.unlockedTrinkets).toContain("solstice-bell-charm");
  });

  it("transitions a Book 2 carry-over campaign cleanly into Book 3", () => {
    const pack = loadBook3Pack();
    const carry = createBook2FreshStartCampaign(pack);
    prepareBook3CarryOverCampaign(carry, pack);

    expect(carry.bookId).toBe("book3");
    expect(carry.compendium.some((u) => u.unitId === "ashmere:nessa-kestrel")).toBe(true);
    expect(carry.compendium.some((u) => u.unitId === "book2:wren-ashby")).toBe(true);
    for (const u of carry.compendium) {
      expect(u.level).toBeGreaterThanOrEqual(BOOK3_FRESH_START_LEVEL);
    }
    expect(carry.unlockedTrinkets).toContain("solstice-bell-charm");
  });

  it("resolves Book 3 family matchups and Glass-Frozen Brittle-Shell passive", () => {
    expect(getEffectiveness("court_clockwork", "beast")).toBe("strong");
    expect(getEffectiveness("glass_frozen", "mechanical")).toBe("strong");
    expect(getEffectiveness("glass_frozen", "dragonkin")).toBe("weak");
    expect(getEffectiveness("unnamed_echo", "humanoid")).toBe("strong");
    expect(getEffectiveness("unnamed_echo", "magic")).toBe("weak");
  });

  it("starts The Amber-Weir Sentinel under Glass-Sleet and executes Seren's Frost-Bell kit", () => {
    const pack = loadBook3Pack();
    const state = createBattle(pack, {
      encounterId: "book3:amber-weir-sentinel",
      startWeather: "glass_sleet",
      seed: 31,
      playerSquad: [
        { unitId: "book3:seren-frostbell", level: 13, trinketId: "solstice-bell-charm" },
        { unitId: "ashmere:surveyor", level: 13 },
        { unitId: "ashmere:wyrmling", level: 13 }
      ]
    });

    expect(state.weather?.id).toBe("glass_sleet");
    expect(state.enemy.units[0]!.unitId).toBe("book3:amber-weir-sentinel");
    expect(state.enemy.units[0]!.family).toBe("glass_frozen");

    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(r1.events.some((e) => e.type === "TRINKET_TRIGGERED" && e.trinketId === "solstice-bell-charm")).toBe(true);
    expect(r1.events.some((e) => e.type === "STATUS_APPLIED" && e.statusId === "marked")).toBe(true);
  });

  it("emits phaseBackdrop and phaseSprite when The Amber-Weir Sentinel enters Phase 2 (<50% HP)", () => {
    const pack = loadBook3Pack();
    const state = createBattle(pack, {
      encounterId: "book3:amber-weir-sentinel",
      startWeather: "glass_sleet",
      seed: 31,
      playerSquad: [
        { unitId: "ashmere:wyrmling", level: 15, trinketId: "solstice-bell-charm" },
        { unitId: "book3:seren-frostbell", level: 15 },
        { unitId: "ashmere:surveyor", level: 15 }
      ]
    });

    const boss = state.enemy.units[0]!;
    boss.hp = Math.floor(boss.maxHp * 0.51);
    const res = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const phaseEv = res.events.find((e) => e.type === "PHASE_CHANGED");

    expect(phaseEv).toBeDefined();
    if (phaseEv && phaseEv.type === "PHASE_CHANGED") {
      expect(phaseEv.phaseId).toBe("cracked_glaze");
      expect(phaseEv.phaseBackdrop).toBe("cracked_glaze");
      expect(phaseEv.phaseSprite).toBe("assets/art/thornwinter/units/amber-weir-sentinel-cracked.webp");
    }
  });
});
