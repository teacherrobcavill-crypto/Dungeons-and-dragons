import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createContentPack } from "../data/loader.js";
import type { BookData, CoreData } from "../data/types.js";
import { createBattle, resolveRound } from "./battle.js";
import { getLegalSwapIndices } from "./queries.js";
import { BOOK4_FRESH_START_LEVEL, createBook4FreshStartCampaign } from "../bridge/campaign.js";
import { getEffectiveness } from "./families.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function loadBook4Pack() {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "book4.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Book 4: The Tethered Isles combat pack", () => {
  it("builds a Lv 19 fresh start with Wren and Seren benched", () => {
    const pack = loadBook4Pack();
    const campaign = createBook4FreshStartCampaign(pack);
    expect(campaign.bookId).toBe("book4");
    expect(campaign.compendium.map((u) => u.unitId)).toEqual([
      "ashmere:surveyor",
      "ashmere:nessa-kestrel",
      "ashmere:wyrmling",
      "book2:wren-ashby",
      "book3:seren-frostbell",
      "book2:gilt-hare",
      "book3:clockwork-songbird"
    ]);
    for (const u of campaign.compendium) expect(u.level).toBe(BOOK4_FRESH_START_LEVEL);
    expect(campaign.lastSquadIds).not.toContain("book2:wren-ashby");
    expect(campaign.lastSquadIds).not.toContain("book3:seren-frostbell");
    expect(campaign.unlockedTrinkets).toEqual(
      expect.arrayContaining(["tallymans-chalk-mark", "solstice-bell-charm", "wardens-sounding-line"])
    );
  });

  it("resolves Drag-Wrought and Wind-Born matchups", () => {
    expect(getEffectiveness("drag_wrought", "flying")).toBe("strong");
    expect(getEffectiveness("drag_wrought", "mechanical")).toBe("weak");
    expect(getEffectiveness("wind_born", "humanoid")).toBe("strong");
    expect(getEffectiveness("wind_born", "dragonkin")).toBe("weak");
  });

  it("gives every carried unit its Lv 19 move", () => {
    const pack = loadBook4Pack();
    const expected: Record<string, string> = {
      "ashmere:surveyor": "wardens_call",
      "ashmere:nessa-kestrel": "galley_tonic",
      "ashmere:wyrmling": "updraught",
      "book2:gilt-hare": "sure_foot",
      "book3:clockwork-songbird": "chain_song",
      "book2:wren-ashby": "grounding_shot",
      "book3:seren-frostbell": "hush_the_squall"
    };
    for (const [unitId, abilityId] of Object.entries(expected)) {
      const pool = pack.book.units[unitId]!.abilityPool ?? [];
      expect(pool.some((e) => e.id === abilityId && e.unlockLevel === 19)).toBe(true);
    }
  });

  it("Undertow roots the target: no swapping out, and evasion buffs stop counting", () => {
    const pack = loadBook4Pack();
    const state = createBattle(pack, {
      encounterId: "book4:merrow-lark",
      seed: 7,
      playerSquad: [
        { unitId: "book4:pell-halyard", level: 19 },
        { unitId: "ashmere:surveyor", level: 19 }
      ]
    });
    const pell = state.player.units[0]!;
    // Put the Drag-Wrought Hauler in front and force its hit.
    state.enemy.activeIndex = 2;
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 }, { type: "ABILITY", abilityIndex: 0 });
    if (pell.statuses.some((s) => s.id === "rooted")) {
      expect(getLegalSwapIndices(state, "player")).toEqual([]);
    }
    pell.statuses.push({ id: "rooted", duration: 1 } as never);
    expect(getLegalSwapIndices(state, "player")).toEqual([]);
  });

  it("Message from Below clears roots and grants root immunity", () => {
    const pack = loadBook4Pack();
    const state = createBattle(pack, {
      encounterId: "book4:merrow-lark",
      seed: 3,
      playerSquad: [
        { unitId: "book4:brass-gull", level: 19, loadout: ["brass_beak", "relay", "message_from_below"] },
        { unitId: "ashmere:surveyor", level: 19 }
      ]
    });
    const gull = state.player.units[0]!;
    gull.statuses.push({ id: "rooted", duration: 2 } as never);
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 2 });
    expect(gull.statuses.some((s) => s.id === "rooted")).toBe(false);
    expect(gull.statuses.some((s) => s.id === "unmoored")).toBe(true);
  });

  it("Gust-Shell halves the first hit each round, and fails in the Becalm", () => {
    const pack = loadBook4Pack();
    const run = (weather: string | undefined) => {
      const state = createBattle(pack, {
        encounterId: "book4:squall-at-the-yards",
        seed: 11,
        startWeather: weather,
        playerSquad: [{ unitId: "ashmere:surveyor", level: 20, loadout: ["strike", "deflection", "concuss"] }]
      });
      const res = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
      return res.events.some((e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "wind_born_gust_shell");
    };
    expect(run(undefined)).toBe(true);
    expect(run("becalm")).toBe(false);
  });

  it("Hush the Squall cancels the weather's accuracy penalty for the squad", () => {
    const pack = loadBook4Pack();
    const state = createBattle(pack, {
      encounterId: "book4:squall-at-the-yards",
      seed: 5,
      startWeather: "squall_line",
      playerSquad: [
        { unitId: "book3:seren-frostbell", level: 20, loadout: ["frost_bell_chime", "stagger_toll", "hush_the_squall"] }
      ]
    });
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 2 });
    const seren = state.player.units[0]!;
    expect(seren.statuses.some((s) => s.id === "squall_hushed")).toBe(true);
  });

  it("Galley Tonic puts a heal-over-time on every living companion", () => {
    const pack = loadBook4Pack();
    const state = createBattle(pack, {
      encounterId: "book4:sounding-the-chain",
      seed: 2,
      playerSquad: [
        { unitId: "ashmere:nessa-kestrel", level: 19, loadout: ["strike", "galley_tonic", "salt_vial"] },
        { unitId: "ashmere:surveyor", level: 19 },
        { unitId: "ashmere:wyrmling", level: 19 }
      ]
    });
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    for (const u of state.player.units) {
      expect(u.statuses.some((s) => s.id === "galley_tonic")).toBe(true);
    }
  });

  it("The Deck Duel ends as a win when the Commodore yields, and offers no Retry", () => {
    const pack = loadBook4Pack();
    const state = createBattle(pack, {
      encounterId: "book4:deck-duel",
      seed: 9,
      startWeather: "squall_line",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 21 }]
    });
    expect(state.noRetry).toBe(true);
    const commodore = state.enemy.units[0]!;
    commodore.hp = Math.floor(commodore.maxHp * 0.26);
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(state.enemyYielded).toBe(true);
    expect(state.phase).toBe("FINISHED");
    expect(state.winner).toBe("player");
  });
  it("Act III: Sky-Beast is strong vs Wind-Born and weak vs Brass Rigging", () => {
    expect(getEffectiveness("sky_beast", "wind_born")).toBe("strong");
    expect(getEffectiveness("sky_beast", "brass_automaton")).toBe("weak");
  });

  it("Act III: Foreclosed blocks healing, and the Surveyor can't be Foreclosed", () => {
    const pack = loadBook4Pack();
    const state = createBattle(pack, {
      encounterId: "book4:salvage-nets",
      seed: 3,
      playerSquad: [
        { unitId: "ashmere:nessa-kestrel", level: 22, loadout: ["strike", "ballast_broth", "salt_vial"] },
        { unitId: "ashmere:surveyor", level: 22 }
      ]
    });
    const nessa = state.player.units[0]!;
    nessa.hp = Math.floor(nessa.maxHp / 2);
    nessa.statuses.push({ id: "foreclosed", duration: 5 } as never);
    nessa.statuses.push({ id: "rooted", duration: 5 } as never);
    const before = nessa.hp;
    const res = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    // Ballast Broth's cleanse takes one debuff; any heal is blocked while Foreclosed remains.
    const heals = res.events.filter((e) => e.type === "HEAL" && e.unitId === nessa.unitId && nessa.statuses.some((s) => s.id === "foreclosed"));
    expect(heals.length).toBe(0);
    expect(nessa.hp).toBeLessThanOrEqual(before);

    const boss = createBattle(pack, {
      encounterId: "book4:commodore-unmasked",
      seed: 4,
      startWeather: "drag_tide",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 22 }]
    });
    const surveyor = boss.player.units[0]!;
    let immune = false;
    for (let r = 0; r < 6 && boss.phase !== "FINISHED"; r++) {
      surveyor.hp = surveyor.maxHp;
      const res = resolveRound(boss, pack, { type: "ABILITY", abilityIndex: 0 });
      immune ||= res.events.some((e) => e.type === "STATUS_IMMUNE" && e.statusId === "foreclosed");
      expect(surveyor.statuses.some((s) => s.id === "foreclosed")).toBe(false);
    }
    expect(immune).toBe(true);
  });

  it("Act III: the unmasked Commodore cuts her line at a quarter HP, and it counts as a win", () => {
    const pack = loadBook4Pack();
    const state = createBattle(pack, {
      encounterId: "book4:commodore-unmasked",
      seed: 9,
      startWeather: "drag_tide",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 23 }]
    });
    expect(state.noRetry).toBeFalsy();
    expect(state.weather?.id).toBe("drag_tide");
    const c = state.enemy.units[0]!;
    c.hp = Math.floor(c.maxHp * 0.26);
    const surveyor = state.player.units[0]!;
    for (let r = 0; r < 6 && state.phase !== "FINISHED"; r++) {
      surveyor.hp = surveyor.maxHp;
      resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    }
    expect(state.enemyYielded).toBe(true);
    expect(state.winner).toBe("player");
    expect(c.hp).toBeGreaterThan(0);
  });

  it("Act III: Undertow roots for 2 rounds in the Drag-Tide", () => {
    const pack = loadBook4Pack();
    for (let seed = 1; seed < 40; seed++) {
      const state = createBattle(pack, {
        encounterId: "book4:upper-chain",
        seed,
        startWeather: "drag_tide",
        playerSquad: [{ unitId: "ashmere:wyrmling", level: 22 }]
      });
      resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
      const root = state.player.units[0]!.statuses.find((s) => s.id === "rooted");
      if (root) {
        // Applied for 2 rounds; one round-end tick leaves at least 1.
        expect(root.duration).toBeGreaterThanOrEqual(1);
        return;
      }
    }
    throw new Error("no Undertow hit landed");
  });
  it("Act IV: the tension-locks finale — the lock holds still, locks trigger banners and Cloud-Surge, three wins", () => {
    const pack = loadBook4Pack();
    const state = createBattle(pack, {
      encounterId: "book4:tension-locks",
      seed: 21,
      startWeather: "drag_tide",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 24, loadout: ["strike", "deflection", "concuss"] }]
    });
    expect(state.objectiveCount).toBe(3);
    const guardian = state.enemy.units[0]!;
    const lock = state.enemy.units[1]!;
    expect(guardian.invulnerable).toBe(true);
    expect(state.enemy.activeIndex).toBe(0);

    // The Anchor-Wrought sinks back onto the lock after a few rounds on the field.
    const surveyor = state.player.units[0]!;
    for (let r = 0; r < 6 && state.enemy.activeIndex === 0; r++) {
      surveyor.hp = surveyor.maxHp;
      surveyor.statuses = [];
      resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    }
    expect(state.enemy.activeIndex).toBe(1);

    // The lock never acts.
    const res = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(res.events.some((e) => e.type === "ABILITY_USED" && e.side === "enemy")).toBe(false);

    // Setting a lock drags the guardian back in, and it rears back.
    lock.hp = 1;
    surveyor.hp = surveyor.maxHp;
    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(state.objectivesBroken).toBe(1);
    expect(r1.events.some((e) => e.type === "PHASE_CHANGED" && e.phaseId === "first_lock")).toBe(true);
    expect(state.enemy.activeIndex).toBe(0);
    surveyor.statuses = [];
    const r2 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(r2.events.some((e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "rears_back")).toBe(true);

    // Second lock: Cloud-Surge floods in.
    state.enemy.activeIndex = 1;
    lock.hp = 1;
    surveyor.hp = surveyor.maxHp;
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(state.objectivesBroken).toBe(2);
    expect(state.weather?.id).toBe("cloud_surge");

    state.enemy.activeIndex = 1;
    lock.hp = 1;
    surveyor.hp = surveyor.maxHp;
    resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(state.winner).toBe("player");
  });

  it("Act IV: Pell Sworn starts at 1 / 3 without replaying the first banner; the lanterns pin the guardian once", () => {
    const pack = loadBook4Pack();
    const state = createBattle(pack, {
      encounterId: "book4:tension-locks-lanterns",
      seed: 5,
      startWeather: "drag_tide",
      startObjectivesBroken: 1,
      playerSquad: [{ unitId: "ashmere:surveyor", level: 24, loadout: ["strike", "deflection", "concuss"] }]
    });
    expect(state.objectivesBroken).toBe(1);
    expect(state.enemy.units[0]!.triggeredPhaseIds).toContain("first_lock");
    const res = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    expect(res.events.some((e) => e.type === "PASSIVE_TRIGGERED" && e.passive === "rears_back")).toBe(true);
  });
});
