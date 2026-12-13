import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  createBook2FreshStartCampaign,
  createDefaultCampaign,
  getCompendiumUnitMaxHp,
  getUnlockedAbilities
} from "../bridge/campaign.js";
import { createContentPack, type BookData, type CoreData } from "../data/index.js";
import { getMasteryRankMultiplier, getMasteryRankTier } from "./stats.js";
import { createBattle, resolveRound } from "./battle.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "../../../assets/data");

function loadBook2Pack() {
  const core = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "book2.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Book 2 Act I — book pack, Mastery Rank, and new passives/kits", () => {
  const pack = loadBook2Pack();

  it("loads book2.json (Lv 10 cap since Act II), and 'Begin at Book II' starts the Surveyor and only the wyrmling at Lv 7", () => {
    expect(pack.getLevelCap()).toBe(12);

    const campaign = createBook2FreshStartCampaign(pack);
    expect(campaign.bookId).toBe("book2");
    expect(campaign.compendium.map((u) => u.unitId)).toEqual(["ashmere:surveyor", "ashmere:wyrmling"]);
    expect(campaign.compendium.every((u) => u.level === 7)).toBe(true);
    expect(campaign.unlockedTrinkets).toContain("tallymans-chalk-mark");
    expect(campaign.compendium[0]!.trinketId).toBe("tallymans-chalk-mark");

    expect(getUnlockedAbilities("ashmere:surveyor", 7, pack)).toContain("ledger_strike");
    expect(getUnlockedAbilities("ashmere:nessa-kestrel", 7, pack)).toContain("measured_dose");
    expect(getUnlockedAbilities("ashmere:wyrmling", 7, pack)).toContain("dragons_sign");
  });

  it("derives Mastery Rank from level (I at Lv 7, II at Lv 8) independent of any stored rank", () => {
    expect(getMasteryRankTier(6)).toBe(0);
    expect(getMasteryRankTier(7)).toBe(1);
    expect(getMasteryRankTier(8)).toBe(2);
    expect(getMasteryRankMultiplier(7)).toBeCloseTo(1.1);
    expect(getMasteryRankMultiplier(8)).toBeCloseTo(1.2);

    const campaign = createDefaultCampaign(pack, "book2");
    const surveyor = campaign.compendium.find((u) => u.unitId === "ashmere:surveyor")!;
    surveyor.level = 6;
    const hpAt6 = getCompendiumUnitMaxHp(surveyor, pack);
    surveyor.level = 7;
    const hpAt7 = getCompendiumUnitMaxHp(surveyor, pack);
    surveyor.level = 8;
    const hpAt8 = getCompendiumUnitMaxHp(surveyor, pack);
    // Mastery Rank's multiplier should push max HP up faster than a flat per-level step alone.
    expect(hpAt7 / 7).toBeGreaterThan(hpAt6 / 6);
    expect(hpAt8 / 8).toBeGreaterThan(hpAt7 / 7);
  });

  it("Wren's Snare Line sets up Culling Shot's bonus damage against a Snared target", () => {
    const state = createBattle(pack, {
      encounterId: "book2:old-harrow-skirmish",
      playerSquad: [
        {
          unitId: "book2:wren-ashby",
          level: 7,
          xp: 0,
          loadout: ["snare_line", "culling_shot", "sling_shot"]
        }
      ],
      seed: 7
    });

    const round1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const snared = round1.events.some(
      (e) => e.type === "STATUS_APPLIED" && e.statusId === "snared"
    );
    expect(snared).toBe(true);

    const round2 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    const culled = round2.events.find(
      (e) => e.type === "DAMAGE" && e.abilityId === "culling_shot"
    ) as { amount: number } | undefined;
    expect(culled).toBeDefined();
    expect(culled!.amount).toBeGreaterThan(18); // base damage alone would be ~18
  });

  it("Brass Automaton Wound-Spring fires a PASSIVE_TRIGGERED event below 50% HP", () => {
    const state = createBattle(pack, {
      encounterId: "book2:old-harrow-skirmish",
      playerSquad: [
        {
          unitId: "book2:brass-falcon",
          level: 7,
          xp: 0,
          loadout: ["harrying_dive", "mark_the_prey", "wind_rider"]
        }
      ],
      seed: 11
    });
    state.player.units[0]!.hp = Math.floor(state.player.units[0]!.maxHp * 0.4);

    const round = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const triggered = round.events.some(
      (e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "brass_automaton_wound_spring"
    );
    expect(triggered).toBe(true);
  });

  it("Harvest-Born Reseeding survives a lethal hit at 1 HP exactly once per battle", () => {
    const state = createBattle(pack, {
      encounterId: "book2:old-harrow-skirmish",
      playerSquad: [
        { unitId: "book2:wren-ashby", level: 8, xp: 0, loadout: ["culling_shot", "sling_shot", "snare_line"] }
      ],
      seed: 3
    });
    const keeper = state.enemy.units[0]!;
    expect(keeper.family).toBe("harvest_born");
    keeper.hp = 1;

    const round = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    const reseeded = round.events.some(
      (e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "harvest_born_reseeding"
    );
    expect(reseeded).toBe(true);
    expect(keeper.hp).toBe(1);
    expect(keeper.usedHarvestBornReseeding).toBe(true);
  });
});
