import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { loadAshmereScripts } from "./test-harness.mjs";

const { setup } = loadAshmereScripts(["src/00-config/06-battle.js"]);
const { createBattleAdapter } = setup;

function makeFakeBattlefield(overrides = {}) {
  const calls = [];
  return {
    calls,
    createStoryCampaign() {
      return {
        schemaVersion: 1,
        bookId: "ashmere",
        hardMode: false,
        cameraMode: "gentle_pan",
        lastSquadIds: ["ashmere:surveyor"],
        unlockedTrinkets: [],
        compendium: [
          {
            unitId: "ashmere:surveyor",
            level: 3,
            xp: 0,
            hp: 100,
            loadout: ["strike", "deflection", "concuss"],
            trinketId: null
          }
        ]
      };
    },
    createDefaultCampaign() {
      return {
        schemaVersion: 1,
        bookId: "ashmere",
        hardMode: false,
        cameraMode: "gentle_pan",
        lastSquadIds: ["ashmere:surveyor"],
        unlockedTrinkets: [],
        compendium: [{ unitId: "ashmere:surveyor", level: 1, xp: 0, hp: 100 }]
      };
    },
    getRosterRows(c) {
      return c.compendium.map((u) => ({
        unitId: u.unitId,
        name: "The Surveyor",
        family: "Humanoid",
        level: u.level,
        hp: u.hp,
        maxHp: 100,
        downed: false,
        loadout: u.loadout || ["strike", "deflection", "concuss"],
        unlockedAbilities: ["strike", "deflection", "concuss", "mend"],
        trinketId: u.trinketId ?? null
      }));
    },
    rotateUnitLoadout(c, unitId, abId) {
      const rec = c.compendium.find((u) => u.unitId === unitId);
      if (!rec || rec.loadout.includes(abId)) return false;
      rec.loadout = [rec.loadout[1], rec.loadout[2], abId];
      return true;
    },
    equipTrinket(c, unitId, trinketId) {
      const rec = c.compendium.find((u) => u.unitId === unitId);
      if (rec) rec.trinketId = trinketId;
      return {};
    },
    unlockTrinket(c, trinketId) {
      if (!c.unlockedTrinkets.includes(trinketId)) {
        c.unlockedTrinkets.push(trinketId);
        return true;
      }
      return false;
    },
    getDownedCount() {
      return 0;
    },
    start(opts) {
      calls.push(opts);
      return Promise.resolve();
    },
    ...overrides
  };
}

describe("Unified SugarCube Battle Adapter", () => {
  it("locks $combat.active on encounter start and clears it via clearCombatLock", async () => {
    const vars = { combat: null, campaign: null };
    const lockEvents = [];
    const bf = makeFakeBattlefield();
    const { battle } = createBattleAdapter({
      getBattlefield: () => bf,
      getVars: (v) => v || vars,
      onCombatLockChange: (active) => lockEvents.push(active)
    });

    const ok = await battle.startEncounter({
      encounterId: "ashmere:curfew-patrol",
      container: "#ab-mount",
      onWin: "Act2_Curfew_Won",
      onLose: "Act2_Curfew_Lost"
    });

    assert.equal(ok, true);
    assert.deepEqual(vars.combat, { active: true, encounterId: "ashmere:curfew-patrol" });
    assert.equal(bf.calls.length, 1);
    assert.deepEqual(lockEvents, [true]);

    battle.clearCombatLock();
    assert.equal(vars.combat, null);
    assert.deepEqual(lockEvents, [true, false]);
  });

  it("releases $combat lock and renders error callout if battlefield.start rejects", async () => {
    const vars = { combat: null, campaign: null };
    const mountEl = { innerHTML: "" };
    const bf = makeFakeBattlefield({
      start: () => Promise.reject(new Error("WebGL lost"))
    });
    const { battle } = createBattleAdapter({
      getBattlefield: () => bf,
      getVars: (v) => v || vars,
      getDocument: () => ({ querySelector: () => mountEl }),
      onCombatLockChange: () => {}
    });

    const ok = await battle.startEncounter({
      encounterId: "ashmere:bunker-governor-boss",
      container: "#ab-mount",
      onWin: "Act2_Boss_Won",
      onLose: "Act2_Boss_Lost"
    });

    assert.equal(ok, false);
    assert.equal(vars.combat, null);
    assert.match(mountEl.innerHTML, /WebGL lost/);
  });

  it("delegates Sheet loadout rotation and trinket equip through the battlefield seam", () => {
    const vars = { campaign: null };
    const bf = makeFakeBattlefield();
    const { battle } = createBattleAdapter({
      getBattlefield: () => bf,
      getVars: (v) => v || vars
    });

    battle.ensureStoryCampaign();
    assert.equal(battle.rotateLoadout("ashmere:surveyor", "mend"), true);
    assert.deepEqual(vars.campaign.compendium[0].loadout, ["deflection", "concuss", "mend"]);

    assert.equal(battle.unlockTrinket("breakwater-rivet"), true);
    battle.equipTrinket("ashmere:surveyor", "breakwater-rivet");
    assert.equal(vars.campaign.compendium[0].trinketId, "breakwater-rivet");
  });

  it("preserves arena hardMode & cameraMode on resetCampaign", () => {
    const vars = { campaign: null };
    const bf = makeFakeBattlefield();
    const { battleArena } = createBattleAdapter({
      getBattlefield: () => bf,
      getVars: (v) => v || vars
    });

    battleArena.ensureCampaign(vars);
    assert.equal(battleArena.toggleHardMode(vars), true);
    vars.campaign.cameraMode = "tactical_top";

    const reset = battleArena.resetCampaign(vars);
    assert.equal(reset.hardMode, true);
    assert.equal(reset.cameraMode, "tactical_top");
  });

  it("renders Mastery Rank line in Sheet roster for Lv 7/8 units and omits it below Lv 7", () => {
    const vars = { campaign: null };
    const bf = makeFakeBattlefield();
    bf.getRosterRows = () => [
      { unitId: "ashmere:surveyor", name: "The Surveyor", level: 6, family: "Human", hp: 200, maxHp: 200, downed: false, masteryRank: 0 },
      { unitId: "book2:wren-ashby", name: "Wren Ashby", level: 7, family: "Human", hp: 240, maxHp: 240, downed: false, masteryRank: 1 },
      { unitId: "book2:brass-falcon", name: "Brass Falcon", level: 8, family: "Brass Automaton", hp: 260, maxHp: 260, downed: false, masteryRank: 2 }
    ];
    const { battle } = createBattleAdapter({
      getBattlefield: () => bf,
      getVars: (v) => v || vars
    });

    const html = battle.renderSheetRosterHtml(vars);
    assert.ok(html.includes("Mastery Rank I — a small boost to Power and Speed"));
    assert.ok(html.includes("Mastery Rank II — a small boost to Power and Speed"));
    assert.equal((html.match(/Mastery Rank /g) || []).length, 2);
  });
});
