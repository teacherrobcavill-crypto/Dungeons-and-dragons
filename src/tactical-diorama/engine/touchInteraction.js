import {
  getCell,
  getDistanceFeet,
  getLineOfSightAndCover,
  findPath,
  coordKey,
} from './gridEngine.js';
import { getAffectedSpellTiles, parseSpellTacticalProfile } from './spellTemplates.js';

/**
 * Touch & Pointer Ergonomics State Machine for iPad / Tablet / Mobile play:
 * - Suppresses tile/unit selection when pointer-down-to-up drag delta >= 6px or multi-touch pinch is active.
 * - Preserves instant single-click execution on desktop mouse (`pointerType === 'mouse'`).
 * - Implements 2-step Tap-to-Preview -> Tap-to-Confirm on touch (`pointerType === 'touch'`).
 */

export const TAP_DRAG_THRESHOLD_PX = 6;

export function isTouchPointerEvent(event) {
  if (!event) return false;
  const pType =
    event.pointerType ||
    event.nativeEvent?.pointerType ||
    event.sourceEvent?.pointerType ||
    '';
  if (pType === 'touch' || pType === 'pen') return pType === 'touch';
  if (typeof event.touches === 'object' && event.touches !== null) return true;
  if (typeof event.nativeEvent?.touches === 'object' && event.nativeEvent?.touches !== null) {
    return true;
  }
  return false;
}

export function extractPointerCoords(event) {
  if (!event) return null;
  const src =
    typeof event.clientX === 'number'
      ? event
      : typeof event.nativeEvent?.clientX === 'number'
        ? event.nativeEvent
        : event.changedTouches?.[0] ||
          event.nativeEvent?.changedTouches?.[0] ||
          event.touches?.[0] ||
          null;
  if (!src || typeof src.clientX !== 'number' || typeof src.clientY !== 'number') {
    return null;
  }
  return { x: src.clientX, y: src.clientY };
}

/**
 * Tracks pointer-down -> pointer-up screen delta and multi-touch pinch state
 * so orbiting or pinch-zooming NEVER triggers an accidental move or attack on finger lift.
 */
export function createPointerGestureTracker(thresholdPx = TAP_DRAG_THRESHOLD_PX) {
  const activePointers = new Set();
  let startCoords = null;
  let lastPointerType = 'mouse';
  let maxDragPx = 0;
  let multiTouch = false;
  let lastSnapshot = {
    pointerType: 'mouse',
    dragDeltaPx: 0,
    multiTouch: false,
    suppressed: false,
  };

  const onPointerDown = (event) => {
    const pid = event?.pointerId ?? event?.nativeEvent?.pointerId ?? 'default';
    activePointers.add(pid);
    const touchCount =
      event?.touches?.length ?? event?.nativeEvent?.touches?.length ?? activePointers.size;

    lastPointerType = isTouchPointerEvent(event) ? 'touch' : 'mouse';
    const coords = extractPointerCoords(event);

    if (touchCount > 1 || activePointers.size > 1) {
      multiTouch = true;
    } else {
      multiTouch = false;
      maxDragPx = 0;
      startCoords = coords;
    }

    lastSnapshot = {
      pointerType: lastPointerType,
      dragDeltaPx: maxDragPx,
      multiTouch,
      suppressed: multiTouch || maxDragPx >= thresholdPx,
    };
  };

  const onPointerMove = (event) => {
    if (!startCoords) return;
    const coords = extractPointerCoords(event);
    if (!coords) return;
    const dist = Math.hypot(coords.x - startCoords.x, coords.y - startCoords.y);
    if (dist > maxDragPx) {
      maxDragPx = dist;
    }
    if ((event?.touches?.length ?? 0) > 1 || activePointers.size > 1) {
      multiTouch = true;
    }
  };

  const onPointerUp = (event) => {
    const pid = event?.pointerId ?? event?.nativeEvent?.pointerId ?? 'default';
    const pType = isTouchPointerEvent(event) ? 'touch' : lastPointerType;
    const coords = extractPointerCoords(event);
    let delta = maxDragPx;
    if (startCoords && coords) {
      delta = Math.max(delta, Math.hypot(coords.x - startCoords.x, coords.y - startCoords.y));
    }

    const wasMulti = multiTouch || activePointers.size > 1;
    activePointers.delete(pid);

    lastSnapshot = {
      pointerType: pType,
      dragDeltaPx: delta,
      multiTouch: wasMulti,
      suppressed: wasMulti || delta >= thresholdPx,
    };

    if (activePointers.size === 0) {
      startCoords = null;
      maxDragPx = 0;
      multiTouch = false;
    }
    return lastSnapshot;
  };

  const onPointerCancel = () => {
    activePointers.clear();
    startCoords = null;
    maxDragPx = 0;
    multiTouch = false;
  };

  const inspectClick = (event) => {
    // Direct synthetic clicks (e.g. desktop or unit tests without pointerdown) default to 0px mouse click
    const explicitTouch = isTouchPointerEvent(event);
    const pType = explicitTouch ? 'touch' : lastSnapshot.pointerType || 'mouse';

    let delta = lastSnapshot.dragDeltaPx || 0;
    if (typeof event?.dragDeltaPx === 'number') {
      delta = event.dragDeltaPx;
    }

    const wasMulti = Boolean(event?.multiTouch || lastSnapshot.multiTouch);
    const suppressed = wasMulti || delta >= thresholdPx;

    // Reset snapshot after consuming click so subsequent synthetic clicks start clean
    const result = {
      pointerType: event?.pointerType || pType,
      dragDeltaPx: delta,
      multiTouch: wasMulti,
      suppressed,
    };
    lastSnapshot = {
      pointerType: 'mouse',
      dragDeltaPx: 0,
      multiTouch: false,
      suppressed: false,
    };
    return result;
  };

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    inspectClick,
  };
}

/**
 * Checks whether two touch action candidates refer to the exact same tile/unit action.
 */
export function isSamePendingTouchAction(a, b) {
  if (!a || !b) return false;
  if (a.kind !== b.kind) return false;
  if ((a.mode || null) !== (b.mode || null)) return false;
  if ((a.spellId || null) !== (b.spellId || null)) return false;
  if ((a.itemId || null) !== (b.itemId || null)) return false;
  if ((a.featureId || null) !== (b.featureId || null)) return false;

  if (a.targetUnitId || b.targetUnitId) {
    return a.targetUnitId === b.targetUnitId;
  }
  if (a.tile && b.tile) {
    return a.tile.x === b.tile.x && a.tile.z === b.tile.z;
  }
  return false;
}

function shortUnitLabel(unit) {
  if (!unit) return 'Target';
  const raw = String(unit.name || 'Target').trim();
  if (!unit.isEnemy || unit.isBoss || unit.isBossMedallion) return raw;
  const m = /#?(\d+)$/.exec(raw);
  const num = m ? ` #${m[1]}` : '';
  const lower = raw.toLowerCase();
  if (lower.includes('kobold')) return `Kobold${num}`;
  if (lower.includes('cultist')) return `Cultist${num}`;
  if (lower.includes('skeleton')) return `Skeleton${num}`;
  if (lower.includes('goblin')) return `Goblin${num}`;
  return raw;
}

/**
 * Enriches a raw `{ kind, tile, targetUnitId, mode, ... }` touch preview with tactical readout
 * (`Goblin #2 · AC 15 · +2 Cov`, movement cost, or AoE target count) for `TacticalHud`.
 */
export function describePendingTouchAction(pending, battleState) {
  if (!pending || !battleState) return null;
  const {
    grid,
    units = [],
    unitPositions = {},
    activeUnitId,
    selectedSpell,
    selectedItem,
    selectedFeature,
  } = battleState;

  const actor = units.find((u) => u.id === activeUnitId);
  const actorPos = actor ? unitPositions[actor.id] : null;
  const targetUnit = pending.targetUnitId
    ? units.find((u) => u.id === pending.targetUnitId)
    : null;
  const tile = pending.tile || (targetUnit ? unitPositions[targetUnit.id] : null);
  if (!tile) return null;

  if (pending.kind === 'move' && actorPos) {
    const occupied = new Set();
    for (const u of units) {
      if (u.hp > 0 && u.id !== activeUnitId && unitPositions[u.id]) {
        occupied.add(coordKey(unitPositions[u.id].x, unitPositions[u.id].z));
      }
    }
    const path = findPath(grid, actorPos, tile, occupied);
    const cost = path.reduce((acc, step) => {
      const c = getCell(grid, step.x, step.z);
      return acc + (c?.movementCost ?? 1);
    }, 0);
    const destCell = getCell(grid, tile.x, tile.z);
    const hasCover = destCell?.cover === 'half';
    return {
      ...pending,
      tile,
      path,
      moveCost: cost,
      label: `Move (${tile.x}, ${tile.z})`,
      detail: `${cost * 5} ft${hasCover ? ' · +2 Cov' : ''}`,
    };
  }

  if (pending.kind === 'attack' && targetUnit && actorPos) {
    const tPos = unitPositions[targetUnit.id] || tile;
    const dist = getDistanceFeet(actorPos, tPos);
    const { cover } = getLineOfSightAndCover(grid, actorPos, tPos);
    const baseAc = targetUnit.ac ?? 13;
    const effAc = baseAc + (cover === 'half' ? 2 : 0);
    const uName = shortUnitLabel(targetUnit);
    return {
      ...pending,
      tile: tPos,
      label: `Strike ${uName}`,
      detail: `${uName} · AC ${effAc}${cover === 'half' ? ' · +2 Cov' : ''} · ${dist} ft`,
    };
  }

  if (pending.kind === 'spell') {
    const spell = selectedSpell;
    const spellName = spell?.name || 'Spell';
    if (spell && actorPos) {
      const prof = spell.tactical || parseSpellTacticalProfile(spell);
      if (prof.isAoE) {
        const aoeTiles = getAffectedSpellTiles(grid, actorPos, tile, prof);
        const aoeKeys = new Set(aoeTiles.map((t) => coordKey(t.x, t.z)));
        const affected = units.filter((u) => {
          const p = unitPositions[u.id];
          if (!p || !aoeKeys.has(coordKey(p.x, p.z))) return false;
          return prof.targetTeam === 'ally' ? !u.isEnemy : u.isEnemy && u.hp > 0;
        });
        return {
          ...pending,
          tile,
          label: `Cast ${spellName}`,
          detail: `${aoeTiles.length} sq AoE · ${affected.length} target${
            affected.length === 1 ? '' : 's'
          }`,
        };
      }
      if (targetUnit) {
        const tPos = unitPositions[targetUnit.id] || tile;
        const uName = shortUnitLabel(targetUnit);
        if (targetUnit.isEnemy) {
          const { cover } = getLineOfSightAndCover(grid, actorPos, tPos);
          const effAc = (targetUnit.ac ?? 13) + (cover === 'half' ? 2 : 0);
          return {
            ...pending,
            tile: tPos,
            label: `Cast ${spellName}`,
            detail: `${uName} · AC ${effAc}${cover === 'half' ? ' · +2 Cov' : ''}`,
          };
        }
        return {
          ...pending,
          tile: tPos,
          label: `Cast ${spellName}`,
          detail: `${uName} · HP ${targetUnit.hp}/${targetUnit.maxHp}`,
        };
      }
    }
    return {
      ...pending,
      tile,
      label: `Cast ${spellName}`,
      detail: `Target (${tile.x}, ${tile.z})`,
    };
  }

  if (pending.kind === 'item' && targetUnit) {
    const uName = shortUnitLabel(targetUnit);
    return {
      ...pending,
      tile,
      label: selectedItem?.name || 'Use Item',
      detail: `${uName} · HP ${targetUnit.hp}/${targetUnit.maxHp}`,
    };
  }

  if (pending.kind === 'skill') {
    const uName = targetUnit ? shortUnitLabel(targetUnit) : 'Self';
    return {
      ...pending,
      tile,
      label: selectedFeature?.name || 'Use Skill',
      detail: uName,
    };
  }

  return {
    ...pending,
    tile,
    label: 'Confirm Action',
    detail: `Tile (${tile.x}, ${tile.z})`,
  };
}

/**
 * Pure pointer-resolution step shared by `TacticalGrid`, `TokenPiece`, and unit tests:
 * - Suppresses any tap whose drag delta >= 6px (or multi-touch pinch).
 * - Executes immediately for desktop `'mouse'`.
 * - Stages preview on 1st `'touch'` tap and executes on 2nd `'touch'` tap on the same target.
 */
export function resolveBoardPointerInteraction({
  pointerType = 'mouse',
  dragDeltaPx = 0,
  multiTouch = false,
  thresholdPx = TAP_DRAG_THRESHOLD_PX,
  currentPending = null,
  candidate = null,
  executeAction,
  setPendingAction,
  setHoveredTile,
}) {
  if (multiTouch || (typeof dragDeltaPx === 'number' && dragDeltaPx >= thresholdPx)) {
    return { outcome: 'suppressed_drag', pending: currentPending };
  }

  const isTouch = pointerType === 'touch';

  if (!candidate) {
    if (isTouch && currentPending) {
      setPendingAction?.(null);
      setHoveredTile?.(null);
      return { outcome: 'cleared', pending: null };
    }
    return { outcome: 'ignored', pending: currentPending };
  }

  // Selecting an unselected friendly unit switches active ally immediately on both mouse & touch
  if (candidate.kind === 'select_ally') {
    if (currentPending) setPendingAction?.(null);
    executeAction?.(candidate);
    return { outcome: 'selected_ally', pending: null };
  }

  if (!isTouch) {
    if (currentPending) setPendingAction?.(null);
    executeAction?.(candidate);
    return { outcome: 'executed', pending: null };
  }

  if (isSamePendingTouchAction(currentPending, candidate)) {
    setPendingAction?.(null);
    executeAction?.(candidate);
    return { outcome: 'confirmed', pending: null };
  }

  if (candidate.tile) {
    setHoveredTile?.(candidate.tile);
  }
  setPendingAction?.(candidate);
  return { outcome: 'previewed', pending: candidate };
}
