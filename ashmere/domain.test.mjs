import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { loadAshmereScripts } from "./test-harness.mjs";

const { setup } = loadAshmereScripts(["src/00-config/01-domain.js"]);
const domain = setup.domain;

describe("Ashmere progression & state module", () => {
  it("creates backward-compatible initial SugarCube state", () => {
    const s = domain.createInitialState();
    assert.equal(s.act, 1);
    assert.equal(s.location, "lantern-square");
    assert.equal(s.cinderSalt, 2);
    assert.equal(s.stillness, 0);
    assert.deepEqual(s.items, ["regency-writ"]);
    assert.equal(s.wards["silt-docks"], "rationed");
    assert.equal(s.wards["lantern-square"], "lit");
    assert.equal(Object.keys(s.npcs).length, Object.keys(domain.NPCS).length);
    assert.equal(s.npcs["maren-voss"].met, false);
    assert.equal(s.flags.vaultSluicegate, false);
    assert.equal(s.flags.memoryTide, false);
    assert.equal(s.flags.drownedAuditor, false);
  });

  it("normalizes Surveyor setup (default name, pronouns, custom honorific, calling & secondary stat)", () => {
    const s = domain.createInitialState();
    s.name = "   ";
    s.pronouns.preset = "she";
    s.customPronouns.honorific = "Auditor";
    s.calling = "ex-warden";
    s.secondaryStat = "resolve";
    domain.applySurveyorSetup(s);

    assert.equal(s.name, "Rowan");
    assert.equal(s.pronouns.subj, "she");
    assert.equal(s.pronouns.verbPlural, false);
    assert.equal(s.pronouns.honorific, "Auditor");
    assert.deepEqual(s.stats, { grit: 3, insight: 1, guile: 1, resolve: 2 });

    // Custom pronouns + unknown calling fallback
    const c = domain.createInitialState();
    c.name = "  Vesper ";
    c.pronouns.preset = "custom";
    c.customPronouns = { subj: "Xe", obj: "Xem", poss: "Xyr", refl: "Xemself", verbs: "singular", honorific: "" };
    c.calling = "invalid";
    c.secondaryStat = "insight";
    domain.applySurveyorSetup(c);

    assert.equal(c.name, "Vesper");
    assert.equal(c.calling, "archivist");
    assert.equal(c.pronouns.subj, "xe");
    assert.equal(c.pronouns.verbPlural, false);
    assert.equal(c.pronouns.honorific, "Surveyor");
    assert.deepEqual(c.stats, { grit: 1, insight: 4, guile: 1, resolve: 1 });
  });

  it("evaluates Core Stats & Calling checks consistently", () => {
    const s = domain.createInitialState();
    s.calling = "fixer";
    s.stats = { grit: 1, insight: 3, guile: 2, resolve: 1 };

    const lensHit = domain.evaluateCheck(s, "guile", 3, "fixer");
    assert.equal(lensHit.pass, true);
    assert.equal(lensHit.lens, true);
    assert.equal(lensHit.label, "[Fixer]");

    const statHit = domain.evaluateCheck(s, "insight", 3, "archivist");
    assert.equal(statHit.pass, true);
    assert.equal(statHit.lens, false);
    assert.equal(statHit.label, "[Insight]");

    const miss = domain.evaluateCheck(s, "grit", 3, "ex-warden");
    assert.equal(miss.pass, false);
    assert.equal(miss.uncertain, true);
    assert.equal(miss.label, "[Grit · Uncertain]");
  });

  it("drives Hub Storylets and Map Active Leads from one catalog", () => {
    const s = domain.createInitialState();
    s.calling = "ex-warden";

    // Before any core leads: Nessa tea is locked, Watchtower has lockbox + seawall
    assert.equal(domain.getActiveLead(s, "lantern-square"), "");
    assert.equal(domain.getAvailableStorylets(s, "watchtower").length, 2);
    assert.match(domain.getActiveLead(s, "watchtower"), /lockbox/i);

    // Complete 1 core lead: Nessa tea unlocks on Lantern Square
    s.leadsDone.act1_lead_audit = true;
    assert.equal(domain.getAct1CoreCount(s), 1);
    assert.match(domain.getActiveLead(s, "lantern-square"), /Nessa/i);

    // Complete all 3 core leads: P2 Surge takes top Active Lead priority
    s.leadsDone.act1_lead_watchtower = true;
    s.leadsDone.act1_lead_refinery = true;
    assert.equal(domain.getAct1CoreCount(s), 3);
    assert.match(domain.getActiveLead(s, "lantern-square"), /bell is ringing/i);

    // Deputy note unlocks P1 at Watchtower
    domain.gainItem(s, "deputy-note");
    const wt = domain.getAvailableStorylets(s, "watchtower").map((x) => x.id);
    assert.ok(wt.includes("act1_p1_deputy_note"));
  });

  it("enforces clamps and deduplication on state mutators", () => {
    const s = domain.createInitialState();
    assert.equal(domain.enterHub(s, "watchtower"), true);
    assert.equal(domain.enterHub(s, "watchtower"), false);
    assert.equal(s.location, "watchtower");
    assert.equal(s.inScene, false);

    assert.equal(domain.gainItem(s, "sluice-map"), true);
    assert.equal(domain.gainItem(s, "sluice-map"), false);
    assert.equal(s.items.filter((x) => x === "sluice-map").length, 1);
    assert.equal(domain.consumeItem(s, "sluice-map"), true);
    assert.equal(domain.hasItem(s, "sluice-map"), false);

    assert.equal(domain.adjustFaction(s, "guild", 10), 2);
    assert.equal(domain.adjustFaction(s, "guild", -10), -2);
    assert.equal(domain.adjustStillness(s, 5), 3);
    assert.equal(domain.adjustStillness(s, -5), 0);
    assert.equal(domain.adjustStat(s, "resolve", 10), 5);
    assert.equal(domain.adjustStat(s, "resolve", -10), 1);
  });

  it("drives Act II progression, stat overflow, ward rationing, and flashpoint/climax gates", () => {
    const s = domain.createInitialState();
    s.act = 2;
    s.flags.curfewPatrol = "won";

    // Side-quest stat reward increments below 5 and overflows to +1 Cinder-Salt at 5
    s.stats.grit = 4;
    const saltBefore = s.cinderSalt;
    const r1 = domain.awardSideQuestStat(s, "grit");
    assert.equal(r1.overflow, false);
    assert.equal(s.stats.grit, 5);
    const r2 = domain.awardSideQuestStat(s, "grit");
    assert.equal(r2.overflow, true);
    assert.equal(s.stats.grit, 5);
    assert.equal(s.cinderSalt, saltBefore + 1);

    // Vigil spoke prefers a dark spoke, else falls back to rationed spoke
    s.wards["silt-docks"] = "rationed";
    assert.equal(domain.getVigilSpoke(s), "silt-docks");
    s.wards["watchtower"] = "dark";
    assert.equal(domain.getVigilSpoke(s), "watchtower");

    // rationNextLitSpoke steps one lit outer spoke down to rationed
    const rationed = domain.rationNextLitSpoke(s);
    assert.ok(rationed);
    assert.equal(s.wards[rationed], "rationed");

    // Nessa check-in unlocks at >=1 Core Lead; Climax gate unlocks only after 3 Core Leads + P3
    s.leadsDone.act2_lead_tithe_ledger = true;
    s.leadsDone.act2_lead_sabotage_plot = true;
    assert.equal(domain.getAct2CoreCount(s), 2);
    assert.ok(
      domain.getAvailableStorylets(s, "lantern-square").some((x) => x.id === "act2_util_nessa")
    );
    assert.equal(
      domain.getAvailableStorylets(s, "salt-refinery").some((x) => x.id === "act2_climax_gate"),
      false
    );

    s.leadsDone.act2_lead_greaves_notebook = true;
    s.pillars.P3 = "shutdown";
    assert.equal(domain.getAct2CoreCount(s), 3);
    assert.ok(
      domain.getAvailableStorylets(s, "salt-refinery").some((x) => x.id === "act2_climax_gate")
    );
  });
});

describe("Book 2 Act II: Ashen exposure and Gilt-grain", () => {
  it("starts with no Gilt-grain and the Act II flags unset", () => {
    const s = domain.applyBook2Start(domain.createInitialState());
    assert.equal(s.giltGrain, 0);
    assert.equal(s.flags.trialOutcome, "");
    assert.equal(s.flags.recruitedChaffDevil, false);
  });

  it("weathers a battle only in an Ashen Book 2 district with no Gilt-grain", () => {
    const s = domain.applyBook2Start(domain.createInitialState());
    s.location = "wyrmsfoot";
    s.fieldStatus.wyrmsfoot = "greying";
    assert.equal(domain.isWeatheredBattle(s), false);
    s.fieldStatus.wyrmsfoot = "ashen";
    assert.equal(domain.isWeatheredBattle(s), true);
    s.giltGrain = 1;
    assert.equal(domain.isWeatheredBattle(s), false);
    s.giltGrain = 0;
    s.book = "ashmere";
    assert.equal(domain.isWeatheredBattle(s), false);
  });
});

describe("Book 2 Act II storylet gates", () => {
  const ids = (v, d) => domain.getAvailableStorylets(v, d).map((s) => s.id);

  it("opens the Flashpoint only after both Core Leads, and the Trial only after the Flashpoint", () => {
    const v = domain.applyBook2Start(domain.createInitialState());
    v.act = 2;
    assert.ok(ids(v, "greenwood").includes("b2a2_lead_backpaths"));
    assert.ok(ids(v, "gaunts-keep").includes("b2a2_lead_audit"));
    assert.ok(ids(v, "granary-mill").includes("b2a2_chaff_devil"));
    assert.ok(!ids(v, "tithe-stone-shrine").includes("b2a2_flashpoint"));
    assert.ok(!ids(v, "tourney-ground").includes("b2a2_trial"));

    v.flags.auditComplete = true;
    assert.ok(!ids(v, "tithe-stone-shrine").includes("b2a2_flashpoint"));
    v.flags.backPathsComplete = true;
    assert.ok(ids(v, "tithe-stone-shrine").includes("b2a2_flashpoint"));
    assert.ok(!ids(v, "tourney-ground").includes("b2a2_trial"));

    v.flags.act2FlashpointChoice = "back_ambry";
    assert.ok(!ids(v, "tithe-stone-shrine").includes("b2a2_flashpoint"));
    assert.ok(ids(v, "tourney-ground").includes("b2a2_trial"));
    v.flags.trialOutcome = "lost";
    assert.ok(!ids(v, "tourney-ground").includes("b2a2_trial"));
  });

  it("clamps Gilt-grain between 0 and 9", () => {
    const v = domain.applyBook2Start(domain.createInitialState());
    assert.equal(domain.adjustGiltGrain(v, -3), 0);
    assert.equal(domain.adjustGiltGrain(v, 20), 9);
  });
});
