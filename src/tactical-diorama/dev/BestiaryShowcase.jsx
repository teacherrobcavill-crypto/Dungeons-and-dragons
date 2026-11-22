import { useMemo, useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { monsters as ALL_MONSTERS } from '../../data/monsters.js';
import { GRID_SIZE, createCell } from '../engine/gridEngine.js';
import {
  resolveMonsterVisualSpec,
  MONSTER_ARCHETYPES,
} from '../engine/monsterBestiary.js';
import { BIOME_IDS } from '../engine/biomeRegistry.js';
import { DioramaCanvas } from '../scene/DioramaCanvas.jsx';
import { gridToWorld } from '../scene/sceneCoords.js';
import { sampleContinuousGroundY } from '../scene/TacticalGrid.jsx';
import { createCalloutDataTexture } from '../scene/proceduralTextures.js';

const NO_RAYCAST = () => null;
const PAGE_SIZE = 12;

/** Spacious 4x3 lineup coordinates on the 12x12 board (2-tile spacing for large bosses/dragons). */
const LINEUP_SLOTS = [
  { x: 2, z: 2 },
  { x: 5, z: 2 },
  { x: 8, z: 2 },
  { x: 10, z: 2 },
  { x: 2, z: 5 },
  { x: 5, z: 5 },
  { x: 8, z: 5 },
  { x: 10, z: 5 },
  { x: 2, z: 9 },
  { x: 5, z: 9 },
  { x: 8, z: 9 },
  { x: 10, z: 9 },
];

function buildFlatShowcaseGrid() {
  return Array.from({ length: GRID_SIZE }, (_, z) =>
    Array.from({ length: GRID_SIZE }, (_, x) =>
      createCell(x, z, { terrain: 'cobble', elevation: 0 })
    )
  );
}

/**
 * Billboarded 3D nameplate placed at each miniature's `spec.labelHeight`
 * so nameplate clearance over tall brutes and dragon wings can be eyeballed directly.
 */
function MonsterNameplate({ grid, unit, position, spec }) {
  const plateRef = useRef(null);
  const [wx, , wz] = gridToWorld(position.x, position.z, 0);
  const groundY = sampleContinuousGroundY(grid, wx, wz);

  const tex = useMemo(() => {
    const primary = String(unit.name || unit.id)
      .toUpperCase()
      .slice(0, 22);
    const sub = `${spec.archetype.replace('_', ' ').toUpperCase()} · ${spec.variant.toUpperCase()}${
      spec.isBoss ? ' ★' : ''
    }`;
    const primaryRGB = spec.isBoss ? [253, 224, 71] : [241, 245, 249];
    const subRGB = spec.isBoss ? [251, 146, 60] : [148, 163, 184];
    return createCalloutDataTexture(primary, sub, primaryRGB, subRGB);
  }, [unit.name, unit.id, spec.archetype, spec.variant, spec.isBoss]);

  useEffect(() => () => tex?.dispose(), [tex]);

  useFrame(({ camera }) => {
    if (plateRef.current) {
      plateRef.current.quaternion.copy(camera.quaternion);
    }
  });

  return (
    <group
      ref={plateRef}
      position={[wx, groundY + spec.labelHeight + 0.14, wz]}
      renderOrder={900}
      raycast={NO_RAYCAST}
    >
      <mesh raycast={NO_RAYCAST}>
        <planeGeometry args={[1.38, 0.42]} />
        <meshBasicMaterial
          map={tex}
          transparent
          depthTest={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * Dev-only `?bestiary=1` 3D Monster Miniature Showcase.
 * Renders all 51 monsters from `src/data/monsters.js` on the live `DioramaCanvas`
 * with pagination, archetype/boss filters, biome switcher, and 3D nameplates.
 */
export default function BestiaryShowcase() {
  const [page, setPage] = useState(0);
  const [filter, setFilter] = useState('all');
  const [environment, setEnvironment] = useState('cavern');
  const [forceRanged, setForceRanged] = useState(false);
  const [forceBoss, setForceBoss] = useState(false);
  const [showNameplates, setShowNameplates] = useState(true);
  const [selectedId, setSelectedId] = useState(ALL_MONSTERS[0]?.id || null);

  const grid = useMemo(() => buildFlatShowcaseGrid(), []);

  const enrichedMonsters = useMemo(
    () =>
      ALL_MONSTERS.map((m) => {
        const unit = {
          id: m.id,
          monsterId: m.id,
          name: m.name,
          type: m.type,
          cr: m.cr,
          team: 'enemy',
          isEnemy: true,
          hp: m.maxHp || m.hp || 10,
          maxHp: m.maxHp || m.hp || 10,
          ac: m.ac ?? 12,
          prefersRanged: forceRanged,
          isBoss: forceBoss ? true : undefined,
        };
        const spec = resolveMonsterVisualSpec(unit);
        return { monster: m, unit: { ...unit, isBoss: spec.isBoss }, spec };
      }),
    [forceRanged, forceBoss]
  );

  const filtered = useMemo(() => {
    if (filter === 'all') return enrichedMonsters;
    if (filter === 'boss') return enrichedMonsters.filter((e) => e.spec.isBoss);
    return enrichedMonsters.filter((e) => e.spec.archetype === filter);
  }, [enrichedMonsters, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visibleSlice = filtered.slice(
    safePage * PAGE_SIZE,
    safePage * PAGE_SIZE + PAGE_SIZE
  );

  const battle = useMemo(() => {
    const unitPositions = {};
    const units = visibleSlice.map((entry, idx) => {
      const slot = LINEUP_SLOTS[idx % LINEUP_SLOTS.length];
      unitPositions[entry.unit.id] = slot;
      return entry.unit;
    });
    return {
      environment,
      grid,
      units,
      unitPositions,
      turnPhase: 'party',
      unitTurnState: {},
      activeUnitId: selectedId,
      validTargetIds: [],
      selectedMode: 'move',
      hoveredTile: null,
      setHoveredTile: () => {},
      reachableTiles: [],
      hoveredPath: [],
      aoePreview: null,
      isAnimating: false,
      lastMoveEvent: null,
      lastAttack: null,
      lastBoardEffect: null,
      selectAlly: () => {},
      moveUnit: () => {},
      attackTarget: () => {},
      castSpell: () => {},
      consumeItem: () => {},
      activateFeature: () => {},
    };
  }, [visibleSlice, environment, grid, selectedId]);

  const jumpToMonster = (idxInFiltered, id) => {
    setPage(Math.floor(idxInFiltered / PAGE_SIZE));
    setSelectedId(id);
  };

  return (
    <div
      data-testid="dev-bestiary-showcase"
      className="flex h-screen w-screen bg-[#06070a] text-[#f2e5c9] overflow-hidden"
    >
      {/* Left: Full 3D Orbitable Diorama Canvas */}
      <div className="flex-1 relative min-w-0 h-full">
        <DioramaCanvas
          battle={battle}
          overlay={
            <div className="absolute top-3 right-3 z-10 flex flex-wrap items-center gap-2 bg-[#14110e]/90 border border-amber-900/50 rounded-lg px-3 py-1.5 text-xs font-mono shadow-lg">
              <span className="text-amber-400 font-bold">
                BESTIARY SHOWCASE ({filtered.length}/{ALL_MONSTERS.length})
              </span>
              <span className="text-slate-500">|</span>
              <button
                type="button"
                disabled={safePage <= 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
              >
                ← Prev
              </button>
              <span className="text-amber-200">
                Page {safePage + 1} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages - 1}
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          }
        >
          {showNameplates &&
            visibleSlice.map((entry) => {
              const pos = battle.unitPositions[entry.unit.id];
              if (!pos) return null;
              return (
                <MonsterNameplate
                  key={`np-${entry.unit.id}`}
                  grid={grid}
                  unit={entry.unit}
                  position={pos}
                  spec={entry.spec}
                />
              );
            })}
        </DioramaCanvas>
      </div>

      {/* Right: Scrollable Lineup Controls & All-51 Roster */}
      <aside className="w-80 shrink-0 h-full bg-[#110f0d] border-l border-amber-900/40 flex flex-col">
        <div className="p-3 border-b border-amber-900/30 space-y-2">
          <div className="flex items-center justify-between">
            <h1 className="text-sm font-bold tracking-wide text-amber-300">
              3D Monster Bestiary
            </h1>
            <span className="text-[11px] font-mono text-slate-400">DEV MODE</span>
          </div>

          {/* Archetype / Boss filter */}
          <div className="flex flex-wrap gap-1">
            {['all', 'boss', ...MONSTER_ARCHETYPES].map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFilter(key);
                  setPage(0);
                }}
                className={`px-2 py-0.5 rounded text-[11px] font-mono border ${
                  filter === key
                    ? 'bg-amber-600/30 border-amber-400 text-amber-200'
                    : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                {key === 'humanoid_enemy' ? 'humanoid' : key}
              </button>
            ))}
          </div>

          {/* Biome + Toggles */}
          <div className="flex items-center gap-1.5 text-[11px] font-mono">
            <span className="text-slate-400">Biome:</span>
            {BIOME_IDS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setEnvironment(b)}
                className={`px-1.5 py-0.5 rounded border ${
                  environment === b
                    ? 'bg-emerald-700/30 border-emerald-400 text-emerald-200'
                    : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 text-[11px] text-slate-300 pt-1">
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={showNameplates}
                onChange={(e) => setShowNameplates(e.target.checked)}
              />
              Nameplates
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={forceRanged}
                onChange={(e) => setForceRanged(e.target.checked)}
              />
              Ranged props
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={forceBoss}
                onChange={(e) => setForceBoss(e.target.checked)}
              />
              Boss pedestals
            </label>
          </div>
        </div>

        {/* Scrollable 51-Monster List */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/70">
          {filtered.map((entry, idx) => {
            const onCurrentPage =
              idx >= safePage * PAGE_SIZE && idx < (safePage + 1) * PAGE_SIZE;
            const isSelected = entry.unit.id === selectedId;
            return (
              <button
                key={entry.unit.id}
                type="button"
                onClick={() => jumpToMonster(idx, entry.unit.id)}
                className={`w-full text-left px-3 py-2 text-xs transition-colors flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-amber-500/20 text-amber-100'
                    : onCurrentPage
                      ? 'bg-slate-900/60 text-slate-200 hover:bg-slate-800/80'
                      : 'text-slate-400 hover:bg-slate-900/40'
                }`}
              >
                <div className="min-w-0">
                  <div className="font-semibold truncate">
                    {idx + 1}. {entry.monster.name}{' '}
                    {entry.spec.isBoss && (
                      <span className="text-amber-400" title="Boss pedestal">
                        ★
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 truncate">
                    {entry.spec.archetype} · {entry.spec.variant} · {entry.spec.weapon} ·
                    h={entry.spec.labelHeight.toFixed(2)}
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                  CR {entry.monster.cr}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
