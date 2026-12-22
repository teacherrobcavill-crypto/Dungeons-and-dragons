import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { coverRect, sceneForBackdrop } from "./BackdropFx.js";
import { BACKDROP_SCENES } from "./backdropScenes.js";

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
