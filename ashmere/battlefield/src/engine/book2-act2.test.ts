import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { getUnlockedAbilities } from "../bridge/campaign.js";
import { createContentPack, type BookData, type CoreData } from "../data/index.js";
import { formatTurnEventToLog, formatTurnEventsBatch } from "../hud/formatters.js";
import { createBattle, resolveRound, WEATHERED_HP_LOSS } from "./battle.js";
import { getEffectiveAccuracy } from "./queries.js";
import { getMasteryRankMultiplier, getMasteryRankTier } from "./stats.js";
import type { TurnEvent } from "./types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "../../../assets/data");

function loadBook2Pack() {
  const core = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "book2.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Book 2 Act II — Lv 9–10 slice, Summer Thunder, Bearing duel, Ashen exposure", () => {
  const pack = loadBook2Pack();

  it("raised the cap past Lv 10 with Mastery Rank III (1.3) at Lv 9 and IV (1.4) at Lv 10", () => {
    expect(pack.getLevelCap()).toBe(14);
    expect(getMasteryRankTier(9)).toBe(3);
    expect(getMasteryRankTier(10)).toBe(4);
    expect(getMasteryRankMultiplier(9)).toBeCloseTo(1.3);
    expect(getMasteryRankMultiplier(10)).toBeCloseTo(1.4);
  });

  it("unlocks one new move at Lv 9 for every playable unit, including the Chaff-devil", () => {
    const lv9: Array<[string, string]> = [
      ["ashmere:surveyor", "knights_ward"],
      ["ashmere:nessa-kestrel", "salt_ledger_critique"],
      ["ashmere:wyrmling", "ember_crest"],
      ["book2:wren-ashby", "dead_fall_snare"],
      ["book2:brass-falcon", "mainspring_dive"],
      ["book2:chaff-devil", "golden_squall"]
    ];
    for (const [unitId, abilityId] of lv9) {
      expect(getUnlockedAbilities(unitId, 8, pack)).not.toContain(abilityId);
      expect(getUnlockedAbilities(unitId, 9, pack)).toContain(abilityId);
    }
    // The Chaff-devil joins with its full Lv 1–7 kit already known.
    expect(getUnlockedAbilities("book2:chaff-devil", 8, pack)).toEqual([
      "husk_whip",
      "blinding_thresh",
      "winnowing_gust",
      "reap_the_blind",
      "scatter_husk"
    ]);
  });

  it("Summer Thunder chips active units each round and empowers Brass Automata", () => {
    const thunder = pack.getWeather("summer_thunder");
    expect(thunder.endOfRoundDamage).toEqual({ family: "brass_automaton", base: 6 });
    expect(thunder.familyDamageBonus?.brass_automaton).toBeCloseTo(0.15);

    const state = createBattle(pack, {
      encounterId: "book2:back-paths-skirmish",
      playerSquad: [{ unitId: "book2:wren-ashby", level: 9, loadout: ["back_path_slip", "sling_shot", "snare_line"] }],
      startWeather: "summer_thunder",
      seed: 5
    });
    const round = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const weatherHits = round.events.filter((e) => e.type === "DAMAGE" && e.sourceKind === "weather");
    expect(weatherHits.length).toBeGreaterThan(0);
  });

  it("Blinded lowers the holder's accuracy, Husk-Veiled lowers accuracy against it, Ember-Crest ignores both", () => {
    const state = createBattle(pack, {
      encounterId: "book2:chaff-devil-dispersal",
      playerSquad: [{ unitId: "ashmere:wyrmling", level: 9, loadout: ["breath", "ember_crest", "rend"] }],
      seed: 1
    });
    const wyrmling = state.player.units[0]!;
    const devil = state.enemy.units[0]!;
    const breath = pack.getAbility("breath");
    const crest = pack.getAbility("ember_crest");

    wyrmling.statuses.push({ id: "blinded", duration: 2 });
    devil.statuses.push({ id: "husk_veiled", duration: 1 });

    expect(getEffectiveAccuracy(state, wyrmling, breath, pack)).toBe(85);
    expect(getEffectiveAccuracy(state, wyrmling, breath, pack, devil)).toBe(55);
    expect(getEffectiveAccuracy(state, wyrmling, crest, pack, devil)).toBe(100);
  });

  it("Dead-Fall Snare keeps an active Snare on one round longer", () => {
    const state = createBattle(pack, {
      encounterId: "book2:back-paths-skirmish",
      playerSquad: [{ unitId: "book2:wren-ashby", level: 9, loadout: ["dead_fall_snare", "sling_shot", "snare_line"] }],
      seed: 2
    });
    const target = state.enemy.units[0]!;
    target.statuses.push({ id: "snared", duration: 2 });
    target.speed = 1; // Wren acts first, so nothing interrupts the shot.
    const round = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const hit = round.events.find((e) => e.type === "DAMAGE" && e.abilityId === "dead_fall_snare");
    expect(hit).toBeDefined();
    // Applied +1, then the end-of-round tick takes 1 back off.
    expect(target.statuses.find((s) => s.id === "snared")?.duration).toBe(2);
  });

  it("Knight's Ward covers the whole squad, not only the Surveyor", () => {
    const state = createBattle(pack, {
      encounterId: "book2:tourney-prelims",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 9, loadout: ["knights_ward", "strike", "concuss"] },
        { unitId: "book2:wren-ashby", level: 9 }
      ],
      seed: 4
    });
    // Let the Surveyor act first so an enemy Concuss can't stun them before the Ward lands.
    state.enemy.units[0]!.speed = 1;
    const round = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    const warded = round.events.filter(
      (e) => e.type === "STATUS_APPLIED" && e.statusId === "knights_ward"
    );
    expect(warded.length).toBe(2);
  });

  it("Mainspring Dive only gets its bonus while Wound-Spring is active (below 50% HP)", () => {
    const make = () =>
      createBattle(pack, {
        encounterId: "book2:tourney-prelims",
        playerSquad: [{ unitId: "book2:brass-falcon", level: 9, loadout: ["mainspring_dive", "harrying_dive", "wind_rider"] }],
        seed: 9
      });
    const healthy = make();
    const wounded = make();
    wounded.player.units[0]!.hp = Math.floor(wounded.player.units[0]!.maxHp * 0.4);

    const dmg = (events: readonly TurnEvent[]) =>
      (events.find((e) => e.type === "DAMAGE" && e.abilityId === "mainspring_dive") as
        | { amount: number }
        | undefined)?.amount ?? 0;
    const a = dmg(resolveRound(healthy, pack, { type: "ABILITY", abilityIndex: 0 }).events);
    const b = dmg(resolveRound(wounded, pack, { type: "ABILITY", abilityIndex: 0 }).events);
    expect(a).toBeGreaterThan(0);
    expect(b).toBeGreaterThan(a * 1.5);
  });

  it("a weathered battle starts the squad 10% of max HP down; an ordinary one does not", () => {
    const squad = [{ unitId: "ashmere:surveyor", level: 9 }, { unitId: "book2:wren-ashby", level: 9 }];
    const plain = createBattle(pack, { encounterId: "book2:back-paths-skirmish", playerSquad: squad });
    const weathered = createBattle(pack, {
      encounterId: "book2:back-paths-skirmish",
      playerSquad: squad,
      weathered: true
    });
    expect(plain.weathered).toBe(false);
    expect(weathered.weathered).toBe(true);
    weathered.player.units.forEach((u, i) => {
      expect(u.hp).toBe(plain.player.units[i]!.hp - Math.round(u.maxHp * WEATHERED_HP_LOSS));
    });
    // Enemies are untouched.
    expect(weathered.enemy.units[0]!.hp).toBe(plain.enemy.units[0]!.hp);
  });

  it("the Trial of Two Knights is a Bearing duel: damage reads as Bearing and the Grey Knight yields", () => {
    const state = createBattle(pack, {
      encounterId: "book2:trial-of-two-knights",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 10 }]
    });
    expect(state.bearingDuel).toBe(true);
    expect(state.isBoss).toBe(true);
    expect(state.enemy.units[0]!.unitId).toBe("book2:grey-knight");

    const ko: TurnEvent = { type: "UNIT_KO", side: "enemy", unitId: "book2:grey-knight", unitName: "The Grey Knight" } as TurnEvent;
    expect(formatTurnEventToLog(ko, 3, pack, { bearingDuel: true })?.text).toBe(
      "Rd 3 · The Grey Knight lowers their blade and yields."
    );
    expect(formatTurnEventToLog(ko, 3, pack)?.text).toBe("Rd 3 · The Grey Knight falls!");

    const events = [
      { type: "ABILITY_USED", side: "player", unitId: "ashmere:surveyor", unitName: "The Surveyor", abilityId: "strike", abilityName: "Strike", family: "humanoid", style: "melee" },
      { type: "DAMAGE", sourceSide: "player", sourceId: "ashmere:surveyor", targetSide: "enemy", targetId: "book2:grey-knight", targetName: "The Grey Knight", amount: 40, effectiveness: "neutral", sourceKind: "ability", abilityId: "strike", targetHpAfter: 500, targetMaxHp: 540 }
    ] as TurnEvent[];
    expect(formatTurnEventsBatch(events, 1, pack, { bearingDuel: true })[0]!.text).toBe(
      "Rd 1 · The Surveyor uses Strike → 40 Bearing"
    );
  });
});
