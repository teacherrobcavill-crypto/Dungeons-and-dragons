import { useMemo, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { getBiomeConfig } from '../engine/biomeRegistry.js';
import { applySceneTheme } from '../engine/scenePresets.js';
import { SceneSetPieces } from './SetPieces.jsx';
import { gridToWorld } from './sceneCoords.js';
import { sampleContinuousGroundY } from './TacticalGrid.jsx';
import {
  createWaterfallDataTexture,
  createParchmentDataTexture,
} from './proceduralTextures.js';

const NO_RAYCAST = () => null;

function seededUnit(x, z, salt = 1) {
  const n = Math.sin(x * 127.1 + z * 311.7 + salt * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

/* ============================================================================
 * 1. FULL-COVER TALL PROPS (`tree`, `stalagmite`, `pillar`, `obsidian_spire`)
 * ============================================================================ */

function TallSpruceTree({ position, height = 2.9, scaleXZ = 1, lean = [0, 0, 0] }) {
  const trunkH = height * 0.28;
  const crownH = height * 0.84;

  return (
    <group position={position} rotation={lean} raycast={NO_RAYCAST}>
      <mesh position={[0, trunkH * 0.5, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <cylinderGeometry args={[0.085 * scaleXZ, 0.165 * scaleXZ, trunkH, 7]} />
        <meshStandardMaterial color="#3c2617" roughness={0.92} />
      </mesh>
      {[
        [0.16, 0.56, 0.36, 0, '#102719'],
        [0.36, 0.47, 0.35, 0.4, '#153220'],
        [0.56, 0.37, 0.33, 0.85, '#1b3e28'],
        [0.75, 0.26, 0.3, 1.3, '#214b30'],
        [0.93, 0.14, 0.24, 0, '#285838'],
      ].map(([yFrac, r, hFrac, ry, col], idx) => (
        <mesh
          key={`tier-${idx}`}
          position={[0, trunkH * 0.72 + crownH * yFrac, 0]}
          rotation={[0, ry, 0]}
          castShadow
          receiveShadow={idx < 4}
          raycast={NO_RAYCAST}
        >
          <coneGeometry args={[r * scaleXZ, crownH * hFrac, idx < 3 ? 7 : 6]} />
          <meshStandardMaterial color={col} roughness={0.86} flatShading />
        </mesh>
      ))}
    </group>
  );
}

function PineClusterProp({ grid, cell }) {
  const [wx, , wz] = gridToWorld(cell.x, cell.z, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);
  const mainHeight = 2.4 + seededUnit(cell.x, cell.z, 1) * 1.0;
  const mainScale = 0.88 + seededUnit(cell.x, cell.z, 2) * 0.24;
  const rotY = seededUnit(cell.x, cell.z, 3) * Math.PI * 2;
  const leanX = (seededUnit(cell.x, cell.z, 4) - 0.5) * 0.07;
  const leanZ = (seededUnit(cell.x, cell.z, 5) - 0.5) * 0.07;
  const hasTwin = seededUnit(cell.x, cell.z, 6) > 0.35;
  const twinHeight = 2.4 + seededUnit(cell.x, cell.z, 7) * 0.72;
  const twinAngle = seededUnit(cell.x, cell.z, 8) * Math.PI * 2;

  return (
    <group position={[wx, wy, wz]} raycast={NO_RAYCAST}>
      <TallSpruceTree
        position={hasTwin ? [-0.14, 0, -0.1] : [0, 0, 0]}
        height={mainHeight}
        scaleXZ={mainScale}
        lean={[leanX, rotY, leanZ]}
      />
      {hasTwin && (
        <TallSpruceTree
          position={[Math.cos(twinAngle) * 0.3, -0.02, Math.sin(twinAngle) * 0.3]}
          height={twinHeight}
          scaleXZ={0.74}
          lean={[-leanX * 0.8, rotY + 1.1, -leanZ * 0.8]}
        />
      )}
    </group>
  );
}

/**
 * Tall jagged subterranean limestone/slate stalagmites (`cavern` full cover).
 */
function StalagmiteClusterProp({ grid, cell }) {
  const [wx, , wz] = gridToWorld(cell.x, cell.z, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);
  const h = 2.35 + seededUnit(cell.x, cell.z, 11) * 0.95;
  const rotY = seededUnit(cell.x, cell.z, 12) * Math.PI * 2;

  return (
    <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
      <mesh position={[0, h * 0.5, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <coneGeometry args={[0.38, h, 6]} />
        <meshStandardMaterial color="#3c4659" roughness={0.86} flatShading />
      </mesh>
      <mesh
        position={[0.22, h * 0.28, 0.14]}
        rotation={[0.08, 0.6, -0.1]}
        castShadow
        receiveShadow
        raycast={NO_RAYCAST}
      >
        <coneGeometry args={[0.24, h * 0.58, 5]} />
        <meshStandardMaterial color="#4c5970" roughness={0.84} flatShading />
      </mesh>
      <mesh
        position={[-0.2, h * 0.2, -0.12]}
        rotation={[-0.1, 1.1, 0.12]}
        castShadow
        raycast={NO_RAYCAST}
      >
        <coneGeometry args={[0.19, h * 0.42, 5]} />
        <meshStandardMaterial color="#2f3747" roughness={0.88} flatShading />
      </mesh>
      {/* Glowing mineral vein accent at base */}
      <mesh position={[0.16, 0.18, -0.16]} rotation={[0.3, 0.4, -0.25]} raycast={NO_RAYCAST}>
        <coneGeometry args={[0.075, 0.34, 5]} />
        <meshStandardMaterial
          color="#67e8f9"
          emissive="#06b6d4"
          emissiveIntensity={1.6}
          roughness={0.2}
          flatShading
        />
      </mesh>
    </group>
  );
}

/**
 * Tall fluted gothic stone pillar (`crypt` full cover).
 */
function GothicPillarProp({ grid, cell }) {
  const [wx, , wz] = gridToWorld(cell.x, cell.z, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);
  const broken = seededUnit(cell.x, cell.z, 15) > 0.58;
  const shaftH = broken ? 1.85 + seededUnit(cell.x, cell.z, 16) * 0.45 : 2.55;
  const rotY = seededUnit(cell.x, cell.z, 17) * Math.PI * 2;

  return (
    <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
      {/* Stepped Plinth */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <boxGeometry args={[0.68, 0.2, 0.68]} />
        <meshStandardMaterial color="#4a4956" roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <boxGeometry args={[0.54, 0.1, 0.54]} />
        <meshStandardMaterial color="#5b5968" roughness={0.82} />
      </mesh>
      {/* Fluted Octagonal Column Shaft */}
      <mesh position={[0, 0.28 + shaftH * 0.5, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <cylinderGeometry args={[0.22, 0.25, shaftH, 8]} />
        <meshStandardMaterial color="#6b6878" roughness={0.8} flatShading />
      </mesh>
      {broken ? (
        <mesh
          position={[0.04, 0.28 + shaftH, 0]}
          rotation={[0.32, 0.4, -0.24]}
          castShadow
          raycast={NO_RAYCAST}
        >
          <dodecahedronGeometry args={[0.23, 0]} />
          <meshStandardMaterial color="#585664" roughness={0.86} flatShading />
        </mesh>
      ) : (
        <group position={[0, 0.28 + shaftH, 0]}>
          <mesh position={[0, 0.08, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
            <boxGeometry args={[0.56, 0.14, 0.56]} />
            <meshStandardMaterial color="#5d5b6a" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.19, 0]} castShadow raycast={NO_RAYCAST}>
            <boxGeometry args={[0.64, 0.1, 0.64]} />
            <meshStandardMaterial color="#4a4855" roughness={0.84} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/**
 * Tall razor-faceted obsidian spire with molten base fissures (`volcano` full cover).
 */
function ObsidianSpireProp({ grid, cell }) {
  const [wx, , wz] = gridToWorld(cell.x, cell.z, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);
  const h = 2.5 + seededUnit(cell.x, cell.z, 18) * 0.95;
  const rotY = seededUnit(cell.x, cell.z, 19) * Math.PI * 2;

  return (
    <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
      <mesh
        position={[0, h * 0.5, 0]}
        rotation={[0.05, 0, -0.04]}
        castShadow
        receiveShadow
        raycast={NO_RAYCAST}
      >
        <coneGeometry args={[0.36, h, 5]} />
        <meshStandardMaterial
          color="#1b171c"
          roughness={0.32}
          metalness={0.45}
          flatShading
        />
      </mesh>
      <mesh
        position={[-0.2, h * 0.28, 0.15]}
        rotation={[-0.12, 0.8, 0.16]}
        castShadow
        raycast={NO_RAYCAST}
      >
        <coneGeometry args={[0.22, h * 0.56, 5]} />
        <meshStandardMaterial
          color="#261e24"
          roughness={0.36}
          metalness={0.4}
          flatShading
        />
      </mesh>
      {/* Glowing molten magma base collar */}
      <mesh position={[0, 0.09, 0]} scale={[1.1, 0.38, 1.1]} raycast={NO_RAYCAST}>
        <dodecahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial
          color="#451a14"
          emissive="#f97316"
          emissiveIntensity={1.15}
          roughness={0.6}
          flatShading
        />
      </mesh>
    </group>
  );
}

/* ============================================================================
 * 2. CENTERPIECE HALF-COVER PROPS (`wagon`, `minecart`, `sarcophagus`, `brazier`)
 * ============================================================================ */

function SpokedWheel({ position, rotation = [0, 0, 0], radius = 0.34 }) {
  return (
    <group position={position} rotation={rotation} raycast={NO_RAYCAST}>
      <mesh castShadow receiveShadow raycast={NO_RAYCAST}>
        <torusGeometry args={[radius, 0.042, 8, 22]} />
        <meshStandardMaterial color="#4e311c" roughness={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow raycast={NO_RAYCAST}>
        <cylinderGeometry args={[0.065, 0.065, 0.09, 10]} />
        <meshStandardMaterial color="#261d17" roughness={0.65} metalness={0.45} />
      </mesh>
      {[0, Math.PI / 4, Math.PI / 2, (Math.PI * 3) / 4].map((ang, i) => (
        <mesh key={`spoke-${i}`} rotation={[0, 0, ang]} castShadow raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.018, 0.018, radius * 1.92, 6]} />
          <meshStandardMaterial color="#633e23" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function CoveredSupplyWagon({ grid, cells }) {
  const underLightRef = useRef(null);
  useFrame(({ clock }) => {
    if (underLightRef.current) {
      underLightRef.current.intensity = 4.0 + Math.sin(clock.getElapsedTime() * 6.8) * 0.35;
    }
  });

  if (!cells?.length) return null;
  const avgX = cells.reduce((s, c) => s + c.x, 0) / cells.length;
  const avgZ = cells.reduce((s, c) => s + c.z, 0) / cells.length;
  const [wx, , wz] = gridToWorld(avgX, avgZ, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);

  return (
    <group position={[wx, wy, wz]} raycast={NO_RAYCAST}>
      <group position={[0, 0.38, 0]} rotation={[0.04, 0.08, -0.09]}>
        <mesh castShadow receiveShadow raycast={NO_RAYCAST}>
          <boxGeometry args={[1.9, 0.13, 0.96]} />
          <meshStandardMaterial color="#5c3a20" roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.18, -0.45]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <boxGeometry args={[1.86, 0.28, 0.07]} />
          <meshStandardMaterial color="#4d2f19" roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.18, 0.45]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <boxGeometry args={[1.86, 0.28, 0.07]} />
          <meshStandardMaterial color="#4d2f19" roughness={0.86} />
        </mesh>
        <mesh position={[-0.9, 0.18, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <boxGeometry args={[0.07, 0.28, 0.92]} />
          <meshStandardMaterial color="#432815" roughness={0.86} />
        </mesh>
        <mesh
          position={[-0.02, 0.34, 0]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
          receiveShadow
          raycast={NO_RAYCAST}
        >
          <cylinderGeometry args={[0.56, 0.56, 1.76, 20, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#195e57" roughness={0.76} side={THREE.DoubleSide} />
        </mesh>
        {[-0.78, -0.26, 0.26, 0.76].map((rx, idx) => (
          <mesh
            key={`rib-${idx}`}
            position={[rx, 0.34, 0]}
            rotation={[0, Math.PI / 2, 0]}
            castShadow
            raycast={NO_RAYCAST}
          >
            <torusGeometry args={[0.572, 0.024, 7, 20, Math.PI]} />
            <meshStandardMaterial color="#3d2414" roughness={0.84} />
          </mesh>
        ))}
        <SpokedWheel position={[-0.64, -0.04, 0.53]} radius={0.34} />
        <SpokedWheel position={[-0.64, -0.04, -0.53]} radius={0.34} />
        <SpokedWheel position={[0.62, -0.04, -0.53]} radius={0.32} />
        <SpokedWheel position={[0.62, -0.08, 0.55]} rotation={[0.35, 0.15, 0.1]} radius={0.32} />
        <group position={[0.08, -0.14, 0.12]}>
          <mesh raycast={NO_RAYCAST}>
            <sphereGeometry args={[0.075, 12, 12]} />
            <meshStandardMaterial color="#fff0b3" emissive="#ffcc44" emissiveIntensity={3.2} />
          </mesh>
          <pointLight ref={underLightRef} color="#ffcc44" intensity={4} distance={5.5} />
        </group>
      </group>
    </group>
  );
}

function OverturnedMinecart({ grid, cells }) {
  if (!cells?.length) return null;
  const avgX = cells.reduce((s, c) => s + c.x, 0) / cells.length;
  const avgZ = cells.reduce((s, c) => s + c.z, 0) / cells.length;
  const [wx, , wz] = gridToWorld(avgX, avgZ, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);

  return (
    <group position={[wx, wy, wz]} raycast={NO_RAYCAST}>
      {/* Iron rail segment */}
      <mesh position={[0, 0.03, -0.28]} castShadow raycast={NO_RAYCAST}>
        <boxGeometry args={[1.95, 0.05, 0.06]} />
        <meshStandardMaterial color="#475569" roughness={0.45} metalness={0.78} />
      </mesh>
      <mesh position={[0, 0.03, 0.28]} castShadow raycast={NO_RAYCAST}>
        <boxGeometry args={[1.95, 0.05, 0.06]} />
        <meshStandardMaterial color="#475569" roughness={0.45} metalness={0.78} />
      </mesh>
      {/* Tilted iron-bound wooden ore cart */}
      <group position={[-0.18, 0.36, 0]} rotation={[0.48, 0.18, -0.14]}>
        <mesh castShadow receiveShadow raycast={NO_RAYCAST}>
          <boxGeometry args={[1.28, 0.62, 0.82]} />
          <meshStandardMaterial color="#4b321e" roughness={0.82} />
        </mesh>
        {[-0.5, 0, 0.5].map((bx, i) => (
          <mesh key={`band-${i}`} position={[bx, 0, 0]} castShadow raycast={NO_RAYCAST}>
            <boxGeometry args={[0.06, 0.66, 0.86]} />
            <meshStandardMaterial color="#27303d" roughness={0.45} metalness={0.8} />
          </mesh>
        ))}
      </group>
      {/* Spilled glowing cyan crystal ore */}
      {[
        [0.58, 0.16, 0.18, 0.22],
        [0.78, 0.12, -0.14, 0.18],
        [0.42, 0.14, -0.26, 0.16],
      ].map(([ox, oy, oz, r], i) => (
        <mesh key={`ore-${i}`} position={[ox, oy, oz]} castShadow raycast={NO_RAYCAST}>
          <dodecahedronGeometry args={[r, 0]} />
          <meshStandardMaterial
            color="#67e8f9"
            emissive="#06b6d4"
            emissiveIntensity={2.1}
            roughness={0.2}
            flatShading
          />
        </mesh>
      ))}
      <pointLight position={[0.55, 0.42, 0]} color="#22d3ee" intensity={3.8} distance={5.2} />
    </group>
  );
}

function CrusaderSarcophagus({ grid, cells }) {
  if (!cells?.length) return null;
  const avgX = cells.reduce((s, c) => s + c.x, 0) / cells.length;
  const avgZ = cells.reduce((s, c) => s + c.z, 0) / cells.length;
  const [wx, , wz] = gridToWorld(avgX, avgZ, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);

  return (
    <group position={[wx, wy, wz]} raycast={NO_RAYCAST}>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <boxGeometry args={[1.92, 0.16, 0.98]} />
        <meshStandardMaterial color="#484654" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <boxGeometry args={[1.68, 0.48, 0.78]} />
        <meshStandardMaterial color="#5f5d6d" roughness={0.8} />
      </mesh>
      {/* Spectral teal glow leaking from slightly shifted lid */}
      <mesh position={[0, 0.61, 0]} raycast={NO_RAYCAST}>
        <boxGeometry args={[1.56, 0.04, 0.66]} />
        <meshStandardMaterial
          color="#99f6e4"
          emissive="#2dd4bf"
          emissiveIntensity={2.4}
          roughness={0.2}
        />
      </mesh>
      {/* Heavy carved stone lid shifted askew */}
      <mesh
        position={[0.06, 0.69, 0.07]}
        rotation={[0, 0.09, 0]}
        castShadow
        receiveShadow
        raycast={NO_RAYCAST}
      >
        <boxGeometry args={[1.74, 0.14, 0.82]} />
        <meshStandardMaterial color="#716e80" roughness={0.78} />
      </mesh>
      <pointLight position={[0, 0.72, 0]} color="#2dd4bf" intensity={3.2} distance={4.8} />
    </group>
  );
}

function ObsidianFireAltar({ grid, cells }) {
  if (!cells?.length) return null;
  const avgX = cells.reduce((s, c) => s + c.x, 0) / cells.length;
  const avgZ = cells.reduce((s, c) => s + c.z, 0) / cells.length;
  const [wx, , wz] = gridToWorld(avgX, avgZ, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);

  return (
    <group position={[wx, wy, wz]} raycast={NO_RAYCAST}>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <boxGeometry args={[1.86, 0.24, 0.94]} />
        <meshStandardMaterial color="#1f191c" roughness={0.5} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <boxGeometry args={[1.52, 0.4, 0.72]} />
        <meshStandardMaterial color="#2d2124" roughness={0.55} metalness={0.3} />
      </mesh>
      {/* Molten lava trough across top */}
      <mesh position={[0, 0.64, 0]} raycast={NO_RAYCAST}>
        <boxGeometry args={[1.28, 0.08, 0.46]} />
        <meshStandardMaterial
          color="#fef08a"
          emissive="#ff5500"
          emissiveIntensity={3.4}
          roughness={0.2}
        />
      </mesh>
      <pointLight position={[0, 0.85, 0]} color="#ff5a1f" intensity={4.6} distance={5.6} />
    </group>
  );
}

/* ============================================================================
 * 3. SCATTER HALF-COVER PROPS (`rock`, `crystal`, `altar`, `magma_boulder`)
 * ============================================================================ */

function ScatterHalfCoverProp({ grid, cell }) {
  const [wx, , wz] = gridToWorld(cell.x, cell.z, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);
  const rotY = seededUnit(cell.x, cell.z, 21) * Math.PI * 2;
  const kind = cell.obstacle;

  if (kind === 'crystal') {
    return (
      <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
        <mesh position={[0, 0.12, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <dodecahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color="#334155" roughness={0.85} flatShading />
        </mesh>
        {[
          [-0.08, 0.38, 0, 0.14, 0.62, [0.1, 0, 0.14], '#22d3ee'],
          [0.14, 0.3, 0.1, 0.11, 0.48, [-0.15, 0.4, -0.2], '#a855f7'],
          [-0.14, 0.26, -0.12, 0.09, 0.4, [0.2, 0.8, 0.18], '#38bdf8'],
        ].map(([px, py, pz, r, h, rot, col], i) => (
          <mesh
            key={`crys-${i}`}
            position={[px, py, pz]}
            rotation={rot}
            castShadow
            raycast={NO_RAYCAST}
          >
            <coneGeometry args={[r, h, 5]} />
            <meshStandardMaterial
              color="#e0f2fe"
              emissive={col}
              emissiveIntensity={2.0}
              roughness={0.16}
              flatShading
            />
          </mesh>
        ))}
      </group>
    );
  }

  if (kind === 'altar') {
    return (
      <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <boxGeometry args={[0.66, 0.44, 0.5]} />
          <meshStandardMaterial color="#585666" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.47, 0]} castShadow raycast={NO_RAYCAST}>
          <boxGeometry args={[0.74, 0.08, 0.58]} />
          <meshStandardMaterial color="#6d6a7c" roughness={0.78} />
        </mesh>
        <mesh position={[-0.14, 0.58, 0]} castShadow raycast={NO_RAYCAST}>
          <sphereGeometry args={[0.095, 10, 10]} />
          <meshStandardMaterial color="#e4dbc8" roughness={0.78} />
        </mesh>
        <mesh position={[0.18, 0.58, 0.06]} raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.025, 0.028, 0.14, 6]} />
          <meshStandardMaterial color="#fef3c7" emissive="#2dd4bf" emissiveIntensity={1.6} />
        </mesh>
      </group>
    );
  }

  if (kind === 'magma_boulder') {
    return (
      <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
        <mesh position={[-0.04, 0.24, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <dodecahedronGeometry args={[0.37, 0]} />
          <meshStandardMaterial color="#272022" roughness={0.82} flatShading />
        </mesh>
        <mesh position={[0.2, 0.15, 0.14]} castShadow raycast={NO_RAYCAST}>
          <dodecahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#1d1719" roughness={0.84} flatShading />
        </mesh>
        <mesh position={[0.02, 0.22, 0.02]} scale={[1.06, 0.35, 1.06]} raycast={NO_RAYCAST}>
          <dodecahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial
            color="#fb923c"
            emissive="#ea580c"
            emissiveIntensity={2.1}
            roughness={0.3}
            flatShading
          />
        </mesh>
      </group>
    );
  }

  // Default `rock` (Mossy forest boulder)
  return (
    <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
      <mesh position={[-0.04, 0.22, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <dodecahedronGeometry args={[0.36, 0]} />
        <meshStandardMaterial color="#61666e" roughness={0.88} flatShading />
      </mesh>
      <mesh position={[0.22, 0.13, 0.16]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <dodecahedronGeometry args={[0.21, 0]} />
        <meshStandardMaterial color="#50555d" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[-0.04, 0.4, 0.03]} scale={[1.05, 0.35, 1.05]} raycast={NO_RAYCAST}>
        <dodecahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color="#385b2e" roughness={0.94} flatShading />
      </mesh>
    </group>
  );
}

/* ============================================================================
 * 4. DIFFICULT TERRAIN + HALF-COVER (`briar`, `scree`, `rubble`, `ash_drift`)
 * ============================================================================ */

function DifficultTerrainProp({ grid, cell }) {
  const [wx, , wz] = gridToWorld(cell.x, cell.z, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);
  const rotY = seededUnit(cell.x, cell.z, 31) * Math.PI * 2;
  const t = cell.terrain;

  if (t === 'scree') {
    return (
      <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
        {[
          [-0.28, 0.06, -0.24, 0.15],
          [0.29, 0.065, -0.22, 0.14],
          [-0.25, 0.055, 0.27, 0.13],
          [0.27, 0.06, 0.25, 0.15],
        ].map(([px, py, pz, r], idx) => (
          <mesh
            key={`scree-${idx}`}
            position={[px, py, pz]}
            scale={[1.25, 0.55, 1.1]}
            castShadow
            receiveShadow
            raycast={NO_RAYCAST}
          >
            <dodecahedronGeometry args={[r, 0]} />
            <meshStandardMaterial color="#475569" roughness={0.9} flatShading />
          </mesh>
        ))}
        {/* Tiny bioluminescent cave mushroom cap */}
        <mesh position={[0.3, 0.12, -0.02]} raycast={NO_RAYCAST}>
          <coneGeometry args={[0.075, 0.07, 6]} />
          <meshStandardMaterial color="#a5f3fc" emissive="#06b6d4" emissiveIntensity={1.8} />
        </mesh>
      </group>
    );
  }

  if (t === 'rubble') {
    return (
      <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
        {[
          [-0.28, 0.05, -0.24],
          [0.28, 0.05, 0.24],
        ].map(([px, py, pz], idx) => (
          <mesh
            key={`slab-${idx}`}
            position={[px, py, pz]}
            rotation={[0.12, idx * 0.9, -0.1]}
            castShadow
            receiveShadow
            raycast={NO_RAYCAST}
          >
            <boxGeometry args={[0.28, 0.07, 0.22]} />
            <meshStandardMaterial color="#646273" roughness={0.88} />
          </mesh>
        ))}
        {/* Scattered bleached bones & skull */}
        <mesh position={[-0.26, 0.06, 0.24]} rotation={[0, 0.5, Math.PI / 2]} raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.018, 0.018, 0.28, 5]} />
          <meshStandardMaterial color="#dfd6c3" roughness={0.82} />
        </mesh>
        <mesh position={[0.26, 0.075, -0.22]} raycast={NO_RAYCAST}>
          <sphereGeometry args={[0.075, 8, 8]} />
          <meshStandardMaterial color="#e4dbc8" roughness={0.8} />
        </mesh>
      </group>
    );
  }

  if (t === 'ash_drift') {
    return (
      <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
        {[
          [-0.28, 0.05, -0.24, 0.17],
          [0.28, 0.055, 0.22, 0.16],
          [-0.24, 0.045, 0.26, 0.14],
        ].map(([px, py, pz, r], idx) => (
          <mesh
            key={`ash-${idx}`}
            position={[px, py, pz]}
            scale={[1.4, 0.42, 1.25]}
            receiveShadow
            raycast={NO_RAYCAST}
          >
            <dodecahedronGeometry args={[r, 0]} />
            <meshStandardMaterial color="#2e2729" roughness={0.95} flatShading />
          </mesh>
        ))}
        <mesh position={[0.28, 0.05, -0.24]} raycast={NO_RAYCAST}>
          <dodecahedronGeometry args={[0.075, 0]} />
          <meshStandardMaterial color="#fde047" emissive="#f97316" emissiveIntensity={2.2} />
        </mesh>
      </group>
    );
  }

  // Default `briar` (Tangled thorny forest brambles + mossy stones)
  const brambleClusters = [
    { pos: [-0.3, 0.07, -0.28], rot: 0.4, scale: [1.35, 0.52, 1.1], col: '#233b19' },
    { pos: [0.3, 0.075, -0.26], rot: -0.6, scale: [1.25, 0.56, 1.2], col: '#2d4b20' },
    { pos: [-0.28, 0.07, 0.29], rot: 1.05, scale: [1.3, 0.5, 1.15], col: '#1e3315' },
    { pos: [0.29, 0.075, 0.28], rot: -1.15, scale: [1.4, 0.55, 1.1], col: '#29451d' },
  ];

  return (
    <group position={[wx, wy, wz]} rotation={[0, rotY, 0]} raycast={NO_RAYCAST}>
      {brambleClusters.map((b, idx) => (
        <group key={`briar-${idx}`} position={b.pos} rotation={[0, b.rot, 0]}>
          <mesh scale={b.scale} castShadow receiveShadow raycast={NO_RAYCAST}>
            <coneGeometry args={[0.16, 0.28, 6]} />
            <meshStandardMaterial color={b.col} roughness={0.94} flatShading />
          </mesh>
          <mesh rotation={[0.65, 0.2, 0.85]} castShadow raycast={NO_RAYCAST}>
            <cylinderGeometry args={[0.012, 0.018, 0.32, 5]} />
            <meshStandardMaterial color="#4a301c" roughness={0.9} />
          </mesh>
        </group>
      ))}
      <mesh position={[-0.34, 0.05, 0.02]} scale={[1.2, 0.65, 1.0]} castShadow raycast={NO_RAYCAST}>
        <dodecahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial color="#5c6169" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

/* ============================================================================
 * 5. BACK-RIGHT SIGNATURE CORNER LANDMARK (Waterfall / Cave Fall / Crypt Arch / Lava Fall)
 * ============================================================================ */

function BiomeCornerLandmark({ environment = 'forest' }) {
  const biome = useMemo(() => getBiomeConfig(environment), [environment]);
  const cascadeTex = useMemo(
    () => createWaterfallDataTexture(128, 256, biome.id),
    [biome.id]
  );
  const mistRefs = useRef([]);

  useEffect(() => {
    return () => {
      cascadeTex?.dispose();
    };
  }, [cascadeTex]);

  useFrame(({ clock }, delta) => {
    if (cascadeTex) {
      cascadeTex.offset.y += delta * (biome.id === 'volcano' ? 0.95 : 1.6);
    }
    const t = clock.getElapsedTime();
    mistRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const phase = (t * 0.62 + idx * 0.33) % 1;
      const s = 0.5 + phase * 1.35;
      mesh.scale.set(s, s, 1);
      if (mesh.material) {
        mesh.material.opacity = (1 - phase) * 0.45;
      }
    });
  });

  const [peakAX, , peakAZ] = gridToWorld(9.35, 0.25, 0);
  const [peakBX, , peakBZ] = gridToWorld(11.15, 1.35, 0);
  const [cleftX, , cleftZ] = gridToWorld(10.18, 0.72, 0);
  const [poolX, , poolZ] = gridToWorld(9.85, 1.55, 0);

  const rockMain =
    biome.id === 'volcano'
      ? '#211a1d'
      : biome.id === 'cavern'
        ? '#364154'
        : biome.id === 'crypt'
          ? '#4b4958'
          : '#4e4c4a';
  const rockSec =
    biome.id === 'volcano'
      ? '#332224'
      : biome.id === 'cavern'
        ? '#475569'
        : biome.id === 'crypt'
          ? '#5e5c6e'
          : '#5b5854';
  const cascadeEmissive =
    biome.id === 'volcano'
      ? '#ff5500'
      : biome.id === 'cavern'
        ? '#22d3ee'
        : biome.id === 'crypt'
          ? '#2dd4bf'
          : '#9be7fa';

  return (
    <group name="biome-corner-landmark" raycast={NO_RAYCAST}>
      {/* Peak A */}
      <group position={[peakAX, 0, peakAZ]}>
        <mesh position={[0, 1.92, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <coneGeometry args={[1.05, 3.85, biome.id === 'crypt' ? 4 : 6]} />
          <meshStandardMaterial color={rockMain} roughness={0.9} flatShading />
        </mesh>
        <mesh position={[-0.62, 1.15, 0.35]} rotation={[0.06, 0.5, 0.08]} castShadow raycast={NO_RAYCAST}>
          <coneGeometry args={[0.78, 2.35, 5]} />
          <meshStandardMaterial color={rockSec} roughness={0.9} flatShading />
        </mesh>
      </group>

      {/* Peak B */}
      <group position={[peakBX, 0, peakBZ]}>
        <mesh position={[0, 1.89, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <coneGeometry args={[1.02, 3.78, biome.id === 'crypt' ? 4 : 6]} />
          <meshStandardMaterial color={rockMain} roughness={0.9} flatShading />
        </mesh>
        <mesh position={[-0.22, 1.18, 0.75]} rotation={[-0.08, 0.8, 0.06]} castShadow raycast={NO_RAYCAST}>
          <coneGeometry args={[0.74, 2.4, 5]} />
          <meshStandardMaterial color={rockSec} roughness={0.9} flatShading />
        </mesh>
      </group>

      {/* Backwall */}
      <mesh position={[cleftX + 0.18, 1.35, cleftZ - 0.38]} castShadow raycast={NO_RAYCAST}>
        <coneGeometry args={[0.92, 2.75, 5]} />
        <meshStandardMaterial color={rockMain} roughness={0.94} flatShading />
      </mesh>

      {/* Animated Cascade (Water / Bioluminescent Stream / Spectral Mist / Molten Lava) */}
      <mesh
        position={[cleftX - 0.06, 1.95, cleftZ + 0.08]}
        rotation={[-0.26, -0.42, -0.1]}
        raycast={NO_RAYCAST}
      >
        <planeGeometry args={[0.68, 1.55]} />
        <meshStandardMaterial
          map={cascadeTex}
          color="#ffffff"
          emissive={cascadeEmissive}
          emissiveIntensity={biome.id === 'volcano' ? 1.8 : 0.65}
          transparent
          opacity={0.95}
          roughness={0.14}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh
        position={[poolX + 0.16, 0.72, poolZ - 0.36]}
        rotation={[-0.32, -0.42, -0.12]}
        raycast={NO_RAYCAST}
      >
        <planeGeometry args={[0.78, 1.68]} />
        <meshStandardMaterial
          map={cascadeTex}
          color="#ffffff"
          emissive={cascadeEmissive}
          emissiveIntensity={biome.id === 'volcano' ? 2.0 : 0.72}
          transparent
          opacity={0.95}
          roughness={0.12}
          side={THREE.DoubleSide}
        />
      </mesh>

      {[0, 1, 2].map((idx) => (
        <mesh
          key={`ring-${idx}`}
          ref={(el) => {
            mistRefs.current[idx] = el;
          }}
          position={[poolX, -0.045 + idx * 0.003, poolZ]}
          rotation={[-Math.PI / 2, 0, 0]}
          raycast={NO_RAYCAST}
        >
          <ringGeometry args={[0.24, 0.44, 28]} />
          <meshBasicMaterial
            color={cascadeEmissive}
            transparent
            opacity={0.4}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ============================================================================
 * 6. BIOME-THEMED WALNUT TABLE-RIM PROPS
 * ============================================================================ */

function PotionFlask({ position, liquidColor, emissiveColor, emissiveIntensity = 1.4, scale = 1 }) {
  return (
    <group position={position} scale={scale} raycast={NO_RAYCAST}>
      <mesh position={[0, 0.135, 0]} raycast={NO_RAYCAST}>
        <sphereGeometry args={[0.115, 16, 16]} />
        <meshStandardMaterial
          color={liquidColor}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0, 0.145, 0]} castShadow raycast={NO_RAYCAST}>
        <sphereGeometry args={[0.138, 18, 18]} />
        <meshStandardMaterial color="#e8f3ff" transparent opacity={0.34} roughness={0.08} />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow raycast={NO_RAYCAST}>
        <cylinderGeometry args={[0.042, 0.048, 0.11, 12]} />
        <meshStandardMaterial color="#e8f3ff" transparent opacity={0.42} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.382, 0]} castShadow raycast={NO_RAYCAST}>
        <cylinderGeometry args={[0.036, 0.03, 0.055, 10]} />
        <meshStandardMaterial color="#a47548" roughness={0.85} />
      </mesh>
    </group>
  );
}

function TavernRimProps({ environment = 'forest' }) {
  const biome = useMemo(() => getBiomeConfig(environment), [environment]);
  const parchmentTex = useMemo(() => createParchmentDataTexture(128, 128), []);
  const ringRef = useRef(null);

  useEffect(() => {
    return () => {
      parchmentTex?.dispose();
    };
  }, [parchmentTex]);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      const t = clock.getElapsedTime();
      ringRef.current.rotation.z = t * 0.9;
      ringRef.current.position.y = 0.5 + Math.sin(t * 2.5) * 0.015;
    }
  });

  const rimY = 0.45;

  return (
    <group name="tavern-rim-props" raycast={NO_RAYCAST}>
      {/* Upper-Left Corner Primary Biome Trophy Prop */}
      {biome.id === 'forest' && (
        <group position={[-7.05, rimY, -5.18]} rotation={[0, 0.42, 0]}>
          <mesh position={[0, 0.58, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
            <cylinderGeometry args={[0.46, 0.46, 1.16, 20]} />
            <meshStandardMaterial color="#7b4926" roughness={0.74} />
          </mesh>
          <mesh position={[0, 0.58, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
            <cylinderGeometry args={[0.52, 0.52, 0.68, 20]} />
            <meshStandardMaterial color="#8c542d" roughness={0.72} />
          </mesh>
          {[0.16, 0.4, 0.76, 1.0].map((hy, idx) => (
            <mesh
              key={`hoop-${idx}`}
              position={[0, hy, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              castShadow
              raycast={NO_RAYCAST}
            >
              <torusGeometry args={[idx === 1 || idx === 2 ? 0.525 : 0.468, 0.026, 8, 24]} />
              <meshStandardMaterial color="#20242c" roughness={0.44} metalness={0.8} />
            </mesh>
          ))}
        </group>
      )}

      {biome.id === 'cavern' && (
        /* Miner's Pickaxe & Brass Cage Lantern */
        <group position={[-6.95, rimY, -5.05]}>
          <group position={[0.1, 0.42, 0]} rotation={[0.25, 0.4, -0.55]}>
            <mesh castShadow raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.036, 0.042, 1.15, 8]} />
              <meshStandardMaterial color="#6e4726" roughness={0.82} />
            </mesh>
            <mesh position={[0, 0.48, 0]} rotation={[0, 0, Math.PI / 2]} castShadow raycast={NO_RAYCAST}>
              <coneGeometry args={[0.075, 0.68, 6]} />
              <meshStandardMaterial color="#64748b" roughness={0.4} metalness={0.82} />
            </mesh>
          </group>
          <group position={[-0.22, 0, 0.48]}>
            <mesh position={[0, 0.22, 0]} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.14, 0.16, 0.34, 8]} />
              <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={2.4} />
            </mesh>
            <mesh position={[0, 0.42, 0]} castShadow raycast={NO_RAYCAST}>
              <coneGeometry args={[0.19, 0.14, 8]} />
              <meshStandardMaterial color="#92400e" roughness={0.4} metalness={0.75} />
            </mesh>
          </group>
        </group>
      )}

      {biome.id === 'crypt' && (
        /* Three-Branched Brass Candelabra & Heavy Leather Grimoire */
        <group position={[-6.95, rimY, -5.05]}>
          <mesh position={[0, 0.45, 0]} castShadow raycast={NO_RAYCAST}>
            <cylinderGeometry args={[0.04, 0.18, 0.9, 10]} />
            <meshStandardMaterial color="#b4833e" roughness={0.35} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.78, 0]} rotation={[0, 0, Math.PI / 2]} castShadow raycast={NO_RAYCAST}>
            <cylinderGeometry args={[0.025, 0.025, 0.68, 8]} />
            <meshStandardMaterial color="#b4833e" roughness={0.35} metalness={0.8} />
          </mesh>
          {[-0.3, 0, 0.3].map((cx, i) => (
            <mesh key={`cnd-${i}`} position={[cx, 0.92, 0]} raycast={NO_RAYCAST}>
              <cylinderGeometry args={[0.032, 0.036, 0.22, 8]} />
              <meshStandardMaterial color="#f8fafc" emissive="#2dd4bf" emissiveIntensity={1.5} />
            </mesh>
          ))}
          <mesh position={[0.12, 0.12, 0.72]} rotation={[0, 0.35, 0]} castShadow raycast={NO_RAYCAST}>
            <boxGeometry args={[0.56, 0.16, 0.44]} />
            <meshStandardMaterial color="#3b1d2e" roughness={0.78} />
          </mesh>
        </group>
      )}

      {biome.id === 'volcano' && (
        /* Charred Iron-Boss Adventurer's Shield */
        <group position={[-6.95, rimY + 0.48, -5.05]} rotation={[0.2, 0.58, -0.28]}>
          <mesh castShadow receiveShadow raycast={NO_RAYCAST}>
            <cylinderGeometry args={[0.58, 0.58, 0.07, 22]} />
            <meshStandardMaterial color="#2b1e1b" roughness={0.72} metalness={0.35} />
          </mesh>
          <mesh position={[0, 0.05, 0]} castShadow raycast={NO_RAYCAST}>
            <sphereGeometry args={[0.16, 12, 12]} />
            <meshStandardMaterial color="#9a3412" emissive="#ea580c" emissiveIntensity={0.8} metalness={0.75} />
          </mesh>
        </group>
      )}

      {/* Angled Parchment Quest Scroll */}
      <group position={[-6.58, rimY + 0.34, -4.1]} rotation={[-0.34, Math.PI / 4, 0.08]}>
        <mesh castShadow receiveShadow raycast={NO_RAYCAST}>
          <boxGeometry args={[0.62, 0.76, 0.022]} />
          <meshStandardMaterial map={parchmentTex} emissive="#4a3720" emissiveIntensity={0.34} roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.38, 0.02]} rotation={[0, 0, Math.PI / 2]} castShadow raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.042, 0.042, 0.66, 12]} />
          <meshStandardMaterial color="#d8be8e" roughness={0.78} />
        </mesh>
        <mesh position={[0, -0.38, 0.02]} rotation={[0, 0, Math.PI / 2]} castShadow raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.042, 0.042, 0.66, 12]} />
          <meshStandardMaterial color="#c9ae7c" roughness={0.78} />
        </mesh>
      </group>

      {/* Sculpted Skull / Gem Cluster on Left Rim */}
      {biome.id === 'cavern' ? (
        <group position={[-6.86, rimY, -3.1]}>
          <mesh position={[0, 0.24, 0]} rotation={[0.2, 0.4, -0.15]} castShadow raycast={NO_RAYCAST}>
            <coneGeometry args={[0.18, 0.52, 5]} />
            <meshStandardMaterial color="#a5f3fc" emissive="#06b6d4" emissiveIntensity={2.2} flatShading />
          </mesh>
          <mesh position={[0.16, 0.16, 0.12]} rotation={[-0.2, 0.8, 0.25]} castShadow raycast={NO_RAYCAST}>
            <coneGeometry args={[0.12, 0.36, 5]} />
            <meshStandardMaterial color="#e9d5ff" emissive="#a855f7" emissiveIntensity={2.0} flatShading />
          </mesh>
        </group>
      ) : (
        <group position={[-6.88, rimY, -3.18]} rotation={[0, 0.72, 0]}>
          <mesh position={[0, 0.22, -0.03]} castShadow receiveShadow raycast={NO_RAYCAST}>
            <sphereGeometry args={[0.21, 18, 16]} />
            <meshStandardMaterial color="#e4dbc8" roughness={0.76} />
          </mesh>
          <mesh position={[0, 0.12, 0.11]} castShadow receiveShadow raycast={NO_RAYCAST}>
            <boxGeometry args={[0.22, 0.16, 0.18]} />
            <meshStandardMaterial color="#dad0bb" roughness={0.8} />
          </mesh>
        </group>
      )}

      {/* Glowing Potion Vials */}
      <PotionFlask
        position={[-6.76, rimY, -1.78]}
        liquidColor="#ef4444"
        emissiveColor="#dc2626"
        emissiveIntensity={1.65}
        scale={1.05}
      />
      <PotionFlask
        position={[-7.12, rimY, -1.12]}
        liquidColor={biome.id === 'cavern' ? '#38bdf8' : biome.id === 'crypt' ? '#2dd4bf' : '#facc15'}
        emissiveColor={biome.id === 'cavern' ? '#0284c7' : biome.id === 'crypt' ? '#0d9488' : '#eab308'}
        emissiveIntensity={1.55}
        scale={0.98}
      />
      <pointLight position={[-6.82, rimY + 0.42, -1.15]} color="#ffaa55" intensity={1.35} distance={3.4} />

      {/* Upper-Right Walnut Ledge Coin Pouch & Levitating Arcane Ring */}
      <group position={[1.25, rimY, -6.92]} rotation={[0, -0.4, 0]}>
        <mesh position={[0, 0.18, 0]} scale={[1, 0.88, 1]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <dodecahedronGeometry args={[0.25, 1]} />
          <meshStandardMaterial color="#6b21a8" roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow raycast={NO_RAYCAST}>
          <torusGeometry args={[0.115, 0.022, 8, 18]} />
          <meshStandardMaterial color="#eab308" roughness={0.34} metalness={0.8} />
        </mesh>
      </group>
      <mesh
        ref={ringRef}
        position={[2.18, rimY + 0.05, -6.82]}
        rotation={[Math.PI / 2 - 0.28, 0.22, 0]}
        castShadow
        raycast={NO_RAYCAST}
      >
        <torusGeometry args={[0.16, 0.034, 12, 28]} />
        <meshStandardMaterial
          color="#f0abfc"
          emissive="#d946ef"
          emissiveIntensity={2.6}
          roughness={0.16}
          metalness={0.72}
        />
      </mesh>
    </group>
  );
}

/* ============================================================================
 * 7. MAIN `<EnvironmentProps />` ORCHESTRATOR
 * ============================================================================ */

export function EnvironmentProps({ grid, environment = 'forest', theme = null }) {
  const themedBiome = useMemo(
    () => applySceneTheme(getBiomeConfig(environment), theme),
    [environment, theme]
  );
  const showCorner = theme ? theme.corner === true : true;
  const categorized = useMemo(() => {
    const trees = [];
    const stalagmites = [];
    const pillars = [];
    const spires = [];
    const wagons = [];
    const minecarts = [];
    const sarcophagi = [];
    const braziers = [];
    const scatterHalf = [];
    const difficult = [];

    if (!grid) {
      return {
        trees,
        stalagmites,
        pillars,
        spires,
        wagons,
        minecarts,
        sarcophagi,
        braziers,
        scatterHalf,
        difficult,
      };
    }

    for (let z = 0; z < grid.length; z++) {
      const row = grid[z];
      if (!Array.isArray(row)) continue;
      for (let x = 0; x < row.length; x++) {
        const cell = row[x];
        if (!cell) continue;
        const ob = cell.obstacle;
        if (ob === 'tree') trees.push(cell);
        else if (ob === 'stalagmite') stalagmites.push(cell);
        else if (ob === 'pillar') pillars.push(cell);
        else if (ob === 'obsidian_spire') spires.push(cell);
        else if (ob === 'wagon') wagons.push(cell);
        else if (ob === 'minecart') minecarts.push(cell);
        else if (ob === 'sarcophagus') sarcophagi.push(cell);
        else if (ob === 'brazier') braziers.push(cell);
        else if (
          ob === 'rock' ||
          ob === 'crystal' ||
          ob === 'altar' ||
          ob === 'magma_boulder'
        ) {
          scatterHalf.push(cell);
        }

        if (
          !ob &&
          (cell.terrain === 'briar' ||
            cell.terrain === 'scree' ||
            cell.terrain === 'rubble' ||
            cell.terrain === 'ash_drift')
        ) {
          difficult.push(cell);
        }
      }
    }

    return {
      trees,
      stalagmites,
      pillars,
      spires,
      wagons,
      minecarts,
      sarcophagi,
      braziers,
      scatterHalf,
      difficult,
    };
  }, [grid]);

  return (
    <group name="environment-props" raycast={NO_RAYCAST}>
      {/* Full-Cover Vertical Silhouettes */}
      {categorized.trees.map((c) => (
        <PineClusterProp key={`tree-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}
      {categorized.stalagmites.map((c) => (
        <StalagmiteClusterProp key={`stal-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}
      {categorized.pillars.map((c) => (
        <GothicPillarProp key={`pil-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}
      {categorized.spires.map((c) => (
        <ObsidianSpireProp key={`spire-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}

      {/* Back-Right Corner Landmark (Waterfall / Cave Cascade / Crypt Arch / Lava Fall) */}
      {showCorner && <BiomeCornerLandmark environment={environment} />}

      {/* Centerpiece Half-Cover Props */}
      <CoveredSupplyWagon grid={grid} cells={categorized.wagons} />
      <OverturnedMinecart grid={grid} cells={categorized.minecarts} />
      <CrusaderSarcophagus grid={grid} cells={categorized.sarcophagi} />
      <ObsidianFireAltar grid={grid} cells={categorized.braziers} />

      {/* Scatter Half-Cover Obstacles */}
      {categorized.scatterHalf.map((c) => (
        <ScatterHalfCoverProp key={`sh-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}

      {/* Difficult Terrain + Half-Cover Patches */}
      {categorized.difficult.map((c) => (
        <DifficultTerrainProp key={`diff-${c.x}-${c.z}`} grid={grid} cell={c} />
      ))}

      {/* Phase 6C scene set pieces: bridges, daises, landmark props, hoards, webs, torches */}
      {theme && <SceneSetPieces grid={grid} theme={theme} biome={themedBiome} />}

      {/* Biome-Themed Walnut Ledge Props */}
      <TavernRimProps environment={environment} />
    </group>
  );
}

export default EnvironmentProps;
