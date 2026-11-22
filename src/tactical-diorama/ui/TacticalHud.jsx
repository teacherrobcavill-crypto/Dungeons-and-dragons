import { useMemo, useState, useEffect } from 'react';
import {
  getCell,
  getDistanceFeet,
  getLineOfSightAndCover,
  getBresenhamLine,
} from '../engine/gridEngine.js';
import {
  getUnitWeaponForMode,
  getSpellSlotCount,
  FEATURE_COOLDOWN_ROUNDS,
} from '../engine/tacticalController.js';
import {
  canCastSpellAtTile,
  parseSpellTacticalProfile,
} from '../engine/spellTemplates.js';
import {
  describeCellCoverLabel,
  getTerrainTraits,
} from '../engine/biomeRegistry.js';
import { useCombatAudioMute, unlockAudioContext } from '../audio/combatAudio.js';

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

const CONDITION_BADGES = {
  dodging: '💨 Dodge',
  shielded: '🛡️ +5 AC',
  raging: '😡 Rage',
  blessed: '✨ Bless',
  hidden: '🥷 Adv',
  inspired: '🎵 +1d6',
  hunters_mark: '🎯 Mark',
  hexed: '🔮 Hex',
};

/**
 * Right-Hand Tactical Sidebar Panel (`w-72 sm:w-80 shrink-0`):
 * 1. Party Roster (Top) — Clickable Hero & Companion cards with Action (amber) + Bonus (teal) pips
 * 2. 0 HP Death Save Banner (when Hero is Unconscious)
 * 3. 5-Tab Action Box (`Move | Attack | Spells | Items | Skills`)
 * 4. Enemy Health Bars (Lower-Right) — Hover to locate / preview AoE, click to strike or cast
 * 5. Footer — [ End Party Turn ] brass/amber button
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
    playerUnit,
    unitTurnState = {},
    bonusUsedByUnit = {},
    remainingMovePoints = 0,
    hasActed = false,
    hasBonusActed = false,
    isAnimating = false,
    selectedMode = 'move',
    setSelectedMode,
    selectedSpell,
    selectSpell,
    canCastSelectedSpellNow = false,
    hasAvailableSlotForSpell,
    selectedItem,
    selectItem,
    selectedFeature,
    selectFeature,
    dodgeSkill,
    useDivineSmite = false,
    toggleDivineSmite,
    enableDeathSaves = false,
    availableSpells = [],
    spellSlots = {},
    consumables = [],
    classFeatures = [],
    canDivineSmite = false,
    featureCooldowns = {},
    deathSaves = { successes: 0, failures: 0 },
    deathSaveRolledThisRound = false,
    playerConditions = [],
    spellSaveDc = null,
    selectAlly,
    hoveredTile,
    setHoveredTile,
    pendingTouchAction = null,
    confirmTouchAction,
    cancelTouchAction,
    validTargetIds = [],
    battleStatus = 'ongoing',
    attackTarget,
    castSpell,
    consumeItem,
    activateFeature,
    rollPlayerDeathSave,
    endPartyTurn,
  } = battle || {};

  const { isMuted: sfxMuted, toggleMute: toggleSfxMute } = useCombatAudioMute();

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

  const heroId = playerUnit?.id || 'player';
  const isPartyTurn = turnPhase === 'party';
  const controlsLocked = !isPartyTurn || isAnimating || battleStatus !== 'ongoing';
  const isPlayerSelected = selectedAlly?.id === heroId;
  const isHeroUnconscious = Boolean(playerUnit && playerUnit.hp <= 0);

  const [hudTab, setHudTab] = useState('move');

  useEffect(() => {
    if (!isPartyTurn) {
      setHudTab('move');
      return;
    }
    if (selectedMode === 'melee' || selectedMode === 'ranged') {
      setHudTab('attack');
    } else if (selectedMode === 'spell') {
      setHudTab('spells');
    } else if (selectedMode === 'item') {
      setHudTab('items');
    } else if (selectedMode === 'skill') {
      setHudTab('skills');
    }
  }, [selectedMode, isPartyTurn]);

  const activeTab = hudTab;

  const meleeWeapon = useMemo(
    () => getUnitWeaponForMode(selectedAlly, 'melee'),
    [selectedAlly]
  );
  const rangedWeapon = useMemo(
    () => getUnitWeaponForMode(selectedAlly, 'ranged'),
    [selectedAlly]
  );

  const anySpellSlotRemaining = useMemo(
    () =>
      getSpellSlotCount(spellSlots, 1) > 0 ||
      getSpellSlotCount(spellSlots, 2) > 0 ||
      getSpellSlotCount(spellSlots, 3) > 0,
    [spellSlots]
  );

  const adjacentAllies = useMemo(() => {
    const actorPos = selectedAlly ? unitPositions[selectedAlly.id] : null;
    if (!actorPos) return [];
    return allies.filter((a) => {
      if (a.id === selectedAlly.id) return false;
      const p = unitPositions[a.id];
      return p && getDistanceFeet(actorPos, p) <= 5;
    });
  }, [selectedAlly, unitPositions, allies]);

  // Target AC / +2 Cover breakdown when hovering an enemy in weapon mode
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
    if (
      !inspectedEnemy &&
      (selectedMode === 'melee' || selectedMode === 'ranged') &&
      validTargetIds.length > 0
    ) {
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
      canStrike:
        validTargetIds.includes(inspectedEnemy.id) &&
        (selectedMode === 'melee' || selectedMode === 'ranged'),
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

  const heroTurnInfo = unitTurnState[heroId] || {
    remainingMovePoints: 0,
    hasActed: false,
  };
  const heroHasActed = Boolean(heroTurnInfo.hasActed);
  const heroBonusUsed = Boolean(
    bonusUsedByUnit[heroId] || heroTurnInfo.bonusUsed
  );

  const switchTab = (tabId) => {
    if (controlsLocked) return;
    cancelTouchAction?.();
    setHudTab(tabId);
    if (tabId === 'move') {
      setSelectedMode?.('move');
    } else if (tabId === 'attack') {
      setSelectedMode?.(hasActed ? 'move' : 'melee');
    } else if (tabId === 'spells') {
      if (!isPlayerSelected && (playerUnit?.hp ?? 0) > 0) {
        selectAlly?.(heroId);
      }
      const canUseSpell = (sp) => {
        if (!sp) return false;
        const prof = sp.tactical || parseSpellTacticalProfile(sp);
        const slotOk = hasAvailableSlotForSpell
          ? hasAvailableSlotForSpell(sp)
          : getSpellSlotCount(spellSlots, sp.level) > 0;
        if (!slotOk) return false;
        return prof.castingTime === 'bonus' ? !heroBonusUsed : !heroHasActed;
      };
      const preferredSpell = canUseSpell(selectedSpell)
        ? selectedSpell
        : availableSpells.find(canUseSpell) || null;
      if (preferredSpell) {
        selectSpell?.(preferredSpell.id);
      } else {
        setSelectedMode?.('move');
      }
    } else if (tabId === 'items') {
      if (!hasBonusActed && consumables.length > 0) {
        selectItem?.(selectedItem?.id || consumables[0].id);
      } else {
        setSelectedMode?.('move');
      }
    } else if (tabId === 'skills') {
      setSelectedMode?.('skill');
    }
  };

  const activeConditionTags = useMemo(
    () =>
      (playerConditions || [])
        .map((c) => CONDITION_BADGES[c])
        .filter(Boolean)
        .slice(0, 3),
    [playerConditions]
  );

  return (
    <aside className="w-72 sm:w-80 shrink-0 h-full border-l border-amber-900/40 bg-[#12100e] text-[#f2e5c9] flex flex-col justify-between select-none overflow-hidden">
      {/* ================= 1. PARTY ROSTER (TOP) ================= */}
      <div className="p-2.5 border-b border-amber-900/35 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
          <span className="text-[#d8a756] font-bold">
            Round {roundNumber} ·{' '}
            {isPartyTurn ? 'Party Turn' : `Enemy (${livingEnemies.length})`}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-[#a89880]">Party</span>
            <button
              type="button"
              data-testid="tactical-hud-mute-toggle"
              aria-label={sfxMuted ? 'Unmute combat SFX' : 'Mute combat SFX'}
              aria-pressed={sfxMuted}
              title={sfxMuted ? 'Unmute combat SFX' : 'Mute combat SFX'}
              onClick={() => {
                unlockAudioContext();
                toggleSfxMute();
              }}
              className={`w-6 h-6 [@media(pointer:coarse)]:min-w-[40px] [@media(pointer:coarse)]:min-h-[40px] rounded border inline-flex items-center justify-center transition ${
                sfxMuted
                  ? 'bg-[#1a1412] border-rose-900/60 text-rose-300/80 hover:text-rose-200'
                  : 'bg-[#191511] border-[#3d2e1e] text-[#d8a756] hover:border-[#7c5d38]'
              }`}
            >
              {sfxMuted ? (
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          {allies.map((ally) => {
            const isHero = ally.id === heroId;
            const dead = ally.hp <= 0;
            const isSelected =
              isPartyTurn &&
              ally.id === activeUnitId &&
              (!dead || (isHero && enableDeathSaves));
            const tInfo = unitTurnState[ally.id] || {
              remainingMovePoints: 0,
              hasActed: true,
            };
            const moveFt = (tInfo.remainingMovePoints ?? 0) * 5;
            const actionReady = !dead && !tInfo.hasActed;
            const bonusReady = !dead && !bonusUsedByUnit[ally.id] && !tInfo.bonusUsed;
            const canTargetAllyCard =
              isPartyTurn &&
              !controlsLocked &&
              validTargetIds.includes(ally.id) &&
              ((selectedMode === 'item' && !hasBonusActed) ||
                (selectedMode === 'spell' &&
                  canCastSelectedSpellNow &&
                  selectedSpell?.tactical?.targetTeam === 'ally') ||
                (selectedMode === 'skill' &&
                  selectedFeature?.targetMode === 'ally'));

            const hpPct = Math.max(
              0,
              Math.min(100, (ally.hp / Math.max(1, ally.maxHp)) * 100)
            );
            const accentDot = isHero ? '#3b82f6' : '#2dd4bf';

            return (
              <button
                key={ally.id}
                type="button"
                data-testid={`party-card-${ally.id}`}
                disabled={
                  !isPartyTurn ||
                  isAnimating ||
                  (dead && !canTargetAllyCard && !(isHero && enableDeathSaves))
                }
                onClick={() => {
                  if (canTargetAllyCard) {
                    if (selectedMode === 'item') {
                      consumeItem?.(ally.id);
                    } else if (selectedMode === 'spell') {
                      castSpell?.(ally.id);
                    } else if (selectedMode === 'skill') {
                      activateFeature?.(null, ally.id);
                    }
                    return;
                  }
                  selectAlly?.(ally.id);
                }}
                className={`w-full text-left rounded-lg border px-2.5 py-1.5 transition ${
                  canTargetAllyCard
                    ? 'bg-emerald-950/45 border-emerald-400/80 hover:border-emerald-300 cursor-pointer'
                    : dead
                      ? 'bg-[#1a1111]/75 border-rose-950/60 opacity-85 cursor-pointer'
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

                  {/* Action (amber pip) + Bonus (teal pip) availability on Player card, or DOWNED */}
                  {dead ? (
                    <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-rose-950/90 text-rose-300 border border-rose-600/70">
                      {canTargetAllyCard ? 'REVIVE' : 'DOWNED'}
                    </span>
                  ) : isHero ? (
                    <div
                      data-testid="player-action-economy-pips"
                      className="shrink-0 flex items-center gap-1 font-mono text-[9px]"
                    >
                      <span
                        title={actionReady ? 'Action Available' : 'Action Spent'}
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border ${
                          actionReady
                            ? 'bg-amber-950/75 text-amber-300 border-amber-600/60'
                            : 'bg-[#1a1612] text-[#756856] border-[#2e261d]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            actionReady ? 'bg-amber-400' : 'bg-[#5c5042]'
                          }`}
                        />
                        Act
                      </span>
                      <span
                        title={bonusReady ? 'Bonus Action Available' : 'Bonus Action Spent'}
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border ${
                          bonusReady
                            ? 'bg-teal-950/75 text-teal-300 border-teal-600/60'
                            : 'bg-[#1a1612] text-[#756856] border-[#2e261d]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            bonusReady ? 'bg-teal-400' : 'bg-[#5c5042]'
                          }`}
                        />
                        Bns
                      </span>
                    </div>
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

                {/* Active Condition Pills on Hero */}
                {isHero && !dead && activeConditionTags.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {activeConditionTags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[9px] px-1.5 py-0.2 rounded bg-[#241c14] border border-amber-700/40 text-amber-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* ================= 0 HP DEATH SAVING THROW PANEL ================= */}
        {isHeroUnconscious && enableDeathSaves && battleStatus === 'ongoing' && (
          <div
            data-testid="tactical-death-save-panel"
            className="rounded-lg border border-rose-600/70 bg-[#221012] p-2 space-y-1.5"
          >
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="font-bold text-rose-300 uppercase">
                Unconscious · Death Saves
              </span>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-0.5 text-emerald-300">
                  S:
                  {[0, 1, 2].map((i) => (
                    <span
                      key={`ds-s-${i}`}
                      className={`w-2 h-2 rounded-full border ${
                        i < (deathSaves?.successes || 0)
                          ? 'bg-emerald-400 border-emerald-300'
                          : 'bg-transparent border-emerald-700'
                      }`}
                    />
                  ))}
                </span>
                <span className="inline-flex items-center gap-0.5 text-rose-300">
                  F:
                  {[0, 1, 2].map((i) => (
                    <span
                      key={`ds-f-${i}`}
                      className={`w-2 h-2 rounded-full border ${
                        i < (deathSaves?.failures || 0)
                          ? 'bg-rose-500 border-rose-300'
                          : 'bg-transparent border-rose-700'
                      }`}
                    />
                  ))}
                </span>
              </div>
            </div>

            <button
              type="button"
              data-testid="tactical-roll-death-save"
              disabled={controlsLocked || deathSaveRolledThisRound}
              onClick={() => rollPlayerDeathSave?.()}
              className="w-full py-1.5 px-2 rounded bg-rose-700 hover:bg-rose-600 text-white font-mono text-[11px] font-bold uppercase tracking-wide transition disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {deathSaveRolledThisRound
                ? 'Death Save Rolled This Round'
                : '🎲 Roll Death Save (DC 10)'}
            </button>
          </div>
        )}
      </div>

      {/* ================= 2. 5-TAB ACTION & TARGET BOX (MIDDLE) ================= */}
      <div className="p-2.5 border-b border-amber-900/35 space-y-2">
        {/* Compact 5-Tab Bar: Move | Attack | Spells | Items | Skills */}
        <div
          data-testid="tactical-action-tabs"
          className="grid grid-cols-5 gap-1 bg-[#17130f] p-0.5 rounded-md border border-[#362819]"
        >
          {[
            { id: 'move', label: 'Move' },
            { id: 'attack', label: 'Attack' },
            { id: 'spells', label: 'Spells' },
            { id: 'items', label: 'Items' },
            { id: 'skills', label: 'Skills' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`tactical-tab-${tab.id}`}
                disabled={controlsLocked}
                onClick={() => switchTab(tab.id)}
                className={`py-1 px-1 [@media(pointer:coarse)]:min-h-[40px] flex items-center justify-center rounded text-[10px] font-bold transition truncate ${
                  active && isPartyTurn
                    ? 'bg-[#b88228] text-[#140e08] shadow-xs'
                    : 'text-[#cbbba0] hover:bg-[#241d16] hover:text-[#f7ebd2]'
                } disabled:opacity-40`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Touch Preview Confirmation Pill (`pendingTouchAction`) */}
        {pendingTouchAction && isPartyTurn && !controlsLocked && (
          <div
            data-testid="tactical-touch-confirm-bar"
            className="rounded-md border border-amber-400/80 bg-[#261c10] px-2.5 py-2 space-y-1.5 shadow-md shadow-amber-950/40"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-amber-200 truncate">
                {pendingTouchAction.label}
              </div>
              {pendingTouchAction.detail && (
                <div className="font-mono text-[10px] text-amber-300/90 truncate">
                  {pendingTouchAction.detail}
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                data-testid="tactical-touch-confirm"
                onClick={() => confirmTouchAction?.()}
                className="min-h-[34px] [@media(pointer:coarse)]:min-h-[40px] px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-[#140e08] font-mono text-[11px] font-bold uppercase tracking-wide transition"
              >
                Confirm
              </button>
              <button
                type="button"
                data-testid="tactical-touch-cancel"
                onClick={() => cancelTouchAction?.()}
                className="min-h-[34px] [@media(pointer:coarse)]:min-h-[40px] px-2.5 py-1 rounded border border-[#5c452c] bg-[#191410] hover:bg-[#241d16] text-[#cbbba0] font-mono text-[11px] font-semibold uppercase tracking-wide transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ---- TAB: MOVE ---- */}
        {activeTab === 'move' && (
          <div className="rounded-md bg-[#191410] border border-[#3d2e1e] px-2.5 py-2 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#f5e7cb]">
              <span className="inline-flex items-center gap-1">
                <Footprints className="w-3.5 h-3.5 text-[#e2b055]" />
                {selectedAlly?.name || 'Ally'} Movement
              </span>
              <span className="font-mono text-emerald-300">
                {remainingMovePoints * 5} ft left
              </span>
            </div>
            <div className="font-mono text-[10px] text-[#9b8a72]">
              Click an emerald-bracketed square to hop, or click any ally pawn/card to switch freely.
            </div>
          </div>
        )}

        {/* ---- TAB: ATTACK (Melee / Ranged + Paladin Divine Smite Toggle) ---- */}
        {activeTab === 'attack' && (
          <div className="space-y-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                data-testid="tactical-mode-melee"
                disabled={controlsLocked || hasActed || selectedAlly?.hp <= 0}
                onClick={() => setSelectedMode?.('melee')}
                className={`flex items-center justify-between gap-1 py-1.5 px-2 rounded border text-xs font-semibold transition ${
                  selectedMode === 'melee' && isPartyTurn
                    ? 'bg-[#3d2118] border-[#e07a47] text-[#fde8d7]'
                    : 'bg-[#1c1712] border-[#453320] text-[#cbbba0] hover:bg-[#261f18]'
                } disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                <span className="inline-flex items-center gap-1 truncate">
                  <Sword className="w-3.5 h-3.5 text-[#e07a47] shrink-0" />
                  <span className="truncate">{meleeWeapon?.name || 'Melee'}</span>
                </span>
                <span className="font-mono text-[10px] text-[#e2b055] shrink-0">
                  +{meleeWeapon?.toHit ?? 5}
                </span>
              </button>

              <button
                type="button"
                data-testid="tactical-mode-ranged"
                disabled={controlsLocked || hasActed || selectedAlly?.hp <= 0}
                onClick={() => setSelectedMode?.('ranged')}
                className={`flex items-center justify-between gap-1 py-1.5 px-2 rounded border text-xs font-semibold transition ${
                  selectedMode === 'ranged' && isPartyTurn
                    ? 'bg-[#382919] border-[#e2b055] text-[#f9eccf]'
                    : 'bg-[#1c1712] border-[#453320] text-[#cbbba0] hover:bg-[#261f18]'
                } disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                <span className="inline-flex items-center gap-1 truncate">
                  <Crosshair className="w-3.5 h-3.5 text-[#e2b055] shrink-0" />
                  <span className="truncate">{rangedWeapon?.name || 'Ranged'}</span>
                </span>
                <span className="font-mono text-[10px] text-[#e2b055] shrink-0">
                  +{rangedWeapon?.toHit ?? 5}
                </span>
              </button>
            </div>

            {/* Paladin Divine Smite Toggle */}
            {isPlayerSelected && canDivineSmite && (
              <button
                type="button"
                data-testid="tactical-divine-smite-toggle"
                disabled={controlsLocked || hasActed || !anySpellSlotRemaining}
                onClick={() => toggleDivineSmite?.()}
                className={`w-full flex items-center justify-between px-2.5 py-1 rounded border font-mono text-[10px] transition ${
                  useDivineSmite && anySpellSlotRemaining
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                    : 'bg-[#191410] border-[#3d2e1e] text-[#a89880] hover:border-amber-700/60'
                } disabled:opacity-40`}
              >
                <span>✨ Divine Smite (+2d8 Radiant on Hit)</span>
                <span>{useDivineSmite && anySpellSlotRemaining ? 'ARMED' : 'OFF'}</span>
              </button>
            )}

            <div className="rounded-md bg-[#191410] border border-[#3d2e1e] px-2.5 py-1.5 min-h-[48px] flex flex-col justify-center">
              {targetBreakdown ? (
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#f5e7cb]">
                    <span className="truncate">{targetBreakdown.title}</span>
                    {targetBreakdown.canStrike && !controlsLocked && !hasActed && (
                      <button
                        type="button"
                        disabled={controlsLocked || hasActed}
                        onClick={() => attackTarget?.(targetBreakdown.enemy.id)}
                        className="shrink-0 px-2 py-0.5 rounded bg-[#9a3412] hover:bg-[#b43d15] text-[10px] font-bold text-[#ffedd5] disabled:opacity-40"
                      >
                        Strike
                      </button>
                    )}
                  </div>
                  <div className="font-mono text-[10px] text-[#fbbf24]">
                    {targetBreakdown.detail}
                  </div>
                </div>
              ) : (
                <div className="font-mono text-[10px] text-[#8f7f68]">
                  {hasActed
                    ? 'Action spent this round — move, use a Bonus Action, or switch ally.'
                    : validTargetIds.length > 0
                      ? `${validTargetIds.length} foe${
                          validTargetIds.length === 1 ? '' : 's'
                        } in range — click board miniature or enemy card.`
                      : 'No enemies in weapon range & line of sight.'}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ---- TAB: SPELLS (Slot Pips + Spatial / AoE Spell List) ---- */}
        {activeTab === 'spells' && (
          <div className="space-y-1.5">
            {/* Spell Slot Pips */}
            <div className="flex items-center justify-between gap-1 px-1 font-mono text-[10px] text-[#cbbba0]">
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((lvl) => {
                  const rawSlot = spellSlots?.[`level${lvl}`] ?? spellSlots?.[lvl];
                  const curCount = getSpellSlotCount(spellSlots, lvl);
                  const maxCount =
                    typeof rawSlot === 'number'
                      ? Math.max(curCount, rawSlot)
                      : rawSlot?.max ?? 0;
                  if (maxCount <= 0) return null;
                  return (
                    <span key={`sl-${lvl}`} className="inline-flex items-center gap-0.5">
                      <span className="text-[#a89880]">L{lvl}</span>
                      {Array.from({ length: maxCount }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`w-2 h-2 rounded-full ${
                            idx < curCount
                              ? 'bg-violet-400'
                              : 'bg-[#2a221b] border border-[#4a3b2c]'
                          }`}
                        />
                      ))}
                    </span>
                  );
                })}
                {!anySpellSlotRemaining && availableSpells.some((s) => s.level > 0) && (
                  <span className="text-[#8a7c68]">Slots Spent</span>
                )}
              </div>
              {spellSaveDc && <span className="text-[#d8a756]">DC {spellSaveDc}</span>}
            </div>

            {availableSpells.length === 0 ? (
              <div className="rounded-md bg-[#191410] border border-[#3d2e1e] px-2.5 py-2 font-mono text-[10px] text-[#8f7f68]">
                {playerUnit?.name || 'Hero'} knows no arcane or divine spells.
              </div>
            ) : (
              <div className="max-h-36 overflow-y-auto space-y-1 pr-0.5">
                {availableSpells.map((sp) => {
                  const prof = sp.tactical || parseSpellTacticalProfile(sp);
                  const isSelected = selectedSpell?.id === sp.id;
                  const isBonus = prof.castingTime === 'bonus';
                  const slotOk = hasAvailableSlotForSpell
                    ? hasAvailableSlotForSpell(sp)
                    : getSpellSlotCount(spellSlots, sp.level) > 0;
                  const economyOk = isBonus ? !heroBonusUsed : !heroHasActed;
                  const usable =
                    !controlsLocked &&
                    (playerUnit?.hp ?? 0) > 0 &&
                    slotOk &&
                    economyOk;
                  const isInstantSelfOrParty =
                    prof.targetTeam === 'self' || prof.selfCenteredAoE;
                  const casterPos = unitPositions[heroId];

                  let quickTargetId = null;
                  if (usable && casterPos) {
                    if (isInstantSelfOrParty) {
                      quickTargetId = heroId;
                    } else if (prof.targetTeam === 'ally') {
                      const validAllies = allies
                        .filter((a) => {
                          if (sp.type !== 'heal' && a.hp <= 0) return false;
                          const aPos = unitPositions[a.id];
                          return aPos && canCastSpellAtTile(grid, casterPos, aPos, prof);
                        })
                        .sort((a, b) => a.hp / Math.max(1, a.maxHp) - b.hp / Math.max(1, b.maxHp));
                      quickTargetId = validAllies[0]?.id || null;
                    } else {
                      const validEnemiesForSpell = livingEnemies.filter((e) => {
                        const ePos = unitPositions[e.id];
                        return ePos && canCastSpellAtTile(grid, casterPos, ePos, prof);
                      });
                      quickTargetId = validEnemiesForSpell[0]?.id || null;
                    }
                  }
                  const canQuickCast = usable && Boolean(quickTargetId);

                  return (
                    <div
                      key={sp.id}
                      className={`flex items-center justify-between gap-1.5 rounded border px-2 py-1 text-left transition ${
                        isSelected && usable
                          ? 'bg-[#281c2d] border-violet-400/80 text-[#f5ebff]'
                          : 'bg-[#191410] border-[#3d2e1e] text-[#d6c7b0] hover:border-violet-700/60'
                      } ${!usable ? 'opacity-50' : ''}`}
                    >
                      <button
                        type="button"
                        data-testid={`select-spell-${sp.id}`}
                        disabled={!usable}
                        onClick={() => {
                          if (!usable) return;
                          selectAlly?.(heroId);
                          selectSpell?.(sp.id);
                        }}
                        className="min-w-0 flex-1 text-left cursor-pointer disabled:cursor-not-allowed"
                      >
                        <div className="flex items-center gap-1 text-[11px] font-semibold">
                          <span className="truncate">{sp.name}</span>
                          <span className="shrink-0 font-mono text-[9px] px-1 rounded bg-[#120e16] text-violet-300">
                            {sp.level === 0 ? 'Cantrip' : `Lv${sp.level}`}
                          </span>
                          <span
                            className={`shrink-0 font-mono text-[9px] px-1 rounded ${
                              isBonus
                                ? 'bg-teal-950/80 text-teal-300'
                                : 'bg-amber-950/80 text-amber-300'
                            }`}
                          >
                            {isBonus ? 'Bns' : 'Act'}
                          </span>
                        </div>
                        <div className="font-mono text-[9px] text-[#9b8a72] truncate">
                          {prof.isAoE ? `AoE · ${sp.range}` : sp.range}
                          {sp.damageDice ? ` · ${sp.damageDice}` : ''}
                          {sp.healDice ? ` · +${sp.healDice}` : ''}
                        </div>
                      </button>

                      <button
                        type="button"
                        data-testid={`cast-spell-${sp.id}`}
                        disabled={!canQuickCast}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!canQuickCast || !quickTargetId) return;
                          selectAlly?.(heroId);
                          castSpell?.(quickTargetId, sp);
                        }}
                        className="shrink-0 px-2 py-0.5 rounded bg-violet-700 hover:bg-violet-600 text-[10px] font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Cast
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {selectedSpell && availableSpells.length > 0 && (
              <div className="font-mono text-[10px] text-violet-300/90 px-0.5 truncate">
                {!canCastSelectedSpellNow
                  ? 'Select Hero with available Action/Bonus & slot to cast.'
                  : selectedSpell.tactical?.isAoE && !selectedSpell.tactical?.selfCenteredAoE
                    ? `Hover grid to preview ${selectedSpell.name} AoE — click tile to cast!`
                    : selectedSpell.tactical?.targetTeam === 'ally'
                      ? `Click an ally card/pawn (${selectedSpell.range}) to cast ${selectedSpell.name}.`
                      : selectedSpell.tactical?.targetTeam === 'self'
                        ? `Click Cast to invoke ${selectedSpell.name}.`
                        : `Click a foe in ${selectedSpell.range} (${validTargetIds.length} in LOS) to cast.`}
              </div>
            )}
          </div>
        )}

        {/* ---- TAB: ITEMS (Bonus Action Potions & Adjacent Ally Administer) ---- */}
        {activeTab === 'items' && (
          <div className="space-y-1.5">
            {consumables.length === 0 ? (
              <div className="rounded-md bg-[#191410] border border-[#3d2e1e] px-2.5 py-2 font-mono text-[10px] text-[#8f7f68]">
                No healing potions or consumables remaining in pack.
              </div>
            ) : (
              <div className="max-h-36 overflow-y-auto space-y-1.5 pr-0.5">
                {consumables.map((item) => {
                  const canDrink =
                    !controlsLocked && !hasBonusActed && (selectedAlly?.hp ?? 0) > 0;
                  return (
                    <div
                      key={item.id}
                      onClick={() => selectItem?.(item.id)}
                      className={`rounded border px-2 py-1.5 space-y-1 transition ${
                        selectedItem?.id === item.id
                          ? 'bg-[#162620] border-emerald-500/70'
                          : 'bg-[#191410] border-[#3d2e1e]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[11px]">
                        <span className="font-semibold text-[#f5e7cb] truncate">
                          🧪 {item.name}
                        </span>
                        <div className="shrink-0 flex items-center gap-1 font-mono text-[9px]">
                          <span className="px-1 rounded bg-teal-950/80 text-teal-300">
                            Bns
                          </span>
                          <span className="px-1 rounded bg-[#261f18] text-amber-300">
                            ×{item.quantity}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[10px] text-emerald-300">
                          +{item.healDice} HP
                        </span>
                        <div className="flex items-center gap-1 flex-wrap justify-end">
                          <button
                            type="button"
                            data-testid={`drink-item-${item.id}`}
                            disabled={!canDrink}
                            onClick={(e) => {
                              e.stopPropagation();
                              consumeItem?.(selectedAlly.id, item);
                            }}
                            className="px-2 py-0.5 rounded bg-emerald-700 hover:bg-emerald-600 text-[10px] font-bold text-white disabled:opacity-40"
                          >
                            Drink
                          </button>
                          {adjacentAllies.map((adj) => (
                            <button
                              key={`give-${item.id}-${adj.id}`}
                              type="button"
                              data-testid={`give-item-${item.id}-${adj.id}`}
                              disabled={!canDrink}
                              onClick={(e) => {
                                e.stopPropagation();
                                consumeItem?.(adj.id, item);
                              }}
                              className="px-1.5 py-0.5 rounded bg-teal-800 hover:bg-teal-700 text-[10px] font-bold text-teal-100 disabled:opacity-40"
                            >
                              → {adj.name.split(' ')[0]}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ---- TAB: SKILLS (Dodge + Active Class & Racial Features with 4-Round Cooldowns) ---- */}
        {activeTab === 'skills' && (
          <div className="max-h-40 overflow-y-auto space-y-1 pr-0.5">
            {/* Standard 5e Dodge Action */}
            <div className="flex items-center justify-between gap-1.5 rounded border border-[#3d2e1e] bg-[#191410] px-2 py-1.5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 text-[11px] font-semibold text-[#f5e7cb]">
                  <span>💨 Dodge</span>
                  <span className="font-mono text-[9px] px-1 rounded bg-amber-950/80 text-amber-300">
                    Act
                  </span>
                </div>
                <div className="font-mono text-[9px] text-[#9b8a72] truncate">
                  Foes have Disadvantage to hit you until next round
                </div>
              </div>
              <button
                type="button"
                data-testid="tactical-skill-dodge"
                disabled={controlsLocked || hasActed || (selectedAlly?.hp ?? 0) <= 0}
                onClick={() => activateFeature?.(dodgeSkill)}
                className="shrink-0 px-2 py-0.5 rounded bg-[#85581a] hover:bg-[#9e691f] text-[10px] font-bold text-[#fff3db] disabled:opacity-40"
              >
                Dodge
              </button>
            </div>

            {/* Active Class & Racial Features */}
            {classFeatures
              .filter((f) => f.actionType !== 'onHit')
              .map((feat) => {
                const fKey = feat.featKey || feat.id;
                const lastUsed = featureCooldowns?.[fKey];
                const cdLeft =
                  lastUsed !== undefined
                    ? Math.max(0, FEATURE_COOLDOWN_ROUNDS - (roundNumber - lastUsed))
                    : 0;
                const aType = feat.actionType || 'action';
                const costOk =
                  aType === 'free'
                    ? true
                    : aType === 'bonus'
                      ? !heroBonusUsed
                      : !heroHasActed;
                const canUse =
                  !controlsLocked &&
                  (playerUnit?.hp ?? 0) > 0 &&
                  cdLeft === 0 &&
                  costOk;

                return (
                  <div
                    key={feat.id}
                    className={`flex items-center justify-between gap-1.5 rounded border px-2 py-1.5 ${
                      selectedFeature?.id === feat.id
                        ? 'bg-[#2a2015] border-amber-400/80'
                        : 'bg-[#191410] border-[#3d2e1e]'
                    } ${!canUse ? 'opacity-55' : ''}`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-[#f5e7cb]">
                        <span className="truncate">{feat.name}</span>
                        <span
                          className={`shrink-0 font-mono text-[9px] px-1 rounded ${
                            aType === 'bonus'
                              ? 'bg-teal-950/80 text-teal-300'
                              : aType === 'free'
                                ? 'bg-violet-950/80 text-violet-300'
                                : 'bg-amber-950/80 text-amber-300'
                          }`}
                        >
                          {aType === 'bonus' ? 'Bns' : aType === 'free' ? 'Free' : 'Act'}
                        </span>
                      </div>
                      <div className="font-mono text-[9px] text-[#9b8a72] truncate">
                        {feat.description}
                      </div>
                    </div>

                    {cdLeft > 0 ? (
                      <span className="shrink-0 font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#241c15] text-[#9b8a72]">
                        CD {cdLeft}r
                      </span>
                    ) : (
                      <button
                        type="button"
                        data-testid={`tactical-skill-${feat.id}`}
                        disabled={!canUse}
                        onClick={() => {
                          if (!canUse) return;
                          selectAlly?.(heroId);
                          if (feat.targetMode === 'enemy') {
                            const res = activateFeature?.(feat);
                            if (!res) selectFeature?.(feat.id);
                          } else {
                            activateFeature?.(feat);
                          }
                        }}
                        className="shrink-0 px-2 py-0.5 rounded bg-amber-700 hover:bg-amber-600 text-[10px] font-bold text-white disabled:opacity-40"
                      >
                        Use
                      </button>
                    )}
                  </div>
                );
              })}
          </div>
        )}
      </div>

      {/* ================= 3. ENEMY HEALTH BARS (LOWER-RIGHT) ================= */}
      <div className="flex-1 min-h-0 p-2.5 flex flex-col gap-1.5 overflow-hidden">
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

            const canWeaponStrike =
              !dead &&
              isPartyTurn &&
              !controlsLocked &&
              !hasActed &&
              (selectedMode === 'melee' || selectedMode === 'ranged') &&
              validTargetIds.includes(enemy.id);

            const canSpellCastCard =
              !dead &&
              isPartyTurn &&
              !controlsLocked &&
              canCastSelectedSpellNow &&
              selectedMode === 'spell' &&
              validTargetIds.includes(enemy.id);

            const canSkillStrikeCard =
              !dead &&
              isPartyTurn &&
              !controlsLocked &&
              selectedMode === 'skill' &&
              validTargetIds.includes(enemy.id);

            const canEngageCard =
              canWeaponStrike || canSpellCastCard || canSkillStrikeCard;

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
                  if (canSpellCastCard && canCastSelectedSpellNow) {
                    castSpell?.(enemy.id);
                  } else if (canSkillStrikeCard) {
                    activateFeature?.(null, enemy.id);
                  } else if (canWeaponStrike && !hasActed) {
                    attackTarget?.(enemy.id);
                  } else if (pos) {
                    setHoveredTile?.({ x: pos.x, z: pos.z });
                  }
                }}
                className={`w-full text-left rounded-lg border px-2.5 py-1.5 transition ${
                  dead
                    ? 'bg-[#171310]/45 border-[#2b221a] opacity-40 cursor-default'
                    : isEnemyActing
                      ? 'bg-[#2a1914] border-[#f59e0b] shadow-md shadow-amber-950/40'
                      : canSpellCastCard
                        ? 'bg-[#25182d] border-violet-400/80 hover:border-violet-300 cursor-pointer'
                        : canEngageCard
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
                          : canSpellCastCard
                            ? 'bg-violet-950/85 text-violet-200 border border-violet-500/60'
                            : canEngageCard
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
                        : canSpellCastCard
                          ? 'Cast'
                          : canEngageCard
                            ? 'Strike'
                            : inHalfCoverTerrain
                              ? '+2 Cov'
                              : 'Ready'}
                  </span>
                </div>

                {/* Enemy Health Bar */}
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
      <div className="p-2.5 border-t border-amber-900/40 bg-[#16120e]">
        <button
          type="button"
          disabled={controlsLocked}
          onClick={() => {
            cancelTouchAction?.();
            endPartyTurn?.();
          }}
          className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 py-2 px-3 rounded-md border border-[#e2b055] bg-[#b88228] hover:bg-[#ca9132] text-[#140e08] text-xs font-bold uppercase tracking-wider shadow-md transition disabled:opacity-45 disabled:cursor-not-allowed"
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
