import { describe, it, expect } from 'vitest';
import {
  getCell,
  getDistanceFeet,
  getReachableTiles,
  findPath,
  getLineOfSightAndCover,
} from './gridEngine.js';
import { buildForestAmbushMap, MOCK_ENCOUNTER } from './mockEncounter.js';
import {
  defaultResolveAttack,
  planGoblinAiTurn,
  parseSpeedToMovePoints,
} from './tacticalController.js';

describe('Phase 0 — Tactical Grid & Spatial Engine', () => {
  describe('A* Pathfinding (findPath)', () => {
    it('routes around the crashed supply wagon and pine trees without corner clipping', () => {
      const grid = buildForestAmbushMap();

      // Crashed supply wagon occupies (3, 5) and (4, 5) on the road
      expect(getCell(grid, 3, 5).obstacle).toBe('wagon');
      expect(getCell(grid, 4, 5).obstacle).toBe('wagon');

      const start = { x: 2, z: 5 };
      const goal = { x: 5, z: 5 };
      const path = findPath(grid, start, goal);

      expect(path.length).toBeGreaterThan(0);
      expect(path[path.length - 1]).toEqual(goal);

      // Verify path never steps on the wagon or any obstacle
      let prev = start;
      for (const step of path) {
        const cell = getCell(grid, step.x, step.z);
        expect(cell.obstacle).toBeNull();
        expect(cell.terrain).not.toBe('water');

        // Verify no diagonal corner-clipping past any obstacle
        const dx = step.x - prev.x;
        const dz = step.z - prev.z;
        expect(Math.abs(dx)).toBeLessThanOrEqual(1);
        expect(Math.abs(dz)).toBeLessThanOrEqual(1);

        if (dx !== 0 && dz !== 0) {
          const cardinalA = getCell(grid, prev.x + dx, prev.z);
          const cardinalB = getCell(grid, prev.x, prev.z + dz);
          expect(cardinalA.obstacle).toBeNull();
          expect(cardinalB.obstacle).toBeNull();
        }
        prev = step;
      }

      // Also test routing around interior pine tree at (6, 2)
      expect(getCell(grid, 6, 2).obstacle).toBe('tree');
      const treePath = findPath(grid, { x: 5, z: 2 }, { x: 7, z: 2 });
      expect(treePath.length).toBeGreaterThan(0);
      expect(treePath.some((pt) => pt.x === 6 && pt.z === 2)).toBe(false);

      let prevTreeStep = { x: 5, z: 2 };
      for (const step of treePath) {
        const dx = step.x - prevTreeStep.x;
        const dz = step.z - prevTreeStep.z;
        if (dx !== 0 && dz !== 0) {
          expect(getCell(grid, prevTreeStep.x + dx, prevTreeStep.z).obstacle).toBeNull();
          expect(getCell(grid, prevTreeStep.x, prevTreeStep.z + dz).obstacle).toBeNull();
        }
        prevTreeStep = step;
      }
    });

    it('routes around occupied unit tiles', () => {
      const grid = buildForestAmbushMap();
      const occupied = new Set(['3,6']);
      const path = findPath(grid, { x: 2, z: 6 }, { x: 4, z: 6 }, occupied);

      expect(path.length).toBeGreaterThan(0);
      expect(path.some((pt) => pt.x === 3 && pt.z === 6)).toBe(false);
      expect(path[path.length - 1]).toEqual({ x: 4, z: 6 });
    });
  });

  describe('Movement Cost & Reachable Tiles (getReachableTiles)', () => {
    it('charges 2 movement points for briar difficult terrain tiles and 1 for normal tiles', () => {
      const grid = buildForestAmbushMap();

      // (5, 4) is a briar embankment tile adjacent to open cobble at (5, 5)
      const briarCell = getCell(grid, 5, 4);
      const cobbleCell = getCell(grid, 6, 5);
      expect(briarCell.terrain).toBe('briar');
      expect(briarCell.movementCost).toBe(2);
      expect(cobbleCell.terrain).toBe('cobble');
      expect(cobbleCell.movementCost).toBe(1);

      // With only 1 movement point from (5, 5), the unit can reach (6, 5) cobble, but NOT (5, 4) briar
      const reachableWith1 = getReachableTiles(grid, { x: 5, z: 5 }, 1);
      expect(reachableWith1.some((t) => t.x === 6 && t.z === 5)).toBe(true);
      expect(reachableWith1.some((t) => t.x === 5 && t.z === 4)).toBe(false);

      // With 2 movement points from (5, 5), the unit can enter (5, 4) briar at cost === 2
      const reachableWith2 = getReachableTiles(grid, { x: 5, z: 5 }, 2);
      const briarEntry = reachableWith2.find((t) => t.x === 5 && t.z === 4);
      expect(briarEntry).toBeDefined();
      expect(briarEntry.cost).toBe(2);
    });
  });

  describe('Line of Sight & Cover (getLineOfSightAndCover)', () => {
    it('detects clear LOS with no cover along the open cobblestone road', () => {
      const grid = buildForestAmbushMap();

      // Open south lane of the cobblestone road (z = 6) from Hero (1, 6) to Goblin 4 (8, 6)
      const result = getLineOfSightAndCover(grid, { x: 1, z: 6 }, { x: 8, z: 6 });
      expect(result).toEqual({ hasLOS: true, cover: 'none' });
    });

    it('detects half cover (+2 AC) across briar and rock tiles', () => {
      const grid = buildForestAmbushMap();

      // Shooting across/into briar embankment tile at (5, 4) from (5, 6) to (5, 3)
      const acrossBriar = getLineOfSightAndCover(grid, { x: 5, z: 6 }, { x: 5, z: 3 });
      expect(acrossBriar.hasLOS).toBe(true);
      expect(acrossBriar.cover).toBe('half');

      // Shooting across rock boulder at (7, 7) from (7, 6) to (7, 9)
      expect(getCell(grid, 7, 7).obstacle).toBe('rock');
      const acrossRock = getLineOfSightAndCover(grid, { x: 7, z: 6 }, { x: 7, z: 9 });
      expect(acrossRock.hasLOS).toBe(true);
      expect(acrossRock.cover).toBe('half');
    });

    it('excludes the attacker own tile so shooting OUT of briar does not penalize the attacker', () => {
      const grid = buildForestAmbushMap();

      // Goblin standing in briar at (5, 4) shooting out to Hero on open road at (5, 6)
      expect(getCell(grid, 5, 4).terrain).toBe('briar');
      const fromBriarToOpen = getLineOfSightAndCover(grid, { x: 5, z: 4 }, { x: 5, z: 6 });
      expect(fromBriarToOpen).toEqual({ hasLOS: true, cover: 'none' });
    });

    it('blocks LOS across pine trees and waterfall cliffs', () => {
      const grid = buildForestAmbushMap();

      // Tree at (6, 2) blocks LOS between (6, 4) and (6, 1)
      const blockedByTree = getLineOfSightAndCover(grid, { x: 6, z: 4 }, { x: 6, z: 1 });
      expect(blockedByTree).toEqual({ hasLOS: false, cover: 'full' });

      // Cliff at (9, 1) blocks LOS between (7, 1) and (10, 1)
      const blockedByCliff = getLineOfSightAndCover(grid, { x: 7, z: 1 }, { x: 10, z: 1 });
      expect(blockedByCliff).toEqual({ hasLOS: false, cover: 'full' });
    });
  });

  describe('D&D 5e Distance, Attack Resolver & Goblin AI', () => {
    it('calculates 5e Chebyshev grid distance (5 ft per square) and parses speed', () => {
      expect(getDistanceFeet({ x: 1, z: 6 }, { x: 2, z: 5 })).toBe(5);
      expect(getDistanceFeet({ x: 1, z: 6 }, { x: 8, z: 6 })).toBe(35);
      expect(parseSpeedToMovePoints(30)).toBe(6);
      expect(parseSpeedToMovePoints('30 ft')).toBe(6);
    });

    it('applies +2 AC for half cover and doubles dice on natural 20 crits in defaultResolveAttack', () => {
      const attacker = MOCK_ENCOUNTER.player;
      const defender = MOCK_ENCOUNTER.enemies[0]; // AC 15
      const shortbow = attacker.weapons[1]; // +5 toHit, 1d6+3

      // Roll of 11 (rng = 0.5 -> floor(0.5*20)+1 = 11): 11 + 5 = 16.
      // Hits AC 15 without cover, but misses AC 17 with half cover (+2 AC)!
      const fixedRng11 = () => 0.5;
      const openShot = defaultResolveAttack({
        attacker,
        defender,
        weapon: shortbow,
        cover: 'none',
        rng: fixedRng11,
      });
      expect(openShot.hit).toBe(true);
      expect(openShot.targetAc).toBe(15);

      const halfCoverShot = defaultResolveAttack({
        attacker,
        defender,
        weapon: shortbow,
        cover: 'half',
        rng: fixedRng11,
      });
      expect(halfCoverShot.hit).toBe(false);
      expect(halfCoverShot.targetAc).toBe(17);

      // Natural 20 critical hit (rng = 0.99 -> d20 = 20)
      const critShot = defaultResolveAttack({
        attacker,
        defender,
        weapon: shortbow,
        cover: 'half',
        rng: () => 0.99,
      });
      expect(critShot.isCrit).toBe(true);
      expect(critShot.hit).toBe(true);
      expect(critShot.damageRolls.length).toBe(2); // 2d6 on crit instead of 1d6
    });

    it('plans Goblin AI turn to shoot and duck behind briar cover using findPath', () => {
      const grid = MOCK_ENCOUNTER.grid;
      const units = MOCK_ENCOUNTER.units;
      const unitPositions = { ...MOCK_ENCOUNTER.initialPositions };
      const exposedGoblin = units.find((u) => u.id === 'goblin_4'); // starts on open cobble at (8, 6)

      const plan = planGoblinAiTurn({
        goblin: exposedGoblin,
        units,
        unitPositions,
        grid,
        maxMovePoints: 6,
      });

      expect(plan.targetId).toBeTruthy();
      expect(plan.weapon).toBeTruthy();
      expect(plan.movePath.length).toBeGreaterThan(0);
      expect(getCell(grid, plan.finalPos.x, plan.finalPos.z).terrain).toBe('briar');
    });
  });

  describe('Phase 1 — Scene Coordinate Mapping (gridToWorld)', () => {
    it('centers 0..11 grid cleanly from -5.5 to +5.5 (tile bounds -6 to +6) and scales elevation by 0.35', async () => {
      const { gridToWorld } = await import('../scene/sceneCoords.js');
      const [x0, y0, z0] = gridToWorld(0, 0, 0);
      expect([x0, y0, z0]).toEqual([-5.5, 0, -5.5]);

      const [x11, yCliff, z11] = gridToWorld(11, 11, 2);
      expect(x11).toBeCloseTo(5.5);
      expect(z11).toBeCloseTo(5.5);
      expect(yCliff).toBeCloseTo(0.7);
    });
  });

  describe('Shared Party Initiative — Free Ally Switching (unitTurnState)', () => {
    it('preserves remainingMovePoints and hasActed independently when switching between player and companion_1', async () => {
      const { createInitialBattleState, tacticalBattleReducer } = await import(
        './tacticalController.js'
      );

      let state = createInitialBattleState(MOCK_ENCOUNTER);
      expect(state.turnPhase).toBe('party');
      expect(state.activeUnitId).toBe('player');
      expect(state.unitTurnState.player.remainingMovePoints).toBe(6);
      expect(state.unitTurnState.companion_1.remainingMovePoints).toBe(6);

      // 1. Move Hero (player) 3 squares east along the road (spends 3 move points -> 3 remaining)
      state = tacticalBattleReducer(state, {
        type: 'MOVE_UNIT',
        unitId: 'player',
        targetTile: { x: 4, z: 6 },
        path: [
          { x: 2, z: 6 },
          { x: 3, z: 6 },
          { x: 4, z: 6 },
        ],
        spentCost: 3,
        logText: 'Hero moves to (4, 6).',
      });
      expect(state.unitTurnState.player.remainingMovePoints).toBe(3);
      expect(state.unitTurnState.companion_1.remainingMovePoints).toBe(6);

      // 2. Switch freely to Aelar (companion_1) mid-turn -> Aelar still has full 6 move points & action ready
      state = tacticalBattleReducer(state, {
        type: 'SELECT_ALLY',
        unitId: 'companion_1',
      });
      expect(state.activeUnitId).toBe('companion_1');
      expect(state.unitTurnState.companion_1.remainingMovePoints).toBe(6);
      expect(state.unitTurnState.companion_1.hasActed).toBe(false);

      // 3. Move Aelar 2 squares (spends 2 -> 4 remaining) and perform an attack (hasActed -> true)
      state = tacticalBattleReducer(state, {
        type: 'MOVE_UNIT',
        unitId: 'companion_1',
        targetTile: { x: 1, z: 4 },
        path: [
          { x: 2, z: 4 },
          { x: 1, z: 4 },
        ],
        spentCost: 2,
      });
      state = tacticalBattleReducer(state, {
        type: 'APPLY_ATTACK',
        attackerId: 'companion_1',
        defenderId: 'goblin_1',
        weapon: MOCK_ENCOUNTER.companions[0].weapons[1],
        fromPos: { x: 1, z: 4 },
        toPos: { x: 5, z: 4 },
        cover: 'none',
        result: { hit: true, damage: 4, summary: 'Aelar hits Goblin 1 for 4!' },
      });
      expect(state.unitTurnState.companion_1.remainingMovePoints).toBe(4);
      expect(state.unitTurnState.companion_1.hasActed).toBe(true);

      // 4. Switch back to Hero (player) -> Hero still preserves 3 remaining move points and hasActed === false!
      state = tacticalBattleReducer(state, {
        type: 'SELECT_ALLY',
        unitId: 'player',
      });
      expect(state.activeUnitId).toBe('player');
      expect(state.unitTurnState.player.remainingMovePoints).toBe(3);
      expect(state.unitTurnState.player.hasActed).toBe(false);
      expect(state.unitTurnState.companion_1.remainingMovePoints).toBe(4);
      expect(state.unitTurnState.companion_1.hasActed).toBe(true);

      // 5. End Party Turn -> Enemy Phase -> Start next Party Phase resets both allies to 6 move points
      state = tacticalBattleReducer(state, { type: 'START_ENEMY_PHASE' });
      expect(state.turnPhase).toBe('enemy');
      state = tacticalBattleReducer(state, { type: 'START_PARTY_PHASE' });
      expect(state.turnPhase).toBe('party');
      expect(state.roundNumber).toBe(2);
      expect(state.unitTurnState.player).toEqual({
        remainingMovePoints: 6,
        hasActed: false,
      });
      expect(state.unitTurnState.companion_1).toEqual({
        remainingMovePoints: 6,
        hasActed: false,
      });
    });
  });

  describe('Trait-Based Biome Registry & Deterministic Seeded Map Generator', () => {
    it('evaluates cover, LOS, and movementCost identically via traits across forest, cavern, crypt, and volcano props', async () => {
      const { createCell, isCellPassable, getLineOfSightAndCover } = await import(
        './gridEngine.js'
      );
      const { BIOME_REGISTRY } = await import('./biomeRegistry.js');

      for (const env of ['forest', 'cavern', 'crypt', 'volcano']) {
        const b = BIOME_REGISTRY[env];
        expect(b).toBeDefined();

        // Full cover obstacle blocks movement & LOS
        const fullCell = createCell(5, 5, {
          terrain: b.terrains.base,
          obstacle: b.props.fullCover,
        });
        expect(isCellPassable(fullCell)).toBe(false);
        expect(fullCell.cover).toBe('full');

        // Half cover centerpiece & scatter block movement, allow LOS, grant +2 half cover
        const halfPropCell = createCell(4, 5, {
          terrain: b.terrains.road,
          obstacle: b.props.centerpiece,
        });
        expect(isCellPassable(halfPropCell)).toBe(false);
        expect(halfPropCell.cover).toBe('half');

        // Difficult terrain is passable with cost 2 and grants half cover
        const diffCell = createCell(3, 3, { terrain: b.terrains.difficult });
        expect(isCellPassable(diffCell)).toBe(true);
        expect(diffCell.movementCost).toBe(2);
        expect(diffCell.cover).toBe('half');

        // Impassable hazard liquid/chasm blocks movement without blocking LOS
        const hazCell = createCell(10, 1, { terrain: b.terrains.hazard });
        expect(isCellPassable(hazCell)).toBe(false);
        expect(hazCell.movementCost).toBe(Infinity);

        // Verify LOS through halfPropCell vs fullCell on a 12x12 test board
        const testGrid = Array.from({ length: 12 }, (_, z) =>
          Array.from({ length: 12 }, (_, x) => createCell(x, z, { terrain: b.terrains.base }))
        );
        testGrid[5][4] = halfPropCell;
        expect(getLineOfSightAndCover(testGrid, { x: 1, z: 5 }, { x: 7, z: 5 })).toEqual({
          hasLOS: true,
          cover: 'half',
        });

        testGrid[5][5] = fullCell;
        expect(getLineOfSightAndCover(testGrid, { x: 1, z: 5 }, { x: 7, z: 5 })).toEqual({
          hasLOS: false,
          cover: 'full',
        });
      }
    });

    it('generates deterministic 12x12 maps with clear spawns and >= 2 walkable lanes for all 4 biomes', async () => {
      const { generateEncounterMap, buildForestAmbushMap } = await import(
        './mapGenerator.js'
      );
      const { isCellPassable, coordKey } = await import('./gridEngine.js');

      // 1. Preset backwards compatibility
      const presetMap = generateEncounterMap({ preset: 'triboar_ambush' });
      expect(presetMap).toEqual(buildForestAmbushMap());

      // 2. Determinism & dual-lane walkability across all 4 biomes
      for (const env of ['forest', 'cavern', 'crypt', 'volcano']) {
        const mapA = generateEncounterMap({
          seed: `story_node_${env}_42`,
          environment: env,
          terrainFeature: 'Narrow Basalt Span over Bubbling Lava',
        });
        const mapB = generateEncounterMap({
          seed: `story_node_${env}_42`,
          environment: env,
          terrainFeature: 'Narrow Basalt Span over Bubbling Lava',
        });
        const mapDifferentSeed = generateEncounterMap({
          seed: `story_node_${env}_99`,
          environment: env,
        });

        expect(mapA).toEqual(mapB);
        expect(mapA).not.toEqual(mapDifferentSeed);

        // Party spawn zone on left (x = 0..2, z = 4..7) is clear
        for (let z = 4; z <= 7; z++) {
          for (let x = 0; x <= 2; x++) {
            expect(isCellPassable(mapA[z][x])).toBe(true);
          }
        }

        // At least two distinct walkable lanes from left spawn to right flank
        const upperLane = findPath(mapA, { x: 1, z: 4 }, { x: 9, z: 4 });
        const lowerLane = findPath(mapA, { x: 1, z: 7 }, { x: 9, z: 7 });
        expect(upperLane.length).toBeGreaterThan(0);
        expect(lowerLane.length).toBeGreaterThan(0);

        const midUpper = upperLane[Math.floor(upperLane.length / 2)];
        const alternateRoute = findPath(
          mapA,
          { x: 1, z: 6 },
          { x: 9, z: 6 },
          new Set([coordKey(midUpper.x, midUpper.z)])
        );
        expect(alternateRoute.length).toBeGreaterThan(0);
      }
    });
  });
});
