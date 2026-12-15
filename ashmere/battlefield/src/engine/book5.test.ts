import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createContentPack } from "../data/loader.js";
import type { BookData, CoreData } from "../data/types.js";
import { createBattle, resolveRound } from "./battle.js";
import { evaluateAttackRawDamage } from "./damage.js";
import { BOOK5_FRESH_START_LEVEL, createBook5FreshStartCampaign } from "../bridge/campaign.js";
import { getEffectiveness } from "./families.js";
import { MAX_LEVEL, xpToNextLevel } from "./stats.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function loadBook5Pack() {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "book5.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Book 5: The Final Audit combat pack", () => {
  it("builds a Lv 25 fresh start with all four Witnesses and four pets", () => {
    const pack = loadBook5Pack();
    const campaign = createBook5FreshStartCampaign(pack);
    expect(campaign.bookId).toBe("book5");
    expect(campaign.compendium).toHaveLength(9);
    for (const u of campaign.compendium) expect(u.level).toBe(BOOK5_FRESH_START_LEVEL);
    expect(campaign.lastSquadIds).toEqual(["ashmere:surveyor", "ashmere:nessa-kestrel", "ashmere:wyrmling"]);
    expect(campaign.unlockedTrinkets).toEqual(expect.arrayContaining(["tallymans-chalk-mark", "collectors-ink-seal"]));
  });

  it("raises the level cap to 30", () => {
    expect(MAX_LEVEL).toBe(30);
    expect(xpToNextLevel(29, 30)).toBeGreaterThan(0);
    expect(xpToNextLevel(30, 30)).toBe(0);
  });

  it("resolves the three Keeping families' matchups", () => {
    expect(getEffectiveness("assessor_clerk", "humanoid")).toBe("strong");
    expect(getEffectiveness("assessor_clerk", "critter")).toBe("weak");
    expect(getEffectiveness("ledger_construct", "beast")).toBe("strong");
    expect(getEffectiveness("ledger_construct", "elemental")).toBe("weak");
    expect(getEffectiveness("chalk_echo", "magic")).toBe("strong");
    expect(getEffectiveness("chalk_echo", "aquatic")).toBe("weak");
  });

  it("Iron-Bound and Lead-Stamped trim incoming damage", () => {
    const pack = loadBook5Pack();
    const state = createBattle(pack, {
      encounterId: "book5:pierhead-tally",
      seed: 3,
      playerSquad: [{ unitId: "ashmere:surveyor", level: 25, loadout: ["strike", "deflection", "concuss"] }]
    });
    const surveyor = state.player.units[0]!;
    const assessor = state.enemy.units[0]!;
    const post = state.enemy.units[1]!;
    const dmgOf = (defender: typeof assessor) =>
      evaluateAttackRawDamage({ state, attacker: surveyor, defender, family: "humanoid", base: 20, pack }).rawAmount;

    // Lead-Stamped only bites while the attacker is debuffed.
    const clean = dmgOf(assessor);
    surveyor.statuses = [{ id: "marked", duration: 2 }];
    const stamped = dmgOf(assessor);
    expect(stamped).toBeLessThan(clean * 1.15);
    surveyor.statuses = [];

    // Iron-Bound: a Ledger-Construct takes less from the same hit than a neutral target would.
    post.family = "ledger_construct";
    const iron = dmgOf(post);
    post.family = "humanoid";
    const plain = dmgOf(post);
    expect(iron).toBeLessThan(plain);
  });

  it("the Final Audit: Seals hold still, two phases, three Seals win", () => {
    const pack = loadBook5Pack();
    const state = createBattle(pack, {
      encounterId: "book5:final-audit",
      seed: 9,
      startWeather: "audit_glare",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 30, loadout: ["strike", "deflection", "concuss"] }]
    });
    expect(state.objectiveCount).toBe(3);
    const triad = state.enemy.units[0]!;
    const seal = state.enemy.units[1]!;
    expect(triad.invulnerable).toBe(true);
    const surveyor = state.player.units[0]!;
    for (let r = 0; r < 6 && state.enemy.activeIndex === 0; r++) {
      surveyor.hp = surveyor.maxHp;
      surveyor.statuses = [];
      resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    }
    expect(state.enemy.activeIndex).toBe(1);
    const still = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(still.events.some((e) => e.type === "ABILITY_USED" && e.side === "enemy")).toBe(false);

    for (let n = 1; n <= 3; n++) {
      state.enemy.activeIndex = 1;
      seal.hp = 1;
      surveyor.hp = surveyor.maxHp;
      surveyor.statuses = [];
      resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
      if (n < 3) expect(state.objectivesBroken).toBe(n);
    }
    expect(triad.triggeredPhaseIds).toEqual(expect.arrayContaining(["weight_broken", "seal_broken"]));
    expect(state.winner).toBe("player");
  });

  it("Sera Lind (Spared) breaks one Seal before the fight starts", () => {
    const pack = loadBook5Pack();
    const state = createBattle(pack, {
      encounterId: "book5:final-audit",
      seed: 4,
      startWeather: "audit_glare",
      startObjectivesBroken: 1,
      playerSquad: [{ unitId: "ashmere:surveyor", level: 30, loadout: ["strike", "deflection", "concuss"] }]
    });
    expect(state.objectivesBroken).toBe(1);
    expect(state.enemy.units[0]!.triggeredPhaseIds).toContain("weight_broken");
  });
});
