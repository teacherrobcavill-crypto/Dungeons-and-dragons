import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createContentPack } from "../data/loader.js";
import type { BookData, ContentPack, CoreData } from "../data/types.js";
import { createBattle } from "../engine/battle.js";
import type { TurnEvent } from "../engine/types.js";
import {
  AB_HUD_CSS,
  buildAbilityButtonViewModels,
  buildEnemyTacticalIntel,
  evaluateCompanionMatchup,
  formatMasteryRankBadge,
  formatMasteryRankSheetLine,
  formatTurnEventsBatch,
  formatTurnEventToLog,
  injectHudStyles,
  resolveInitialTeamSelection,
  type CompendiumRosterEntry
} from "./index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, "../../../assets/data");

function loadAshmerePack(): ContentPack {
  const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(dataDir, "ashmere.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Battle HUD — Styles & View Models (Milestone 5)", () => {
  it("scopes stylesheet with .ab- classes, safe-area padding, and >=44px touch targets", () => {
    expect(AB_HUD_CSS).toContain(".ab-root");
    expect(AB_HUD_CSS).toContain("env(safe-area-inset-top");
    expect(AB_HUD_CSS).toContain("env(safe-area-inset-bottom");
    expect(AB_HUD_CSS).toContain("min-height: 56px");
    expect(AB_HUD_CSS).toContain("min-height: 44px");
    // Safe no-op in Node environment
    expect(() => injectHudStyles()).not.toThrow();
  });

  it("builds ability view models with Strong/Weak badges, cooldowns, and weather accuracy", () => {
    const pack = loadAshmerePack();
    // Brine-Hound (aquatic) vs Refinery Skirmish (starts with Cinder-Burner: elemental)
    // Aquatic attacks are Strong ▲ vs Elemental!
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [
        { unitId: "ashmere:brine-hound", level: 2 },
        { unitId: "ashmere:ash-wisp", level: 2 }
      ],
      seed: 42
    });

    const vms = buildAbilityButtonViewModels(state, pack);
    expect(vms).toHaveLength(3);
    // Slot 0: water_jet (aquatic) vs elemental -> strong
    expect(vms[0]!.ability.id).toBe("water_jet");
    expect(vms[0]!.effectiveness).toBe("strong");
    expect(vms[0]!.disabled).toBe(false);
    expect(vms[0]!.stunned).toBe(false);
    expect(vms[0]!.estimatedDamage).toBeGreaterThan(0);

    // Put slot 1 on cooldown
    state.player.units[0]!.cooldowns[1] = 3;
    const vmsCd = buildAbilityButtonViewModels(state, pack);
    expect(vmsCd[1]!.cooldown).toBe(3);
    expect(vmsCd[1]!.disabled).toBe(true);

    // Activate Darkness weather -> lowers accuracy by 10% for non-Elementals
    state.weather = { id: "darkness", name: "Darkness", roundsRemaining: 5 };
    const vmsDark = buildAbilityButtonViewModels(state, pack);
    expect(vmsDark[0]!.accuracy).toBe(90);

    // Input locked disables all 3 slots
    const vmsLocked = buildAbilityButtonViewModels(state, pack, true);
    expect(vmsLocked.every((v) => v.disabled)).toBe(true);
  });

  it("marks all 3 ability buttons as stunned & disabled when active companion is stunned", () => {
    const pack = loadAshmerePack();
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 2 },
        { unitId: "ashmere:lantern-jack", level: 2 }
      ],
      seed: 7
    });

    state.player.units[0]!.statuses.push({ id: "stunned", duration: 1 });
    const vms = buildAbilityButtonViewModels(state, pack);
    expect(vms.every((v) => v.stunned && v.disabled)).toBe(true);
  });

  it("highlights conditional bonus when required weather is active (Nocturnal Strike in Darkness)", () => {
    const pack = loadAshmerePack();
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [{ unitId: "ashmere:ash-wisp", level: 2 }],
      seed: 11
    });

    state.weather = { id: "darkness", name: "Darkness", roundsRemaining: 4 };
    const vms = buildAbilityButtonViewModels(state, pack);
    const nocturnal = vms.find((v) => v.ability.id === "nocturnal_strike");
    expect(nocturnal).toBeDefined();
    expect(nocturnal!.conditionMet).toBe(true);
    expect(nocturnal!.accuracy).toBe(100);
  });
});

describe("Battle HUD — Team Select Resolution", () => {
  const roster: CompendiumRosterEntry[] = [
    {
      unitId: "ashmere:surveyor",
      name: "The Surveyor",
      family: "humanoid",
      level: 2,
      xp: 0,
      maxHp: 180,
      hp: 0,
      power: 16,
      speed: 16,
      rank: 1
    },
    {
      unitId: "ashmere:lantern-jack",
      name: "Lantern-Jack",
      family: "mechanical",
      level: 2,
      xp: 0,
      maxHp: 190,
      hp: 150,
      power: 18,
      speed: 12,
      rank: 1
    },
    {
      unitId: "ashmere:ash-wisp",
      name: "Ash-Wisp",
      family: "magic",
      level: 2,
      xp: 0,
      maxHp: 170,
      hp: 170,
      power: 18,
      speed: 16,
      rank: 1
    },
    {
      unitId: "ashmere:brine-hound",
      name: "Brine-Hound",
      family: "aquatic",
      level: 2,
      xp: 0,
      maxHp: 190,
      hp: 0,
      power: 16,
      speed: 14,
      rank: 1
    }
  ];

  it("preserves lastSquadIds in Normal Mode even when hp is 0", () => {
    const selected = resolveInitialTeamSelection(
      roster,
      ["ashmere:surveyor", "ashmere:brine-hound", "ashmere:ash-wisp"],
      false
    );
    expect(selected).toEqual(["ashmere:surveyor", "ashmere:brine-hound", "ashmere:ash-wisp"]);
  });

  it("filters out Downed (0 HP) companions in Hard Mode", () => {
    const selected = resolveInitialTeamSelection(
      roster,
      ["ashmere:surveyor", "ashmere:lantern-jack", "ashmere:brine-hound"],
      true
    );
    expect(selected).toEqual(["ashmere:lantern-jack"]);
  });

  it("falls back to first standing companions when all lastSquadIds are Downed in Hard Mode", () => {
    const selected = resolveInitialTeamSelection(
      roster,
      ["ashmere:surveyor", "ashmere:brine-hound"],
      true
    );
    expect(selected).toEqual(["ashmere:lantern-jack", "ashmere:ash-wisp"]);
  });
});

describe("Battle HUD — Tactical Combat Log Formatter", () => {
  it("merges ABILITY_USED + single-hit DAMAGE into a crisp one-line tactical feed entry", () => {
    const pack = loadAshmerePack();
    const events: TurnEvent[] = [
      { type: "ROUND_START", round: 2, firstSide: "player", speedTie: false },
      {
        type: "ABILITY_USED",
        side: "player",
        unitId: "ashmere:lantern-jack",
        unitName: "Lantern-Jack",
        abilityId: "zap",
        abilityName: "Zap",
        family: "mechanical"
      },
      {
        type: "DAMAGE",
        sourceSide: "player",
        sourceId: "ashmere:lantern-jack",
        targetSide: "enemy",
        targetId: "ashmere:salt-rat",
        targetName: "Salt-Rat",
        amount: 48,
        effectiveness: "strong",
        sourceKind: "ability",
        abilityId: "zap",
        targetHpAfter: 92,
        targetMaxHp: 140
      },
      {
        type: "WEATHER_CHANGED",
        weatherId: "darkness",
        weatherName: "Darkness",
        duration: 5,
        sourceSide: "enemy"
      }
    ];

    const entries = formatTurnEventsBatch(events, 1, pack);
    expect(entries).toHaveLength(3);
    expect(entries[0]!.text).toContain("Round 2");
    expect(entries[1]!.text).toBe("Rd 2 · Lantern-Jack uses Zap → 48 dmg (Strong ▲)");
    expect(entries[1]!.tone).toBe("strong");
    // Uses Ashmere book-flavored weather display name
    expect(entries[2]!.text).toBe("Rd 2 · Weather shifts to Sea-Fog (5 rds)");
    expect(entries[2]!.tone).toBe("weather");
  });

  it("formats pass, stun skip, heal, KO, and omits FORCED_SWAP_REQUIRED", () => {
    const pack = loadAshmerePack();
    const passEntry = formatTurnEventToLog(
      {
        type: "TURN_PASSED",
        side: "player",
        unitId: "ashmere:surveyor",
        unitName: "The Surveyor"
      },
      3,
      pack
    );
    expect(passEntry?.text).toBe("Rd 3 · The Surveyor passes the turn");

    const koEntry = formatTurnEventToLog(
      {
        type: "UNIT_KO",
        side: "enemy",
        unitId: "ashmere:salt-rat",
        unitName: "Salt-Rat",
        reason: "damage"
      },
      3,
      pack
    );
    expect(koEntry?.text).toBe("Rd 3 · Salt-Rat falls!");
    expect(koEntry?.tone).toBe("ko");

    const forced = formatTurnEventToLog(
      {
        type: "FORCED_SWAP_REQUIRED",
        side: "player",
        legalSwapIndices: [1]
      },
      3,
      pack
    );
    expect(forced).toBeNull();
  });

  it("formats Mastery Rank HUD Roman-numeral badges and Sheet lines without raw numbers", () => {
    expect(AB_HUD_CSS).toContain(".ab-mastery-badge");
    expect(formatMasteryRankBadge(6, false)).toBeNull();
    expect(formatMasteryRankBadge(7, false)).toBe("I");
    expect(formatMasteryRankBadge(8, false)).toBe("II");
    expect(formatMasteryRankBadge(8, true)).toBeNull();

    expect(formatMasteryRankSheetLine(0)).toBeNull();
    expect(formatMasteryRankSheetLine(1)).toBe("Mastery Rank I — a small boost to Power and Speed");
    expect(formatMasteryRankSheetLine(2)).toBe("Mastery Rank II — a small boost to Power and Speed");

    // Book 2 Act II: Ranks III–IV at Lv 9–10
    expect(formatMasteryRankBadge(9, false)).toBe("III");
    expect(formatMasteryRankBadge(10, false)).toBe("IV");
    expect(formatMasteryRankSheetLine(3)).toBe("Mastery Rank III — a steady boost to Power and Speed");
    expect(formatMasteryRankSheetLine(4)).toBe("Mastery Rank IV — a steady boost to Power and Speed");

    // Book 2 Act III: Ranks V–VI at Lv 11–12
    expect(formatMasteryRankBadge(11, false)).toBe("V");
    expect(formatMasteryRankBadge(12, false)).toBe("VI");
    expect(formatMasteryRankSheetLine(6)).toBe("Mastery Rank VI — a seasoned boost to Power and Speed");
  });

  it("builds tactical encounter intel and companion matchup counters for Team Select", () => {
    const core = JSON.parse(fs.readFileSync(path.join(dataDir, "core.json"), "utf8")) as CoreData;
    const book3 = JSON.parse(fs.readFileSync(path.join(dataDir, "book3.json"), "utf8")) as BookData;
    const pack = createContentPack(core, book3);
    const enc = pack.getEncounter("book3:amber-weir-sentinel");

    const intel = buildEnemyTacticalIntel(enc, pack);
    expect(intel).toHaveLength(1);
    expect(intel[0]!.isBoss).toBe(true);
    expect(intel[0]!.traits.some((t) => /Resistant to Stun/i.test(t))).toBe(true);
    expect(intel[0]!.traits.some((t) => /Telegraphs/i.test(t))).toBe(true);
    expect(intel[0]!.abilities.some((a) => a.id === "amber_glaze_slam" && a.tags.includes("Telegraphed"))).toBe(true);

    // Silt-Wyrmling (Dragonkin) resists Glass-Frozen attacks and brings Cleansing Rain
    const wyrmMatch = evaluateCompanionMatchup("dragonkin", ["breath", "cleansing_rain", "rend"], enc, pack);
    expect(wyrmMatch.badges.some((b) => /Resists Foe/i.test(b.label))).toBe(true);
    expect(wyrmMatch.badges.some((b) => /Weather Counter/i.test(b.label))).toBe(true);

    // The Surveyor brings Deflection -> counters telegraphed charge
    const survMatch = evaluateCompanionMatchup("humanoid", ["strike", "deflection", "concuss"], enc, pack);
    expect(survMatch.badges.some((b) => /Counters Charge/i.test(b.label))).toBe(true);
  });
});
