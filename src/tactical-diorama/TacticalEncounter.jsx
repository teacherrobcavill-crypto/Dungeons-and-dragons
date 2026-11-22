import { useEffect, useMemo, useRef } from 'react';
import {
  MOCK_ENCOUNTER,
  createEncounterForBiome,
} from './engine/mockEncounter.js';
import { BIOME_REGISTRY, BIOME_IDS } from './engine/biomeRegistry.js';
import { generateEncounterMap } from './engine/mapGenerator.js';
import { useTacticalBattle } from './engine/tacticalController.js';
import { useTacticalCombatSfx } from './audio/useTacticalCombatSfx.js';
import { DioramaCanvas } from './scene/DioramaCanvas.jsx';
import { TacticalHud, BattleOutcomeModal } from './ui/TacticalHud.jsx';

/**
 * Side-by-side split-layout 3D Tactical Tabletop Diorama Encounter:
 * - Supports `'forest' | 'cavern' | 'crypt' | 'volcano'` (plus story environment aliases)
 * - Supports full D&D 5e Action Economy (`Move | Attack | Spells | Items | Skills` + Death Saves)
 * - Left / Main Area (`flex-1 relative min-w-0`): Unobstructed 3D WebGL diorama canvas
 * - Right-Hand Tactical Panel (`w-72 sm:w-80 shrink-0`): Party Roster, 5-Tab Actions & Enemy Health Bars
 */
export function TacticalEncounter({
  encounter = MOCK_ENCOUNTER,
  environment,
  onResolveAttack,
  onResolveSpell,
  onResolveConsumable,
  onResolveFeature,
  onResolveDeathSave,
  onRoundStart,
  onBattleComplete,
  viewportOverlay,
  allowReplay = true,
  autoCompleteOnDefeat = false,
}) {
  const effectiveEncounter = useMemo(
    () =>
      environment && environment !== encounter?.environment
        ? { ...encounter, environment }
        : encounter,
    [encounter, environment]
  );

  const battle = useTacticalBattle(effectiveEncounter, {
    onResolveAttack,
    onResolveSpell,
    onResolveConsumable,
    onResolveFeature,
    onResolveDeathSave,
    onRoundStart,
    onBattleComplete,
  });

  useTacticalCombatSfx(battle);

  const defeatDispatchedRef = useRef(false);
  useEffect(() => {
    if (battle.battleStatus !== 'defeat') {
      defeatDispatchedRef.current = false;
      return undefined;
    }
    if (!autoCompleteOnDefeat || defeatDispatchedRef.current) return undefined;
    defeatDispatchedRef.current = true;
    const timer = setTimeout(() => {
      battle.completeBattle?.();
    }, 650);
    return () => clearTimeout(timer);
  }, [battle.battleStatus, autoCompleteOnDefeat, battle]);

  return (
    <div
      data-testid="tactical-diorama-encounter"
      className="flex h-full w-full bg-[#06070a] overflow-hidden"
    >
      <div className="flex-1 relative min-w-0 h-full">
        <DioramaCanvas battle={battle} overlay={viewportOverlay} />
      </div>

      <TacticalHud battle={battle} />

      <BattleOutcomeModal
        battle={battle}
        onBattleComplete={onBattleComplete}
        allowReplay={allowReplay}
        hideOnDefeat={autoCompleteOnDefeat}
      />
    </div>
  );
}

export {
  MOCK_ENCOUNTER,
  BIOME_REGISTRY,
  BIOME_IDS,
  createEncounterForBiome,
  generateEncounterMap,
  useTacticalBattle,
};
export default TacticalEncounter;
