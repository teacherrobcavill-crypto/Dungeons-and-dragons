import { describe, expect, it, vi } from "vitest";
import { CANONICAL_FAMILY_IDS } from "../data/index.js";
import type { TurnEvent } from "../engine/index.js";
import {
  DEFAULT_BEAT_MS,
  DESKTOP_CAMERA_POS,
  FAMILY_COLORS,
  TurnEventPlayer,
  WEATHER_PRESETS,
  computeCameraFraming,
  computeStageLayout,
  measureAlphaBounds,
  computeCameraOffset,
  resolveWeatherPreset,
  type FloatingCallout,
  type StageAnimationDriver
} from "./index.js";

describe("Responsive Camera Framing & Camera Modes", () => {
  it("uses canonical (0, 4.1, 11.8) framing on desktop landscape", () => {
    const desk = computeCameraFraming(1280, 720);
    expect(desk.x).toBe(DESKTOP_CAMERA_POS.x);
    expect(desk.y).toBe(DESKTOP_CAMERA_POS.y);
    expect(desk.z).toBe(DESKTOP_CAMERA_POS.z);
    expect(desk.isPortrait).toBe(false);
    expect(desk.fov).toBe(38);
  });

  it("pulls camera back cleanly for iPhone Safari portrait framing", () => {
    const iphone = computeCameraFraming(390, 844);
    expect(iphone.isPortrait).toBe(true);
    expect(iphone.z).toBeGreaterThan(DESKTOP_CAMERA_POS.z + 3);
    expect(iphone.y).toBeGreaterThan(DESKTOP_CAMERA_POS.y);
    expect(iphone.fov).toBeGreaterThan(38);
  });

  it("applies sinusoidal drift + shake in gentle_pan and zero offset in static mode", () => {
    const pan = computeCameraOffset("gentle_pan", 1.5, -0.4, 0.2);
    expect(pan.x).not.toBe(0);
    expect(pan.y).not.toBe(0);

    const locked = computeCameraOffset("static", 1.5, -0.4, 0.2);
    expect(locked).toEqual({ x: 0, y: 0, z: 0 });
  });
});

describe("Weather Presets & Family Palette", () => {
  it("defines all 5 weather presets plus clear default with distinct lighting", () => {
    const ids = [
      "clear",
      "darkness",
      "sandstorm",
      "scorched_earth",
      "cleansing_rain",
      "arcane_winds"
    ] as const;

    const fogColors = new Set<number>();
    for (const id of ids) {
      const preset = resolveWeatherPreset(id);
      expect(preset.id).toBe(id);
      expect(WEATHER_PRESETS[id]).toBe(preset);
      fogColors.add(preset.fogColor);
    }
    expect(fogColors.size).toBe(6);
    expect(resolveWeatherPreset(null).id).toBe("clear");
    expect(resolveWeatherPreset("unknown_weather").id).toBe("clear");
  });

  it("provides a distinct color for all 10 canonical families", () => {
    for (const fam of CANONICAL_FAMILY_IDS) {
      expect(FAMILY_COLORS[fam]).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });
});

describe("Sequential TurnEventPlayer", () => {
  function createMockDriver() {
    const log: string[] = [];
    const callouts: FloatingCallout[] = [];
    const driver: StageAnimationDriver = {
      lunge: (side) => log.push(`lunge:${side}`),
      castLift: (side) => log.push(`castLift:${side}`),
      hitFlash: (side, kind) => log.push(`hitFlash:${side}:${kind}`),
      healPulse: (side) => log.push(`healPulse:${side}`),
      dodge: (side) => log.push(`dodge:${side}`),
      ko: (side) => log.push(`ko:${side}`),
      setStatusVisual: (side, statusId, active) =>
        log.push(`status:${side}:${statusId}:${active}`),
      setWeather: (weatherId) => log.push(`weather:${weatherId ?? "clear"}`),
      swapUnit: async (side, unit) => {
        log.push(`swap:${side}:${unit.unitId}`);
      },
      focusSide: (side) => log.push(`focus:${side ?? "none"}`),
      shake: (intensity) => log.push(`shake:${intensity}`),
      emitCallout: (c) => callouts.push(c)
    };
    return { driver, log, callouts };
  }

  it("shows a burn tick as a status, not as another attack", async () => {
    const { driver, log, callouts } = createMockDriver();
    const tick: TurnEvent = {
      type: "DAMAGE",
      sourceSide: "enemy",
      sourceId: "ashmere:cinder-burner",
      targetSide: "player",
      targetId: "ashmere:nessa-kestrel",
      targetName: "Nessa Kestrel",
      amount: 16,
      effectiveness: "neutral",
      sourceKind: "dot",
      statusId: "burning",
      targetHpAfter: 80,
      targetMaxHp: 140
    };
    await new TurnEventPlayer(driver).play([tick], { beatMs: 1 });
    expect(log).toContain("hitFlash:player:dot");
    expect(log.some((entry) => entry.startsWith("shake") || entry.startsWith("lunge"))).toBe(false);
    expect(callouts.map((c) => c.text)).toEqual(["BURNING -16"]);
  });

  it("plays TurnEvent[] sequentially in order with ~550ms default beat", async () => {
    expect(DEFAULT_BEAT_MS).toBe(550);

    const { driver, log, callouts } = createMockDriver();
    const player = new TurnEventPlayer(driver);

    const events: TurnEvent[] = [
      { type: "ROUND_START", round: 1, firstSide: "player", speedTie: false },
      {
        type: "ABILITY_USED",
        side: "player",
        unitId: "ashmere:lantern-jack",
        unitName: "Lantern-Jack",
        abilityId: "scorched_earth",
        abilityName: "Scorched Earth",
        family: "dragonkin"
      },
      {
        type: "DAMAGE",
        sourceSide: "player",
        sourceId: "ashmere:lantern-jack",
        targetSide: "enemy",
        targetId: "ashmere:cinder-burner",
        targetName: "Cinder-Burner",
        amount: 48,
        effectiveness: "strong",
        sourceKind: "ability",
        abilityId: "scorched_earth",
        targetHpAfter: 92,
        targetMaxHp: 140
      },
      {
        type: "WEATHER_CHANGED",
        weatherId: "scorched_earth",
        weatherName: "Furnace Ash",
        duration: 9,
        sourceSide: "player"
      },
      {
        type: "UNIT_KO",
        side: "enemy",
        unitId: "ashmere:cinder-burner",
        unitName: "Cinder-Burner",
        reason: "damage"
      }
    ];

    await player.play(events, { beatMs: 1 });

    expect(log).toContain("lunge:player");
    expect(log).toContain("hitFlash:enemy:strong");
    expect(log).toContain("weather:scorched_earth");
    expect(log).toContain("ko:enemy");
    expect(log.indexOf("lunge:player")).toBeLessThan(log.indexOf("hitFlash:enemy:strong"));
    expect(log.indexOf("hitFlash:enemy:strong")).toBeLessThan(log.indexOf("ko:enemy"));

    expect(callouts).toEqual([
      { side: "enemy", text: "-48 ▲", kind: "strong" },
      { side: "center", text: "Furnace Ash", kind: "weather" },
      { side: "enemy", text: "KO!", kind: "strong" }
    ]);
    expect(player.isPlaying()).toBe(false);
  });

  it("cancels cleanly mid-playback without dangling timers", async () => {
    vi.useFakeTimers();
    try {
      const { driver, log } = createMockDriver();
      const player = new TurnEventPlayer(driver);

      const events: TurnEvent[] = [
        {
          type: "ABILITY_USED",
          side: "player",
          unitId: "u1",
          unitName: "Unit 1",
          abilityId: "strike",
          abilityName: "Strike",
          family: "humanoid"
        },
        {
          type: "UNIT_KO",
          side: "enemy",
          unitId: "e1",
          unitName: "Enemy 1",
          reason: "damage"
        }
      ];

      const promise = player.play(events, { beatMs: 550 });
      expect(player.isPlaying()).toBe(true);
      expect(log).toContain("lunge:player");

      player.cancel();
      await promise;

      expect(player.isPlaying()).toBe(false);
      expect(log).not.toContain("ko:enemy");
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("Fighter placement", () => {
  it("closes fighters and reserves in on a narrow phone so they stay on screen", () => {
    const wide = computeStageLayout(1280, 720);
    const phone = computeStageLayout(390, 844);
    expect(phone.lead.x).toBeLessThan(wide.lead.x);
    expect(phone.maxLeadWidth).toBeLessThan(wide.maxLeadWidth);
    expect(phone.reserves[0].x).toBeLessThan(wide.reserves[0].x);
    expect(phone.reserves[0].x).not.toBe(phone.reserves[1].x);
  });

  it("measures where the figure sits inside a padded action frame", () => {
    const rgba = new Uint8Array(10 * 10 * 4);
    for (let y = 5; y < 9; y++) for (let x = 1; x < 4; x++) rgba[(y * 10 + x) * 4 + 3] = 255;
    expect(measureAlphaBounds(rgba, 10, 10)).toEqual({
      centerX: 0.25,
      bottomPad: expect.closeTo(0.1),
      width: 0.3,
      height: 0.4
    });
  });
});
