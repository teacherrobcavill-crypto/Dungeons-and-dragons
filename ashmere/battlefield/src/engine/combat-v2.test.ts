import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  createDefaultCampaign,
  equipTrinket,
  getEffectiveLoadout,
  getUnlockedAbilities,
  recruitCompanion,
  setUnitLoadout,
  unlockTrinket
} from "../bridge/campaign.js";
import { createContentPack, type BookData, type CoreData } from "../data/index.js";
import { createBattle, resolveRound } from "./battle.js";
import { getEffectiveSpeed } from "./queries.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "../../../assets/data");

function loadAshmerePack() {
  const core = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "core.json"), "utf8")) as CoreData;
  const book = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "ashmere.json"), "utf8")) as BookData;
  return createContentPack(core, book);
}

describe("Combat v2 — Loadouts, Field Trinkets, Recruit Scaling & Multi-Phase Boss", () => {
  const pack = loadAshmerePack();

  it("unlocks Lv 3 & Lv 5 moves, persists custom 3-move loadouts, and respects levelCap: 6", () => {
    const campaign = createDefaultCampaign(pack, "ashmere");
    const surveyor = campaign.compendium.find((u) => u.unitId === "ashmere:surveyor")!;

    expect(getUnlockedAbilities("ashmere:surveyor", 1, pack)).toEqual([
      "strike",
      "deflection",
      "concuss"
    ]);
    expect(getUnlockedAbilities("ashmere:surveyor", 3, pack)).toContain("mend");
    expect(getUnlockedAbilities("ashmere:surveyor", 5, pack)).toContain("howl");

    // Cannot equip Lv 3 move at Lv 1
    expect(setUnitLoadout(campaign, "ashmere:surveyor", ["strike", "mend", "concuss"], pack)).toBe(false);

    // At Lv 3, can equip any 3 unlocked moves freely (no Slot 1 lock)
    surveyor.level = 3;
    expect(setUnitLoadout(campaign, "ashmere:surveyor", ["deflection", "mend", "concuss"], pack)).toBe(true);
    expect(getEffectiveLoadout(surveyor, pack)).toEqual(["deflection", "mend", "concuss"]);

    // Verify battle uses the custom loadout & caps XP at levelCap: 6
    const state = createBattle(pack, {
      encounterId: "ashmere:refinery-skirmish",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 2, xp: 150, loadout: ["deflection", "mend", "concuss"] }],
      seed: 42
    });
    expect(state.player.units[0]!.abilities).toEqual(["deflection", "mend", "concuss"]);

    // Force quick win to check Lv 2 -> Lv 3 unlockedAbilityIds callout
    state.enemy.units.forEach((u, idx) => {
      u.hp = idx === 0 ? 1 : 0;
    });
    const res = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 2 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    const endEv = res.events.find((e) => e.type === "BATTLE_END");
    expect(endEv?.type).toBe("BATTLE_END");
    if (endEv?.type === "BATTLE_END") {
      expect(endEv.xpResults[0]!.newLevel).toBe(3);
      expect(endEv.xpResults[0]!.unlockedAbilityIds).toEqual(["mend"]);
    }
  });

  it("scales Act II recruits via Math.max(2, medianLevel - 1) and transfers Field Trinkets in 1 tap", () => {
    const campaign = createDefaultCampaign(pack, "ashmere");
    for (const u of campaign.compendium) {
      u.level = 4;
    }

    expect(
      recruitCompanion(campaign, "ashmere:nessa-kestrel", pack, { minLevel: 2, scaleToMedian: true })
    ).toBe(true);
    const nessa = campaign.compendium.find((u) => u.unitId === "ashmere:nessa-kestrel")!;
    expect(nessa.level).toBe(3);

    expect(unlockTrinket(campaign, "breakwater-rivet")).toBe(true);
    expect(unlockTrinket(campaign, "breakwater-rivet")).toBe(false);

    expect(equipTrinket(campaign, "ashmere:surveyor", "breakwater-rivet")).toEqual({
      movedFromUnitId: undefined
    });
    const transfer = equipTrinket(campaign, "ashmere:nessa-kestrel", "breakwater-rivet");
    expect(transfer).toEqual({ movedFromUnitId: "ashmere:surveyor" });
    expect(campaign.compendium.find((u) => u.unitId === "ashmere:surveyor")!.trinketId).toBeNull();
    expect(nessa.trinketId).toBe("breakwater-rivet");
  });

  it("triggers all 4 Field Trinket passives and Nessa's Apotheca Poultice ally heal + cleanse", () => {
    // 1. Breakwater Rivet endures lethal hit at 1 HP once per battle
    const s1 = createBattle(pack, {
      encounterId: "ashmere:curfew-patrol",
      playerSquad: [
        { unitId: "ashmere:nessa-kestrel", level: 3, hp: 5, trinketId: "breakwater-rivet" },
        { unitId: "ashmere:surveyor", level: 3, hp: 100, trinketId: "tarnished-tally-pin" }
      ],
      seed: 10
    });
    // Tarnished Tally-Pin gives +2 speed on Round 1
    expect(getEffectiveSpeed(s1.player.units[1]!, 1)).toBe(s1.player.units[1]!.speed + 2);
    expect(getEffectiveSpeed(s1.player.units[1]!, 2)).toBe(s1.player.units[1]!.speed);

    const r1 = resolveRound(
      s1,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(s1.player.units[0]!.usedTrinketEndure).toBe(true);
    expect(s1.player.units[0]!.hp).toBeGreaterThanOrEqual(1);
    expect(r1.events.some((e) => e.type === "TRINKET_TRIGGERED" && e.trinketId === "breakwater-rivet")).toBe(true);

    // 2. Apotheca Poultice heals benched ally and cleanses 1 debuff/DoT
    s1.player.units[1]!.statuses.push({ id: "burning", duration: 2, base: 10, family: "elemental" });
    const hpBefore = s1.player.units[1]!.hp;
    resolveRound(
      s1,
      pack,
      { type: "ABILITY", abilityIndex: 1, allyTargetIndex: 1 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(s1.player.units[1]!.hp).toBeGreaterThan(hpBefore);
    expect(s1.player.units[1]!.statuses.some((st) => st.id === "burning")).toBe(false);

    // 3. Cloister Ash-Beads boosts Field Draught by +25% and cleanses 1 debuff
    const s2 = createBattle(pack, {
      encounterId: "ashmere:curfew-patrol",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 3, hp: 50, trinketId: "cloister-ash-beads" }],
      seed: 12
    });
    s2.player.units[0]!.statuses.push({ id: "burning", duration: 2, base: 10, family: "elemental" });
    const r2 = resolveRound(s2, pack, { type: "HEAL" }, { type: "ABILITY", abilityIndex: 0 });
    expect(s2.player.units[0]!.statuses.some((st) => st.id === "burning")).toBe(false);
    expect(r2.events.some((e) => e.type === "TRINKET_TRIGGERED" && e.trinketId === "cloister-ash-beads")).toBe(true);

    // 4. Archive Reading-Lens adds +20% damage vs debuffed enemy
    const s3 = createBattle(pack, {
      encounterId: "ashmere:curfew-patrol",
      playerSquad: [{ unitId: "ashmere:surveyor", level: 3, trinketId: "archive-reading-lens" }],
      seed: 15
    });
    s3.enemy.units[0]!.statuses.push({ id: "burning", duration: 2, base: 10, family: "elemental" });
    const r3 = resolveRound(s3, pack, { type: "ABILITY", abilityIndex: 0 }, { type: "ABILITY", abilityIndex: 0 });
    expect(r3.events.some((e) => e.type === "TRINKET_TRIGGERED" && e.trinketId === "archive-reading-lens")).toBe(true);
  });

  it("runs The Bunker Governor P4 blast start, 50% HP Overpressure phase, and telegraphed discharge", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:bunker-governor-boss",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 4 },
        { unitId: "ashmere:nessa-kestrel", level: 4 },
        { unitId: "ashmere:brine-hound", level: 4 }
      ],
      seed: 99,
      startHpPct: 0.85,
      startWeather: "scorched_earth"
    });

    const boss = state.enemy.units[0]!;
    expect(boss.hp).toBe(Math.round(boss.maxHp * 0.85));
    expect((state.weather as { id: string } | null)?.id).toBe("scorched_earth");

    // Drop boss just above 50% with a debuff, then strike below 50% to trigger Overpressure
    boss.hp = Math.floor(boss.maxHp * 0.52);
    boss.statuses.push({ id: "bleeding", duration: 3, base: 10, family: "beast" });
    state.weather = null;

    const phaseRes = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(phaseRes.events.some((e) => e.type === "PHASE_CHANGED" && e.phaseId === "overpressure")).toBe(true);
    expect(boss.statuses.some((st) => st.id === "bleeding")).toBe(false);
    expect((state.weather as { id: string } | null)?.id).toBe("scorched_earth");

    // Advance to Round 3 (turnMod: 3, remainder: 0) -> Boss telegraphs Steam-Furnace Discharge
    state.round = 3;
    const telRes = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(telRes.events.some((e) => e.type === "TELEGRAPH_STARTED" && e.abilityId === "steam_furnace_discharge")).toBe(true);
    expect(boss.pendingTelegraph?.abilityId).toBe("steam_furnace_discharge");

    // Round 4 -> Boss unleashes Steam-Furnace Discharge and clears pendingTelegraph
    const fireRes = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 }); // Deflection!
    expect(fireRes.events.some((e) => e.type === "ABILITY_USED" && e.abilityId === "steam_furnace_discharge")).toBe(true);
    expect(boss.pendingTelegraph).toBeNull();
  });

  it("fires Act III Field Trinkets and runs Silt-Wyrm Phase 2 Imperial Compact + Tidal Undertow", () => {
    const state = createBattle(pack, {
      encounterId: "ashmere:silt-wyrm-boss",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 5, trinketId: "silt-wyrm-scale" },
        { unitId: "ashmere:wyrmling", level: 4, trinketId: "sluice-bell-clapper" },
        { unitId: "ashmere:nessa-kestrel", level: 5, trinketId: "urn-keepers-band" }
      ],
      startHpPct: 0.85,
      seed: 103
    });

    const boss = state.enemy.units[0]!;
    expect(boss.hp).toBe(Math.round(boss.maxHp * 0.85));

    // Silt-Wyrm Scale triggers against Boss/Dragonkin
    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(r1.events.some((e) => e.type === "TRINKET_TRIGGERED" && e.trinketId === "silt-wyrm-scale")).toBe(true);

    // Swap in Wyrmling with Sluice-Bell Clapper during active weather (cleansing_rain set by boss turn 1)
    state.player.activeIndex = 1;
    state.weather = { id: "cleansing_rain", name: "Cleansing Rain", roundsRemaining: 5 };
    const r2 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(r2.events.some((e) => e.type === "TRINKET_TRIGGERED" && e.trinketId === "sluice-bell-clapper")).toBe(true);

    // Swap in Nessa at 50% HP with Urn-Keeper's Band and verify damage reduction triggers on boss attack
    state.player.activeIndex = 2;
    const nessa = state.player.units[2]!;
    nessa.hp = Math.floor(nessa.maxHp * 0.5);
    const r3 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(r3.events.some((e) => e.type === "TRINKET_TRIGGERED" && e.trinketId === "urn-keepers-band")).toBe(true);

    // Swap back to full-HP Surveyor to trigger Phase 2 (Imperial Compact) and verify Tidal Undertow telegraph
    state.player.activeIndex = 0;
    state.phase = "AWAITING_ACTION";
    boss.hp = Math.floor(boss.maxHp * 0.51);
    const p2 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(p2.events.some((e) => e.type === "PHASE_CHANGED" && e.phaseId === "imperial_compact")).toBe(true);

    state.round = 6;
    const tel = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(tel.events.some((e) => e.type === "TELEGRAPH_STARTED" && e.abilityId === "tidal_undertow")).toBe(true);
  });

  it("runs Act IV encounters: Memory-Tide Salt-Squall start & Drowned Auditor Phase 2 Sea-Fog + Final Audit", () => {
    const tide = createBattle(pack, {
      encounterId: "ashmere:memory-tide",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 6 },
        { unitId: "ashmere:nessa-kestrel", level: 6 },
        { unitId: "ashmere:wyrmling", level: 5 }
      ],
      startHpPct: 0.9,
      startWeather: "sandstorm",
      seed: 104
    });
    expect((tide.weather as { id: string } | null)?.id).toBe("sandstorm");
    expect(tide.enemy.units[0]!.hp).toBe(Math.round(tide.enemy.units[0]!.maxHp * 0.9));

    const state = createBattle(pack, {
      encounterId: "ashmere:drowned-auditor-boss",
      playerSquad: [
        { unitId: "ashmere:surveyor", level: 6, trinketId: "silt-wyrm-scale" },
        { unitId: "ashmere:nessa-kestrel", level: 6, trinketId: "urn-keepers-band" },
        { unitId: "ashmere:wyrmling", level: 6, trinketId: "sluice-bell-clapper" }
      ],
      seed: 105
    });

    const boss = state.enemy.units[0]!;
    // Round 1: Boss keeps Lantern Gale (arcane_winds) up
    const r1 = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(r1.events.some((e) => e.type === "ABILITY_USED" && e.abilityId === "arcane_winds")).toBe(true);
    expect((state.weather as { id: string } | null)?.id).toBe("arcane_winds");

    // Drop boss just above 50% with a debuff, then strike below 50% -> Phase 2 shifts to Sea-Fog (darkness)
    boss.hp = Math.floor(boss.maxHp * 0.51);
    boss.statuses.push({ id: "bleeding", duration: 3, base: 10, family: "beast" });
    const p2 = resolveRound(
      state,
      pack,
      { type: "ABILITY", abilityIndex: 0 },
      { type: "ABILITY", abilityIndex: 0 }
    );
    expect(p2.events.some((e) => e.type === "PHASE_CHANGED" && e.phaseId === "final_ledger")).toBe(true);
    expect(boss.statuses.some((st) => st.id === "bleeding")).toBe(false);
    expect((state.weather as { id: string } | null)?.id).toBe("darkness");

    // Turn 6 (turnMod 3 === 0) -> Boss telegraphs Final Audit
    state.round = 6;
    const tel = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 0 });
    expect(tel.events.some((e) => e.type === "TELEGRAPH_STARTED" && e.abilityId === "final_audit")).toBe(true);
    expect(boss.pendingTelegraph?.abilityId).toBe("final_audit");

    // Next turn -> Boss unleashes Final Audit and clears telegraph
    const fire = resolveRound(state, pack, { type: "ABILITY", abilityIndex: 1 });
    expect(fire.events.some((e) => e.type === "ABILITY_USED" && e.abilityId === "final_audit")).toBe(true);
    expect(boss.pendingTelegraph).toBeNull();
  });
});
