import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { monsters } from '../../../data/monsters.js';
import { resolveMonsterVisualSpec } from '../../engine/monsterBestiary.js';

vi.mock('@react-three/fiber', () => ({ useFrame: () => {} }));

const { MonsterMiniature, getGeo, getMat } = await import('../MonsterMiniatures.jsx');

describe('MonsterMiniature smoke render (every bestiary monster, every variant)', () => {
  let errSpy;
  beforeAll(() => {
    // r3f intrinsics (<mesh>, <group>) are unknown DOM tags under react-dom/server; silence that noise only.
    errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterAll(() => errSpy.mockRestore());

  it.each(monsters.map((m) => [m.id, m]))('%s builds a full miniature tree', (id, monster) => {
    for (const extra of [{}, { prefersRanged: true, isBoss: true }]) {
      const spec = resolveMonsterVisualSpec({ monsterId: monster.id, name: monster.name, type: monster.type, ...extra });
      const html = renderToStaticMarkup(<MonsterMiniature spec={spec} isDefeated={false} phase={0} />);
      expect(html.length).toBeGreaterThan(200);
      // pedestal + body + invisible hit-cylinder always present
      expect((html.match(/<mesh/g) || []).length).toBeGreaterThan(8);
    }
  });

  it('shares geometries and materials between identical parts', () => {
    expect(getGeo('cyl', [0.1, 0.1, 0.2, 8])).toBe(getGeo('cyl', [0.1, 0.1, 0.2, 8]));
    expect(getMat('#abcdef', { rough: 0.5 })).toBe(getMat('#abcdef', { rough: 0.5 }));
    expect(getMat('#abcdef', { rough: 0.5 })).not.toBe(getMat('#abcdef', { rough: 0.6 }));
  });
});
