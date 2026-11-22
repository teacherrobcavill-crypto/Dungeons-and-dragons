import { useEffect, useMemo, useState } from 'react';
import { DioramaCanvas } from '../scene/DioramaCanvas.jsx';
import { collectCombatNodes, buildSceneBattle } from '../engine/sceneEncounterFixtures.js';
import { getScenePreset } from '../engine/scenePresets.js';
import { getSceneImage } from '../../data/assets.js';

const NOOP = () => {};

/**
 * Dev-only `?scenes=1` Scene Inspector.
 * Steps through every combat story node's bespoke battlefield (built through the exact production
 * pipeline) beside a thumbnail of that node's chapter painting. Arrow keys / buttons navigate.
 */
export default function SceneInspector() {
  const entries = useMemo(() => collectCombatNodes(), []);
  const [index, setIndex] = useState(0);
  const [showArt, setShowArt] = useState(true);
  const [artLarge, setArtLarge] = useState(false);

  const current = entries[index];
  const { adventure, node } = current;
  const preset = getScenePreset(node.id);

  const { state } = useMemo(() => buildSceneBattle(adventure, node), [adventure, node]);

  const battle = useMemo(
    () => ({
      ...state,
      validTargetIds: [],
      reachableTiles: [],
      hoveredPath: [],
      aoePreview: null,
      hoveredTile: null,
      isAnimating: false,
      selectedMode: 'move',
      lastMoveEvent: null,
      lastAttack: null,
      lastBoardEffect: null,
      setHoveredTile: NOOP,
      selectAlly: NOOP,
      moveUnit: NOOP,
      attackTarget: NOOP,
      castSpell: NOOP,
      consumeItem: NOOP,
      activateFeature: NOOP,
    }),
    [state]
  );

  const artUrl = getSceneImage(node.id, node.environment);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(entries.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entries.length]);

  const grouped = useMemo(() => {
    const map = new Map();
    entries.forEach((entry, i) => {
      const key = entry.adventure.id;
      if (!map.has(key)) map.set(key, { adventure: entry.adventure, items: [] });
      map.get(key).items.push({ entry, i });
    });
    return [...map.values()];
  }, [entries]);

  const enemies = state.units.filter((u) => u.isEnemy);

  return (
    <div
      data-testid="dev-scene-inspector"
      className="flex flex-col h-screen w-screen bg-[#06070a] text-[#f2e5c9] overflow-hidden"
    >
      {/* Selector strip */}
      <div className="shrink-0 border-b border-amber-900/40 bg-[#110f0d] px-3 py-2 space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-amber-400 font-bold">SCENE INSPECTOR</span>
          <span className="text-slate-500">
            {index + 1}/{entries.length}
          </span>
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(entries.length - 1, i + 1))}
            disabled={index === entries.length - 1}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40"
          >
            Next →
          </button>
          <label className="ml-2 flex items-center gap-1 cursor-pointer text-slate-300">
            <input type="checkbox" checked={showArt} onChange={(e) => setShowArt(e.target.checked)} />
            Painting
          </label>
          <span className="ml-auto text-slate-400 truncate">
            {preset?.label || 'No preset (procedural fallback)'}
          </span>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {grouped.map((group) => (
            <div key={group.adventure.id} className="shrink-0 flex items-center gap-1">
              <span className="text-[10px] uppercase tracking-wide text-slate-500 mr-1">
                {group.adventure.id}
              </span>
              {group.items.map(({ entry, i }) => (
                <button
                  key={entry.node.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  data-testid={`scene-select-${entry.node.id}`}
                  className={`px-2 py-0.5 rounded text-[11px] font-mono border whitespace-nowrap ${
                    i === index
                      ? 'bg-amber-600/30 border-amber-400 text-amber-200'
                      : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {entry.node.id}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Canvas + overlays */}
      <div className="flex-1 relative min-h-0">
        <DioramaCanvas
          key={node.id}
          battle={battle}
          overlay={
            <>
              <div className="absolute bottom-3 left-3 z-10 max-w-sm bg-[#14110e]/90 border border-amber-900/50 rounded-lg px-3 py-2 text-[11px] font-mono shadow-lg space-y-0.5">
                <div className="text-amber-300 font-bold">{node.title || node.id}</div>
                <div className="text-slate-400">
                  {adventure.name} · {node.type} · biome {state.environment}
                </div>
                <div className="text-slate-400">
                  Enemies: {enemies.map((e) => e.name).join(', ') || '—'}
                </div>
                {preset?.description && <div className="text-slate-300">{preset.description}</div>}
                {preset?.bossSpawn && (
                  <div className="text-orange-300">
                    Boss staged at ({preset.bossSpawn.x}, {preset.bossSpawn.z})
                  </div>
                )}
              </div>

              {showArt && artUrl && (
                <button
                  type="button"
                  onClick={() => setArtLarge((v) => !v)}
                  title="Click to enlarge / shrink the chapter painting"
                  data-testid="scene-thumbnail"
                  className={`absolute top-3 right-3 z-10 rounded-lg overflow-hidden border-2 border-amber-700/70 shadow-2xl bg-black ${
                    artLarge ? 'w-[46%]' : 'w-64'
                  }`}
                >
                  <img src={artUrl} alt={`${node.id} painting`} className="w-full h-auto block" />
                  <div className="absolute bottom-0 inset-x-0 bg-black/70 text-[10px] font-mono px-1.5 py-0.5 text-amber-200 text-left">
                    {node.id}
                  </div>
                </button>
              )}
            </>
          }
        />
      </div>
    </div>
  );
}
