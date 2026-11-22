/**
 * Shared fixtures used by the Phase 6C scene-preset tests and the dev `?scenes=1` inspector:
 * enumerate every combat story node and build its tactical encounter + initial battle state
 * through the exact same pipeline the live game uses
 * (`createCombatEncounter` -> `buildTacticalEncounterFromGameState` -> `createInitialBattleState`).
 */

import { adventures } from '../../data/adventures.js';
import { getMonsterById } from '../../data/monsters.js';
import { createCombatEncounter } from '../../services/dndEngine.js';
import { buildTacticalEncounterFromGameState } from './mainAppAdapter.js';
import { createInitialBattleState } from './tacticalController.js';

/** Test/inspector hero + 3 companions so the full 4-slot party lane is exercised. */
export const FIXTURE_CHARACTER = {
  name: 'Elara Starweaver',
  race: 'elf',
  class: 'wizard',
  level: 3,
  hp: 24,
  maxHp: 24,
  stats: {
    strength: 8,
    dexterity: 14,
    constitution: 14,
    intelligence: 16,
    wisdom: 12,
    charisma: 10,
  },
  spells: ['fire-bolt', 'magic-missile'],
  spellSlots: {
    level1: { current: 4, max: 4 },
    level2: { current: 2, max: 2 },
    level3: { current: 0, max: 0 },
  },
};

export const FIXTURE_COMPANIONS = [
  { id: 'companion_1', name: 'Brogan', class: 'fighter', race: 'dwarf', hp: 30, maxHp: 30 },
  { id: 'companion_2', name: 'Lyra', class: 'cleric', race: 'human', hp: 24, maxHp: 24 },
  { id: 'companion_3', name: 'Finn', class: 'rogue', race: 'halfling', hp: 20, maxHp: 20 },
];

const isCombatNode = (node) =>
  Boolean(node?.encounter?.monsters?.length) || node?.type === 'combat' || node?.type === 'boss';

/** Every authored story node that triggers a fight (any `encounter`, combat or boss node). */
export function collectCombatNodes() {
  const out = [];
  for (const adventure of adventures) {
    const nodes = Array.isArray(adventure.nodes) ? adventure.nodes : Object.values(adventure.nodes || {});
    for (const node of nodes) {
      if (isCombatNode(node)) out.push({ adventure, node });
    }
  }
  return out;
}

/** Builds the `<TacticalEncounter encounter={...} />` payload for a story node. */
export function buildSceneEncounter(adventure, node, { companions = FIXTURE_COMPANIONS } = {}) {
  const combat = createCombatEncounter(
    node.encounter || { title: node.title, monsters: [], difficulty: 'Moderate' },
    FIXTURE_CHARACTER,
    companions,
    getMonsterById
  );
  combat.encounterId = `${node.id}::fixture`;
  return buildTacticalEncounterFromGameState({
    state: {
      gameStarted: true,
      adventure: { id: adventure.id, name: adventure.name, ambientTrack: adventure.ambientTrack },
      character: FIXTURE_CHARACTER,
      companions,
      equippedItems: [],
      inventory: [],
      combat,
    },
    currentNode: node,
    currentNodeId: node.id,
    derivedStats: { ac: 13, spellSaveDc: 13, spellAttackBonus: 5 },
  });
}

/** Encounter payload + the fully-initialised battle state (grid, spawn positions, scene theme). */
export function buildSceneBattle(adventure, node, options) {
  const encounter = buildSceneEncounter(adventure, node, options);
  return { encounter, state: createInitialBattleState(encounter) };
}
