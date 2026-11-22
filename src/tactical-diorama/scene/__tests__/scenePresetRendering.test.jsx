import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { SCENE_PRESETS, buildPresetGrid, applySceneTheme } from '../../engine/scenePresets.js';
import { getBiomeConfig } from '../../engine/biomeRegistry.js';
import { createBattleMatDataTexture } from '../proceduralTextures.js';

vi.mock('@react-three/fiber', () => ({ useFrame: () => {} }));

const { SceneSetPieces, ScenePointLights } = await import('../SetPieces.jsx');

const KNOWN_PIECES = new Set([
  'torch',
  'candelabra',
  'nest',
  'hoard',
  'ziggurat',
  'armillary',
  'ritual_flames',
  'floating_gem',
  'skull_pile',
  'web_canopy',
  'cave_mouth',
  'flame',
  'ruined_arch',
]);

describe('Phase 6C scene preset rendering (headless)', () => {
  let errSpy;
  beforeAll(() => {
    // r3f intrinsics (<mesh>, <group>) are unknown DOM tags under react-dom/server.
    errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterAll(() => errSpy.mockRestore());

  it.each(SCENE_PRESETS.map((p) => [p.id, p]))('%s renders its set pieces and lights', (id, preset) => {
    const grid = buildPresetGrid(preset);
    const biome = applySceneTheme(getBiomeConfig(preset.biome), preset.theme);
    for (const piece of preset.theme.setPieces || []) {
      expect(KNOWN_PIECES.has(piece.kind)).toBe(true);
      expect(Number.isFinite(piece.gx)).toBe(true);
      expect(Number.isFinite(piece.gz)).toBe(true);
    }
    const html = renderToStaticMarkup(
      <>
        <SceneSetPieces grid={grid} theme={preset.theme} biome={biome} />
        <ScenePointLights theme={preset.theme} />
      </>
    );
    expect(html).toContain('scene-set-pieces');
    if ((preset.theme.pointLights || []).length) expect(html).toContain('scene-point-lights');
  });

  it.each(SCENE_PRESETS.map((p) => [p.id, p]))('%s paints a finite, non-flat battle mat', (id, preset) => {
    const grid = buildPresetGrid(preset);
    const tex = createBattleMatDataTexture(grid, 96, preset.biome, preset.theme);
    const data = tex.image.data;
    expect(data.length).toBe(96 * 96 * 4);
    let min = 255;
    let max = 0;
    for (let i = 0; i < data.length; i += 4) {
      expect(data[i + 3]).toBe(255);
      min = Math.min(min, data[i], data[i + 1], data[i + 2]);
      max = Math.max(max, data[i], data[i + 1], data[i + 2]);
    }
    expect(max - min).toBeGreaterThan(40);
    tex.dispose();
  });

  it('paints distinct mats for two presets in the same biome', () => {
    const a = createBattleMatDataTexture(buildPresetGrid('wolf_kennel'), 64, 'cavern', SCENE_PRESETS.find((p) => p.id === 'wolf_kennel').theme);
    const b = createBattleMatDataTexture(buildPresetGrid('wave_echo_forge'), 64, 'cavern', SCENE_PRESETS.find((p) => p.id === 'wave_echo_forge').theme);
    let diff = 0;
    for (let i = 0; i < a.image.data.length; i += 4) diff += Math.abs(a.image.data[i] - b.image.data[i]);
    expect(diff).toBeGreaterThan(5000);
  });

  it('keeps the legacy mat identical in spirit when no theme is supplied (corner pool kept)', () => {
    const grid = buildPresetGrid('triboar_ambush');
    const plain = createBattleMatDataTexture(grid, 64, 'forest');
    const themed = createBattleMatDataTexture(grid, 64, 'forest', SCENE_PRESETS.find((p) => p.id === 'triboar_ambush').theme);
    expect(Array.from(plain.image.data)).toEqual(Array.from(themed.image.data));
  });
});
