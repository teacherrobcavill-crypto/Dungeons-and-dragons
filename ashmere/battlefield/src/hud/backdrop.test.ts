import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { coverRect, sceneForBackdrop } from "./BackdropFx.js";
import { BACKDROP_SCENES } from "./backdropScenes.js";
import { HORIZON, Swarm, WEATHER_LOOKS, gustAt } from "./debris.js";
import { WEATHER_PRESETS, resolveWeatherPreset } from "../stage/weather.js";

const backdrops = ["ashmere", "book2", "book3", "book4", "book5"].flatMap((book) => {
  const file = new URL(`../../../assets/data/${book}.json`, import.meta.url);
  const arenas = JSON.parse(fs.readFileSync(file, "utf8")).arenas as Record<
    string,
    { backdrop: string; phaseBackdrops?: Record<string, string> }
  >;
  return Object.values(arenas).flatMap((a) => [a.backdrop, ...Object.values(a.phaseBackdrops ?? {})]);
});

describe("Animated backdrops", () => {
  it("gives every battle backdrop in every book something that moves", () => {
    const still = backdrops.filter((url) => {
      const scene = sceneForBackdrop(url);
      return !scene || scene.warps.length + scene.effects.length === 0;
    });
    expect(still).toEqual([]);
  });

  it("keeps floating dust and sparks behind the fighting floor", () => {
    for (const [name, scene] of Object.entries(BACKDROP_SCENES)) {
      for (const e of scene.effects) {
        if (e.kind !== "motes" && e.kind !== "embers") continue;
        expect(e.v + e.h, name).toBeLessThanOrEqual(HORIZON / 720);
      }
    }
  });

  it("keeps each scene within what the shader can bend", () => {
    for (const scene of Object.values(BACKDROP_SCENES)) {
      expect(scene.warps.length).toBeLessThanOrEqual(12);
    }
  });

  it("lines effects up with the painting the way CSS cover crops it", () => {
    // Tall phone: scaled to height, sides cropped equally.
    expect(coverRect(400, 900, 1280, 720)).toEqual({ x: -600, y: 0, w: 1600, h: 900 });
  });
});

describe("Wind and weather", () => {
  const core = JSON.parse(fs.readFileSync(new URL("../../../assets/data/core.json", import.meta.url), "utf8"));
  const weathers = Object.keys(core.weathers).filter((id) => !id.endsWith("_clear"));

  it("shows something for every weather a battle can call", () => {
    expect(weathers.filter((id) => !WEATHER_LOOKS[id])).toEqual([]);
    expect(weathers.filter((id) => resolveWeatherPreset(id) === WEATHER_PRESETS.clear)).toEqual([]);
  });

  it("surges and lulls without ever reversing", () => {
    const gusts = Array.from({ length: 600 }, (_, i) => gustAt(i / 10));
    expect(Math.min(...gusts)).toBe(0);
    expect(Math.max(...gusts)).toBeGreaterThan(0.6);
    expect(Math.max(...gusts)).toBeLessThanOrEqual(1);
  });

  it("keeps debris blown through a phone-width view coming back", () => {
    const view = { left: 490, width: 300 };
    const swarm = new Swarm("leaves", 9);
    for (let i = 0; i < 900; i++) swarm.update(i / 30, 1 / 30, { speed: -600, gust: 1 }, view);
    const pieces = (swarm as unknown as { pieces: { x: number; y: number }[] }).pieces;
    for (const p of pieces) {
      expect(p.x).toBeGreaterThanOrEqual(view.left - 70);
      expect(p.x).toBeLessThanOrEqual(view.left + view.width + 70);
      expect(p.y).toBeLessThanOrEqual(HORIZON);
    }
  });
});
