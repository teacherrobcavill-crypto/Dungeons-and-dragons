import { describe, it, expect } from 'vitest';
import { monsters, createMonsterInstance } from '../../../data/monsters.js';
import {
  resolveMonsterVisualSpec,
  MONSTER_ARCHETYPES,
  ARCHETYPE_LABEL_HEIGHT,
  BOSS_MONSTER_IDS,
} from '../monsterBestiary.js';

const HEX = /^#[0-9a-f]{6}$/i;

describe('monsterBestiary.resolveMonsterVisualSpec', () => {
  it('ships the full monster list (sanity)', () => {
    expect(monsters.length).toBeGreaterThanOrEqual(50);
  });

  it.each(monsters.map((m) => [m.id, m]))(
    '%s resolves to a valid archetype, palette, weapon/variant and labelHeight',
    (id, monster) => {
      const spec = resolveMonsterVisualSpec({ monsterId: monster.id, id: monster.id, name: monster.name, type: monster.type });
      expect(MONSTER_ARCHETYPES).toContain(spec.archetype);
      expect(spec.monsterKey).toBe(id); // exact-ID table covers 100% of shipped monsters
      expect(typeof spec.variant).toBe('string');
      expect(spec.variant.length).toBeGreaterThan(0);
      expect(typeof spec.weapon).toBe('string');
      expect(spec.weapon.length).toBeGreaterThan(0);
      for (const key of ['body', 'accent', 'cloth', 'metal', 'eye', 'trim']) {
        expect(spec.palette[key]).toMatch(HEX);
      }
      expect(spec.labelHeight).toBeGreaterThan(0);
      expect(spec.labelHeight).toBeGreaterThanOrEqual(ARCHETYPE_LABEL_HEIGHT[spec.archetype]);
      expect(spec.scale).toBeGreaterThan(0);
      expect(spec.hitbox.radius).toBeGreaterThan(0);
      expect(spec.hitbox.height).toBeGreaterThan(0);
    }
  );

  it('maps the signature creatures to the expected archetypes', () => {
    const arch = (id) => resolveMonsterVisualSpec({ monsterId: id }).archetype;
    expect(arch('goblin')).toBe('goblin');
    expect(arch('goblin-boss')).toBe('goblin');
    expect(arch('klarg')).toBe('brute');
    expect(arch('hobgoblin')).toBe('brute');
    expect(arch('orc')).toBe('brute');
    expect(arch('ogre')).toBe('brute');
    expect(arch('wolf')).toBe('wolf');
    expect(arch('dire-wolf')).toBe('wolf');
    expect(arch('skeleton')).toBe('undead');
    expect(arch('zombie')).toBe('undead');
    expect(arch('ghoul')).toBe('undead');
    expect(arch('wraith')).toBe('undead');
    expect(arch('specter')).toBe('undead');
    expect(arch('giant-spider')).toBe('spider');
    expect(arch('phase-spider')).toBe('spider');
    expect(arch('bandit')).toBe('humanoid_enemy');
    expect(arch('cultist')).toBe('humanoid_enemy');
    expect(arch('black-spider')).toBe('humanoid_enemy');
    expect(arch('venomfang')).toBe('dragon');
    expect(arch('voranthos')).toBe('dragon');
  });

  it('gives brutes 1.25x+, dragons 1.4x+ scale and the tallest label heights', () => {
    const klarg = resolveMonsterVisualSpec({ monsterId: 'klarg' });
    const dragon = resolveMonsterVisualSpec({ monsterId: 'venomfang' });
    const goblin = resolveMonsterVisualSpec({ monsterId: 'goblin' });
    expect(klarg.scale).toBeGreaterThanOrEqual(1.25);
    expect(dragon.scale).toBeGreaterThanOrEqual(1.4);
    expect(dragon.labelHeight).toBeGreaterThan(klarg.labelHeight);
    expect(klarg.labelHeight).toBeGreaterThan(goblin.labelHeight);
  });

  it('flags named bosses and respects explicit isBoss / medallion flags', () => {
    for (const id of BOSS_MONSTER_IDS) {
      expect(resolveMonsterVisualSpec({ monsterId: id }).isBoss).toBe(true);
    }
    expect(resolveMonsterVisualSpec({ monsterId: 'goblin' }).isBoss).toBe(false);
    expect(resolveMonsterVisualSpec({ monsterId: 'goblin', isBoss: true }).isBoss).toBe(true);
    expect(resolveMonsterVisualSpec({ monsterId: 'wolf', isBossMedallion: true }).isBoss).toBe(true);
  });

  it('picks ranged weapon props from the unit loadout', () => {
    expect(resolveMonsterVisualSpec({ monsterId: 'goblin' }).weapon).toBe('scimitar');
    expect(resolveMonsterVisualSpec({ monsterId: 'goblin', prefersRanged: true }).weapon).toBe('shortbow');
    expect(
      resolveMonsterVisualSpec({ monsterId: 'skeleton', weapons: [{ type: 'ranged', range: 80 }] }).weapon
    ).toBe('shortbow');
  });

  it('resolves tactical unit ids, instance ids and aliases', () => {
    expect(resolveMonsterVisualSpec({ id: 'goblin_3' }).archetype).toBe('goblin');
    expect(resolveMonsterVisualSpec({ id: 'giant-spider_2' }).archetype).toBe('spider');
    expect(resolveMonsterVisualSpec({ monsterId: 'bugbear' }).monsterKey).toBe('klarg');
    expect(resolveMonsterVisualSpec({ monsterId: 'young-green-dragon' }).variant).toBe('green');
    expect(resolveMonsterVisualSpec({ monsterId: 'young-red-dragon' }).variant).toBe('red');
    const inst = createMonsterInstance('wolf');
    expect(resolveMonsterVisualSpec({ id: inst.instanceId, monsterId: inst.id }).archetype).toBe('wolf');
  });

  it('falls back to name keywords, then creature type, then a clean humanoid default', () => {
    expect(resolveMonsterVisualSpec({ name: 'Redbrand Ruffian' }).archetype).toBe('humanoid_enemy');
    expect(resolveMonsterVisualSpec({ name: 'Starving Warg' }).archetype).toBe('wolf');
    expect(resolveMonsterVisualSpec({ name: 'Emerald Wyrmling' }).archetype).toBe('dragon');
    expect(resolveMonsterVisualSpec({ name: 'Sorcerer Apprentice' }).variant).toBe('cultist');
    expect(resolveMonsterVisualSpec({ name: 'Unnamed Thing', type: 'Undead' }).archetype).toBe('undead');
    for (const junk of [undefined, null, {}, { name: '???' }, { id: 'enemy_7', type: 'Weird' }]) {
      const spec = resolveMonsterVisualSpec(junk);
      expect(MONSTER_ARCHETYPES).toContain(spec.archetype);
      expect(spec.labelHeight).toBeGreaterThan(0);
    }
  });

  it('is deterministic', () => {
    const unit = { monsterId: 'klarg', name: 'Klarg the Bugbear Chief' };
    expect(resolveMonsterVisualSpec(unit)).toEqual(resolveMonsterVisualSpec({ ...unit }));
  });
});
