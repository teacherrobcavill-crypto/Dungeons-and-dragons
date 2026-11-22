import { useMemo } from 'react';
import {
  getCell,
  getDistanceFeet,
  getLineOfSightAndCover,
  getBresenhamLine,
} from '../engine/gridEngine.js';
import { getUnitWeaponForMode } from '../engine/tacticalController.js';
import {
  describeCellCoverLabel,
  getTerrainTraits,
} from '../engine/biomeRegistry.js';

function Footprints({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
      <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
    </svg>
  );
}

function Sword({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
      <line x1="13" y1="19" x2="19" y2="13" />
      <line x1="16" y1="16" x2="20" y2="20" />
      <line x1="19" y1="21" x2="21" y2="19" />
    </svg>
  );
}

function Crosshair({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="22" y1="12" x2="18" y2="12" />
      <line x1="6" y1="12" x2="2" y2="12" />
      <line x1="12" y1="6" x2="12" y2="2" />
      <line x1="12" y1="22" x2="12" y2="18" />
    </svg>
  );
}

function SkipForward({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 4 15 12 5 20 5 4" />
      <line x1="19" y1="5" x2="19" y2="19" />
    </svg>
  );
}

function Shield({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function Trophy({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

function Skull({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="12" r="1" />
      <circle cx="15" cy="12" r="1" />
      <path d="M8 20v2h8v-2" />
      <path d="m12.5 17-.5-1-.5 1h1z" />
      <path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20" />
    </svg>
  );
}

function RotateCcw({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function describeCoverSource(grid, fromPos, toPos) {
  const line = getBresenhamLine(fromPos, toPos);
  for (let i = 1; i < line.length; i++) {
    const c = getCell(grid, line[i].x, line[i].z);
    if (!c) continue;
    const label = describeCellCoverLabel(c);
    if (label) return label;
  }
  return 'Half';
}

function compactUnitName(unit) {
  if (!unit) return 'Unknown';
  const raw = String(unit.name || 'Enemy').trim();
  if (!unit.isEnemy || unit.isBossMedallion) return raw;
  const m = /#?(\d+)$/.exec(raw);
  const num = m ? ` #${m[1]}` : '';
  const lower = raw.toLowerCase();
  if (lower.includes('kobold')) return `Kobold${num}`;
  if (lower.includes('cultist')) return `Cultist${num}`;
  if (lower.includes('skeleton')) return `Skeleton${num}`;
  if (lower.includes('raider')) return `Raider${num}`;
  if (lower.includes('goblin')) return `Goblin${num}`;
  return raw;
}

/**
 * Right-Hand Tactical Sidebar Panel (`w-72 sm:w-80 shrink-0`):
 * 1. Party Roster (Top) — Clickable Hero & Aelar cards with HP bar, AC, Move ft, Ready/Spent dot
 * 2. Action & Target Box (Middle) — Move / Melee / Ranged + live Target AC & +2 Cover breakdown
 * 3. Enemy Roster (Lower-Right) — Goblin health bar cards styled like the heroes (hover to locate, click to strike)
 * 4. Footer — Full-width [ End Party Turn ] brass/amber button
 */
export function TacticalHud({ battle }) {
  const {
    grid,
    units = [],
    unitPositions = {},
    turnPhase = 'party',
    roundNumber = 1,
    activeUnitId,
    activeUnit,
    unitTurnState = {},
    hasActed = false,
    isAnimating = false,
    selectedMode = 'move',
    setSelectedMode,
    selectAlly,
    hoveredTile,
    setHoveredTile,
    validTargetIds = [],
    battleStatus = 'ongoing',
    attackTarget,
    endPartyTurn,
  } = battle || {};

  const allies = useMemo(() => units.filter((u) => !u.isEnemy), [units]);
  const enemies = useMemo(() => units.filter((u) => u.isEnemy), [units]);
  const livingEnemies = useMemo(
    () => enemies.filter((u) => u.hp > 0),
    [enemies]
  );

  const selectedAlly = useMemo(() => {
    if (activeUnit && !activeUnit.isEnemy) return activeUnit;
    return allies.find((a) => a.hp > 0) || allies[0];
  }, [activeUnit, allies]);

  const isPartyTurn = turnPhase === 'party';
  const controlsLocked = !isPartyTurn || isAnimating || battleStatus !== 'ongoing';

  const meleeWeapon = useMemo(
    () => getUnitWeaponForMode(selectedAlly, 'melee'),
    [selectedAlly]
  );
  const rangedWeapon = useMemo(
    () => getUnitWeaponForMode(selectedAlly, 'ranged'),
    [selectedAlly]
  );

  // Target AC / +2 Cover breakdown when hovering an enemy (or previewing valid target)
  const targetBreakdown = useMemo(() => {
    if (!selectedAlly || !unitPositions[selectedAlly.id]) return null;

    let inspectedEnemy = null;
    if (hoveredTile) {
      inspectedEnemy = units.find(
        (u) =>
          u.hp > 0 &&
          u.isEnemy &&
          unitPositions[u.id]?.x === hoveredTile.x &&
          unitPositions[u.id]?.z === hoveredTile.z
      );
    }
    if (!inspectedEnemy && selectedMode !== 'move' && validTargetIds.length > 0) {
      inspectedEnemy = units.find((u) => u.id === validTargetIds[0]);
    }
    if (!inspectedEnemy) return null;

    const fromPos = unitPositions[selectedAlly.id];
    const toPos = unitPositions[inspectedEnemy.id];
    const distFeet = getDistanceFeet(fromPos, toPos);
    const { hasLOS, cover } = getLineOfSightAndCover(grid, fromPos, toPos);
    const baseAc = inspectedEnemy.ac ?? 15;

    if (!hasLOS) {
      return {
        enemy: inspectedEnemy,
        title: `${compactUnitName(inspectedEnemy)} · ${distFeet} ft`,
        detail: 'Blocked Line of Sight (Full Cover)',
        canStrike: false,
      };
    }

    const coverBonus = cover === 'half' ? 2 : 0;
    const effectiveAc = baseAc + coverBonus;
    const coverSource =
      cover === 'half' ? describeCoverSource(grid, fromPos, toPos) : null;

    return {
      enemy: inspectedEnemy,
      title: `${compactUnitName(inspectedEnemy)} · ${distFeet} ft · HP ${inspectedEnemy.hp}/${inspectedEnemy.maxHp}`,
      detail:
        cover === 'half'
          ? `AC ${baseAc} (+2 ${coverSource} Cover = ${effectiveAc})`
          : `AC ${baseAc} (Clear Line of Sight)`,
      canStrike: validTargetIds.includes(inspectedEnemy.id) && selectedMode !== 'move',
    };
  }, [
    selectedAlly,
    hoveredTile,
    units,
    unitPositions,
    grid,
    selectedMode,
    validTargetIds,
  ]);

  return (
    <aside className="w-72 sm:w-80 shrink-0 h-full border-l border-amber-900/40 bg-[#12100e] text-[#f2e5c9] flex flex-col justify-between select-none overflow-hidden">
      {/* ================= 1. PARTY ROSTER (TOP) ================= */}
      <div className="p-3 border-b border-amber-900/35 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
          <span className="text-[#d8a756] font-bold">
            Round {roundNumber} ·{' '}
            {isPartyTurn ? 'Party Turn' : `Enemy (${livingEnemies.length})`}
          </span>
          <span className="text-[#a89880]">Party</span>
        </div>

        <div className="space-y-1.5">
          {allies.map((ally) => {
            const isSelected = isPartyTurn && ally.id === activeUnitId && ally.hp > 0;
            const dead = ally.hp <= 0;
            const tInfo = unitTurnState[ally.id] || {
              remainingMovePoints: 0,
              hasActed: true,
            };
            const moveFt = (tInfo.remainingMovePoints ?? 0) * 5;
            const actionReady = !dead && !tInfo.hasActed;
            const hpPct = Math.max(
              0,
              Math.min(100, (ally.hp / Math.max(1, ally.maxHp)) * 100)
            );
            const accentDot = ally.id === 'player' ? '#3b82f6' : '#2dd4bf';

            return (
              <button
                key={ally.id}
                type="button"
                disabled={dead || !isPartyTurn || isAnimating}
                onClick={() => selectAlly?.(ally.id)}
                className={`w-full text-left rounded-lg border px-2.5 py-2 transition ${
                  dead
                    ? 'bg-[#1a1111]/75 border-rose-950/60 opacity-75 cursor-not-allowed'
                    : isSelected
                      ? 'bg-[#261d12] border-[#eab308] shadow-md shadow-amber-950/50'
                      : 'bg-[#191511] border-[#3d2e1e] hover:border-[#7c5d38] cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5 min-w-0 flex-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: dead ? '#dc2626' : accentDot }}
                    />
                    <span className="text-xs font-bold truncate min-w-0 text-[#f7ebd2]">
                      {ally.name}
                    </span>
                    <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-0.5 font-mono text-[10px] text-[#d8a756]">
                      <Shield className="w-3 h-3 shrink-0" />
                      AC{ally.ac}
                    </span>
                  </div>

                  {/* Crimson DOWNED vs Ready vs Spent Badge */}
                  {dead ? (
                    <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-rose-950/90 text-rose-300 border border-rose-600/70">
                      DOWNED
                    </span>
                  ) : (
                    <span
                      className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1 font-mono text-[10px] px-1.5 py-0.5 rounded ${
                        actionReady
                          ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-700/50'
                          : 'bg-[#1f1a15] text-[#8a7c68] border border-[#33291f]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          actionReady ? 'bg-emerald-400' : 'bg-[#6b5e4c]'
                        }`}
                      />
                      {actionReady ? 'Ready' : 'Spent'}
                    </span>
                  )}
                </div>

                {/* HP Bar + Remaining Move Feet */}
                <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[10px]">
                  <div className="flex-1 flex items-center gap-1.5">
                    <div className="flex-1 h-1.5 rounded-full bg-[#0a0807] overflow-hidden">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${hpPct}%`,
                          backgroundColor:
                            hpPct > 55 ? '#22c55e' : hpPct > 28 ? '#d97706' : '#dc2626',
                        }}
                      />
                    </div>
                    <span className="text-[#d6c7b0] tabular-nums shrink-0">
                      {ally.hp}/{ally.maxHp}
                    </span>
                  </div>
                  <span className="text-[#e2b055] font-semibold tabular-nums shrink-0">
                    {moveFt}ft
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= 2. ACTION & TARGET BOX (MIDDLE) ================= */}
      <div className="p-3 border-b border-amber-900/35 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#b9a78c]">
          <span>{selectedAlly?.name || 'Ally'} Actions</span>
          <span className="text-[#d8a756]">{selectedMode.toUpperCase()}</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            disabled={controlsLocked}
            onClick={() => setSelectedMode?.('move')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded border text-xs font-semibold transition ${
              selectedMode === 'move' && isPartyTurn
                ? 'bg-[#382919] border-[#e2b055] text-[#f9eccf]'
                : 'bg-[#1c1712] border-[#453320] text-[#cbbba0] hover:bg-[#261f18]'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            <Footprints className="w-3.5 h-3.5 text-[#e2b055]" />
            <span>Move</span>
          </button>

          <button
            type="button"
            disabled={controlsLocked || hasActed}
            onClick={() => setSelectedMode?.('melee')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded border text-xs font-semibold transition ${
              selectedMode === 'melee' && isPartyTurn
                ? 'bg-[#3d2118] border-[#e07a47] text-[#fde8d7]'
                : 'bg-[#1c1712] border-[#453320] text-[#cbbba0] hover:bg-[#261f18]'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            <Sword className="w-3.5 h-3.5 text-[#e07a47]" />
            <span>Melee</span>
            <span className="font-mono text-[9px] text-[#b9a78c]">
              +{meleeWeapon?.toHit ?? 5}
            </span>
          </button>

          <button
            type="button"
            disabled={controlsLocked || hasActed}
            onClick={() => setSelectedMode?.('ranged')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded border text-xs font-semibold transition ${
              selectedMode === 'ranged' && isPartyTurn
                ? 'bg-[#382919] border-[#e2b055] text-[#f9eccf]'
                : 'bg-[#1c1712] border-[#453320] text-[#cbbba0] hover:bg-[#261f18]'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            <Crosshair className="w-3.5 h-3.5 text-[#e2b055]" />
            <span>Ranged</span>
            <span className="font-mono text-[9px] text-[#b9a78c]">
              +{rangedWeapon?.toHit ?? 5}
            </span>
          </button>
        </div>

        {/* Live Target AC / +2 Cover Breakdown Box */}
        <div className="rounded-md bg-[#191410] border border-[#3d2e1e] px-2.5 py-2 min-h-[54px] flex flex-col justify-center">
          {targetBreakdown ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#f5e7cb]">
                <span className="truncate">{targetBreakdown.title}</span>
                {targetBreakdown.canStrike && !controlsLocked && !hasActed && (
                  <button
                    type="button"
                    onClick={() => attackTarget?.(targetBreakdown.enemy.id)}
                    className="shrink-0 px-2 py-0.5 rounded bg-[#9a3412] hover:bg-[#b43d15] text-[10px] font-bold text-[#ffedd5]"
                  >
                    Strike
                  </button>
                )}
              </div>
              <div className="font-mono text-[11px] text-[#fbbf24]">
                {targetBreakdown.detail}
              </div>
            </div>
          ) : (
            <div className="font-mono text-[11px] text-[#8f7f68]">
              {selectedMode === 'move'
                ? 'Click an emerald-bracketed tile to hop, or click an ally pawn/card to switch.'
                : validTargetIds.length > 0
                  ? `${validTargetIds.length} target${
                      validTargetIds.length === 1 ? '' : 's'
                    } in range — click pawn or enemy card to strike.`
                  : 'No enemies in weapon range & line of sight.'}
            </div>
          )}
        </div>
      </div>

      {/* ================= 3. ENEMY HEALTH BARS (LOWER-RIGHT) ================= */}
      <div className="flex-1 min-h-0 p-3 flex flex-col gap-2 overflow-hidden">
        <div className="shrink-0 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
          <span className="text-rose-400 font-bold">Enemies</span>
          <span className="text-[#a89880]">
            {livingEnemies.length}/{enemies.length} Alive
          </span>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto space-y-1.5 pr-0.5">
          {enemies.map((enemy) => {
            const dead = enemy.hp <= 0;
            const pos = unitPositions[enemy.id];
            const isEnemyActing = !isPartyTurn && activeUnitId === enemy.id && !dead;
            const isHovered =
              !dead &&
              pos &&
              hoveredTile &&
              hoveredTile.x === pos.x &&
              hoveredTile.z === pos.z;
            const canStrikeCard =
              !dead &&
              isPartyTurn &&
              !controlsLocked &&
              !hasActed &&
              selectedMode !== 'move' &&
              validTargetIds.includes(enemy.id);
            const cellAtPos = !dead && pos ? getCell(grid, pos.x, pos.z) : null;
            const inHalfCoverTerrain =
              Boolean(cellAtPos) &&
              getTerrainTraits(cellAtPos.terrain).cover === 'half';
            const hpPct = Math.max(
              0,
              Math.min(100, (enemy.hp / Math.max(1, enemy.maxHp)) * 100)
            );

            return (
              <button
                key={enemy.id}
                type="button"
                disabled={dead}
                onMouseEnter={() => {
                  if (!dead && pos) setHoveredTile?.({ x: pos.x, z: pos.z });
                }}
                onMouseLeave={() => {
                  if (pos) {
                    setHoveredTile?.((prev) =>
                      prev && prev.x === pos.x && prev.z === pos.z ? null : prev
                    );
                  }
                }}
                onClick={() => {
                  if (dead) return;
                  if (canStrikeCard) {
                    attackTarget?.(enemy.id);
                  } else if (pos) {
                    setHoveredTile?.({ x: pos.x, z: pos.z });
                  }
                }}
                className={`w-full text-left rounded-lg border px-2.5 py-2 transition ${
                  dead
                    ? 'bg-[#171310]/45 border-[#2b221a] opacity-40 cursor-default'
                    : isEnemyActing
                      ? 'bg-[#2a1914] border-[#f59e0b] shadow-md shadow-amber-950/40'
                      : canStrikeCard
                        ? 'bg-[#281515] border-rose-500/80 hover:border-rose-400 cursor-pointer'
                        : isHovered
                          ? 'bg-[#221a14] border-[#b8893e] cursor-pointer'
                          : 'bg-[#191511] border-[#3d2e1e] hover:border-[#6e4b32] cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5 min-w-0 flex-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: dead ? '#57534e' : '#ef4444' }}
                    />
                    <span className="text-xs font-bold truncate min-w-0 text-[#f7ebd2]">
                      {compactUnitName(enemy)}
                    </span>
                    <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-0.5 font-mono text-[10px] text-[#d8a756]">
                      <Shield className="w-3 h-3 shrink-0" />
                      AC{enemy.ac}
                    </span>
                  </div>

                  {/* Enemy Status / Cover Pill (shrink-0 so AC never clips) */}
                  <span
                    className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1 font-mono text-[10px] px-1.5 py-0.5 rounded ${
                      dead
                        ? 'bg-[#1a1612] text-[#786b59] border border-[#2d241b]'
                        : isEnemyActing
                          ? 'bg-amber-950/75 text-amber-300 border border-amber-600/60'
                          : canStrikeCard
                            ? 'bg-rose-950/80 text-rose-300 border border-rose-600/60'
                            : inHalfCoverTerrain
                              ? 'bg-sky-950/60 text-sky-300 border border-sky-700/50'
                              : 'bg-[#1f1a15] text-[#a89880] border border-[#33291f]'
                    }`}
                  >
                    {dead
                      ? 'Slain'
                      : isEnemyActing
                        ? 'Acting'
                        : canStrikeCard
                          ? 'Strike'
                          : inHalfCoverTerrain
                            ? '+2 Cov'
                            : 'Ready'}
                  </span>
                </div>

                {/* Enemy Health Bar (matching Hero & Aelar health bars) */}
                <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[10px]">
                  <div className="flex-1 h-1.5 rounded-full bg-[#0a0807] overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${hpPct}%`,
                        backgroundColor:
                          hpPct > 55 ? '#22c55e' : hpPct > 28 ? '#d97706' : '#dc2626',
                      }}
                    />
                  </div>
                  <span className="text-[#d6c7b0] tabular-nums shrink-0">
                    {enemy.hp}/{enemy.maxHp}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= 4. FOOTER: END PARTY TURN ================= */}
      <div className="p-3 border-t border-amber-900/40 bg-[#16120e]">
        <button
          type="button"
          disabled={controlsLocked}
          onClick={() => endPartyTurn?.()}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-md border border-[#e2b055] bg-[#b88228] hover:bg-[#ca9132] text-[#140e08] text-xs font-bold uppercase tracking-wider shadow-md transition disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <SkipForward className="w-4 h-4" />
          {isPartyTurn ? 'End Party Turn' : 'Enemy Turn Running...'}
        </button>
      </div>
    </aside>
  );
}

/**
 * Clean Victory / Defeat modal centered over the viewport at battle end.
 */
export function BattleOutcomeModal({
  battle,
  onBattleComplete,
  allowReplay = true,
  hideOnDefeat = false,
}) {
  if (!battle || (battle.battleStatus !== 'victory' && battle.battleStatus !== 'defeat')) {
    return null;
  }
  if (hideOnDefeat && battle.battleStatus === 'defeat') {
    return null;
  }

  const {
    battleStatus,
    roundNumber,
    encounterTitle = 'Tactical Encounter',
    units = [],
    completeBattle,
    resetBattle,
  } = battle;
  const playerUnit = units.find((u) => u.id === 'player') || units.find((u) => !u.isEnemy);
  const remainingPlayerHp = playerUnit?.hp ?? 0;

  return (
    <div
      data-testid="tactical-outcome-modal"
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
    >
      <div className="max-w-md w-full rounded-xl bg-[#18130e] border-2 border-[#b8893e] shadow-2xl p-6 text-center space-y-4 text-[#f2e5c9]">
        <div className="mx-auto w-12 h-12 rounded-full bg-[#2a1f14] border border-[#d8a756] flex items-center justify-center">
          {battleStatus === 'victory' ? (
            <Trophy className="w-6 h-6 text-[#f5be58]" />
          ) : (
            <Skull className="w-6 h-6 text-rose-400" />
          )}
        </div>

        <div className="space-y-1">
          <div className="font-mono text-xs uppercase tracking-widest text-[#d8a756]">
            {encounterTitle}
          </div>
          <h2 className="text-2xl font-bold text-[#f7ebd2]">
            {battleStatus === 'victory' ? 'Encounter Won!' : 'Party Defeated'}
          </h2>
          <p className="text-xs text-[#cbbba0]">
            {battleStatus === 'victory'
              ? `All enemies were defeated in ${roundNumber} round${
                  roundNumber === 1 ? '' : 's'
                }. Hero remaining HP: ${remainingPlayerHp}.`
              : 'Your party was overwhelmed in battle.'}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            data-testid="tactical-continue-adventure"
            onClick={() => {
              if (completeBattle) {
                completeBattle();
              } else {
                onBattleComplete?.({
                  outcome: battleStatus,
                  units,
                  remainingPlayerHp,
                });
              }
            }}
            className="px-4 py-2 rounded border border-[#e2b055] bg-[#b88228] hover:bg-[#cc9333] text-[#140e08] text-xs font-bold uppercase tracking-wider transition"
          >
            Continue Adventure
          </button>

          {allowReplay && (
            <button
              type="button"
              onClick={() => resetBattle?.()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[#5c452c] bg-[#241c14] hover:bg-[#30251b] text-[#e6d5b8] text-xs font-semibold transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TacticalHud;
