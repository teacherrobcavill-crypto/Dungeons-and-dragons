import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createContentPack, type BookData, type ContentPack, type CoreData } from "../data/index.js";
import { createContentLoader } from "../data/loader.js";
import { computeUnitStats, createBattle, distributeEncounterXp, type BattleState } from "../engine/index.js";
import type { BattleHudController, BattleHudOptions } from "../hud/types.js";
import type { BattleStageController } from "../stage/types.js";
import { createBattlefieldAPI, type FetchLike } from "../index.js";
import {
  applyBattleResultToCampaign,
  applyHardModeAutoRally,
  buildCompendiumRoster,
  buildPlayerSquadInputs,
  CAMPAIGN_CODE_PREFIX,
  createDefaultCampaign,
  createStoryCampaign,
  exportCampaignCode,
  getCampaignRosterRows,
  getDownedCount,
  importCampaignCode,
  recruitCompanion,
  restCompendium,
  STARTER_COMPANION_IDS,
  startBattleSession
} from "./index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function loadAshmerePack(): ContentPack {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "ashmere.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

function createDiskFetch(): FetchLike {
  return async (url) => {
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
}

describe("SugarCube Bridge — Campaign Persistence & Hard Mode (Milestone 6)", () => {
  it("creates default starter compendium with 5 Ashmere companions including The Surveyor", () => {
    const pack = loadAshmerePack();
    const campaign = createDefaultCampaign(pack);

    expect(campaign.schemaVersion).toBe(1);
    expect(campaign.bookId).toBe("ashmere");
    expect(campaign.hardMode).toBe(false);
    expect(campaign.cameraMode).toBe("gentle_pan");
    expect(campaign.compendium.map((u) => u.unitId)).toEqual(STARTER_COMPANION_IDS);
    expect(campaign.lastSquadIds).toEqual([
      "ashmere:surveyor",
      "ashmere:lantern-jack",
      "ashmere:ash-wisp"
    ]);

    const surveyor = campaign.compendium[0];
    const surveyorDef = pack.getUnit("ashmere:surveyor");
    const expectedHp = computeUnitStats(surveyorDef.baseStats, 1, 1.0, surveyorDef.hpMultiplier ?? 1.0).maxHp;
    expect(surveyor.hp).toBe(expectedHp);
  });

  it("auto-rallies lastSquadIds to 1 HP in Hard Mode when 0 companions are standing", () => {
    const pack = loadAshmerePack();
    const campaign = createDefaultCampaign(pack);
    campaign.hardMode = true;
    campaign.lastSquadIds = ["ashmere:brine-hound", "ashmere:sluice-crow", "ashmere:surveyor"];
    for (const u of campaign.compendium) {
      u.hp = 0;
    }

    const rallied = applyHardModeAutoRally(campaign, pack);
    expect(rallied).toBe(true);

    const byId = new Map(campaign.compendium.map((u) => [u.unitId, u.hp]));
    expect(byId.get("ashmere:brine-hound")).toBe(1);
    expect(byId.get("ashmere:sluice-crow")).toBe(1);
    expect(byId.get("ashmere:surveyor")).toBe(1);
    expect(byId.get("ashmere:lantern-jack")).toBe(0);
    expect(byId.get("ashmere:ash-wisp")).toBe(0);

    // Calling again when units are standing does not re-trigger auto-rally
    expect(applyHardModeAutoRally(campaign, pack)).toBe(false);
  });

  it("does not auto-rally in Normal Mode and displays all companions at full HP", () => {
    const pack = loadAshmerePack();
    const campaign = createDefaultCampaign(pack);
    campaign.hardMode = false;
    for (const u of campaign.compendium) {
      u.hp = 0;
    }

    expect(applyHardModeAutoRally(campaign, pack)).toBe(false);
    const roster = buildCompendiumRoster(campaign, pack);
    expect(roster.every((r) => r.hp === r.maxHp)).toBe(true);
  });

  it("writes back XP, level-ups, and HP differently in Normal vs Hard Mode", () => {
    const pack = loadAshmerePack();
    const normalCampaign = createDefaultCampaign(pack);
    normalCampaign.hardMode = false;

    const squad = buildPlayerSquadInputs(normalCampaign, normalCampaign.lastSquadIds, pack);
    const state = createBattle(pack, {
      encounterId: "ashmere:hull-peeler-boss",
      playerSquad: squad,
      seed: 42
    });
    state.winner = "player";
    state.phase = "FINISHED";
    // Simulate battle damage & 1 KO
    state.player.units[0].hp = 42;
    state.player.units[1].hp = 0;
    state.player.units[2].hp = 15;

    const xpResults = distributeEncounterXp(
      state.player.units.map((u) => ({
        unitId: u.unitId,
        baseStats: u.baseStats,
        level: u.level,
        xp: u.xp,
        rank: u.rank
      })),
      450
    );

    // Normal Mode: levels up to Lv 2 (150 XP -> Lv 2 with 50 XP) and restores full HP
    applyBattleResultToCampaign(normalCampaign, state, xpResults, pack);
    const n0 = normalCampaign.compendium.find((u) => u.unitId === "ashmere:surveyor")!;
    const n1 = normalCampaign.compendium.find((u) => u.unitId === "ashmere:lantern-jack")!;
    expect(n0.level).toBe(2);
    expect(n0.xp).toBe(50);
    const surveyorDef = pack.getUnit("ashmere:surveyor");
    expect(n0.hp).toBe(computeUnitStats(surveyorDef.baseStats, 2, 1.0, surveyorDef.hpMultiplier ?? 1.0).maxHp);
    expect(n1.hp).toBe(computeUnitStats(pack.getUnit("ashmere:lantern-jack").baseStats, 2, 1.0).maxHp);

    // Hard Mode: keeps exact ending HP (including 0 HP KO'd unit)
    const hardCampaign = createDefaultCampaign(pack);
    hardCampaign.hardMode = true;
    applyBattleResultToCampaign(hardCampaign, state, xpResults, pack);
    const h0 = hardCampaign.compendium.find((u) => u.unitId === "ashmere:surveyor")!;
    const h1 = hardCampaign.compendium.find((u) => u.unitId === "ashmere:lantern-jack")!;
    const h2 = hardCampaign.compendium.find((u) => u.unitId === "ashmere:ash-wisp")!;
    expect(h0.level).toBe(2);
    expect(h0.hp).toBe(42);
    expect(h1.hp).toBe(0);
    expect(h2.hp).toBe(15);

    // Rest Compendium heals everyone back to full maxHp
    restCompendium(hardCampaign, pack);
    expect(h1.hp).toBe(computeUnitStats(pack.getUnit("ashmere:lantern-jack").baseStats, 2, 1.0).maxHp);
  });

  it("round-trips exportCampaignCode and importCampaignCode cleanly", () => {
    const pack = loadAshmerePack();
    const original = createDefaultCampaign(pack);
    original.hardMode = true;
    original.cameraMode = "static";
    original.compendium[0].level = 4;
    original.compendium[0].xp = 125;
    original.compendium[0].hp = 88;

    const code = exportCampaignCode(original);
    expect(code.startsWith(CAMPAIGN_CODE_PREFIX)).toBe(true);

    const decoded = importCampaignCode(`  ${code}\n`);
    expect(decoded).toEqual(original);
  });

  it("rejects malformed or schema-invalid campaign codes without throwing silent garbage", () => {
    expect(() => importCampaignCode("")).toThrow(/expected "ASHMERE1:"/i);
    expect(() => importCampaignCode("BADPREFIX:abc")).toThrow(/expected "ASHMERE1:"/i);
    expect(() => importCampaignCode("ASHMERE1:not-valid-base64!!!")).toThrow(/decode/i);

    const wrongVersion = `ASHMERE1:${Buffer.from(
      JSON.stringify({
        schemaVersion: 99,
        bookId: "ashmere",
        hardMode: false,
        cameraMode: "gentle_pan",
        lastSquadIds: [],
        compendium: [{ unitId: "ashmere:surveyor", level: 1, xp: 0, hp: 100 }]
      })
    ).toString("base64url")}`;
    expect(() => importCampaignCode(wrongVersion)).toThrow(/schemaVersion/i);

    const badLevel = `ASHMERE1:${Buffer.from(
      JSON.stringify({
        schemaVersion: 1,
        bookId: "ashmere",
        hardMode: false,
        cameraMode: "gentle_pan",
        lastSquadIds: [],
        compendium: [{ unitId: "ashmere:surveyor", level: 99, xp: 0, hp: 100 }]
      })
    ).toString("base64url")}`;
    expect(() => importCampaignCode(badLevel)).toThrow(/level/i);
  });

  it("wires exportCampaignCode, importCampaignCode, and restCompendium on AshmereBattlefieldAPI", async () => {
    const api = createBattlefieldAPI({ fetchImpl: createDiskFetch() });
    await api.preload("ashmere");

    const campaign = api.createDefaultCampaign("ashmere");
    campaign.hardMode = true;
    campaign.compendium[0].hp = 0;

    const code = api.exportCampaignCode(campaign);
    const restored = api.importCampaignCode(code);
    expect(restored.compendium[0].hp).toBe(0);

    api.restCompendium(restored);
    expect(restored.compendium[0].hp).toBe(280);
  });

  it("deepened Campaign module: story init, idempotent recruit, downedCount, rest without pack, and roster rows", () => {
    const story = createStoryCampaign();
    expect(story.compendium).toHaveLength(1);
    expect(story.compendium[0]!.unitId).toBe("ashmere:surveyor");
    expect(story.compendium[0]!.hp).toBe(280);
    expect(story.lastSquadIds).toEqual(["ashmere:surveyor"]);

    // Idempotent recruit + auto-fill lastSquadIds up to 3
    expect(recruitCompanion(story, "ashmere:sluice-crow")).toBe(true);
    expect(recruitCompanion(story, "ashmere:sluice-crow")).toBe(false);
    expect(recruitCompanion(story, "ashmere:lantern-jack")).toBe(true);
    expect(recruitCompanion(story, "ashmere:brine-hound")).toBe(true);
    expect(story.compendium).toHaveLength(4);
    expect(story.lastSquadIds).toEqual([
      "ashmere:surveyor",
      "ashmere:sluice-crow",
      "ashmere:lantern-jack"
    ]);

    // Downed count respects Hard Mode
    story.compendium[1]!.hp = 0;
    expect(getDownedCount(story)).toBe(0);
    story.hardMode = true;
    expect(getDownedCount(story)).toBe(1);

    // restCompendium without loaded pack computes exact maxHp (never 999_999 sentinel)
    restCompendium(story);
    expect(story.compendium[0]!.hp).toBe(280);
    expect(story.compendium[1]!.hp).toBe(130);
    expect(getDownedCount(story)).toBe(0);

    const rows = getCampaignRosterRows(story);
    expect(rows[0]).toMatchObject({
      unitId: "ashmere:surveyor",
      name: "The Surveyor",
      family: "Humanoid",
      hp: 280,
      maxHp: 280,
      xpNext: 100,
      downed: false
    });
  });

  it("deepened BattleSession: orchestrates Team Select, Victory, Defeat Retry, and Teardown via headless adapters", async () => {
    const loader = createContentLoader({ fetchImpl: createDiskFetch() });
    const pack = loadAshmerePack();
    const campaign = createStoryCampaign(pack);
    campaign.hardMode = true;

    let hudDisposed = false;
    let stageDisposed = false;
    let capturedHudOpts: BattleHudOptions | null = null;
    let lastState: BattleState | null = null;
    let victoryCount = 0;
    let defeatCount = 0;
    let navigatedTo: { passage: string; outcome: string } | null = null;
    let triggerTeardown: (() => void) | undefined;

    const fakeHud = (opts: BattleHudOptions): BattleHudController => {
      capturedHudOpts = opts;
      return {
        getStageContainer: () => null as unknown as HTMLElement,
        renderBattle: (s) => {
          lastState = s;
        },
        appendLogEvents: () => {},
        clearLog: () => {},
        showCallout: () => {},
        showTeamSelect: () => {},
        hideTeamSelect: () => {},
        openSwapDrawer: () => {},
        closeSwapDrawer: () => {},
        showVictory: () => {
          victoryCount += 1;
        },
        showDefeat: () => {
          defeatCount += 1;
        },
        hideResultOverlay: () => {},
        setCameraMode: () => {},
        dispose: () => {
          hudDisposed = true;
        }
      };
    };

    const fakeStage = (): BattleStageController => ({
      setUnits: () => {},
      setReserves: () => {},
      swapUnit: async () => {},
      setWeather: () => {},
      setCameraMode: () => {},
      getCameraMode: () => "gentle_pan",
      playEvents: async () => {},
      cancelPlayback: () => {},
      resize: () => {},
      pause: () => {},
      resume: () => {},
      dispose: () => {
        stageDisposed = true;
      }
    });

    // 1. Defeat -> Retry restarts cleanly from Turn 1 -> Defeat Continue writes back 0 HP
    const defeatSession = await startBattleSession(loader, {
      encounterId: "ashmere:refinery-skirmish",
      campaign,
      seed: 10,
      onWin: "Test_Win",
      onLose: "Test_Lose",
      createHud: fakeHud,
      createStage: fakeStage,
      onNavigate: (passage, outcome) => {
        navigatedTo = { passage, outcome };
      },
      registerTeardown: (fn) => {
        triggerTeardown = fn;
        return () => {};
      }
    });

    expect(capturedHudOpts).not.toBeNull();
    capturedHudOpts!.callbacks?.onTeamConfirm?.(["ashmere:surveyor"]);
    expect(lastState!.round).toBe(1);

    // Force player defeat on next turn
    lastState!.player.units[0]!.hp = 1;
    capturedHudOpts!.callbacks?.onAction?.({ type: "ABILITY", abilityIndex: 0 });
    await new Promise((r) => setTimeout(r, 20));
    expect(defeatCount).toBe(1);
    // Retry before Continue must NOT write 0 HP back to campaign yet
    expect(campaign.compendium[0]!.hp).toBe(280);

    // Combat v2: Retry Battle routes through Team Select so player can swap squad/loadout/trinkets
    capturedHudOpts!.callbacks?.onDefeatRetry?.();
    capturedHudOpts!.callbacks?.onTeamConfirm?.(["ashmere:surveyor"]);
    expect(lastState!.round).toBe(1);
    expect(lastState!.player.units[0]!.hp).toBe(280);

    // Force defeat again and Continue
    lastState!.player.units[0]!.hp = 1;
    capturedHudOpts!.callbacks?.onAction?.({ type: "ABILITY", abilityIndex: 0 });
    await new Promise((r) => setTimeout(r, 20));
    capturedHudOpts!.callbacks?.onDefeatContinue?.();
    expect(campaign.compendium[0]!.hp).toBe(0);
    expect(navigatedTo).toEqual({ passage: "Test_Lose", outcome: "defeat" });
    expect(hudDisposed).toBe(true);
    expect(stageDisposed).toBe(true);
    expect(defeatSession.state?.winner).toBe("enemy");

    // 2. Victory + Teardown hook test
    hudDisposed = false;
    stageDisposed = false;
    campaign.compendium[0]!.hp = 280;
    await startBattleSession(loader, {
      encounterId: "ashmere:refinery-skirmish",
      campaign,
      seed: 11,
      onWin: "Test_Win",
      createHud: fakeHud,
      createStage: fakeStage,
      onNavigate: (passage, outcome) => {
        navigatedTo = { passage, outcome };
      },
      registerTeardown: (fn) => {
        triggerTeardown = fn;
        return () => {};
      }
    });
    capturedHudOpts!.callbacks?.onTeamConfirm?.(["ashmere:surveyor"]);
    lastState!.enemy.units = [lastState!.enemy.units[0]!];
    lastState!.enemy.units[0]!.hp = 1;
    capturedHudOpts!.callbacks?.onAction?.({ type: "ABILITY", abilityIndex: 0 });
    await new Promise((r) => setTimeout(r, 20));
    expect(victoryCount).toBe(1);
    expect(campaign.compendium[0]!.level).toBe(2);

    if (triggerTeardown) {
      triggerTeardown();
    }
    expect(hudDisposed).toBe(true);
    expect(stageDisposed).toBe(true);
  });
});
