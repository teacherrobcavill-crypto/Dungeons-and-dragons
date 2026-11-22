import { memo, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

/**
 * Phase 6B — painted tabletop monster miniatures.
 *
 * Every miniature is built from a small set of SHARED, cached geometries and materials
 * (`getGeo` / `getMat`) so dozens of monsters cost only a handful of GPU resources.
 * Models face local +Z, stand on the pedestal top (y = 0) and are wrapped by
 * `MonsterMiniature` which adds the pedestal, idle bob and an invisible uniform hit-cylinder.
 */

const PI = Math.PI;
const Y_AXIS = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------------------------------ */
/* Shared geometry / material caches                                   */
/* ------------------------------------------------------------------ */

const geoCache = new Map();
export function getGeo(kind, args) {
  const key = `${kind}:${args.join(',')}`;
  let g = geoCache.get(key);
  if (!g) {
    switch (kind) {
      case 'cyl':
        g = new THREE.CylinderGeometry(...args);
        break;
      case 'cone':
        g = new THREE.ConeGeometry(...args);
        break;
      case 'sph':
        g = new THREE.SphereGeometry(...args);
        break;
      case 'dod':
        g = new THREE.DodecahedronGeometry(...args);
        break;
      case 'oct':
        g = new THREE.OctahedronGeometry(...args);
        break;
      case 'ico':
        g = new THREE.IcosahedronGeometry(...args);
        break;
      case 'tor':
        g = new THREE.TorusGeometry(...args);
        break;
      default:
        g = new THREE.BoxGeometry(...args);
    }
    geoCache.set(key, g);
  }
  return g;
}

const matCache = new Map();
export function getMat(color, o = {}) {
  const key = [
    color,
    o.rough ?? 0.72,
    o.metal ?? 0.08,
    o.emissive ?? '',
    o.ei ?? 0,
    o.basic ? 'b' : 's',
    o.opacity ?? 1,
    o.side ? 'd' : 'f',
  ].join('|');
  let m = matCache.get(key);
  if (!m) {
    const transparent = (o.opacity ?? 1) < 1;
    if (o.basic) {
      m = new THREE.MeshBasicMaterial({
        color,
        transparent,
        opacity: o.opacity ?? 1,
        side: o.side ? THREE.DoubleSide : THREE.FrontSide,
      });
    } else {
      m = new THREE.MeshStandardMaterial({
        color,
        roughness: o.rough ?? 0.72,
        metalness: o.metal ?? 0.08,
        emissive: o.emissive ?? '#000000',
        emissiveIntensity: o.ei ?? 0,
        transparent,
        opacity: o.opacity ?? 1,
        side: o.side ? THREE.DoubleSide : THREE.FrontSide,
      });
    }
    matCache.set(key, m);
  }
  return m;
}

const HIT_MAT = new THREE.MeshBasicMaterial({
  transparent: true,
  opacity: 0,
  depthWrite: false,
  colorWrite: false,
});

/* ------------------------------------------------------------------ */
/* Tiny building blocks                                                */
/* ------------------------------------------------------------------ */

function Part({ shape = 'box', args, color, p, r, s, cast = true, ...o }) {
  return (
    <mesh
      geometry={getGeo(shape, args)}
      material={getMat(color, o)}
      position={p}
      rotation={r}
      scale={s}
      castShadow={cast && !o.basic}
      receiveShadow={!o.basic}
    />
  );
}

/** Tapered cylinder bone / limb spanning world-local point `a` -> `b`. */
function Limb({ a, b, r0 = 0.03, r1, color, ...o }) {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const d = vb.clone().sub(va);
  const len = Math.max(0.001, Math.round(d.length() * 1000) / 1000);
  const quat = new THREE.Quaternion().setFromUnitVectors(Y_AXIS, d.normalize());
  const mid = va.add(vb).multiplyScalar(0.5);
  return (
    <mesh
      geometry={getGeo('cyl', [r1 ?? r0, r0, len, 6])}
      material={getMat(color, o)}
      position={[mid.x, mid.y, mid.z]}
      quaternion={quat}
      castShadow
      receiveShadow
    />
  );
}

function Eye({ p, r = 0.019, color }) {
  return <Part shape="sph" args={[r, 8, 8]} color={color} p={p} basic cast={false} />;
}

/* ------------------------------------------------------------------ */
/* Weapons & shields                                                   */
/* ------------------------------------------------------------------ */

const WOOD = '#734926';
const IRON = '#8d939c';
const STEEL = '#dce4ee';
const RUST = '#8a6a4a';

/** Hand-held props. Grip at local origin, blade / shaft extends along +Y. */
function Weapon({ kind, c, p, r, s = 1 }) {
  let body = null;
  switch (kind) {
    case 'scimitar':
    case 'blade':
    case 'blade_rusty': {
      const blade = kind === 'blade' ? RUST : c.metal || STEEL;
      body = (
        <>
          <Part shape="cyl" args={[0.015, 0.015, 0.1, 6]} color="#4e3420" p={[0, 0, 0]} rough={0.8} />
          <Part args={[0.075, 0.015, 0.03]} color={c.trim || '#b08d3c'} p={[0, 0.055, 0]} metal={0.6} />
          <Part args={[0.03, 0.14, 0.012]} color={blade} p={[0, 0.13, 0]} r={[0, 0, -0.08]} metal={0.85} rough={0.3} />
          <Part args={[0.036, 0.13, 0.012]} color={blade} p={[0.03, 0.26, 0]} r={[0, 0, -0.38]} metal={0.85} rough={0.3} />
        </>
      );
      break;
    }
    case 'shortsword':
    case 'dagger':
    case 'longsword': {
      const len = kind === 'dagger' ? 0.14 : kind === 'longsword' ? 0.4 : 0.26;
      const wide = kind === 'longsword' ? 0.044 : 0.034;
      body = (
        <>
          <Part shape="cyl" args={[0.015, 0.015, 0.1, 6]} color="#3b2a1d" p={[0, 0, 0]} rough={0.8} />
          <Part args={[wide * 3.2, 0.015, 0.03]} color={c.trim || '#b08d3c'} p={[0, 0.055, 0]} metal={0.6} />
          <Part args={[wide, len, 0.012]} color={c.metal || STEEL} p={[0, 0.06 + len / 2, 0]} metal={0.85} rough={0.28} />
          <Part shape="cone" args={[wide / 1.4, 0.05, 4]} color={c.metal || STEEL} p={[0, 0.06 + len + 0.02, 0]} r={[0, PI / 4, 0]} metal={0.85} rough={0.28} />
        </>
      );
      break;
    }
    case 'shortbow':
    case 'longbow': {
      const rad = kind === 'longbow' ? 0.23 : 0.17;
      body = (
        <group rotation={[0, 0, -PI / 2]}>
          <Part shape="tor" args={[rad, 0.013, 6, 14, PI]} color={WOOD} rough={0.78} />
          <Part shape="cyl" args={[0.0035, 0.0035, rad * 2, 4]} color="#e2e8f0" p={[0, 0, 0]} r={[0, 0, 0]} basic cast={false} />
        </group>
      );
      break;
    }
    case 'crossbow':
      body = (
        <group rotation={[PI / 2, 0, 0]}>
          <Part args={[0.04, 0.28, 0.04]} color="#5a3a22" p={[0, 0.1, 0]} rough={0.8} />
          <Part args={[0.3, 0.025, 0.025]} color={IRON} p={[0, 0.22, 0]} metal={0.6} />
          <Part args={[0.28, 0.006, 0.006]} color="#e2e8f0" p={[0, 0.16, 0]} basic cast={false} />
        </group>
      );
      break;
    case 'sling':
      body = (
        <>
          <Part shape="cyl" args={[0.006, 0.006, 0.22, 4]} color="#a1805a" p={[0, 0.08, 0]} />
          <Part shape="sph" args={[0.032, 8, 8]} color="#78716c" p={[0, 0.2, 0]} />
        </>
      );
      break;
    case 'javelin':
    case 'spear':
      body = (
        <>
          <Part shape="cyl" args={[0.012, 0.014, kind === 'spear' ? 0.75 : 0.6, 6]} color={WOOD} p={[0, 0.2, 0]} rough={0.8} />
          <Part shape="cone" args={[0.026, 0.09, 5]} color={c.metal || STEEL} p={[0, kind === 'spear' ? 0.62 : 0.54, 0]} metal={0.85} rough={0.3} />
        </>
      );
      break;
    case 'morningstar': {
      const spikes = [
        [0.085, 0, 0, 0, 0, -PI / 2],
        [-0.085, 0, 0, 0, 0, PI / 2],
        [0, 0.085, 0, 0, 0, 0],
        [0, 0, 0.085, PI / 2, 0, 0],
        [0, 0, -0.085, -PI / 2, 0, 0],
      ];
      body = (
        <>
          <Part shape="cyl" args={[0.02, 0.022, 0.34, 6]} color={WOOD} p={[0, 0.12, 0]} rough={0.8} />
          <group position={[0, 0.34, 0]}>
            <Part shape="sph" args={[0.075, 10, 8]} color={IRON} metal={0.7} rough={0.4} />
            {spikes.map((sp, i) => (
              <Part key={`ms${i}`} shape="cone" args={[0.022, 0.07, 5]} color="#b8bec7" metal={0.8} rough={0.3} p={[sp[0], sp[1], sp[2]]} r={[sp[3], sp[4], sp[5]]} />
            ))}
          </group>
        </>
      );
      break;
    }
    case 'greatclub':
    case 'club':
      body = (
        <>
          <Part shape="cyl" args={[kind === 'club' ? 0.05 : 0.075, 0.028, kind === 'club' ? 0.34 : 0.55, 7]} color="#6b4a2b" p={[0, kind === 'club' ? 0.12 : 0.22, 0]} rough={0.9} />
          {kind === 'greatclub' &&
            [0, 1, 2, 3, 4].map((i) => (
              <Part key={`gc${i}`} shape="cone" args={[0.018, 0.06, 5]} color="#b8bec7" metal={0.8} p={[Math.cos(i * 1.256) * 0.075, 0.38 + (i % 2) * 0.08, Math.sin(i * 1.256) * 0.075]} r={[Math.sin(i * 1.256) * 1.2, 0, -Math.cos(i * 1.256) * 1.2]} />
            ))}
        </>
      );
      break;
    case 'greataxe':
      body = (
        <>
          <Part shape="cyl" args={[0.02, 0.022, 0.62, 6]} color={WOOD} p={[0, 0.2, 0]} rough={0.8} />
          <Part args={[0.2, 0.17, 0.018]} color="#b8bec7" metal={0.85} rough={0.3} p={[0.1, 0.46, 0]} />
          <Part args={[0.16, 0.13, 0.018]} color="#b8bec7" metal={0.85} rough={0.3} p={[-0.08, 0.46, 0]} />
          <Part shape="cone" args={[0.03, 0.08, 5]} color={IRON} metal={0.8} p={[0, 0.54, 0]} />
        </>
      );
      break;
    case 'staff':
      body = (
        <>
          <Part shape="cyl" args={[0.016, 0.02, 0.72, 6]} color="#3a2a22" p={[0, 0.3, 0]} rough={0.85} />
          <Part shape="tor" args={[0.05, 0.012, 6, 12]} color={c.trim || '#a78bfa'} metal={0.7} p={[0, 0.66, 0]} r={[PI / 2, 0, 0]} />
          <Part shape="oct" args={[0.058, 0]} color={c.eye || '#e879f9'} emissive={c.eye || '#e879f9'} ei={1.1} p={[0, 0.7, 0]} s={[1, 1.5, 1]} rough={0.2} />
        </>
      );
      break;
    case 'spider_staff':
      body = (
        <>
          <Part shape="cyl" args={[0.016, 0.02, 0.72, 6]} color="#1f1b2e" p={[0, 0.3, 0]} rough={0.85} />
          <group position={[0, 0.72, 0]}>
            <Part shape="sph" args={[0.05, 8, 8]} color="#6d28d9" emissive="#a855f7" ei={0.9} p={[0, 0.02, 0]} s={[1, 0.8, 1.2]} />
            <Part shape="sph" args={[0.032, 8, 8]} color="#4c1d95" emissive="#c084fc" ei={0.7} p={[0, 0.03, 0.06]} />
            {[-1, 1].flatMap((side) =>
              [0, 1, 2, 3].map((i) => (
                <Limb key={`sl${side}${i}`} a={[side * 0.03, 0.02, (i - 1.5) * 0.02]} b={[side * 0.12, -0.02 + (i % 2) * 0.05, (i - 1.5) * 0.06]} r0={0.006} color="#c4b5fd" emissive="#a855f7" ei={0.6} />
              ))
            )}
          </group>
        </>
      );
      break;
    case 'fists':
    case 'claws':
    default:
      body = null;
  }
  if (!body) return null;
  return (
    <group position={p} rotation={r} scale={s}>
      {body}
    </group>
  );
}

function RoundShield({ p, r, radius = 0.15, color = WOOD, rim = IRON, notch = false, boss = true }) {
  return (
    <group position={p} rotation={r}>
      <Part shape="cyl" args={[radius, radius, 0.035, 14]} color={color} r={[PI / 2, 0, 0]} rough={0.82} />
      <Part shape="tor" args={[radius, 0.012, 5, 16]} color={rim} metal={0.7} rough={0.4} p={[0, 0, 0.018]} />
      {boss && <Part shape="cone" args={[0.04, 0.05, 8]} color={rim} metal={0.8} rough={0.35} p={[0, 0, 0.05]} r={[PI / 2, 0, 0]} />}
      {notch && <Part args={[0.05, 0.05, 0.04]} color="#2a2018" p={[radius * 0.62, radius * 0.55, 0]} r={[0, 0, 0.7]} />}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Pedestals                                                           */
/* ------------------------------------------------------------------ */

const STANDARD_TOP = 0.12;
const BOSS_TOP = 0.215;

/** Standard crimson-enamel bevelled tabletop base. */
function StandardPedestal({ palette }) {
  return (
    <>
      <Part shape="cyl" args={[0.35, 0.41, 0.11, 28]} color="#8c1d1d" p={[0, 0.055, 0]} rough={0.46} metal={0.24} />
      <Part shape="cyl" args={[0.37, 0.4, 0.012, 28]} color={palette.trim || '#b08d3c'} p={[0, 0.112, 0]} rough={0.35} metal={0.6} cast={false} />
      <Part shape="cyl" args={[0.31, 0.33, 0.02, 24]} color="#262322" p={[0, 0.11, 0]} rough={0.88} cast={false} />
    </>
  );
}

/** Ornate brass-and-crimson bevelled boss pedestal with studs and a stepped plinth. */
function BossPedestal() {
  const studs = [];
  for (let i = 0; i < 10; i += 1) {
    const a = (i / 10) * PI * 2;
    studs.push([Math.cos(a) * 0.485, 0.08, Math.sin(a) * 0.485]);
  }
  return (
    <>
      <Part shape="cyl" args={[0.46, 0.5, 0.1, 32]} color="#4a0e0e" p={[0, 0.05, 0]} rough={0.4} metal={0.3} />
      <Part shape="cyl" args={[0.5, 0.5, 0.03, 32]} color="#c9a14a" p={[0, 0.115, 0]} rough={0.24} metal={0.88} />
      <Part shape="cyl" args={[0.4, 0.46, 0.06, 32]} color="#8c1d1d" p={[0, 0.16, 0]} rough={0.38} metal={0.34} />
      <Part shape="tor" args={[0.42, 0.017, 6, 36]} color="#e0b858" p={[0, 0.19, 0]} r={[PI / 2, 0, 0]} rough={0.22} metal={0.9} />
      <Part shape="cyl" args={[0.37, 0.39, 0.02, 28]} color="#1f1a17" p={[0, 0.205, 0]} rough={0.9} cast={false} />
      {studs.map((s, i) => (
        <Part key={`st${i}`} shape="sph" args={[0.024, 8, 6]} color="#e8c16a" p={s} rough={0.2} metal={0.92} />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Archetype: GOBLIN                                                   */
/* ------------------------------------------------------------------ */

function GoblinMini({ spec }) {
  const { palette: c, variant, weapon } = spec;
  const kobold = variant === 'kobold';
  const boss = variant === 'goblin_boss';
  const bow = weapon === 'shortbow' || weapon === 'longbow';
  const sling = weapon === 'sling';
  const handR = [0.19, 0.2, 0.15];
  const handL = [-0.19, 0.2, 0.15];
  return (
    <group scale={1.45}>
      <Part shape="cyl" args={[0.044, 0.038, 0.19, 8]} color={c.cloth} p={[-0.085, 0.1, 0.02]} r={[0.15, 0, -0.08]} rough={0.85} />
      <Part shape="cyl" args={[0.044, 0.038, 0.19, 8]} color={c.cloth} p={[0.085, 0.1, -0.02]} r={[-0.12, 0, 0.08]} rough={0.85} />
      <Part args={[0.075, 0.03, 0.12]} color="#2a1f18" p={[-0.09, 0.015, 0.05]} rough={0.9} />
      <Part args={[0.075, 0.03, 0.12]} color="#2a1f18" p={[0.09, 0.015, 0.02]} rough={0.9} />
      <Part shape="dod" args={[0.16, 0]} color={c.accent} p={[0, 0.27, 0.02]} r={[0.34, 0, 0]} s={[1, 1.08, 0.9]} rough={0.85} />
      <Part shape="cone" args={[0.19, 0.38, 7]} color={c.cloth} p={[0, 0.26, -0.065]} r={[0.42, 0, 0]} rough={0.9} />
      {boss && <Part shape="tor" args={[0.15, 0.02, 6, 14]} color={c.accent} p={[0, 0.25, 0.02]} r={[PI / 2 + 0.35, 0, 0]} rough={0.6} />}
      {kobold && <Part shape="cone" args={[0.04, 0.3, 6]} color={c.body} p={[0, 0.07, -0.26]} r={[-1.35, 0, 0]} />}

      <group position={[0, 0.43, 0.085]} rotation={[0.15, 0, 0]}>
        <Part shape="dod" args={[0.11, 1]} color={c.body} rough={0.68} />
        {!kobold && <Part shape="cone" args={[0.132, 0.2, 7]} color={c.cloth} p={[0, 0.036, -0.03]} r={[-0.35, 0, 0]} rough={0.88} />}
        {kobold ? (
          <>
            <Part args={[0.08, 0.06, 0.1]} color={c.body} p={[0, -0.02, 0.1]} />
            <Part shape="cone" args={[0.022, 0.1, 5]} color={c.trim} p={[-0.06, 0.12, -0.02]} r={[-0.3, 0, 0.35]} />
            <Part shape="cone" args={[0.022, 0.1, 5]} color={c.trim} p={[0.06, 0.12, -0.02]} r={[-0.3, 0, -0.35]} />
          </>
        ) : (
          <>
            <Part shape="cone" args={[0.036, 0.165, 5]} color={c.body} p={[-0.145, 0.018, -0.01]} r={[0, 0, 1.18]} />
            <Part shape="cone" args={[0.036, 0.165, 5]} color={c.body} p={[0.145, 0.018, -0.01]} r={[0, 0, -1.18]} />
            <Part shape="cone" args={[0.02, 0.06, 5]} color={c.body} p={[0, -0.005, 0.11]} r={[PI / 2, 0, 0]} />
          </>
        )}
        <Part shape="cone" args={[0.009, 0.03, 4]} color="#f5f5dc" p={[-0.03, -0.055, 0.09]} r={[PI, 0, 0]} />
        <Part shape="cone" args={[0.009, 0.03, 4]} color="#f5f5dc" p={[0.03, -0.055, 0.09]} r={[PI, 0, 0]} />
        <Eye p={[-0.04, 0.012, 0.098]} color={c.eye} />
        <Eye p={[0.04, 0.012, 0.098]} color={c.eye} />
        {boss &&
          [-0.05, 0, 0.05].map((x, i) => (
            <Part key={`cr${i}`} shape="cone" args={[0.018, 0.07 + (i === 1 ? 0.03 : 0), 4]} color={c.trim} metal={0.8} rough={0.3} p={[x, 0.12, 0.0]} />
          ))}
      </group>

      <Limb a={[-0.1, 0.32, 0.04]} b={handL} r0={0.03} color={c.body} />
      <Limb a={[0.1, 0.32, 0.04]} b={handR} r0={0.03} color={c.body} />

      {bow ? (
        <Weapon kind={weapon} c={c} p={handL} r={[0, -PI / 2, 0]} s={1} />
      ) : sling ? (
        <Weapon kind="sling" c={c} p={handR} r={[0.3, 0, 0]} />
      ) : (
        <>
          <Weapon kind={weapon} c={c} p={handR} r={[0.95, 0, -0.2]} />
          {boss && <Weapon kind="scimitar" c={c} p={handL} r={[0.95, 0, 0.2]} />}
        </>
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Archetype: BRUTE                                                    */
/* ------------------------------------------------------------------ */

function BruteGolem({ spec }) {
  const c = spec.palette;
  return (
    <group>
      <Part args={[0.17, 0.3, 0.17]} color={c.cloth} p={[-0.11, 0.17, 0]} rough={0.95} />
      <Part args={[0.17, 0.3, 0.17]} color={c.cloth} p={[0.11, 0.17, 0]} rough={0.95} />
      <Part args={[0.5, 0.36, 0.3]} color={c.body} p={[0, 0.5, 0]} rough={0.95} />
      <Part args={[0.38, 0.08, 0.26]} color={c.accent} p={[0, 0.34, 0.01]} rough={0.95} />
      <Part args={[0.2, 0.2, 0.2]} color={c.body} p={[0, 0.78, 0.02]} rough={0.95} />
      <Part args={[0.15, 0.03, 0.02]} color={c.eye} p={[0, 0.8, 0.125]} basic cast={false} />
      <Part args={[0.15, 0.3, 0.15]} color={c.body} p={[-0.34, 0.5, 0.02]} rough={0.95} />
      <Part args={[0.15, 0.3, 0.15]} color={c.body} p={[0.34, 0.5, 0.02]} rough={0.95} />
      <Part args={[0.2, 0.2, 0.2]} color={c.accent} p={[-0.36, 0.28, 0.08]} rough={0.95} />
      <Part args={[0.2, 0.2, 0.2]} color={c.accent} p={[0.36, 0.28, 0.08]} rough={0.95} />
      <Part args={[0.06, 0.2, 0.01]} color={c.eye} p={[0, 0.5, 0.155]} basic cast={false} />
    </group>
  );
}

function BruteMimic({ spec }) {
  const c = spec.palette;
  return (
    <group>
      <Part args={[0.6, 0.26, 0.42]} color={c.body} p={[0, 0.16, 0]} rough={0.85} />
      <Part args={[0.62, 0.04, 0.44]} color={c.accent} metal={0.7} rough={0.3} p={[0, 0.3, 0]} />
      <group position={[0, 0.3, -0.2]} rotation={[-0.95, 0, 0]}>
        <Part args={[0.6, 0.06, 0.4]} color={c.body} p={[0, 0.03, 0.2]} rough={0.85} />
        <Part args={[0.62, 0.03, 0.04]} color={c.accent} metal={0.7} rough={0.3} p={[0, 0.06, 0.38]} />
      </group>
      {[-0.22, -0.11, 0, 0.11, 0.22].map((x, i) => (
        <Part key={`mt${i}`} shape="cone" args={[0.035, 0.1, 5]} color="#f5f5dc" p={[x, 0.34, 0.2]} r={[PI, 0, 0]} />
      ))}
      {[-0.2, -0.1, 0, 0.1, 0.2].map((x, i) => (
        <Part key={`mb${i}`} shape="cone" args={[0.03, 0.08, 5]} color="#f5f5dc" p={[x, 0.27, 0.2]} />
      ))}
      <Part args={[0.2, 0.03, 0.34]} color="#be3b4a" p={[0, 0.3, 0.12]} rough={0.5} />
      <Eye p={[-0.15, 0.5, -0.05]} r={0.03} color={c.eye} />
      <Eye p={[0.15, 0.5, -0.05]} r={0.03} color={c.eye} />
      <Part shape="cone" args={[0.08, 0.25, 6]} color="#be3b4a" p={[0.25, 0.1, 0.3]} r={[PI / 2.2, 0, -0.4]} rough={0.5} />
    </group>
  );
}

function BruteCube({ spec }) {
  const c = spec.palette;
  return (
    <group>
      <Part args={[0.62, 0.6, 0.62]} color={c.body} p={[0, 0.32, 0]} opacity={0.55} rough={0.1} metal={0.1} emissive={c.accent} ei={0.25} side />
      <Part args={[0.54, 0.52, 0.54]} color={c.accent} p={[0, 0.32, 0]} opacity={0.35} rough={0.1} emissive={c.accent} ei={0.2} side cast={false} />
      <Part shape="sph" args={[0.055, 8, 6]} color="#e5e7eb" p={[0.12, 0.38, 0.05]} />
      <Part args={[0.09, 0.14, 0.04]} color="#f5f5dc" p={[-0.14, 0.26, -0.08]} r={[0.2, 0.4, 0.3]} />
      <Part shape="cyl" args={[0.02, 0.02, 0.2, 5]} color="#9ca3af" metal={0.8} p={[0.02, 0.5, -0.1]} r={[0.2, 0, 0.9]} />
    </group>
  );
}

function BruteMini({ spec }) {
  const { palette: c, variant, weapon } = spec;
  if (variant === 'golem') return <BruteGolem spec={spec} />;
  if (variant === 'mimic') return <BruteMimic spec={spec} />;
  if (variant === 'cube') return <BruteCube spec={spec} />;

  const isArmor = variant === 'armor';
  const isGargoyle = variant === 'gargoyle';
  const fur = variant === 'bugbear';
  const hob = variant === 'hobgoblin';
  const orc = variant === 'orc';
  const ogre = variant === 'ogre';
  const troll = variant === 'troll';
  const hasShield = fur || hob || isArmor;
  const skin = isArmor ? c.body : c.body;
  const belly = ogre ? 1.3 : 1.1;
  const armLen = troll ? 0.18 : 0;
  const handR = [0.36, 0.4 - armLen, 0.2];
  const handL = [-0.34, 0.42 - armLen, 0.14];
  const headScale = ogre ? 0.82 : 1;
  const crouch = isGargoyle ? 0.3 : 0;

  return (
    <group rotation={[crouch * 0.4, 0, 0]}>
      <Part shape="cyl" args={[0.075, 0.065, 0.3, 8]} color={isArmor ? c.body : c.cloth} p={[-0.1, 0.17, 0]} metal={isArmor ? 0.7 : 0.08} rough={isArmor ? 0.4 : 0.85} />
      <Part shape="cyl" args={[0.075, 0.065, 0.3, 8]} color={isArmor ? c.body : c.cloth} p={[0.1, 0.17, 0]} metal={isArmor ? 0.7 : 0.08} rough={isArmor ? 0.4 : 0.85} />
      <Part args={[0.13, 0.06, 0.2]} color="#2b1f16" p={[-0.1, 0.03, 0.04]} rough={0.9} />
      <Part args={[0.13, 0.06, 0.2]} color="#2b1f16" p={[0.1, 0.03, 0.04]} rough={0.9} />

      {/* torso */}
      <Part shape="sph" args={[0.22, 12, 10]} color={skin} p={[0, 0.5, 0]} s={[1.15, belly, 0.88]} rough={isArmor ? 0.4 : 0.78} metal={isArmor ? 0.7 : 0.05} />
      {!isArmor && !ogre && !troll && !isGargoyle && !orc && (
        <Part shape="cyl" args={[0.2, 0.23, 0.3, 9]} color={hob ? c.accent : c.cloth} p={[0, 0.47, 0]} s={[1.15, 1, 0.82]} rough={hob ? 0.35 : 0.9} metal={hob ? 0.6 : 0.05} />
      )}
      {orc && <Part shape="cyl" args={[0.2, 0.23, 0.24, 9]} color={c.cloth} p={[0, 0.44, 0]} s={[1.15, 1, 0.82]} rough={0.9} />}
      {(ogre || troll) && <Part shape="cyl" args={[0.18, 0.22, 0.1, 9]} color={c.cloth} p={[0, 0.3, 0]} s={[1.2, 1, 0.9]} rough={0.9} />}
      {isArmor && <Part args={[0.36, 0.3, 0.2]} color={c.accent} p={[0, 0.5, 0.06]} metal={0.75} rough={0.35} />}
      {hob && (
        <>
          <Part args={[0.3, 0.2, 0.06]} color="#7f1d1d" metal={0.6} rough={0.3} p={[0, 0.54, 0.17]} />
          <Part args={[0.34, 0.04, 0.24]} color={c.trim} metal={0.8} rough={0.25} p={[0, 0.35, 0.02]} />
        </>
      )}
      {fur && (
        <>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * PI * 2;
            return (
              <Part key={`fm${i}`} shape="cone" args={[0.05, 0.16, 5]} color={c.accent} p={[Math.cos(a) * 0.16, 0.66, Math.sin(a) * 0.14]} r={[Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9]} rough={0.95} />
            );
          })}
          {[-0.12, 0, 0.12].map((x, i) => (
            <Part key={`fh${i}`} shape="cone" args={[0.06, 0.18, 5]} color={c.cloth} p={[x, 0.36, 0.14]} r={[PI, 0, 0]} rough={0.95} />
          ))}
        </>
      )}
      {troll && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <Part key={`tm${i}`} shape="cone" args={[0.04, 0.1, 5]} color="#4f7a3c" p={[-0.1 + i * 0.07, 0.72, -0.12]} r={[-0.8, 0, 0]} />
          ))}
        </>
      )}

      {/* shoulders & pauldrons */}
      {(fur || orc || hob) && (
        <>
          <Part shape="sph" args={[0.12, 10, 8]} color={hob ? c.accent : IRON} metal={0.7} rough={0.4} p={[0.28, 0.66, 0]} s={[1.15, 0.75, 1]} />
          <Part shape="sph" args={[0.12, 10, 8]} color={hob ? c.accent : IRON} metal={0.7} rough={0.4} p={[-0.28, 0.66, 0]} s={[1.15, 0.75, 1]} />
          {!hob &&
            [0, 1, 2].map((i) => (
              <Part key={`sp${i}`} shape="cone" args={[0.03, 0.12, 5]} color="#b8bec7" metal={0.85} rough={0.3} p={[0.28 + (i - 1) * 0.07, 0.74, (i - 1) * 0.05]} r={[(i - 1) * 0.3, 0, -0.25 - (i - 1) * 0.1]} />
            ))}
        </>
      )}
      {!(fur || orc || hob) && (
        <>
          <Part shape="sph" args={[0.1, 8, 8]} color={isArmor ? c.accent : skin} metal={isArmor ? 0.7 : 0.05} p={[0.28, 0.65, 0]} />
          <Part shape="sph" args={[0.1, 8, 8]} color={isArmor ? c.accent : skin} metal={isArmor ? 0.7 : 0.05} p={[-0.28, 0.65, 0]} />
        </>
      )}

      {/* head */}
      <group position={[0, 0.8, 0.04]} scale={headScale}>
        {isArmor ? (
          <>
            <Part shape="sph" args={[0.12, 10, 8]} color={c.body} metal={0.75} rough={0.35} s={[1, 1.1, 1]} />
            <Part args={[0.14, 0.03, 0.03]} color={c.eye} p={[0, 0.0, 0.115]} basic cast={false} />
            <Part shape="cone" args={[0.03, 0.2, 5]} color={c.trim} metal={0.7} p={[0, 0.17, -0.02]} />
          </>
        ) : (
          <>
            <Part shape="dod" args={[0.12, 1]} color={skin} s={[1.1, 0.95, 1]} rough={0.72} />
            <Part args={[0.2, 0.04, 0.05]} color={c.cloth} p={[0, 0.03, 0.1]} rough={0.9} />
            <Part args={[0.13, 0.06, 0.1]} color={skin} p={[0, -0.09, 0.07]} rough={0.72} />
            <Eye p={[-0.045, 0.01, 0.11]} r={0.02} color={c.eye} />
            <Eye p={[0.045, 0.01, 0.11]} r={0.02} color={c.eye} />
            {(orc || ogre || fur || troll || isGargoyle) && (
              <>
                <Part shape="cone" args={[0.025, 0.09, 5]} color="#f5f0d6" p={[-0.06, -0.07, 0.12]} r={[0.2, 0, 0.1]} />
                <Part shape="cone" args={[0.025, 0.09, 5]} color="#f5f0d6" p={[0.06, -0.07, 0.12]} r={[0.2, 0, -0.1]} />
              </>
            )}
            {(fur || hob || orc) && (
              <>
                <Part shape="cone" args={[0.04, 0.12, 5]} color={skin} p={[-0.15, 0.04, 0]} r={[0, 0, 1.2]} />
                <Part shape="cone" args={[0.04, 0.12, 5]} color={skin} p={[0.15, 0.04, 0]} r={[0, 0, -1.2]} />
              </>
            )}
            {isGargoyle && (
              <>
                <Part shape="cone" args={[0.03, 0.14, 5]} color="#374151" p={[-0.07, 0.14, -0.02]} r={[-0.3, 0, 0.3]} />
                <Part shape="cone" args={[0.03, 0.14, 5]} color="#374151" p={[0.07, 0.14, -0.02]} r={[-0.3, 0, -0.3]} />
              </>
            )}
            {troll && <Part shape="cone" args={[0.04, 0.09, 5]} color={skin} p={[0, -0.01, 0.14]} r={[PI / 2, 0, 0]} />}
            {orc && <Part shape="cone" args={[0.04, 0.1, 5]} color={c.cloth} p={[0, 0.15, -0.06]} r={[-0.3, 0, 0]} />}
          </>
        )}
        {hob && (
          <>
            <Part shape="cyl" args={[0.125, 0.13, 0.09, 12]} color={IRON} metal={0.75} rough={0.35} p={[0, 0.07, 0]} />
            <Part args={[0.025, 0.1, 0.2]} color="#b91c1c" p={[0, 0.17, -0.02]} rough={0.6} />
          </>
        )}
      </group>

      {/* arms */}
      <Limb a={[0.27, 0.62, 0]} b={handR} r0={troll ? 0.055 : 0.065} r1={0.075} color={isArmor ? c.body : skin} metal={isArmor ? 0.7 : 0.05} />
      <Limb a={[-0.27, 0.62, 0]} b={handL} r0={troll ? 0.055 : 0.065} r1={0.075} color={isArmor ? c.body : skin} metal={isArmor ? 0.7 : 0.05} />
      <Part shape="sph" args={[0.075, 8, 8]} color={skin} p={handR} metal={isArmor ? 0.7 : 0.05} />
      <Part shape="sph" args={[0.075, 8, 8]} color={skin} p={handL} metal={isArmor ? 0.7 : 0.05} />
      {(troll || isGargoyle) &&
        [-0.03, 0, 0.03].flatMap((dx) => [
          <Part key={`tcr${dx}`} shape="cone" args={[0.015, 0.09, 4]} color="#e5e5d0" p={[handR[0] + dx, handR[1] - 0.04, handR[2] + 0.07]} r={[PI / 2.4, 0, 0]} />,
          <Part key={`tcl${dx}`} shape="cone" args={[0.015, 0.09, 4]} color="#e5e5d0" p={[handL[0] + dx, handL[1] - 0.04, handL[2] + 0.07]} r={[PI / 2.4, 0, 0]} />,
        ])}
      {isGargoyle &&
        [-1, 1].map((side) => (
          <group key={`gw${side}`} position={[side * 0.1, 0.62, -0.14]} rotation={[0.2, side * 0.5, side * -0.6]}>
            <Part shape="cone" args={[0.16, 0.42, 3]} color="#4b5563" r={[0, 0, side * -PI / 2.3]} p={[side * 0.18, 0.1, 0]} s={[1, 1, 0.25]} rough={0.9} />
          </group>
        ))}

      {weapon !== 'fists' && weapon !== 'claws' && weapon !== 'pseudopod' && (
        <Weapon kind={weapon} c={c} p={handR} r={[0.75, 0, -0.12]} s={1.35} />
      )}
      {hasShield && (
        <RoundShield
          p={[-0.43, 0.44, 0.16]}
          r={[0, -0.25, 0]}
          radius={0.17}
          color={hob ? '#7f1d1d' : isArmor ? c.accent : WOOD}
          rim={hob ? c.trim : IRON}
        />
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Archetype: WOLF (quadrupeds: wolves, dire wolves, rats, owlbears…)  */
/* ------------------------------------------------------------------ */

function WolfMini({ spec }) {
  const { palette: c, variant } = spec;
  const rat = variant === 'rat';
  const owlbear = variant === 'owlbear';
  const displacer = variant === 'displacer';
  const hell = variant === 'hellhound';
  const dire = variant === 'dire_wolf';
  const bulk = owlbear ? 1.25 : 1;
  const legs = [
    [-1, 0.2],
    [1, 0.2],
    [-1, -0.22],
    [1, -0.22],
  ];
  return (
    <group scale={bulk}>
      <Part shape="sph" args={[0.2, 12, 10]} color={c.body} p={[0, 0.3, -0.02]} s={[0.85, 0.85, 1.5]} rough={0.9} />
      <Part shape="sph" args={[0.17, 10, 8]} color={c.body} p={[0, 0.33, 0.18]} s={[0.98, 1.08, 1]} rough={0.9} />
      <Part shape="sph" args={[0.16, 10, 8]} color={c.body} p={[0, 0.3, -0.24]} rough={0.9} />
      <Part shape="sph" args={[0.15, 10, 8]} color={c.cloth} p={[0, 0.25, 0.04]} s={[0.8, 0.7, 1.5]} rough={0.9} cast={false} />
      {owlbear && <Part shape="sph" args={[0.18, 10, 8]} color={c.body} p={[0, 0.45, 0.14]} s={[1.1, 0.85, 1]} rough={0.95} />}

      {legs.map(([side, z], i) => (
        <group key={`wl${i}`}>
          <Limb a={[side * 0.1, 0.3, z]} b={[side * 0.11, 0.14, z + (z > 0 ? 0.03 : -0.04)]} r0={0.058} r1={0.07} color={c.body} rough={0.9} />
          <Limb a={[side * 0.11, 0.14, z + (z > 0 ? 0.03 : -0.04)]} b={[side * 0.11, 0.02, z + 0.04]} r0={0.035} r1={0.045} color={c.accent} rough={0.9} />
          <Part args={[0.07, 0.03, 0.1]} color={c.accent} p={[side * 0.11, 0.015, z + 0.07]} rough={0.9} />
          {(owlbear || displacer) &&
            [-0.02, 0, 0.02].map((dx) => (
              <Part key={`cl${i}${dx}`} shape="cone" args={[0.009, 0.05, 4]} color="#ece4cc" p={[side * 0.11 + dx, 0.015, z + 0.13]} r={[PI / 2, 0, 0]} />
            ))}
        </group>
      ))}

      {!rat && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <Part key={`mn${i}`} shape="cone" args={[dire ? 0.04 : 0.035, dire ? 0.14 : 0.1, 4]} color={c.accent} p={[0, 0.44 + (i === 0 ? 0.02 : 0), 0.22 - i * 0.12]} r={[-0.45, 0, 0]} rough={0.9} />
          ))}
        </>
      )}
      {hell &&
        [0, 1, 2, 3].map((i) => (
          <Part key={`fl${i}`} shape="cone" args={[0.035, 0.16 + (i % 2) * 0.05, 5]} color={c.accent} p={[0, 0.5, 0.2 - i * 0.14]} basic cast={false} />
        ))}

      <Limb a={[0, 0.4, 0.2]} b={[0, 0.4, 0.34]} r0={0.1} r1={0.085} color={c.body} rough={0.9} />

      <group position={[0, 0.38, 0.4]} rotation={[0.28, 0, 0]}>
        <Part shape="sph" args={[0.09, 10, 8]} color={c.body} s={[1, 0.92, 1.1]} rough={0.88} />
        {owlbear ? (
          <>
            <Part shape="cone" args={[0.045, 0.1, 5]} color="#e8b64a" p={[0, -0.02, 0.12]} r={[PI / 2, 0, 0]} />
            <Part shape="sph" args={[0.05, 8, 8]} color="#e9e2cf" p={[-0.045, 0.03, 0.06]} s={[1, 1, 0.5]} />
            <Part shape="sph" args={[0.05, 8, 8]} color="#e9e2cf" p={[0.045, 0.03, 0.06]} s={[1, 1, 0.5]} />
          </>
        ) : rat ? (
          <>
            <Part shape="cone" args={[0.05, 0.14, 6]} color={c.cloth} p={[0, -0.025, 0.13]} r={[PI / 2, 0, 0]} />
            <Part shape="sph" args={[0.018, 6, 6]} color="#ef9aa0" p={[0, -0.02, 0.2]} />
          </>
        ) : (
          <>
            <Part shape="cone" args={[0.052, 0.17, 6]} color={c.cloth} p={[0, -0.035, 0.14]} r={[PI / 2 + 0.12, 0, 0]} />
            <Part shape="sph" args={[0.022, 6, 6]} color="#15151a" p={[0, -0.03, 0.225]} />
            <Part shape="cone" args={[0.008, 0.03, 4]} color="#f5f5f0" p={[-0.025, -0.07, 0.15]} r={[PI, 0, 0]} />
            <Part shape="cone" args={[0.008, 0.03, 4]} color="#f5f5f0" p={[0.025, -0.07, 0.15]} r={[PI, 0, 0]} />
          </>
        )}
        {rat ? (
          <>
            <Part shape="sph" args={[0.045, 8, 8]} color="#e8a8a8" p={[-0.06, 0.08, -0.02]} s={[1, 1, 0.4]} />
            <Part shape="sph" args={[0.045, 8, 8]} color="#e8a8a8" p={[0.06, 0.08, -0.02]} s={[1, 1, 0.4]} />
          </>
        ) : (
          <>
            <Part shape="cone" args={[0.038, dire ? 0.13 : 0.1, 4]} color={c.accent} p={[-0.055, 0.1, -0.02]} r={[-0.1, 0, 0.15]} />
            <Part shape="cone" args={[0.038, dire ? 0.13 : 0.1, 4]} color={c.accent} p={[0.055, 0.1, -0.02]} r={[-0.1, 0, -0.15]} />
          </>
        )}
        <Eye p={[-0.045, 0.028, 0.08]} r={0.017} color={c.eye} />
        <Eye p={[0.045, 0.028, 0.08]} r={0.017} color={c.eye} />
      </group>

      {rat ? (
        <Limb a={[0, 0.3, -0.36]} b={[0, 0.2, -0.56]} r0={0.025} r1={0.008} color="#e8a8a8" />
      ) : (
        <group position={[0, 0.34, -0.36]} rotation={[-0.95, 0, 0]}>
          <Part shape="cone" args={[0.075, 0.34, 6]} color={c.body} p={[0, 0.17, 0]} rough={0.92} r={[PI, 0, 0]} />
          <Part shape="sph" args={[0.05, 8, 6]} color={c.accent} p={[0, 0.3, 0]} rough={0.92} />
        </group>
      )}

      {displacer &&
        [-1, 1].map((side) => (
          <group key={`dt${side}`}>
            <Limb a={[side * 0.14, 0.5, 0.15]} b={[side * 0.28, 0.72, 0.28]} r0={0.025} r1={0.018} color={c.accent} emissive={c.accent} ei={0.35} />
            <Limb a={[side * 0.28, 0.72, 0.28]} b={[side * 0.3, 0.6, 0.46]} r0={0.018} r1={0.012} color={c.accent} emissive={c.accent} ei={0.35} />
            <Part shape="cone" args={[0.025, 0.07, 4]} color="#e2e8f0" p={[side * 0.3, 0.57, 0.5]} r={[PI / 2, 0, 0]} />
          </group>
        ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Archetype: UNDEAD                                                   */
/* ------------------------------------------------------------------ */

function SkeletonMini({ spec }) {
  const { palette: c, paletteKey, weapon } = spec;
  const wight = paletteKey === 'wight';
  const bow = weapon === 'shortbow';
  const bone = c.body;
  const handR = [0.17, 0.36, 0.15];
  const handL = [-0.17, 0.36, 0.15];
  return (
    <group scale={1.2}>
      <Part args={[0.17, 0.06, 0.09]} color={bone} p={[0, 0.3, 0]} rough={0.8} />
      {[-1, 1].map((side) => (
        <group key={`sk${side}`}>
          <Limb a={[side * 0.06, 0.3, 0]} b={[side * 0.07, 0.16, 0.02]} r0={0.018} color={bone} rough={0.8} />
          <Limb a={[side * 0.07, 0.16, 0.02]} b={[side * 0.07, 0.035, 0]} r0={0.015} color={bone} rough={0.8} />
          <Part args={[0.06, 0.025, 0.1]} color={bone} p={[side * 0.07, 0.013, 0.03]} rough={0.8} />
        </group>
      ))}
      <Limb a={[0, 0.32, 0]} b={[0, 0.6, 0]} r0={0.014} color={bone} rough={0.8} />
      {[0, 1, 2, 3].map((i) => (
        <Part key={`rb${i}`} shape="tor" args={[0.1 - i * 0.009, 0.0075, 5, 14]} color={bone} p={[0, 0.38 + i * 0.05, 0.005]} r={[PI / 2, 0, 0]} s={[1, 0.78, 1]} rough={0.8} />
      ))}
      <Part args={[0.025, 0.17, 0.015]} color={bone} p={[0, 0.5, 0.09]} rough={0.8} />
      <Part args={[0.26, 0.02, 0.025]} color={bone} p={[0, 0.6, 0.0]} rough={0.8} />
      <Part shape="sph" args={[0.075, 12, 10]} color={bone} p={[0, 0.69, 0.01]} s={[1, 1.05, 1.08]} rough={0.7} />
      <Part args={[0.06, 0.024, 0.05]} color={bone} p={[0, 0.63, 0.045]} rough={0.7} />
      <Part shape="sph" args={[0.021, 8, 8]} color="#0a0a0d" p={[-0.03, 0.7, 0.07]} cast={false} />
      <Part shape="sph" args={[0.021, 8, 8]} color="#0a0a0d" p={[0.03, 0.7, 0.07]} cast={false} />
      <Eye p={[-0.03, 0.7, 0.083]} r={0.008} color={c.eye} />
      <Eye p={[0.03, 0.7, 0.083]} r={0.008} color={c.eye} />
      <Part args={[0.012, 0.018, 0.01]} color="#0a0a0d" p={[0, 0.665, 0.085]} cast={false} />
      <Limb a={[-0.13, 0.6, 0]} b={[-0.16, 0.47, 0.05]} r0={0.013} color={bone} rough={0.8} />
      <Limb a={[-0.16, 0.47, 0.05]} b={handL} r0={0.012} color={bone} rough={0.8} />
      <Limb a={[0.13, 0.6, 0]} b={[0.16, 0.47, 0.05]} r0={0.013} color={bone} rough={0.8} />
      <Limb a={[0.16, 0.47, 0.05]} b={handR} r0={0.012} color={bone} rough={0.8} />
      {wight && (
        <>
          <Part shape="cyl" args={[0.12, 0.15, 0.22, 9]} color={c.accent} p={[0, 0.47, 0]} metal={0.6} rough={0.4} s={[1, 1, 0.7]} />
          <Part shape="cone" args={[0.2, 0.5, 8]} color={c.cloth} p={[0, 0.3, -0.07]} r={[0.08, 0, 0]} rough={0.9} />
          <Part shape="tor" args={[0.075, 0.012, 5, 12]} color={c.trim} p={[0, 0.77, 0.01]} r={[PI / 2, 0, 0]} metal={0.8} rough={0.3} />
        </>
      )}
      {bow ? (
        <Weapon kind="shortbow" c={c} p={handL} r={[0, -PI / 2, 0]} />
      ) : (
        <>
          <Weapon kind={wight ? 'longsword' : 'blade'} c={wight ? { ...c, metal: '#94a3b8' } : c} p={handR} r={[0.95, 0, -0.2]} />
          <RoundShield p={[-0.2, 0.36, 0.17]} r={[0, -0.3, 0]} radius={0.1} color="#6b5a45" rim="#7a6a55" notch />
        </>
      )}
    </group>
  );
}

function ZombieMini({ spec }) {
  const { palette: c, paletteKey } = spec;
  const mummy = paletteKey === 'mummy';
  const vampire = paletteKey === 'vampire';
  const nothic = paletteKey === 'nothic';
  const ghoulish = spec.variant === 'ghoul';
  const claw = ghoulish ? 0.09 : 0.055;
  return (
    <group scale={1.15}>
      <Part shape="cyl" args={[0.055, 0.048, 0.3, 8]} color={c.cloth} p={[-0.075, 0.17, 0.02]} r={[0.1, 0, 0]} rough={0.9} />
      <Part shape="cyl" args={[0.055, 0.048, 0.3, 8]} color={c.cloth} p={[0.075, 0.17, -0.02]} r={[-0.08, 0, 0]} rough={0.9} />
      <Part args={[0.085, 0.05, 0.14]} color={c.accent} p={[-0.075, 0.025, 0.05]} rough={0.9} />
      <Part args={[0.085, 0.05, 0.14]} color={c.accent} p={[0.075, 0.025, 0.02]} rough={0.9} />
      <Part shape="dod" args={[0.16, 0]} color={c.body} p={[0, 0.42, 0.03]} r={[0.55, 0, 0]} s={[1, 1.25, 0.9]} rough={0.85} />
      {ghoulish &&
        [0, 1, 2, 3].map((i) => (
          <Part key={`gs${i}`} shape="cone" args={[0.025, 0.07, 4]} color={c.accent} p={[0, 0.5 - i * 0.045, -0.12 - i * 0.015]} r={[-1.1, 0, 0]} />
        ))}
      <Part shape="cone" args={[0.2, 0.32, 7]} color={c.cloth} p={[0, 0.3, 0]} r={[PI, 0, 0]} s={[1, 1, 0.8]} rough={0.95} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Part key={`rg${i}`} shape="cone" args={[0.035, 0.12 + (i % 2) * 0.05, 4]} color={c.cloth} p={[-0.14 + i * 0.07, 0.1, 0.07 - (i % 2) * 0.1]} r={[PI, 0, 0]} rough={0.95} />
      ))}
      {mummy &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <Part key={`mw${i}`} shape="tor" args={[0.15 - Math.abs(i - 2.5) * 0.006, 0.014, 5, 14]} color={c.accent} p={[0, 0.3 + i * 0.05, 0.04 + i * 0.012]} r={[PI / 2 + 0.55 + (i % 2) * 0.08, 0, 0]} rough={0.95} />
        ))}
      {vampire && <Part shape="cone" args={[0.22, 0.55, 8]} color={c.cloth} p={[0, 0.34, -0.1]} r={[0.2, 0, 0]} s={[1, 1, 0.5]} rough={0.6} />}

      <group position={[0, 0.6, 0.12]} rotation={[0.45, 0, 0.12]}>
        <Part shape="sph" args={[0.085, 10, 8]} color={c.body} s={[1, 1.1, 1]} rough={0.82} />
        <Part args={[0.06, 0.03, 0.05]} color={c.body} p={[0.005, -0.075, 0.035]} r={[0.3, 0, 0.1]} rough={0.82} />
        {nothic ? (
          <>
            <Part shape="sph" args={[0.04, 8, 8]} color="#fef3c7" p={[0, 0.02, 0.075]} basic cast={false} />
            <Part shape="sph" args={[0.018, 8, 8]} color="#111827" p={[0, 0.02, 0.11]} basic cast={false} />
          </>
        ) : (
          <>
            <Part shape="sph" args={[0.018, 8, 8]} color="#0a0a0d" p={[-0.032, 0.015, 0.075]} cast={false} />
            <Part shape="sph" args={[0.018, 8, 8]} color="#0a0a0d" p={[0.032, 0.015, 0.075]} cast={false} />
            <Eye p={[-0.032, 0.015, 0.086]} r={0.008} color={c.eye} />
            <Eye p={[0.032, 0.015, 0.086]} r={0.008} color={c.eye} />
          </>
        )}
        {mummy && <Part shape="tor" args={[0.086, 0.012, 5, 12]} color={c.accent} p={[0, 0.02, 0]} r={[PI / 2 + 0.2, 0, 0]} rough={0.95} />}
        {vampire && (
          <>
            <Part shape="cone" args={[0.008, 0.035, 4]} color="#f8fafc" p={[-0.02, -0.065, 0.08]} r={[PI, 0, 0]} />
            <Part shape="cone" args={[0.008, 0.035, 4]} color="#f8fafc" p={[0.02, -0.065, 0.08]} r={[PI, 0, 0]} />
            <Part shape="cone" args={[0.05, 0.13, 5]} color={c.cloth} p={[0, 0.07, -0.05]} r={[-0.5, 0, 0]} />
          </>
        )}
      </group>

      {[-1, 1].map((side) => {
        const hand = [side * 0.17, 0.36, 0.34];
        return (
          <group key={`za${side}`}>
            <Limb a={[side * 0.14, 0.52, 0.05]} b={hand} r0={0.032} r1={0.04} color={c.body} rough={0.85} />
            <Part shape="sph" args={[0.04, 8, 8]} color={c.body} p={hand} rough={0.85} />
            {[-0.025, 0, 0.025].map((dx) => (
              <Part key={`zc${side}${dx}`} shape="cone" args={[0.009, claw, 4]} color="#e8e2c8" p={[hand[0] + dx, hand[1] - 0.005, hand[2] + claw / 2 + 0.03]} r={[PI / 2, 0, 0]} />
            ))}
          </group>
        );
      })}
    </group>
  );
}

function WraithMini({ spec }) {
  const { palette: c, paletteKey } = spec;
  const ghost = paletteKey === 'ghost';
  const lich = paletteKey === 'lich';
  const banshee = paletteKey === 'banshee';
  const op = ghost ? 0.62 : 0.94;
  return (
    <group>
      <Part shape="cone" args={[0.27, 0.72, 9]} color={c.cloth} p={[0, 0.4, 0]} opacity={op} rough={0.9} side />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const a = (i / 7) * PI * 2;
        return (
          <Part key={`wt${i}`} shape="cone" args={[0.065, 0.2 + (i % 3) * 0.06, 4]} color={c.cloth} p={[Math.cos(a) * 0.23, 0.0, Math.sin(a) * 0.23]} r={[PI, 0, 0]} opacity={op} rough={0.95} side />
        );
      })}
      <Part shape="sph" args={[0.17, 10, 8]} color={c.accent} p={[0, 0.68, 0]} s={[1.2, 0.6, 0.9]} opacity={op} rough={0.9} />
      <Part shape="sph" args={[0.11, 10, 8]} color={c.cloth} p={[0, 0.8, 0.01]} s={[1, 1.1, 1.05]} opacity={op} rough={0.9} />
      <Part shape="cone" args={[0.1, 0.2, 6]} color={c.cloth} p={[0, 0.92, -0.05]} r={[-0.45, 0, 0]} opacity={op} rough={0.9} />
      <Part shape="sph" args={[0.075, 10, 8]} color="#04040a" p={[0, 0.79, 0.07]} s={[1, 1.1, 0.7]} cast={false} />
      <Eye p={[-0.03, 0.8, 0.12]} r={0.014} color={c.eye} />
      <Eye p={[0.03, 0.8, 0.12]} r={0.014} color={c.eye} />
      <Part shape="sph" args={[0.075, 10, 8]} color={c.eye} emissive={c.eye} ei={1.4} p={[0, 0.52, 0.06]} opacity={0.75} rough={0.2} cast={false} />
      {[-1, 1].map((side) => (
        <group key={`wh${side}`}>
          <Limb a={[side * 0.14, 0.66, 0.02]} b={[side * 0.2, 0.52, 0.22]} r0={0.025} r1={0.014} color={c.metal} opacity={op} />
          {[-0.02, 0, 0.02].map((dx) => (
            <Part key={`wc${side}${dx}`} shape="cone" args={[0.007, 0.07, 4]} color={c.metal} p={[side * 0.2 + dx, 0.5, 0.27]} r={[PI / 2.2, 0, 0]} opacity={op} />
          ))}
        </group>
      ))}
      {banshee && (
        <Part shape="cone" args={[0.04, 0.5, 5]} color={c.metal} p={[0, 0.82, -0.18]} r={[-1.2, 0, 0]} opacity={0.7} rough={0.6} />
      )}
      {lich && (
        <>
          {[-0.06, 0, 0.06].map((x, i) => (
            <Part key={`lc${i}`} shape="cone" args={[0.016, 0.08 + (i === 1 ? 0.04 : 0), 4]} color={c.metal} emissive={c.metal} ei={0.6} p={[x, 0.93, 0.05]} />
          ))}
          <Weapon kind="staff" c={c} p={[0.24, 0.45, 0.2]} r={[0.1, 0, 0]} />
        </>
      )}
    </group>
  );
}

function BeholderMini({ spec }) {
  const c = spec.palette;
  const stalks = [
    [-0.18, 0.62, 0.04, -0.34, 0.86, 0.06],
    [0.18, 0.62, 0.04, 0.34, 0.86, 0.06],
    [-0.1, 0.66, -0.08, -0.2, 0.94, -0.1],
    [0.1, 0.66, -0.08, 0.2, 0.94, -0.1],
    [-0.22, 0.5, -0.04, -0.4, 0.62, -0.04],
    [0.22, 0.5, -0.04, 0.4, 0.62, -0.04],
  ];
  return (
    <group>
      <Part shape="sph" args={[0.28, 14, 12]} color={c.body} p={[0, 0.38, 0]} rough={0.6} />
      <Part shape="sph" args={[0.2, 12, 10]} color={c.accent} p={[0, 0.2, 0.04]} s={[1.1, 0.7, 1]} rough={0.7} />
      <Part shape="sph" args={[0.14, 12, 10]} color="#f4f1e6" p={[0, 0.42, 0.2]} rough={0.3} />
      <Part shape="sph" args={[0.08, 10, 8]} color={c.eye} p={[0, 0.42, 0.31]} basic cast={false} />
      <Part shape="sph" args={[0.04, 8, 8]} color="#0a0a0d" p={[0, 0.42, 0.385]} basic cast={false} />
      {[-0.1, -0.05, 0, 0.05, 0.1].map((x, i) => (
        <Part key={`bt${i}`} shape="cone" args={[0.015, 0.06, 4]} color="#f5f5dc" p={[x, 0.2, 0.26 - Math.abs(x) * 0.5]} r={[PI, 0, 0]} />
      ))}
      {stalks.map((st, i) => (
        <group key={`bs${i}`}>
          <Limb a={[st[0], st[1], st[2]]} b={[st[3], st[4], st[5]]} r0={0.035} r1={0.022} color={c.body} rough={0.7} />
          <Part shape="sph" args={[0.04, 8, 8]} color="#f4f1e6" p={[st[3], st[4], st[5]]} rough={0.3} />
          <Part shape="sph" args={[0.022, 8, 8]} color={c.eye} p={[st[3] + (st[3] > 0 ? 0.015 : -0.015), st[4] + 0.01, st[5] + 0.03]} basic cast={false} />
        </group>
      ))}
      {[-1, 1].map((side) => (
        <Part key={`bh${side}`} shape="cone" args={[0.03, 0.14, 5]} color="#e8e1cf" p={[side * 0.12, 0.68, 0.0]} r={[0, 0, side * -0.3]} />
      ))}
    </group>
  );
}

function UndeadMini({ spec }) {
  switch (spec.variant) {
    case 'skeleton':
      return <SkeletonMini spec={spec} />;
    case 'wraith':
      return <WraithMini spec={spec} />;
    case 'beholder':
      return <BeholderMini spec={spec} />;
    default:
      return <ZombieMini spec={spec} />;
  }
}

/* ------------------------------------------------------------------ */
/* Archetype: SPIDER                                                   */
/* ------------------------------------------------------------------ */

function StirgeMini({ spec }) {
  const c = spec.palette;
  return (
    <group position={[0, 0.2, 0]}>
      <Part shape="sph" args={[0.12, 10, 8]} color={c.body} p={[0, 0.1, 0]} s={[1, 0.9, 1.2]} rough={0.85} />
      <Part shape="sph" args={[0.07, 8, 8]} color={c.accent} p={[0, 0.1, 0.12]} rough={0.85} />
      <Limb a={[0, 0.08, 0.17]} b={[0, 0.02, 0.4]} r0={0.018} r1={0.004} color="#f3d5cf" />
      <Eye p={[-0.03, 0.14, 0.17]} r={0.014} color={c.eye} />
      <Eye p={[0.03, 0.14, 0.17]} r={0.014} color={c.eye} />
      {[-1, 1].map((side) => (
        <Part key={`sw${side}`} shape="cone" args={[0.1, 0.34, 3]} color={c.accent} opacity={0.85} p={[side * 0.2, 0.2, -0.02]} r={[0, 0, side * -1.1]} s={[1, 1, 0.2]} side rough={0.8} />
      ))}
      {[-1, 1].map((side) => (
        <Limb key={`sg${side}`} a={[side * 0.06, 0.03, 0.02]} b={[side * 0.1, -0.08, 0.1]} r0={0.012} color={c.accent} />
      ))}
    </group>
  );
}

function SpiderMini({ spec }) {
  const { palette: c, variant } = spec;
  if (variant === 'stirge') return <StirgeMini spec={spec} />;
  const phase = variant === 'phase_spider';
  const basilisk = variant === 'basilisk';
  const glow = phase ? 0.55 : 0;
  const legs = [];
  for (let i = 0; i < 8; i += 1) {
    const side = i < 4 ? 1 : -1;
    const idx = i % 4;
    const spread = (1.5 - idx) * 0.55;
    legs.push(side > 0 ? PI / 2 - spread : -PI / 2 + spread);
  }
  return (
    <group>
      {basilisk ? (
        <>
          <Part shape="sph" args={[0.17, 12, 10]} color={c.body} p={[0, 0.2, -0.05]} s={[0.8, 0.75, 2.1]} rough={0.8} />
          <Part shape="sph" args={[0.14, 10, 8]} color={c.cloth} p={[0, 0.16, -0.05]} s={[0.8, 0.5, 2]} rough={0.9} cast={false} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Part key={`bc${i}`} shape="cone" args={[0.025, 0.1, 4]} color={c.accent} p={[0, 0.34, 0.18 - i * 0.11]} r={[-0.3, 0, 0]} />
          ))}
          <Part args={[0.15, 0.11, 0.2]} color={c.body} p={[0, 0.2, 0.3]} rough={0.8} />
          <Eye p={[-0.06, 0.25, 0.36]} r={0.022} color={c.eye} />
          <Eye p={[0.06, 0.25, 0.36]} r={0.022} color={c.eye} />
          <Part shape="cone" args={[0.04, 0.2, 5]} color={c.cloth} p={[0, 0.18, -0.38]} r={[-PI / 2 - 0.2, 0, 0]} />
        </>
      ) : (
        <>
          <Part shape="sph" args={[0.13, 12, 10]} color={c.body} p={[0, 0.22, 0.1]} s={[1, 0.8, 1.1]} rough={0.55} emissive={phase ? c.accent : undefined} ei={glow * 0.4} />
          <Part shape="sph" args={[0.2, 14, 12]} color={c.body} p={[0, 0.26, -0.18]} s={[0.95, 0.9, 1.2]} rough={0.5} emissive={phase ? c.accent : undefined} ei={glow * 0.4} />
          <Part shape="cone" args={[0.045, 0.11, 4]} color={c.accent} emissive={c.accent} ei={0.9} p={[0, 0.455, -0.13]} r={[PI / 2 + 0.25, 0, 0]} s={[1, 1, 0.35]} cast={false} />
          <Part shape="cone" args={[0.045, 0.11, 4]} color={c.accent} emissive={c.accent} ei={0.9} p={[0, 0.455, -0.25]} r={[-PI / 2 + 0.25, 0, 0]} s={[1, 1, 0.35]} cast={false} />
          <Part shape="sph" args={[0.085, 10, 8]} color={c.body} p={[0, 0.2, 0.24]} rough={0.5} />
          <Part shape="cone" args={[0.018, 0.09, 5]} color={c.metal} metal={0.5} rough={0.2} p={[-0.035, 0.14, 0.3]} r={[PI + 0.25, 0, 0.12]} />
          <Part shape="cone" args={[0.018, 0.09, 5]} color={c.metal} metal={0.5} rough={0.2} p={[0.035, 0.14, 0.3]} r={[PI + 0.25, 0, -0.12]} />
          <Eye p={[-0.032, 0.235, 0.31]} r={0.019} color={c.eye} />
          <Eye p={[0.032, 0.235, 0.31]} r={0.019} color={c.eye} />
          <Eye p={[-0.016, 0.27, 0.3]} r={0.012} color={c.eye} />
          <Eye p={[0.016, 0.27, 0.3]} r={0.012} color={c.eye} />
          <Eye p={[-0.055, 0.215, 0.29]} r={0.01} color={c.eye} />
          <Eye p={[0.055, 0.215, 0.29]} r={0.01} color={c.eye} />
        </>
      )}
      {legs.map((phi, i) => {
        const idx = i % 4;
        const z0 = 0.12 - idx * 0.07;
        return (
          <group key={`sl${i}`} position={[0, 0, z0 * (basilisk ? 1.8 : 1)]} rotation={[0, phi, 0]}>
            <Limb a={[0, 0.22, 0.04]} b={[0, 0.37, 0.22]} r0={0.026} r1={0.018} color={c.body} emissive={phase ? c.accent : undefined} ei={glow} rough={0.55} />
            <Limb a={[0, 0.37, 0.22]} b={[0, 0.01, 0.41]} r0={0.018} r1={0.026} color={c.accent === '#7f1d1d' ? c.cloth : c.accent} emissive={phase ? c.accent : undefined} ei={glow} rough={0.55} />
            <Part shape="sph" args={[0.028, 6, 6]} color={c.body} p={[0, 0.37, 0.22]} />
          </group>
        );
      })}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Archetype: HUMANOID_ENEMY                                           */
/* ------------------------------------------------------------------ */

function HumanoidMini({ spec }) {
  const { palette: c, variant, weapon, paletteKey } = spec;
  const robed = variant === 'cultist' || variant === 'mindflayer';
  const drow = variant === 'drow';
  const hag = variant === 'hag';
  const yuanti = variant === 'yuanti';
  const harpy = variant === 'harpy';
  const redbrand = variant === 'redbrand';
  const mind = variant === 'mindflayer';
  const abom = paletteKey === 'yuanti_abom';
  const hunch = hag ? 0.38 : 0;
  const skin = c.body;
  const torsoColor = redbrand ? '#3a2a22' : drow ? '#211c3a' : c.cloth;
  const handR = [0.22, 0.42, 0.16];
  const handL = [-0.22, 0.42, 0.14];
  const castStaff = weapon === 'staff' || weapon === 'spider_staff';
  return (
    <group>
      {!robed && !(yuanti && abom) && (
        <>
          {harpy ? (
            [-1, 1].map((side) => (
              <group key={`hl${side}`}>
                <Limb a={[side * 0.07, 0.3, 0]} b={[side * 0.08, 0.15, 0.04]} r0={0.025} r1={0.03} color={c.cloth} />
                <Limb a={[side * 0.08, 0.15, 0.04]} b={[side * 0.08, 0.02, 0.02]} r0={0.012} r1={0.02} color={c.accent} />
                {[-0.025, 0, 0.025].map((dx) => (
                  <Part key={`ht${side}${dx}`} shape="cone" args={[0.01, 0.07, 4]} color="#3a2a1c" p={[side * 0.08 + dx, 0.015, 0.07]} r={[PI / 2, 0, 0]} />
                ))}
              </group>
            ))
          ) : (
            <>
              <Part shape="cyl" args={[0.05, 0.045, 0.3, 8]} color={drow ? '#171428' : c.cloth} p={[-0.07, 0.17, 0]} rough={0.85} />
              <Part shape="cyl" args={[0.05, 0.045, 0.3, 8]} color={drow ? '#171428' : c.cloth} p={[0.07, 0.17, 0]} rough={0.85} />
              <Part args={[0.085, 0.06, 0.13]} color="#241a14" p={[-0.07, 0.03, 0.025]} rough={0.9} />
              <Part args={[0.085, 0.06, 0.13]} color="#241a14" p={[0.07, 0.03, 0.025]} rough={0.9} />
            </>
          )}
        </>
      )}
      {yuanti && abom && (
        <>
          <Part shape="tor" args={[0.25, 0.085, 7, 16]} color={c.body} p={[0, 0.09, 0]} r={[PI / 2, 0, 0]} rough={0.5} />
          <Part shape="tor" args={[0.17, 0.075, 7, 14]} color={c.cloth} p={[0, 0.2, 0]} r={[PI / 2, 0, 0]} rough={0.5} />
          <Part shape="cone" args={[0.1, 0.35, 7]} color={c.body} p={[0, 0.32, 0]} rough={0.5} s={[1, 1, 0.9]} />
        </>
      )}

      {robed ? (
        <>
          <Part shape="cyl" args={[0.1, 0.22, 0.64, 10]} color={c.cloth} p={[0, 0.33, 0]} rough={0.9} />
          <Part shape="cyl" args={[0.225, 0.225, 0.03, 10]} color={c.accent} p={[0, 0.03, 0]} rough={0.9} cast={false} />
          <Part shape="cyl" args={[0.105, 0.11, 0.04, 10]} color={c.accent} p={[0, 0.42, 0.005]} rough={0.7} s={[1.25, 1, 1.05]} />
          <Part shape="cyl" args={[0.1, 0.12, 0.17, 8]} color={c.accent} p={[0, 0.62, 0]} rough={0.9} s={[1.25, 1, 0.9]} />
        </>
      ) : (
        <Part
          shape="cyl"
          args={[drow ? 0.12 : 0.13, drow ? 0.12 : 0.15, 0.3, 9]}
          color={torsoColor}
          p={[0, 0.47, 0]}
          r={[hunch, 0, 0]}
          s={harpy ? [0.9, 1, 0.8] : [1, 1, 0.85]}
          rough={0.85}
        />
      )}
      {harpy && <Part shape="sph" args={[0.13, 8, 8]} color={c.cloth} p={[0, 0.5, 0.0]} s={[1, 1.1, 0.85]} rough={0.95} />}
      {yuanti && (
        <>
          {[0, 1, 2].map((i) => (
            <Part key={`ys${i}`} shape="sph" args={[0.03, 6, 6]} color={c.cloth} p={[-0.07 + i * 0.07, 0.5 - (i % 2) * 0.08, 0.11]} s={[1, 1, 0.5]} />
          ))}
        </>
      )}

      {redbrand && (
        <>
          <Part shape="tor" args={[0.1, 0.028, 6, 14]} color={c.accent} p={[0, 0.62, 0.01]} r={[PI / 2, 0, 0]} rough={0.6} />
          <Part args={[0.32, 0.46, 0.03]} color={c.accent} p={[0, 0.4, -0.12]} r={[0.14, 0, 0]} rough={0.75} side />
          <Part args={[0.05, 0.3, 0.02]} color="#1c1410" p={[0.04, 0.48, 0.11]} r={[0, 0, -0.5]} rough={0.9} />
          {paletteKey === 'guard' && <Part args={[0.2, 0.26, 0.015]} color={c.accent} p={[0, 0.45, 0.115]} rough={0.7} />}
        </>
      )}
      {drow && (
        <>
          <Part shape="cyl" args={[0.2, 0.17, 0.045, 10]} color="#2a1f4d" p={[0, 0.62, 0]} rough={0.7} metal={0.3} />
          <Part shape="sph" args={[0.032, 8, 8]} color="#a855f7" emissive="#a855f7" ei={0.8} p={[0, 0.5, 0.115]} s={[1, 1, 0.6]} />
          {[-1, 1].flatMap((side) =>
            [0, 1].map((i) => (
              <Limb key={`dm${side}${i}`} a={[side * 0.02, 0.5, 0.12]} b={[side * 0.07, 0.5 + (i ? 0.04 : -0.04), 0.125]} r0={0.006} color="#c4b5fd" emissive="#a855f7" ei={0.5} />
            ))
          )}
        </>
      )}
      {hag && <Part shape="cone" args={[0.2, 0.34, 7]} color="#2a2a1e" p={[0, 0.4, -0.06]} r={[0.3, 0, 0]} rough={0.95} side />}
      {harpy &&
        [-1, 1].map((side) => (
          <group key={`hw${side}`} position={[side * 0.1, 0.58, -0.07]} rotation={[-0.25, side * 0.35, side * -0.5]}>
            <Part shape="cone" args={[0.15, 0.5, 3]} color={c.accent} p={[side * 0.2, 0.2, 0]} r={[0, 0, side * -0.9]} s={[1, 1, 0.22]} rough={0.9} side />
            <Part shape="cone" args={[0.1, 0.36, 3]} color={c.cloth} p={[side * 0.16, 0.12, -0.02]} r={[0, 0, side * -1.15]} s={[1, 1, 0.22]} rough={0.9} side />
          </group>
        ))}

      <group position={[0, robed ? 0.76 : 0.74 - hunch * 0.1, hunch * 0.35]} rotation={[hunch * 0.9, 0, 0]}>
        {robed ? (
          <>
            <Part shape="sph" args={[0.115, 12, 10]} color={c.cloth} s={[1, 1.1, 1.05]} rough={0.9} />
            <Part shape="cone" args={[0.1, 0.18, 7]} color={c.cloth} p={[0, 0.1, -0.05]} r={[-0.5, 0, 0]} rough={0.9} />
            {mind ? (
              <>
                <Part shape="sph" args={[0.085, 10, 8]} color={skin} p={[0, -0.005, 0.045]} s={[1, 1.1, 1]} rough={0.6} />
                {[-0.045, -0.015, 0.015, 0.045].map((x, i) => (
                  <Limb key={`mt${i}`} a={[x, -0.03, 0.11]} b={[x * 1.2, -0.14 - (i % 2) * 0.03, 0.14]} r0={0.012} r1={0.006} color={c.accent} />
                ))}
                <Eye p={[-0.035, 0.03, 0.105]} r={0.012} color={c.eye} />
                <Eye p={[0.035, 0.03, 0.105]} r={0.012} color={c.eye} />
              </>
            ) : (
              <>
                <Part shape="sph" args={[0.075, 10, 8]} color="#07060d" p={[0, -0.005, 0.045]} s={[1, 1.1, 0.8]} cast={false} />
                <Eye p={[-0.03, 0.01, 0.1]} r={0.013} color={c.eye} />
                <Eye p={[0.03, 0.01, 0.1]} r={0.013} color={c.eye} />
              </>
            )}
          </>
        ) : (
          <>
            <Part shape="sph" args={[0.085, 12, 10]} color={skin} s={[1, 1.08, 1.02]} rough={yuanti ? 0.45 : 0.7} />
            {yuanti ? (
              <>
                <Part shape="sph" args={[0.075, 10, 8]} color={c.body} p={[0, -0.02, 0.07]} s={[0.8, 0.7, 1.3]} rough={0.45} />
                <Part shape="sph" args={[0.14, 10, 8]} color={c.cloth} p={[0, 0, -0.04]} s={[1.1, 1.0, 0.25]} rough={0.5} />
                <Eye p={[-0.04, 0.02, 0.08]} r={0.014} color={c.eye} />
                <Eye p={[0.04, 0.02, 0.08]} r={0.014} color={c.eye} />
                <Part shape="cone" args={[0.006, 0.05, 4]} color="#dc2626" p={[0, -0.03, 0.17]} r={[PI / 2, 0, 0]} basic cast={false} />
              </>
            ) : (
              <>
                <Eye p={[-0.03, 0.01, 0.075]} r={0.012} color={c.eye} />
                <Eye p={[0.03, 0.01, 0.075]} r={0.012} color={c.eye} />
              </>
            )}
            {redbrand && (
              <Part shape="tor" args={[0.088, 0.014, 5, 14]} color={c.accent} p={[0, 0.03, 0]} r={[PI / 2 - 0.2, 0, 0]} rough={0.7} />
            )}
            {drow && (
              <>
                <Part shape="sph" args={[0.092, 10, 8]} color="#f1f5f9" p={[0, 0.03, -0.015]} s={[1, 0.9, 1]} rough={0.6} />
                <Part shape="cone" args={[0.09, 0.32, 7]} color="#f1f5f9" p={[0, -0.12, -0.09]} r={[0.15, 0, 0]} rough={0.6} />
                <Part shape="cone" args={[0.016, 0.08, 4]} color={skin} p={[-0.1, 0.01, 0]} r={[0, 0, 1.3]} />
                <Part shape="cone" args={[0.016, 0.08, 4]} color={skin} p={[0.1, 0.01, 0]} r={[0, 0, -1.3]} />
              </>
            )}
            {hag && (
              <>
                <Part shape="cone" args={[0.02, 0.1, 5]} color={skin} p={[0, -0.01, 0.1]} r={[PI / 2 + 0.5, 0, 0]} />
                <Part shape="cone" args={[0.1, 0.34, 7]} color="#1c1a14" p={[0, 0.0, -0.1]} r={[-0.7, 0, 0]} rough={0.95} />
                <Part shape="sph" args={[0.014, 6, 6]} color="#4d6b34" p={[0.05, -0.02, 0.07]} />
                <Part shape="sph" args={[0.012, 6, 6]} color="#4d6b34" p={[-0.04, 0.03, 0.08]} />
              </>
            )}
            {harpy && (
              <>
                {[-1, 0, 1].map((x) => (
                  <Part key={`hf${x}`} shape="cone" args={[0.02, 0.13, 4]} color={c.accent} p={[x * 0.04, 0.1, -0.03]} r={[-0.5, 0, -x * 0.3]} />
                ))}
              </>
            )}
          </>
        )}
      </group>

      {robed || drow || hag || mind ? null : (
        <>
          <Limb a={[-0.15, 0.6, 0.02]} b={handL} r0={0.032} color={drow ? '#171428' : redbrand ? '#3a2a22' : harpy ? skin : skin} />
          <Limb a={[0.15, 0.6, 0.02]} b={handR} r0={0.032} color={redbrand ? '#3a2a22' : skin} />
        </>
      )}
      {(robed || drow || hag) && (
        <>
          <Limb a={[-0.14, 0.62, 0.02]} b={handL} r0={0.034} r1={0.05} color={c.cloth} />
          <Limb a={[0.14, 0.62, 0.02]} b={handR} r0={0.034} r1={0.05} color={c.cloth} />
          <Part shape="sph" args={[0.032, 8, 8]} color={skin} p={handL} />
          <Part shape="sph" args={[0.032, 8, 8]} color={skin} p={handR} />
        </>
      )}

      {castStaff ? (
        <Weapon kind={weapon} c={c} p={handR} r={[0.08, 0, -0.04]} />
      ) : weapon === 'crossbow' ? (
        <Weapon kind="crossbow" c={c} p={handR} r={[0, 0, 0]} />
      ) : (
        <Weapon kind={weapon} c={c} p={handR} r={[0.95, 0, -0.2]} />
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Archetype: DRAGON                                                   */
/* ------------------------------------------------------------------ */

let wingMembraneGeo = null;
function getWingMembraneGeo() {
  if (wingMembraneGeo) return wingMembraneGeo;
  const V = {
    S: [0, 0, 0],
    W: [0.34, 0.62, -0.05],
    F1: [0.6, 0.84, -0.1],
    F2: [0.4, 1.02, -0.1],
    F3: [0.15, 0.9, -0.08],
    T: [0, 0.45, -0.03],
  };
  const tris = [
    ['W', 'F1', 'F2'],
    ['W', 'F2', 'F3'],
    ['W', 'F3', 'T'],
    ['W', 'T', 'S'],
  ];
  const pos = [];
  tris.forEach((t) => t.forEach((k) => pos.push(...V[k])));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  wingMembraneGeo = g;
  return g;
}

function DragonWing({ side, c }) {
  return (
    <group position={[side * 0.1, 0.5, -0.06]} rotation={[-0.32, 0, 0]} scale={[side * 0.72, 0.72, 0.72]}>
      <mesh geometry={getWingMembraneGeo()} material={getMat(c.cloth, { rough: 0.7, side: true, opacity: 0.92 })} castShadow />
      <Limb a={[0, 0, 0]} b={[0.34, 0.62, -0.05]} r0={0.035} r1={0.025} color={c.body} />
      <Limb a={[0.34, 0.62, -0.05]} b={[0.6, 0.84, -0.1]} r0={0.018} r1={0.008} color={c.accent} />
      <Limb a={[0.34, 0.62, -0.05]} b={[0.4, 1.02, -0.1]} r0={0.018} r1={0.008} color={c.accent} />
      <Limb a={[0.34, 0.62, -0.05]} b={[0.15, 0.9, -0.08]} r0={0.018} r1={0.008} color={c.accent} />
      <Part shape="cone" args={[0.02, 0.07, 4]} color={c.metal} p={[0.34, 0.66, -0.05]} r={[0, 0, -0.4]} />
    </group>
  );
}

function DragonMini({ spec }) {
  const { palette: c, variant } = spec;
  const red = variant === 'red';
  const tail = [];
  const segs = 9;
  for (let i = 0; i <= segs; i += 1) {
    const th = 0.55 * PI + i * 0.2 * PI;
    const R = 0.3 - i * 0.012;
    tail.push({
      p: [Math.cos(th) * R, 0.13 + i * 0.004, Math.sin(th) * R],
      r: 0.15 - i * 0.0135,
    });
  }
  const neck = [
    [0, 0.42, 0.1, 0.12],
    [0, 0.6, 0.2, 0.105],
    [0, 0.78, 0.2, 0.09],
    [0, 0.92, 0.28, 0.078],
  ];
  const headPos = neck[3];
  const ember = red ? '#f97316' : '#a3e635';
  return (
    <group>
      {tail.slice(0, -1).map((seg, i) => (
        <group key={`dtl${i}`}>
          <Limb a={seg.p} b={tail[i + 1].p} r0={seg.r} r1={tail[i + 1].r} color={c.body} rough={0.55} metal={0.15} />
          <Part shape="sph" args={[tail[i + 1].r, 8, 6]} color={c.body} p={tail[i + 1].p} rough={0.55} metal={0.15} />
        </group>
      ))}
      <Part shape="cone" args={[0.07, 0.2, 4]} color={c.accent} p={[tail[segs].p[0], tail[segs].p[1] + 0.02, tail[segs].p[2]]} r={[PI / 2, 0, 0]} s={[1.6, 1, 0.3]} rough={0.5} />

      <Part shape="sph" args={[0.22, 14, 12]} color={c.body} p={[0, 0.3, -0.02]} s={[1, 1.1, 1.2]} rough={0.5} metal={0.18} />
      <Part shape="sph" args={[0.2, 12, 10]} color={c.cloth} p={[0, 0.27, 0.08]} s={[0.8, 1, 0.9]} rough={0.6} cast={false} />
      {[-1, 1].map((side) => (
        <group key={`df${side}`}>
          <Limb a={[side * 0.14, 0.3, 0.1]} b={[side * 0.2, 0.03, 0.22]} r0={0.07} r1={0.045} color={c.body} rough={0.55} />
          <Part args={[0.1, 0.035, 0.12]} color={c.accent} p={[side * 0.2, 0.018, 0.25]} rough={0.5} />
          {[-0.03, 0, 0.03].map((dx) => (
            <Part key={`dc${side}${dx}`} shape="cone" args={[0.012, 0.06, 4]} color={c.metal} p={[side * 0.2 + dx, 0.02, 0.32]} r={[PI / 2, 0, 0]} />
          ))}
        </group>
      ))}

      {neck.slice(0, -1).map((n, i) => (
        <group key={`dn${i}`}>
          <Limb a={[n[0], n[1], n[2]]} b={[neck[i + 1][0], neck[i + 1][1], neck[i + 1][2]]} r0={n[3]} r1={neck[i + 1][3]} color={c.body} rough={0.5} metal={0.15} />
          <Part shape="sph" args={[neck[i + 1][3], 8, 6]} color={c.body} p={[neck[i + 1][0], neck[i + 1][1], neck[i + 1][2]]} rough={0.5} metal={0.15} />
          <Part shape="cone" args={[0.03, 0.09, 4]} color={c.accent} p={[0, n[1] + 0.07, n[2] - 0.075]} r={[-0.5, 0, 0]} />
        </group>
      ))}

      <group position={[headPos[0], headPos[1], headPos[2]]} rotation={[0.55, 0, 0]}>
        <Part args={[0.15, 0.1, 0.2]} color={c.body} p={[0, 0.0, 0.04]} rough={0.5} metal={0.15} />
        <Part args={[0.11, 0.075, 0.15]} color={c.body} p={[0, -0.01, 0.17]} rough={0.5} metal={0.15} />
        <Part args={[0.115, 0.03, 0.2]} color={c.cloth} p={[0, -0.06, 0.1]} r={[0.2, 0, 0]} rough={0.6} />
        <Part args={[0.1, 0.02, 0.1]} color={ember} emissive={ember} ei={red ? 1.0 : 0.5} p={[0, -0.03, 0.12]} cast={false} />
        {[-1, 1].map((side) => (
          <group key={`dh${side}`}>
            <Part shape="cone" args={[0.026, 0.2, 5]} color={c.accent} metal={0.3} p={[side * 0.065, 0.1, -0.08]} r={[-1.05, 0, side * -0.3]} />
            <Part shape="cone" args={[0.016, 0.07, 4]} color={c.accent} p={[side * 0.095, -0.02, -0.04]} r={[0, 0, side * -1.2]} />
            <Part shape="cone" args={[0.01, 0.04, 4]} color="#f8fafc" p={[side * 0.04, -0.045, 0.2]} r={[PI, 0, 0]} />
            <Part shape="cone" args={[0.01, 0.04, 4]} color="#f8fafc" p={[side * 0.025, -0.045, 0.25]} r={[PI, 0, 0]} />
            <Part args={[0.045, 0.02, 0.07]} color={c.accent} p={[side * 0.05, 0.055, 0.06]} r={[0.2, 0, side * 0.2]} />
            <Eye p={[side * 0.068, 0.03, 0.07]} r={0.02} color={c.eye} />
            <Part shape="sph" args={[0.01, 6, 6]} color="#111111" p={[side * 0.03, 0.03, 0.26]} cast={false} />
          </group>
        ))}
      </group>

      <DragonWing side={1} c={c} />
      <DragonWing side={-1} c={c} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Shell: pedestal + idle bob + uniform hit-cylinder                   */
/* ------------------------------------------------------------------ */

const ARCHETYPE_COMPONENTS = {
  goblin: GoblinMini,
  brute: BruteMini,
  wolf: WolfMini,
  undead: UndeadMini,
  spider: SpiderMini,
  humanoid_enemy: HumanoidMini,
  dragon: DragonMini,
};

/**
 * Painted miniature on a pedestal. Bosses get the ornate brass-and-crimson plinth.
 * An invisible uniform hit-cylinder (`opacity 0`, `colorWrite false`, raycast ACTIVE)
 * makes thin skeleton bones, spider legs and dragon wings effortless to click.
 */
function MonsterMiniatureImpl({ spec, isDefeated = false, phase = 0 }) {
  const bobRef = useRef(null);
  const Body = ARCHETYPE_COMPONENTS[spec.archetype] || ARCHETYPE_COMPONENTS.goblin;
  const top = spec.isBoss ? BOSS_TOP : STANDARD_TOP;
  const hover = spec.floating ? 0.3 : 0;
  const amp = spec.floating ? 0.05 : 0.012;
  const hit = spec.hitbox;
  const hitGeo = useMemo(() => getGeo('cyl', [hit.radius, hit.radius, hit.height, 14]), [hit.radius, hit.height]);

  useFrame(({ clock }) => {
    if (!bobRef.current || isDefeated) return;
    const t = clock.getElapsedTime() + phase;
    bobRef.current.position.y = top + hover + Math.sin(t * 2.4) * amp;
  });

  return (
    <group>
      {spec.isBoss ? <BossPedestal /> : <StandardPedestal palette={spec.palette} />}
      <group ref={bobRef} position={[0, top + hover, 0]} scale={spec.scale}>
        <Body spec={spec} />
      </group>
      <mesh geometry={hitGeo} material={HIT_MAT} position={[0, hit.height / 2 + 0.04, 0]} userData={{ isMonsterHitbox: true }} />
    </group>
  );
}

export const MonsterMiniature = memo(MonsterMiniatureImpl);
export default MonsterMiniature;
