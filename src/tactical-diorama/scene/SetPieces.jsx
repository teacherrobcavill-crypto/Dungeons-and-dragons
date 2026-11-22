import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { gridToWorld } from './sceneCoords.js';
import { sampleContinuousGroundY } from './TacticalGrid.jsx';
import { getGeo, getMat } from './MonsterMiniatures.jsx';
import { getSurfaceColors } from '../engine/scenePresets.js';
import { getTerrainTraits } from '../engine/biomeRegistry.js';

/**
 * Phase 6C — low-poly set pieces for scene-matched battlefields.
 *
 * - Grid-driven: bridges, daises/stairs, hazard liquid sheets and the Phase 6C obstacle props
 *   (`rock_wall`, `ruin_wall`, `crate`, `barrel`, `obelisk`, `throne`, `statue`, `piano`,
 *   `fire_pit`, `forge`) are generated straight from the cells so visuals can never drift
 *   from the mechanics.
 * - Theme-driven: `theme.setPieces` places decorative landmarks (hoard, ziggurat, armillary,
 *   ritual flames, webs, torches, ...).
 *
 * All geometries/materials come from the shared caches in `MonsterMiniatures.jsx`, and every mesh
 * is non-interactive (`raycast={() => null}`) so clicks always reach the tactical grid.
 */

const NO_RAYCAST = () => null;
const PI = Math.PI;

const rgbHex = (rgb, mul = 1) => {
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * mul)));
  return `#${[c(rgb[0]), c(rgb[1]), c(rgb[2])].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

function P({ shape = 'box', args, color, p, r, s, cast = true, ...o }) {
  return (
    <mesh
      geometry={getGeo(shape, args)}
      material={getMat(color, o)}
      position={p}
      rotation={r}
      scale={s}
      castShadow={cast && !o.basic}
      receiveShadow={!o.basic}
      raycast={NO_RAYCAST}
    />
  );
}

function seeded(x, z, salt = 1) {
  const v = Math.sin(x * 127.1 + z * 311.7 + salt * 74.7) * 43758.5453;
  return v - Math.floor(v);
}

/** Group anchored on a grid position, resting on the sculpted ground. */
function Anchor({ grid, gx, gz, y, rot = 0, scale = 1, children }) {
  const [wx, , wz] = gridToWorld(gx, gz, 0);
  const wy = y ?? sampleContinuousGroundY(grid, wx, wz);
  return (
    <group position={[wx, wy, wz]} rotation={[0, rot, 0]} scale={scale} raycast={NO_RAYCAST}>
      {children}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Animated flame                                                      */
/* ------------------------------------------------------------------ */

function Flame({ color = '#ff9a3c', core = '#fff2c0', scale = 1, seed = 0, p = [0, 0, 0] }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + seed;
    const f = 1 + Math.sin(t * 9.1) * 0.12 + Math.sin(t * 17.3) * 0.07;
    if (outerRef.current) outerRef.current.scale.set(1 - (f - 1) * 0.4, f, 1 - (f - 1) * 0.4);
    if (innerRef.current) innerRef.current.scale.set(1, 1 + Math.sin(t * 13.7) * 0.14, 1);
  });
  return (
    <group position={p} scale={scale}>
      <mesh
        ref={outerRef}
        geometry={getGeo('cone', [0.1, 0.34, 7])}
        material={getMat(color, { basic: true, opacity: 0.85 })}
        position={[0, 0.17, 0]}
        raycast={NO_RAYCAST}
      />
      <mesh
        ref={innerRef}
        geometry={getGeo('cone', [0.055, 0.2, 6])}
        material={getMat(core, { basic: true })}
        position={[0, 0.1, 0]}
        raycast={NO_RAYCAST}
      />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Grid-driven pieces                                                  */
/* ------------------------------------------------------------------ */

const isBridge = (c) => c && (c.terrain === 'plank_bridge' || c.terrain === 'stone_bridge');
const isVoid = (c) => Boolean(c && getTerrainTraits(c.terrain).blocksMovement);

function BridgeCell({ grid, cell, surf, wallColor }) {
  const left = grid[cell.z]?.[cell.x - 1];
  const right = grid[cell.z]?.[cell.x + 1];
  const up = grid[cell.z - 1]?.[cell.x];
  const down = grid[cell.z + 1]?.[cell.x];
  const stone = cell.terrain === 'stone_bridge';
  const deckColor = stone ? rgbHex(surf.stoneBridge) : rgbHex(surf.plank);
  const railColor = stone ? rgbHex(surf.stoneBridge, 0.8) : rgbHex(surf.plank, 0.72);
  const edges = [
    { open: isVoid(up), dx: 0, dz: -0.46, along: 'x' },
    { open: isVoid(down), dx: 0, dz: 0.46, along: 'x' },
    { open: isVoid(left), dx: -0.46, dz: 0, along: 'z' },
    { open: isVoid(right), dx: 0.46, dz: 0, along: 'z' },
  ].filter((e) => e.open);
  const spansX = isVoid(up) || isVoid(down) ? true : !(isVoid(left) || isVoid(right));
  const deckY = stone ? 0.07 : 0.06;
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z} y={0}>
      <P args={[1.0, stone ? 0.14 : 0.07, 1.0]} color={deckColor} p={[0, deckY, 0]} rough={stone ? 0.88 : 0.82} />
      {!stone && (
        <>
          <P args={spansX ? [1.0, 0.05, 0.05] : [0.05, 0.05, 1.0]} color={railColor} p={[0, 0.0, 0]} />
          <P args={spansX ? [0.06, 0.2, 1.0] : [1.0, 0.2, 0.06]} color={railColor} p={[0, -0.08, 0]} cast={false} />
        </>
      )}
      {edges.map((e, i) =>
        stone ? (
          <P
            key={`pw${i}`}
            args={e.along === 'x' ? [1.0, 0.22, 0.12] : [0.12, 0.22, 1.0]}
            color={rgbHex(wallColor, 1.05)}
            p={[e.dx, 0.2, e.dz]}
            rough={0.9}
          />
        ) : (
          <group key={`rl${i}`}>
            <P
              args={e.along === 'x' ? [1.0, 0.035, 0.035] : [0.035, 0.035, 1.0]}
              color={railColor}
              p={[e.dx, 0.36, e.dz]}
            />
            <P
              args={e.along === 'x' ? [1.0, 0.03, 0.03] : [0.03, 0.03, 1.0]}
              color={railColor}
              p={[e.dx, 0.22, e.dz]}
            />
            {[-0.46, 0.46].map((o, k) => (
              <P
                key={`po${k}`}
                shape="cyl"
                args={[0.032, 0.036, 0.42, 6]}
                color={railColor}
                p={[e.along === 'x' ? o : e.dx, 0.2, e.along === 'x' ? e.dz : o]}
              />
            ))}
          </group>
        )
      )}
    </Anchor>
  );
}

function DaisCell({ cell, surf }) {
  const h = (cell.elevation || 0) * 0.35;
  if (h <= 0.02) return null;
  const [wx, , wz] = gridToWorld(cell.x, cell.z, 0);
  return (
    <group position={[wx, 0, wz]} raycast={NO_RAYCAST}>
      <P args={[1.0, h, 1.0]} color={rgbHex(surf.dais, 0.92)} p={[0, h / 2 - 0.004, 0]} rough={0.86} />
      <P args={[1.02, 0.03, 1.02]} color={rgbHex(surf.dais, 1.25)} p={[0, h - 0.012, 0]} rough={0.7} cast={false} />
    </group>
  );
}

function HazardSheet({ cell, color, emissive, emissiveIntensity, opacity }) {
  const traits = getTerrainTraits(cell.terrain);
  const [wx, , wz] = gridToWorld(cell.x, cell.z, 0);
  const y = (traits.recessedY ?? -0.2) + 0.045;
  return (
    <mesh
      geometry={getGeo('box', [1.0, 0.012, 1.0])}
      material={getMat(color, { emissive, ei: emissiveIntensity, opacity, rough: 0.12, metal: 0.3 })}
      position={[wx, y, wz]}
      receiveShadow
      raycast={NO_RAYCAST}
    />
  );
}

function RockWallProp({ grid, cell, color }) {
  const a = seeded(cell.x, cell.z, 1);
  const b = seeded(cell.x, cell.z, 2);
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z} rot={a * PI * 2}>
      <P shape="dod" args={[0.52, 0]} color={color} p={[0, 0.65, 0]} s={[1.0, 1.55 + b * 0.3, 0.95]} rough={0.95} />
      <P shape="dod" args={[0.34, 0]} color={rgbHex([70, 74, 70], 1.15)} p={[0.2, 0.3, 0.18]} s={[1, 0.9, 1]} rough={0.95} />
      <P shape="dod" args={[0.3, 0]} color={color} p={[-0.22, 1.5, -0.05]} s={[0.9, 1.2, 0.9]} rough={0.95} />
      <P shape="cone" args={[0.08, 0.22, 5]} color={'#3f5a34'} p={[0.12, 1.28 + b * 0.05, 0.28]} rough={1} cast={false} />
    </Anchor>
  );
}

function RuinWallProp({ grid, cell, color, alongX }) {
  const a = seeded(cell.x, cell.z, 3);
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z} rot={alongX ? 0 : PI / 2}>
      <P args={[0.98, 0.58, 0.3]} color={color} p={[0, 0.3, 0]} rough={0.92} />
      <P args={[0.4, 0.22, 0.28]} color={rgbHex([120, 120, 118], 0.9)} p={[-0.28, 0.69, 0]} r={[0, 0, 0.05]} rough={0.92} />
      <P args={[0.3, 0.14, 0.28]} color={color} p={[0.2 + a * 0.1, 0.65, 0]} r={[0, 0, -0.08]} rough={0.92} />
      <P args={[0.18, 0.1, 0.16]} color={color} p={[0.34, 0.07, 0.34]} r={[0.3, 0.5, 0]} rough={0.92} />
      <P shape="cone" args={[0.07, 0.14, 5]} color={'#47663a'} p={[-0.1, 0.62, 0.1]} rough={1} cast={false} />
    </Anchor>
  );
}

function CrateProp({ grid, cell }) {
  const a = seeded(cell.x, cell.z, 4);
  const wood = '#7a5230';
  const trim = '#4a3220';
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z} rot={(a - 0.5) * 0.6}>
      <P args={[0.52, 0.46, 0.52]} color={wood} p={[-0.14, 0.23, 0.08]} rough={0.9} />
      <P args={[0.54, 0.05, 0.54]} color={trim} p={[-0.14, 0.2, 0.08]} cast={false} />
      <P args={[0.44, 0.4, 0.44]} color="#6a4528" p={[0.2, 0.2, -0.16]} r={[0, 0.3, 0]} rough={0.9} />
      <P args={[0.4, 0.34, 0.4]} color={wood} p={[-0.1, 0.63, 0.04]} r={[0, -0.25, 0]} rough={0.9} />
      <P args={[0.36, 0.2, 0.26]} color="#a89268" p={[0.24, 0.52, -0.1]} r={[0, 0.3, 0.05]} rough={1} />
    </Anchor>
  );
}

function BarrelProp({ grid, cell }) {
  const a = seeded(cell.x, cell.z, 5);
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z} rot={a * PI}>
      {[
        [-0.18, 0.14],
        [0.2, -0.1],
      ].map((o, i) => (
        <group key={`ba${i}`} position={[o[0], 0, o[1]]}>
          <P shape="cyl" args={[0.19, 0.17, 0.5, 12]} color="#6b4526" p={[0, 0.25, 0]} rough={0.88} />
          <P shape="cyl" args={[0.2, 0.2, 0.025, 12]} color="#2a2a30" p={[0, 0.1, 0]} metal={0.7} rough={0.4} cast={false} />
          <P shape="cyl" args={[0.2, 0.2, 0.025, 12]} color="#2a2a30" p={[0, 0.4, 0]} metal={0.7} rough={0.4} cast={false} />
        </group>
      ))}
      <P shape="cyl" args={[0.17, 0.15, 0.46, 12]} color="#7a5230" p={[0.0, 0.7, 0.02]} rough={0.88} />
    </Anchor>
  );
}

function ObeliskProp({ grid, cell, glow }) {
  const h = 1.9;
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z} rot={seeded(cell.x, cell.z, 6) * PI}>
      <P args={[0.62, 0.14, 0.62]} color="#2e2e3a" p={[0, 0.07, 0]} rough={0.8} />
      <P shape="cone" args={[0.3, h, 4]} color="#2a2a38" p={[0, h / 2 + 0.12, 0]} r={[0, PI / 4, 0]} rough={0.55} metal={0.2} />
      <P args={[0.05, 0.9, 0.05]} color={glow} emissive={glow} ei={1.4} p={[0, 0.75, 0.2]} cast={false} />
      <P args={[0.05, 0.5, 0.05]} color={glow} emissive={glow} ei={1.4} p={[0, 1.25, 0.14]} cast={false} />
      <P shape="oct" args={[0.1, 0]} color={glow} emissive={glow} ei={1.6} p={[0, h + 0.2, 0]} cast={false} />
    </Anchor>
  );
}

function ThroneProp({ grid, cell, trim }) {
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z} rot={-PI / 2}>
      <P args={[0.62, 0.2, 0.58]} color="#1c161a" p={[0, 0.2, 0]} rough={0.6} />
      <P args={[0.58, 0.14, 0.5]} color="#5a1520" p={[0, 0.37, 0.02]} rough={0.9} />
      <P args={[0.66, 1.28, 0.16]} color="#1c161a" p={[0, 0.88, -0.26]} rough={0.6} />
      <P args={[0.5, 1.05, 0.04]} color="#5a1520" p={[0, 0.86, -0.17]} rough={0.9} cast={false} />
      <P args={[0.1, 0.38, 0.52]} color="#241c20" p={[-0.34, 0.5, 0.0]} rough={0.6} />
      <P args={[0.1, 0.38, 0.52]} color="#241c20" p={[0.34, 0.5, 0.0]} rough={0.6} />
      {[-0.3, 0.3].map((x, i) => (
        <P key={`ts${i}`} shape="cone" args={[0.06, 0.3, 5]} color={trim} metal={0.7} rough={0.35} p={[x, 1.65, -0.26]} />
      ))}
      <P shape="cone" args={[0.07, 0.34, 5]} color={trim} metal={0.7} rough={0.35} p={[0, 1.76, -0.26]} />
    </Anchor>
  );
}

function StatueProp({ grid, cell, tint }) {
  const faceWest = cell.x > 5;
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z} rot={faceWest ? -PI / 2 : PI / 2}>
      <P args={[0.5, 0.26, 0.5]} color={rgbHex(tint, 0.85)} p={[0, 0.13, 0]} rough={0.9} />
      <P shape="cone" args={[0.2, 1.0, 8]} color={tint === undefined ? '#777' : rgbHex(tint)} p={[0, 0.78, 0]} rough={0.7} metal={0.25} />
      <P shape="sph" args={[0.13, 10, 8]} color={rgbHex(tint, 1.1)} p={[0, 1.36, 0.02]} rough={0.7} metal={0.25} />
      <P shape="cone" args={[0.12, 0.2, 6]} color={rgbHex(tint, 0.9)} p={[0, 1.44, -0.03]} r={[-0.3, 0, 0]} rough={0.7} />
      <P args={[0.05, 0.6, 0.02]} color="#b8bec7" metal={0.8} rough={0.3} p={[0.0, 0.62, 0.24]} />
      <P args={[0.2, 0.04, 0.04]} color="#b8bec7" metal={0.8} rough={0.3} p={[0, 0.74, 0.24]} />
    </Anchor>
  );
}

function PianoProp({ grid, cell }) {
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z} rot={0.6}>
      <P args={[0.9, 0.12, 0.62]} color="#3a1620" p={[0, 0.5, 0]} rough={0.35} metal={0.15} />
      <P args={[0.9, 0.04, 0.06]} color="#e8e2d0" p={[0, 0.58, 0.28]} cast={false} />
      <P args={[0.88, 0.03, 0.55]} color="#4a1c28" p={[0.0, 0.76, -0.1]} r={[0, 0, 0.5]} rough={0.35} />
      {[
        [-0.38, -0.24],
        [0.38, -0.24],
        [0.0, 0.26],
      ].map((o, i) => (
        <P key={`pl${i}`} shape="cyl" args={[0.035, 0.03, 0.46, 6]} color="#2a1018" p={[o[0], 0.23, o[1]]} />
      ))}
      <P args={[0.42, 0.06, 0.2]} color="#5a2a34" p={[0, 0.3, 0.55]} rough={0.8} />
      <P args={[0.14, 0.05, 0.1]} color="#e8d9a0" emissive="#6a5a30" ei={0.4} p={[-0.22, 0.65, -0.02]} r={[0, 0.2, 0]} cast={false} />
    </Anchor>
  );
}

function FirePitProp({ grid, cell }) {
  const seed = cell.x * 1.7 + cell.z;
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = (i / 7) * PI * 2;
        return (
          <P key={`fs${i}`} shape="dod" args={[0.1, 0]} color="#6e6a62" p={[Math.cos(a) * 0.3, 0.08, Math.sin(a) * 0.3]} s={[1, 0.8, 1]} rough={0.95} />
        );
      })}
      {[0, 1, 2].map((i) => (
        <P key={`fl${i}`} shape="cyl" args={[0.04, 0.04, 0.5, 6]} color="#3a2616" p={[0, 0.12, 0]} r={[PI / 2, 0, (i / 3) * PI]} rough={0.9} />
      ))}
      <Flame p={[0, 0.1, 0]} scale={1.7} seed={seed} />
    </Anchor>
  );
}

function ForgeProp({ grid, cell, flame }) {
  return (
    <Anchor grid={grid} gx={cell.x} gz={cell.z}>
      <P args={[0.74, 0.5, 0.74]} color="#4a4a52" p={[0, 0.25, 0]} rough={0.7} metal={0.3} />
      <P args={[0.78, 0.07, 0.78]} color="#b08d3c" p={[0, 0.5, 0]} rough={0.3} metal={0.85} />
      <P shape="cyl" args={[0.3, 0.26, 0.14, 12]} color="#2a2a30" p={[0, 0.58, 0]} rough={0.5} metal={0.6} />
      <P shape="cyl" args={[0.24, 0.24, 0.02, 12]} color={flame} emissive={flame} ei={1.3} p={[0, 0.66, 0]} cast={false} />
      {[-0.38, 0.38].map((x, i) => (
        <P key={`fb${i}`} args={[0.07, 0.62, 0.78]} color="#b08d3c" metal={0.85} rough={0.3} p={[x, 0.31, 0]} />
      ))}
    </Anchor>
  );
}

/* ------------------------------------------------------------------ */
/* Theme-driven landmarks                                              */
/* ------------------------------------------------------------------ */

function Torch({ grid, gx, gz, seed = 0 }) {
  return (
    <Anchor grid={grid} gx={gx} gz={gz}>
      <P shape="cyl" args={[0.035, 0.05, 1.05, 6]} color="#3a2a1c" p={[0, 0.52, 0]} rough={0.9} />
      <P shape="cyl" args={[0.1, 0.06, 0.12, 8]} color="#2a2a30" p={[0, 1.08, 0]} metal={0.7} rough={0.4} />
      <Flame p={[0, 1.12, 0]} scale={1.1} seed={seed} />
      <P shape="cyl" args={[0.13, 0.15, 0.06, 8]} color="#4a4a52" p={[0, 0.03, 0]} metal={0.4} cast={false} />
    </Anchor>
  );
}

function Candelabra({ grid, gx, gz, seed = 0 }) {
  return (
    <Anchor grid={grid} gx={gx} gz={gz}>
      <P shape="cyl" args={[0.14, 0.17, 0.05, 10]} color="#b08d3c" p={[0, 0.025, 0]} metal={0.85} rough={0.3} />
      <P shape="cyl" args={[0.025, 0.03, 0.9, 6]} color="#b08d3c" p={[0, 0.48, 0]} metal={0.85} rough={0.3} />
      {[-0.16, 0, 0.16].map((x, i) => (
        <group key={`cd${i}`} position={[x, 0.98 - Math.abs(x) * 0.5, 0]}>
          <P shape="cyl" args={[0.022, 0.022, 0.16, 6]} color="#f1e7cc" p={[0, 0.08, 0]} rough={0.9} cast={false} />
          <Flame p={[0, 0.16, 0]} scale={0.38} seed={seed + i} />
        </group>
      ))}
      <P args={[0.34, 0.025, 0.025]} color="#b08d3c" p={[0, 0.9, 0]} metal={0.85} rough={0.3} />
    </Anchor>
  );
}

function Nest({ grid, gx, gz, scale = 1 }) {
  return (
    <Anchor grid={grid} gx={gx} gz={gz} scale={scale}>
      <P shape="dod" args={[0.5, 0]} color="#4a3a28" p={[0, 0.3, 0]} s={[1.25, 0.8, 1.1]} rough={1} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const a = (i / 9) * PI * 2;
        return (
          <P key={`ns${i}`} shape="cyl" args={[0.012, 0.012, 0.8, 4]} color="#6b5336" p={[Math.cos(a) * 0.32, 0.5, Math.sin(a) * 0.3]} r={[Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9]} rough={1} cast={false} />
        );
      })}
      <P shape="sph" args={[0.2, 8, 6]} color="#08090c" p={[0.25, 0.28, 0.35]} s={[1.2, 0.8, 0.6]} cast={false} />
    </Anchor>
  );
}

function Hoard({ grid, gx, gz, y, scale = 1 }) {
  const coins = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const a = seeded(i, 1, 9) * PI * 2;
        const r = Math.sqrt(seeded(i, 2, 9)) * 0.62;
        return [Math.cos(a) * r, Math.max(0.02, 0.5 - r * 0.62) + seeded(i, 3, 9) * 0.05, Math.sin(a) * r, seeded(i, 4, 9)];
      }),
    []
  );
  return (
    <Anchor grid={grid} gx={gx} gz={gz} y={y} scale={scale}>
      <P shape="dod" args={[0.72, 1]} color="#d4a017" emissive="#8a5a00" ei={0.35} p={[0, 0.1, 0]} s={[1.25, 0.7, 1.15]} rough={0.35} metal={0.9} />
      {coins.map((c, i) => (
        <P key={`co${i}`} shape="cyl" args={[0.07, 0.07, 0.015, 8]} color="#ffd24a" emissive="#a07000" ei={0.4} p={[c[0], c[1] + 0.22, c[2]]} r={[c[3], 0, c[3] * 2]} metal={0.9} rough={0.25} cast={false} />
      ))}
      {[
        [0.18, 0.42, 0.1],
        [-0.3, 0.34, -0.2],
        [0.4, 0.28, -0.3],
        [-0.1, 0.36, 0.32],
      ].map((g, i) => (
        <P key={`gm${i}`} shape="ico" args={[0.05, 0]} color="#d9203a" emissive="#7a0a18" ei={0.7} p={[g[0], g[1] + 0.2, g[2]]} rough={0.2} cast={false} />
      ))}
      <P shape="cyl" args={[0.05, 0.03, 0.12, 8]} color="#ffd24a" metal={0.9} rough={0.25} p={[-0.5, 0.3, 0.2]} />
    </Anchor>
  );
}

function Ziggurat({ grid, gx, gz, scale = 1 }) {
  return (
    <Anchor grid={grid} gx={gx} gz={gz} y={0} scale={scale}>
      {[
        [3.4, 0.7, 3.6],
        [2.6, 0.7, 2.8],
        [1.8, 0.7, 2.0],
        [1.0, 0.8, 1.2],
      ].map((s, i) => (
        <P key={`zg${i}`} args={s} color={i % 2 ? '#6c7058' : '#5e6450'} p={[0.4, 0.35 + [0, 0.7, 1.4, 2.1][i], 0]} rough={0.95} />
      ))}
      <P args={[0.1, 0.9, 0.7]} color="#6a4a2a" p={[-1.28, 0.55, 0]} rough={0.8} />
      {[0, 1, 2, 3].map((i) => (
        <P key={`zv${i}`} shape="cone" args={[0.12, 0.5, 5]} color="#3f6a34" p={[-1.3 + (i % 2) * 0.1, 1.1 + i * 0.35, -1.2 + i * 0.8]} rough={1} cast={false} />
      ))}
    </Anchor>
  );
}

function Armillary({ gx, gz, y = 0.7, scale = 1 }) {
  const a = useRef(null);
  const b = useRef(null);
  const c = useRef(null);
  useFrame((_, delta) => {
    if (a.current) a.current.rotation.y += delta * 0.35;
    if (b.current) b.current.rotation.x += delta * 0.5;
    if (c.current) c.current.rotation.z += delta * 0.7;
  });
  const [wx, , wz] = gridToWorld(gx, gz, 0);
  const bronze = '#7a6a48';
  return (
    <group position={[wx, y + 1.0 * scale, wz]} scale={scale} raycast={NO_RAYCAST}>
      <group ref={a}>
        <P shape="tor" args={[1.5, 0.05, 8, 40]} color={bronze} metal={0.85} rough={0.3} r={[PI / 2, 0, 0.3]} />
        <P shape="oct" args={[0.09, 0]} color="#5a7aff" emissive="#4a6aff" ei={1.4} p={[1.5, 0, 0]} cast={false} />
      </group>
      <group ref={b}>
        <P shape="tor" args={[1.2, 0.045, 8, 40]} color={bronze} metal={0.85} rough={0.3} />
        <P shape="oct" args={[0.08, 0]} color="#5a7aff" emissive="#4a6aff" ei={1.4} p={[0, 1.2, 0]} cast={false} />
      </group>
      <group ref={c}>
        <P shape="tor" args={[0.85, 0.04, 8, 36]} color={bronze} metal={0.85} rough={0.3} r={[0, PI / 2, 0]} />
        <P shape="oct" args={[0.07, 0]} color="#c080ff" emissive="#a050ff" ei={1.4} p={[0, 0, 0.85]} cast={false} />
      </group>
      <P shape="ico" args={[0.2, 1]} color="#8ab4ff" emissive="#5a8aff" ei={1.2} rough={0.2} cast={false} />
    </group>
  );
}

function RitualFlames({ grid, gx, gz, scale = 1, color = '#b36bff' }) {
  const count = 14;
  return (
    <Anchor grid={grid} gx={gx} gz={gz} y={0.04}>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * PI * 2;
        const r = 1.35 * scale;
        return (
          <Flame
            key={`rf${i}`}
            p={[Math.cos(a) * r, 0, Math.sin(a) * r]}
            color={color}
            core="#f3e0ff"
            scale={0.85 + (i % 3) * 0.2}
            seed={i * 0.7}
          />
        );
      })}
      <Flame p={[0, 0, 0]} color={color} core="#f3e0ff" scale={1.6 * scale} seed={3} />
    </Anchor>
  );
}

function FloatingGem({ gx, gz, y = 2, color = '#ff3a52' }) {
  const ref = useRef(null);
  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.8;
    ref.current.position.y = y + Math.sin(clock.getElapsedTime() * 1.6) * 0.07;
  });
  const [wx, , wz] = gridToWorld(gx, gz, 0);
  return (
    <group ref={ref} position={[wx, y, wz]} raycast={NO_RAYCAST}>
      <P shape="oct" args={[0.26, 0]} color={color} emissive={color} ei={1.5} s={[1, 1.4, 1]} rough={0.15} cast={false} />
      {[0, 1, 2, 3].map((i) => (
        <P key={`gc${i}`} shape="cone" args={[0.03, 0.22, 4]} color="#c9a14a" metal={0.85} rough={0.3} p={[Math.cos((i * PI) / 2) * 0.28, 0.0, Math.sin((i * PI) / 2) * 0.28]} r={[Math.sin((i * PI) / 2) * 1.0, 0, -Math.cos((i * PI) / 2) * 1.0]} cast={false} />
      ))}
    </group>
  );
}

function SkullPile({ grid, gx, gz }) {
  return (
    <Anchor grid={grid} gx={gx} gz={gz} rot={seeded(gx, gz, 8) * PI}>
      {[
        [0, 0.08, 0],
        [0.14, 0.07, 0.1],
        [-0.13, 0.07, 0.08],
        [0.04, 0.2, 0.04],
        [-0.06, 0.07, -0.14],
      ].map((s, i) => (
        <group key={`sk${i}`} position={s}>
          <P shape="sph" args={[0.075, 8, 6]} color="#e3dcc4" s={[1, 1.05, 1.1]} rough={0.8} />
          <P args={[0.06, 0.03, 0.04]} color="#e3dcc4" p={[0, -0.05, 0.05]} rough={0.8} cast={false} />
          <P shape="sph" args={[0.018, 6, 6]} color="#14110d" p={[-0.03, 0.01, 0.065]} cast={false} />
          <P shape="sph" args={[0.018, 6, 6]} color="#14110d" p={[0.03, 0.01, 0.065]} cast={false} />
        </group>
      ))}
      <P shape="cyl" args={[0.015, 0.015, 0.4, 5]} color="#d9d2b8" p={[0.05, 0.03, 0.2]} r={[0, 0.6, PI / 2]} rough={0.8} cast={false} />
      <P shape="cyl" args={[0.015, 0.015, 0.34, 5]} color="#d9d2b8" p={[-0.12, 0.03, -0.1]} r={[0, -0.4, PI / 2]} rough={0.8} cast={false} />
    </Anchor>
  );
}

function WebCanopy({ grid, gx, gz, scale = 1 }) {
  return (
    <Anchor grid={grid} gx={gx} gz={gz} scale={scale}>
      <P shape="cone" args={[0.75, 1.0, 10, 1, true]} color="#e8ecf4" basic opacity={0.22} side p={[0, 1.55, 0]} r={[PI, 0, 0]} cast={false} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * PI * 2;
        return (
          <P key={`wc${i}`} shape="cyl" args={[0.006, 0.006, 1.15, 4]} color="#eef2fa" basic opacity={0.55} p={[Math.cos(a) * 0.38, 1.5, Math.sin(a) * 0.38]} r={[Math.sin(a) * 0.62, 0, -Math.cos(a) * 0.62]} cast={false} />
        );
      })}
      <P shape="tor" args={[0.45, 0.006, 4, 24]} color="#eef2fa" basic opacity={0.6} p={[0, 1.4, 0]} r={[PI / 2, 0, 0]} cast={false} />
      <P shape="tor" args={[0.7, 0.006, 4, 24]} color="#eef2fa" basic opacity={0.45} p={[0, 1.1, 0]} r={[PI / 2, 0, 0]} cast={false} />
    </Anchor>
  );
}

function CaveMouth({ grid, gx, gz, scale = 1 }) {
  return (
    <Anchor grid={grid} gx={gx} gz={gz} scale={scale}>
      <P shape="sph" args={[0.78, 12, 8]} color="#04060a" p={[0, 0.35, 0.1]} s={[1.3, 1.0, 0.7]} cast={false} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = PI * (0.1 + (i / 6) * 0.8);
        return (
          <P key={`cm${i}`} shape="dod" args={[0.3, 0]} color={i % 2 ? '#6a6e68' : '#585c58'} p={[Math.cos(a) * 1.05, 0.25 + Math.sin(a) * 0.9, -0.15]} s={[1, 1.2, 0.9]} rough={0.95} />
        );
      })}
    </Anchor>
  );
}

function FlamePiece({ grid, gx, gz, y = 0.5, color = '#ff9a3c', scale = 1 }) {
  return (
    <Anchor grid={grid} gx={gx} gz={gz} y={y}>
      <Flame color={color} core="#ffffff" scale={scale * 1.6} seed={gx} />
    </Anchor>
  );
}

function RuinedArch({ grid, gx, gz, rot = 0 }) {
  return (
    <Anchor grid={grid} gx={gx} gz={gz} rot={rot}>
      <P args={[0.26, 1.5, 0.26]} color="#707068" p={[-0.5, 0.75, 0]} rough={0.92} />
      <P args={[0.26, 1.05, 0.26]} color="#707068" p={[0.5, 0.52, 0]} rough={0.92} />
      <P args={[1.0, 0.2, 0.3]} color="#65655e" p={[-0.05, 1.55, 0]} r={[0, 0, -0.08]} rough={0.92} />
    </Anchor>
  );
}

const PIECES = {
  torch: Torch,
  candelabra: Candelabra,
  nest: Nest,
  hoard: Hoard,
  ziggurat: Ziggurat,
  ritual_flames: RitualFlames,
  skull_pile: SkullPile,
  web_canopy: WebCanopy,
  cave_mouth: CaveMouth,
  flame: FlamePiece,
  ruined_arch: RuinedArch,
};

function ThemePiece({ grid, piece, index }) {
  if (piece.kind === 'armillary') {
    return <Armillary gx={piece.gx} gz={piece.gz} y={piece.y} scale={piece.scale} />;
  }
  if (piece.kind === 'floating_gem') {
    return <FloatingGem gx={piece.gx} gz={piece.gz} y={piece.y} color={piece.color} />;
  }
  const Comp = PIECES[piece.kind];
  if (!Comp) return null;
  return (
    <Comp
      grid={grid}
      gx={piece.gx}
      gz={piece.gz}
      y={piece.y}
      scale={piece.scale}
      rot={piece.rot}
      color={piece.color}
      seed={index * 1.3}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Point lights                                                        */
/* ------------------------------------------------------------------ */

function FlickerLight({ light, index }) {
  const ref = useRef(null);
  const [wx, , wz] = gridToWorld(light.gx, light.gz, 0);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    if (!light.flicker) {
      ref.current.intensity = light.intensity;
      return;
    }
    const t = clock.getElapsedTime() + index * 1.7;
    ref.current.intensity =
      light.intensity * (1 + Math.sin(t * 8.1) * 0.08 + Math.cos(t * 14.3) * 0.05);
  });
  return (
    <pointLight
      ref={ref}
      position={[wx, light.y, wz]}
      color={light.color}
      intensity={light.intensity}
      distance={light.distance}
      decay={2}
    />
  );
}

/** Scene point lights (torches, braziers, arcane glow, magma). Capped to keep fragment cost low. */
export function ScenePointLights({ theme }) {
  const lights = theme?.pointLights;
  if (!lights?.length) return null;
  return (
    <group name="scene-point-lights" raycast={NO_RAYCAST}>
      {lights.slice(0, 6).map((l, i) => (
        <FlickerLight key={`pl-${i}`} light={l} index={i} />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Root                                                                */
/* ------------------------------------------------------------------ */

export function SceneSetPieces({ grid, theme, biome }) {
  const pal = biome?.palette;
  const surf = useMemo(() => getSurfaceColors(theme), [theme]);
  const wallRgb = pal?.cragB || [92, 88, 83];
  const wallColor = rgbHex(wallRgb, 0.9);
  const wallLight = rgbHex(wallRgb, 1.15);
  const glow = rgbHex(surf.ritual);
  const forgeFlame = theme?.setPieces?.find((p) => p.kind === 'flame')?.color || '#43ff8e';
  const statueTint = [112, 114, 122];

  const cells = useMemo(() => {
    const out = {
      bridges: [],
      dais: [],
      hazards: [],
      rockWalls: [],
      ruinWalls: [],
      crates: [],
      barrels: [],
      obelisks: [],
      thrones: [],
      statues: [],
      pianos: [],
      firePits: [],
      forges: [],
    };
    if (!grid) return out;
    for (const row of grid) {
      if (!Array.isArray(row)) continue;
      for (const c of row) {
        if (!c) continue;
        if (isBridge(c)) out.bridges.push(c);
        if (c.terrain === 'dais') out.dais.push(c);
        if (theme && theme.corner !== true && (c.terrain === 'water' || c.terrain === 'lava')) {
          out.hazards.push(c);
        }
        switch (c.obstacle) {
          case 'rock_wall':
            out.rockWalls.push(c);
            break;
          case 'ruin_wall':
            out.ruinWalls.push(c);
            break;
          case 'crate':
            out.crates.push(c);
            break;
          case 'barrel':
            out.barrels.push(c);
            break;
          case 'obelisk':
            out.obelisks.push(c);
            break;
          case 'throne':
            out.thrones.push(c);
            break;
          case 'statue':
            out.statues.push(c);
            break;
          case 'piano':
            out.pianos.push(c);
            break;
          case 'fire_pit':
            out.firePits.push(c);
            break;
          case 'forge':
            out.forges.push(c);
            break;
          default:
            break;
        }
      }
    }
    return out;
  }, [grid, theme]);

  const liquid = {
    color: pal?.liquidColor || '#1e8ca3',
    emissive: pal?.liquidEmissive || '#0d4a5a',
    emissiveIntensity: pal?.liquidEmissiveIntensity ?? 0.3,
    opacity: Math.min(0.92, pal?.liquidOpacity ?? 0.82),
  };

  return (
    <group name="scene-set-pieces" raycast={NO_RAYCAST}>
      {cells.hazards.map((c) => (
        <HazardSheet
          key={`hz-${c.x}-${c.z}`}
          cell={c}
          color={c.terrain === 'lava' ? '#ff5a1f' : liquid.color}
          emissive={c.terrain === 'lava' ? '#ff3a00' : liquid.emissive}
          emissiveIntensity={c.terrain === 'lava' ? 1.1 : liquid.emissiveIntensity}
          opacity={c.terrain === 'lava' ? 0.96 : liquid.opacity}
        />
      ))}
      {cells.dais.map((c) => (
        <DaisCell key={`dais-${c.x}-${c.z}`} cell={c} surf={surf} />
      ))}
      {cells.bridges.map((c) => (
        <BridgeCell key={`br-${c.x}-${c.z}`} grid={grid} cell={c} surf={surf} wallColor={wallRgb} />
      ))}
      {cells.rockWalls.map((c) => (
        <RockWallProp key={`rw-${c.x}-${c.z}`} grid={grid} cell={c} color={wallColor} />
      ))}
      {cells.ruinWalls.map((c) => (
        <RuinWallProp
          key={`ru-${c.x}-${c.z}`}
          grid={grid}
          cell={c}
          color={wallLight}
          alongX={
            grid[c.z]?.[c.x - 1]?.obstacle === 'ruin_wall' ||
            grid[c.z]?.[c.x + 1]?.obstacle === 'ruin_wall' ||
            !(
              grid[c.z - 1]?.[c.x]?.obstacle === 'ruin_wall' ||
              grid[c.z + 1]?.[c.x]?.obstacle === 'ruin_wall'
            )
          }
        />
      ))}
      {cells.crates.map((c) => (
        <CrateProp key={`cr-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}
      {cells.barrels.map((c) => (
        <BarrelProp key={`ba-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}
      {cells.obelisks.map((c) => (
        <ObeliskProp key={`ob-${c.x}-${c.z}`} grid={grid} cell={c} glow={glow} />
      ))}
      {cells.thrones.map((c) => (
        <ThroneProp key={`th-${c.x}-${c.z}`} grid={grid} cell={c} trim="#b08d3c" />
      ))}
      {cells.statues.map((c) => (
        <StatueProp key={`st-${c.x}-${c.z}`} grid={grid} cell={c} tint={statueTint} />
      ))}
      {cells.pianos.map((c) => (
        <PianoProp key={`pi-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}
      {cells.firePits.map((c) => (
        <FirePitProp key={`fp-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}
      {cells.forges.map((c) => (
        <ForgeProp key={`fg-${c.x}-${c.z}`} grid={grid} cell={c} flame={forgeFlame} />
      ))}
      {(theme?.setPieces || []).map((piece, i) => (
        <ThemePiece key={`tp-${piece.kind}-${i}`} grid={grid} piece={piece} index={i} />
      ))}
    </group>
  );
}

export default SceneSetPieces;
