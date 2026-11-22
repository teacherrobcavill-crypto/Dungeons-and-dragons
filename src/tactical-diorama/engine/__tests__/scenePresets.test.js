import { describe, it, expect } from 'vitest';
import {
  SCENE_PRESETS,
  NODE_SCENE_PRESET_IDS,
  getScenePreset,
  buildPresetGrid,
  validatePresetMap,
  applySceneTheme,
} from '../scenePresets.js';
import { NODE_SCENE_PRESETS } from '../mainAppAdapter.js';
import { generateEncounterMap } from '../mapGenerator.js';
import { getBiomeConfig } from '../biomeRegistry.js';
import {
  GRID_SIZE,
  findPath,
  isCellPassable,
  getCell,
  getLineOfSightAndCover,
  coordKey,
} from '../gridEngine.js';
import { collectCombatNodes, buildSceneBattle } from '../sceneEncounterFixtures.js';

const combatNodes = collectCombatNodes();
const COVERS = ['none', 'half', 'full'];

function assertValid12x12(grid) {
  expect(Array.isArray(grid)).toBe(true);
  expect(grid).toHaveLength(GRID_SIZE);
  grid.forEach((row, z) => {
    expect(row).toHaveLength(GRID_SIZE);
    row.forEach((cell, x) => {
      expect(cell.x).toBe(x);
      expect(cell.z).toBe(z);
    });
  });
}

describe('Phase 6C scene presets — coverage', () => {
  it('finds every authored combat / boss / encounter node', () => {
    expect(combatNodes.length).toBeGreaterThanOrEqual(24);
  });

  it('maps 100% of combat story nodes to a bespoke preset', () => {
    const missing = combatNodes
      .filter(({ node }) => !getScenePreset(node.id))
      .map(({ node }) => node.id);
    expect(missing).toEqual([]);
    expect(NODE_SCENE_PRESETS).toBe(NODE_SCENE_PRESET_IDS);
    expect(NODE_SCENE_PRESETS.ambush_trail).toBe('triboar_ambush'); // legacy contract
  });

  it('has no orphan presets and unique ids / node ids', () => {
    const nodeIds = new Set(combatNodes.map(({ node }) => node.id));
    const ids = SCENE_PRESETS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    const claimed = SCENE_PRESETS.flatMap((p) => p.nodeIds);
    expect(new Set(claimed).size).toBe(claimed.length);
    for (const id of claimed) expect(nodeIds.has(id)).toBe(true);
  });

  it('keeps generateEncounterMap as the fallback for unmapped encounters', () => {
    const grid = generateEncounterMap({ seed: 'dynamic_random_node', environment: 'cavern' });
    assertValid12x12(grid);
    const unknownPreset = generateEncounterMap({ seed: 'x', environment: 'forest', preset: 'nope' });
    assertValid12x12(unknownPreset);
    expect(getScenePreset('some_dynamic_node')).toBeNull();
  });
});

describe.each(SCENE_PRESETS.map((p) => [p.id, p]))('preset %s', (id, preset) => {
  it('builds a valid 12x12 grid with a well-formed theme', () => {
    if (!preset.legacyBuilder) validatePresetMap(preset);
    const grid = buildPresetGrid(preset);
    assertValid12x12(grid);
    expect(preset.theme).toBeTruthy();
    const biome = getBiomeConfig(preset.biome);
    const themed = applySceneTheme(biome, preset.theme);
    expect(themed.palette.baseDark).toHaveLength(3);
    expect(typeof themed.lighting.ambientColor).toBe('string');
    for (const l of preset.theme.pointLights || []) {
      expect(l.gx).toBeGreaterThanOrEqual(-1);
      expect(l.gx).toBeLessThanOrEqual(12);
      expect(l.intensity).toBeGreaterThan(0);
      expect(l.distance).toBeGreaterThan(0);
    }
    expect((preset.theme.pointLights || []).length).toBeLessThanOrEqual(6);
  });

  it('derives cover / LOS attributes on every cell', () => {
    const grid = buildPresetGrid(preset);
    for (const row of grid) {
      for (const cell of row) {
        expect(COVERS).toContain(cell.cover);
        expect(typeof cell.movementCost).toBe('number');
        expect(cell.movementCost).toBeGreaterThan(0);
        expect(Number.isNaN(cell.elevation)).toBe(false);
      }
    }
    const probe = getLineOfSightAndCover(grid, { x: 1, z: 5 }, { x: 10, z: 5 });
    expect(typeof probe.hasLOS).toBe('boolean');
    expect(COVERS).toContain(probe.cover);
  });

  it('declares passable, non-overlapping spawn lanes (and a boss slot when staged)', () => {
    if (preset.legacyBuilder) return;
    const grid = buildPresetGrid(preset);
    const all = [
      ...preset.partySpawns,
      ...preset.enemySpawns,
      ...(preset.bossSpawn ? [preset.bossSpawn] : []),
    ];
    expect(preset.partySpawns.length).toBeGreaterThanOrEqual(4);
    expect(preset.enemySpawns.length).toBeGreaterThanOrEqual(8);
    expect(new Set(all.map((s) => coordKey(s.x, s.z))).size).toBe(all.length);
    for (const s of all) {
      expect(s.x).toBeGreaterThanOrEqual(0);
      expect(s.x).toBeLessThan(GRID_SIZE);
      expect(s.z).toBeGreaterThanOrEqual(0);
      expect(s.z).toBeLessThan(GRID_SIZE);
      expect(isCellPassable(getCell(grid, s.x, s.z))).toBe(true);
    }
    for (const e of [...preset.enemySpawns, ...(preset.bossSpawn ? [preset.bossSpawn] : [])]) {
      expect(preset.partySpawns.some((a) => findPath(grid, e, a).length > 0)).toBe(true);
    }
  });
});

describe.each(combatNodes.map(({ adventure, node }) => [`${adventure.id}/${node.id}`, adventure, node]))(
  'node %s through mainAppAdapter',
  (label, adventure, node) => {
    const { encounter, state } = buildSceneBattle(adventure, node);

    it('resolves a preset and a valid 12x12 grid', () => {
      expect(encounter.preset).toBe(NODE_SCENE_PRESET_IDS[node.id]);
      expect(encounter.sceneTheme).toBeTruthy();
      assertValid12x12(state.grid);
      expect(state.sceneTheme).toBe(encounter.sceneTheme);
      expect(state.environment).toBe(getScenePreset(node.id).biome);
    });

    it('spawns party + enemies in-bounds, unique and passable', () => {
      const ids = Object.keys(state.unitPositions);
      expect(ids.length).toBe(state.units.length);
      const seen = new Set();
      for (const u of state.units) {
        const pos = state.unitPositions[u.id];
        expect(pos).toBeTruthy();
        expect(pos.x).toBeGreaterThanOrEqual(0);
        expect(pos.x).toBeLessThan(GRID_SIZE);
        expect(pos.z).toBeGreaterThanOrEqual(0);
        expect(pos.z).toBeLessThan(GRID_SIZE);
        const key = coordKey(pos.x, pos.z);
        expect(seen.has(key)).toBe(false);
        seen.add(key);
        expect(isCellPassable(getCell(state.grid, pos.x, pos.z))).toBe(true);
      }
    });

    it('lets every enemy reach the party via A* (no soft-locked islands)', () => {
      const party = state.units.filter((u) => !u.isEnemy);
      const enemies = state.units.filter((u) => u.isEnemy);
      expect(party.length).toBe(4);
      expect(enemies.length).toBeGreaterThan(0);
      for (const e of enemies) {
        const reachable = party.some(
          (p) => findPath(state.grid, state.unitPositions[e.id], state.unitPositions[p.id]).length > 0
        );
        expect(reachable).toBe(true);
      }
    });

    it('stages the lead enemy on the boss focal zone when the preset defines one', () => {
      const preset = getScenePreset(node.id);
      if (!preset.bossSpawn) return;
      const lead = state.units.find((u) => u.isEnemy);
      expect(state.unitPositions[lead.id]).toEqual(preset.bossSpawn);
      expect(lead.isBoss).toBe(true);
    });
  }
);
