import { useEffect, useRef } from 'react';
import { getCell } from '../engine/gridEngine.js';
import {
  playDiceRoll,
  playStep,
  playMeleeHit,
  playMiss,
  playRangedShot,
  playSpellSfx,
  playHealSfx,
  playTurnCue,
  playDownedCue,
} from './combatAudio.js';

/**
 * Connects live `useTacticalBattle` events (`lastMoveEvent`, `lastAttack`,
 * `lastBoardEffect`, `turnPhase`, and `0 HP` unit transitions) to the
 * procedural Web Audio synthesizer in `combatAudio.js`.
 */
export function useTacticalCombatSfx(battle) {
  const seenMoveIdRef = useRef(null);
  const seenAttackIdRef = useRef(null);
  const seenBoardIdRef = useRef(null);
  const prevPhaseRef = useRef(battle?.turnPhase || 'party');
  const prevEncounterIdRef = useRef(battle?.encounterId || null);
  const prevHpByUnitRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  // Reset tracking maps when a new encounter starts
  useEffect(() => {
    if (!battle) return;
    if (prevEncounterIdRef.current !== battle.encounterId) {
      prevEncounterIdRef.current = battle.encounterId;
      prevPhaseRef.current = battle.turnPhase || 'party';
      const hpMap = new Map();
      (battle.units || []).forEach((u) => hpMap.set(u.id, u.hp));
      prevHpByUnitRef.current = hpMap;
    }
  }, [battle]);

  // 1. Miniature Footsteps timed to each grid hop
  useEffect(() => {
    const move = battle?.lastMoveEvent;
    if (!move || move.id === seenMoveIdRef.current) return;
    seenMoveIdRef.current = move.id;

    const hops = Array.isArray(move.waypoints) ? move.waypoints.slice(1) : [];
    if (hops.length === 0) return;

    const triggerHopStep = (pt) => {
      const cell = battle?.grid ? getCell(battle.grid, pt.x, pt.z) : null;
      return playStep({
        terrain: cell?.terrain || 'normal',
        difficult: (cell?.movementCost ?? 1) > 1,
        wet: cell?.terrain === 'water',
      });
    };

    const firstPlayed = triggerHopStep(hops[0]);
    if (!firstPlayed || hops.length <= 1) return;

    const stepMs = Math.max(80, move.stepDurationMs || 180);
    for (let i = 1; i < hops.length; i += 1) {
      const pt = hops[i];
      const tid = setTimeout(() => {
        timersRef.current = timersRef.current.filter((t) => t !== tid);
        triggerHopStep(pt);
      }, i * stepMs);
      timersRef.current.push(tid);
    }
  }, [battle?.lastMoveEvent, battle?.grid]);

  // 2. Dice Roll + Melee Clash / Ranged Twang / Miss
  useEffect(() => {
    const atk = battle?.lastAttack;
    if (!atk || atk.id === seenAttackIdRef.current) return;
    seenAttackIdRef.current = atk.id;

    playDiceRoll();

    const isRanged =
      atk.weapon?.type === 'ranged' ||
      (typeof atk.weapon?.range === 'number' && atk.weapon.range > 10);
    const hit = Boolean(atk.result?.hit);
    const isCrit = Boolean(atk.result?.isCrit);

    if (isRanged) {
      const shotScheduled = playRangedShot();
      if (shotScheduled) {
        const tid = setTimeout(() => {
          timersRef.current = timersRef.current.filter((t) => t !== tid);
          if (hit) {
            playMeleeHit({ isCrit });
          } else {
            playMiss();
          }
        }, 160);
        timersRef.current.push(tid);
      }
    } else if (hit) {
      playMeleeHit({ isCrit });
    } else {
      playMiss();
    }
  }, [battle?.lastAttack]);

  // 3. Spells, Heals, Potions, Dodge & Death Saves
  useEffect(() => {
    const fx = battle?.lastBoardEffect;
    if (!fx || fx.id === seenBoardIdRef.current) return;
    seenBoardIdRef.current = fx.id;

    const spellLower = String(fx.spellName || '').toLowerCase();
    if (spellLower === 'death save') {
      playDiceRoll();
      if (fx.kind === 'heal') playHealSfx();
      return;
    }

    if (fx.kind === 'heal') {
      playHealSfx();
      return;
    }

    if (fx.kind === 'buff') {
      if (spellLower.includes('dodge')) {
        playMiss();
      } else {
        playHealSfx();
      }
      return;
    }

    playDiceRoll();
    playSpellSfx(fx.damageType || 'force');
  }, [battle?.lastBoardEffect]);

  // 4. Party / Enemy Turn Transition Cues
  useEffect(() => {
    const phase = battle?.turnPhase;
    if (!phase) return;
    if (prevPhaseRef.current !== phase) {
      prevPhaseRef.current = phase;
      playTurnCue(phase === 'enemy' ? 'enemy' : 'party');
    }
  }, [battle?.turnPhase]);

  // 5. Unit Downed (0 HP) Cue
  useEffect(() => {
    const units = battle?.units;
    if (!Array.isArray(units)) return;
    if (!prevHpByUnitRef.current) {
      const initMap = new Map();
      units.forEach((u) => initMap.set(u.id, u.hp));
      prevHpByUnitRef.current = initMap;
      return;
    }

    let anyNewlyDowned = false;
    const prevMap = prevHpByUnitRef.current;
    units.forEach((u) => {
      const prevHp = prevMap.get(u.id);
      if (typeof prevHp === 'number' && prevHp > 0 && u.hp <= 0) {
        anyNewlyDowned = true;
      }
      prevMap.set(u.id, u.hp);
    });

    if (anyNewlyDowned) {
      playDownedCue();
    }
  }, [battle?.units]);
}

export default useTacticalCombatSfx;
