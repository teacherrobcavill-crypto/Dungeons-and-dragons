import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { ART_SCENES } from "./artScenes.js";
import { coverRect, sceneForArt, sceneForBackdrop } from "./BackdropFx.js";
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

describe("story illustration scenes", () => {
  const art = new URL("../../../assets/art/", import.meta.url);
  const keys = ["", "wyrmtithe/", "thornwinter/", "book4/", "book5/"]
    .flatMap((book) => [`${book}districts`, `${book}plates`])
    .flatMap((dir) => fs.readdirSync(new URL(dir, art)).map((file) => `${dir}/${file}`))
    .filter((file) => file.endsWith(".webp"))
    .map((file) => file.replace(/\.webp$/, ""));

  it("maps movement for every district and plate, and nothing that is missing", () => {
    expect(keys.filter((key) => !ART_SCENES[key])).toEqual([]);
    expect(Object.keys(ART_SCENES).filter((key) => !keys.includes(key))).toEqual([]);
  });

  it("keeps every scene within the shader's limit and inside the painting", () => {
    for (const [key, { warps, effects }] of Object.entries(ART_SCENES)) {
      expect(warps.length, key).toBeLessThanOrEqual(12);
      for (const item of [...warps, ...effects]) {
        if ("u" in item) expect(item.u, key).toBeLessThanOrEqual(1);
        if ("v" in item) expect(item.v, key).toBeLessThanOrEqual(1);
      }
    }
  });

  // Flags and sails hang from masts and poles, which visibly wobble when bent along with them.
  it("never bends flags or sails in a sharp story picture", () => {
    const bent = Object.entries(ART_SCENES).filter(([, { warps }]) => warps.some((z) => z.kind === "cloth"));
    expect(bent.map(([key]) => key)).toEqual([]);
  });

  it("finds a scene from a picture's address, and none for portraits", () => {
    expect(sceneForArt("https://host/ashmere/assets/art/book5/plates/ending-break.webp")).toBe(
      ART_SCENES["book5/plates/ending-break"]
    );
    expect(sceneForArt("assets/art/portraits/nessa-kestrel.webp")).toBeUndefined();
  });
});
