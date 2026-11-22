import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { getBiomeConfig } from '../engine/biomeRegistry.js';
import { applySceneTheme } from '../engine/scenePresets.js';
import { ScenePointLights } from './SetPieces.jsx';
import { gridToWorld } from './sceneCoords.js';

const NO_RAYCAST = () => null;
const PARTICLE_COUNT = 220;

/**
 * Biome-adaptive light fixture along the main thoroughfare:
 * - `forest`: Tall wrought-iron roadside lantern post (#ffaa44)
 * - `cavern`: Flickering iron floor torch (#ff8c38)
 * - `crypt`: Carved gothic stone brazier with spectral teal flame (#2dd4bf)
 * - `volcano`: Cracked obsidian magma brazier with fiery orange-red flame (#ff5a1f)
 */
function BiomeLightFixture({
  fixtureType = 'lantern',
  color = '#ffaa44',
  position,
  armRotationY = 0,
  flickerSeed = 0,
}) {
  const lightRef = useRef(null);
  const haloRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + flickerSeed;
    const flicker =
      1 +
      Math.sin(t * 8.4) * 0.08 +
      Math.cos(t * 16.5) * 0.05 +
      Math.sin(t * 3.2) * 0.04;
    if (lightRef.current) {
      lightRef.current.intensity = 6.5 * flicker;
    }
    if (haloRef.current) {
      haloRef.current.scale.setScalar(0.95 + flicker * 0.09);
    }
  });

  if (fixtureType === 'lantern') {
    return (
      <group position={position} rotation={[0, armRotationY, 0]} raycast={NO_RAYCAST}>
        <mesh position={[0, 0.08, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.1, 0.14, 0.16, 8]} />
          <meshStandardMaterial color="#1d222b" roughness={0.48} metalness={0.84} />
        </mesh>
        <mesh position={[0, 0.88, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.032, 0.046, 1.56, 8]} />
          <meshStandardMaterial color="#242a35" roughness={0.45} metalness={0.86} />
        </mesh>
        <mesh
          position={[0, 1.63, 0.16]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
          raycast={NO_RAYCAST}
        >
          <cylinderGeometry args={[0.022, 0.022, 0.34, 6]} />
          <meshStandardMaterial color="#242a35" roughness={0.45} metalness={0.86} />
        </mesh>
        <group position={[0, 1.48, 0.3]}>
          <mesh position={[0, 0.1, 0]} castShadow raycast={NO_RAYCAST}>
            <coneGeometry args={[0.105, 0.08, 6]} />
            <meshStandardMaterial color="#1a1e26" roughness={0.45} metalness={0.85} />
          </mesh>
          <mesh position={[0, 0.01, 0]} raycast={NO_RAYCAST}>
            <cylinderGeometry args={[0.065, 0.052, 0.135, 6]} />
            <meshStandardMaterial
              color="#ffe08a"
              emissive={color}
              emissiveIntensity={3.4}
              roughness={0.12}
            />
          </mesh>
          <mesh ref={haloRef} position={[0, 0.01, 0]} raycast={NO_RAYCAST}>
            <sphereGeometry args={[0.24, 14, 14]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={0.24}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <pointLight
            ref={lightRef}
            position={[0, -0.04, 0]}
            color={color}
            intensity={6.5}
            distance={8.5}
            decay={1.45}
          />
        </group>
      </group>
    );
  }

  if (fixtureType === 'torch') {
    return (
      <group position={position} raycast={NO_RAYCAST}>
        <mesh position={[0, 0.1, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
          <dodecahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial color="#3c4454" roughness={0.88} flatShading />
        </mesh>
        <mesh position={[0, 0.62, 0]} castShadow raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.04, 0.052, 1.05, 7]} />
          <meshStandardMaterial color="#4e331e" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.12, 0]} castShadow raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.095, 0.05, 0.14, 7]} />
          <meshStandardMaterial color="#232832" roughness={0.5} metalness={0.78} />
        </mesh>
        <mesh position={[0, 1.28, 0]} raycast={NO_RAYCAST}>
          <coneGeometry args={[0.095, 0.28, 7]} />
          <meshStandardMaterial
            color="#fff0b3"
            emissive={color}
            emissiveIntensity={3.6}
            roughness={0.15}
          />
        </mesh>
        <mesh ref={haloRef} position={[0, 1.26, 0]} raycast={NO_RAYCAST}>
          <sphereGeometry args={[0.26, 12, 12]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.25}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <pointLight
          ref={lightRef}
          position={[0, 1.32, 0]}
          color={color}
          intensity={6.5}
          distance={8.5}
          decay={1.45}
        />
      </group>
    );
  }

  // `brazier` (spectral teal crypt brazier) or `magma_vent` (fiery obsidian brazier)
  const isVolcano = fixtureType === 'magma_vent';
  return (
    <group position={position} raycast={NO_RAYCAST}>
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <cylinderGeometry
          args={[0.14, 0.22, 0.56, 8]}
        />
        <meshStandardMaterial
          color={isVolcano ? '#1e191b' : '#4a4956'}
          roughness={0.78}
          metalness={isVolcano ? 0.35 : 0.18}
        />
      </mesh>
      <mesh position={[0, 0.62, 0]} castShadow receiveShadow raycast={NO_RAYCAST}>
        <cylinderGeometry args={[0.26, 0.14, 0.2, 8]} />
        <meshStandardMaterial
          color={isVolcano ? '#292022' : '#2d313b'}
          roughness={0.55}
          metalness={0.68}
        />
      </mesh>
      <mesh position={[0, 0.82, 0]} raycast={NO_RAYCAST}>
        <coneGeometry args={[0.17, 0.38, 7]} />
        <meshStandardMaterial
          color={isVolcano ? '#fef08a' : '#ccfbf1'}
          emissive={color}
          emissiveIntensity={3.8}
          roughness={0.12}
        />
      </mesh>
      <mesh ref={haloRef} position={[0, 0.84, 0]} raycast={NO_RAYCAST}>
        <sphereGeometry args={[0.3, 14, 14]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.26}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <pointLight
        ref={lightRef}
        position={[0, 0.95, 0]}
        color={color}
        intensity={6.5}
        distance={8.8}
        decay={1.45}
      />
    </group>
  );
}

/**
 * Floating atmospheric orb (emerald wisps, bioluminescent cyan/violet spores, spectral wisps, or magma sparks).
 */
function BiomeWisp({ anchor, coreColor = '#d9ffe6', glowColor = '#55ff88', phase = 0 }) {
  const wispRef = useRef(null);
  const haloRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + phase;
    if (wispRef.current) {
      wispRef.current.position.set(
        anchor[0] + Math.sin(t * 1.1) * 0.25,
        anchor[1] + Math.sin(t * 2.0) * 0.18,
        anchor[2] + Math.cos(t * 0.92) * 0.25
      );
    }
    if (haloRef.current) {
      haloRef.current.scale.setScalar(0.92 + Math.sin(t * 3.5) * 0.18);
    }
  });

  return (
    <group ref={wispRef} position={anchor} raycast={NO_RAYCAST}>
      <mesh raycast={NO_RAYCAST}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial
          color={coreColor}
          emissive={glowColor}
          emissiveIntensity={4.0}
          roughness={0.1}
        />
      </mesh>
      <mesh ref={haloRef} raycast={NO_RAYCAST}>
        <sphereGeometry args={[0.24, 14, 14]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/**
 * Lightweight instanced biome particles:
 * - `rain`: Falling diagonal rain streaks (`forest`)
 * - `spores`: Floating bioluminescent blue/violet spore motes (`cavern`)
 * - `dust`: Slowly drifting pale crypt ash/dust motes (`crypt`)
 * - `embers`: Upward-rising glowing orange/gold volcanic embers (`volcano`)
 */
function BiomeParticles({ weather = 'rain', color = '#a8cbff' }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    let seed = 7719;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    return Array.from({ length: PARTICLE_COUNT }, () => ({
      x: (rand() - 0.5) * 15.5,
      y: rand() * 8.5,
      z: (rand() - 0.5) * 15.5,
      speed:
        weather === 'rain'
          ? 8.5 + rand() * 4.5
          : weather === 'embers'
            ? 1.1 + rand() * 1.4
            : 0.25 + rand() * 0.35,
      scale: 0.75 + rand() * 0.7,
      phase: rand() * Math.PI * 2,
    }));
  }, [weather]);

  useEffect(() => {
    if (!meshRef.current) return;
    particles.forEach((p, i) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(weather === 'rain' ? -0.08 : 0, 0, weather === 'rain' ? 0.16 : 0);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [particles, dummy, weather]);

  useFrame(({ clock }, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = particles[i];
      if (weather === 'rain') {
        p.y -= p.speed * dt;
        p.x -= p.speed * 0.16 * dt;
        p.z += p.speed * 0.08 * dt;
        if (p.y < -0.1) {
          p.y = 8.8;
          if (p.x < -8.0) p.x += 16.0;
          if (p.z > 8.0) p.z -= 16.0;
        }
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(-0.08, 0, 0.16);
        dummy.scale.set(1, p.scale, 1);
      } else if (weather === 'embers') {
        p.y += p.speed * dt;
        p.x += Math.sin(t * 1.8 + p.phase) * 0.35 * dt;
        p.z += Math.cos(t * 1.5 + p.phase) * 0.35 * dt;
        if (p.y > 7.8) {
          p.y = 0.05;
        }
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(t + p.phase, t * 0.7, 0);
        dummy.scale.setScalar(p.scale);
      } else {
        // `spores` or `dust` gentle floating motes
        p.y += (weather === 'spores' ? 0.12 : -0.14) * dt;
        if (p.y > 6.5) p.y = 0.2;
        if (p.y < 0.1) p.y = 6.4;
        const swayX = Math.sin(t * 0.8 + p.phase) * 0.22;
        const swayZ = Math.cos(t * 0.7 + p.phase) * 0.22;
        dummy.position.set(p.x + swayX, p.y, p.z + swayZ);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(p.scale);
      }
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  const isRain = weather === 'rain';

  return (
    <instancedMesh
      key={weather}
      ref={meshRef}
      args={[undefined, undefined, PARTICLE_COUNT]}
      frustumCulled={false}
      raycast={NO_RAYCAST}
    >
      {isRain ? (
        <cylinderGeometry args={[0.006, 0.006, 0.46, 4]} />
      ) : (
        <dodecahedronGeometry args={[0.026, 0]} />
      )}
      <meshBasicMaterial
        color={color}
        transparent
        opacity={isRain ? 0.24 : weather === 'embers' ? 0.85 : 0.45}
        blending={weather === 'dust' ? THREE.NormalBlending : THREE.AdditiveBlending}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/**
 * Dynamic Biome Diorama Lighting, Fixtures, Wisps & Weather (`forest`, `cavern`, `crypt`, `volcano`).
 */
export function Atmosphere({ environment = 'forest', theme = null }) {
  const biome = useMemo(
    () => applySceneTheme(getBiomeConfig(environment), theme),
    [environment, theme]
  );
  // Bespoke scene presets replace the two default thoroughfare fixtures with themed point lights.
  const showFixtures = !theme || theme.fixtures === true;
  const L = biome.lighting;

  const [l1x, , l1z] = gridToWorld(5.35, 4.45, 0);
  const [l2x, , l2z] = gridToWorld(8.62, 6.58, 0);

  const wispAnchors = useMemo(
    () => [
      [-4.75, 1.55, -4.3],
      [4.55, 2.75, -4.45],
      [-4.6, 1.4, 4.15],
      [4.6, 1.45, 4.0],
      [0.4, 1.65, -4.8],
    ],
    []
  );

  return (
    <group name="biome-atmosphere" raycast={NO_RAYCAST}>
      <ambientLight color={L.ambientColor} intensity={L.ambientIntensity} />
      <hemisphereLight args={[L.hemiSky, L.hemiGround, L.hemiIntensity]} />

      {/* Main Shadow-Casting Key Light (Moonlight / Crystal Glow / Crypt Pale Light / Caldera Glow) */}
      <directionalLight
        castShadow
        position={[-10, 14, -7]}
        intensity={L.dirIntensity}
        color={L.dirColor}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={44}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0005}
      />

      {/* Warm Tavern Rim Key Fill so Walnut Border & Rim Props Read Richly */}
      <directionalLight position={[12, 13, 12]} intensity={L.fillIntensity} color={L.fillColor} />

      {/* Two Biome-Specific Thoroughfare Light Fixtures */}
      {showFixtures && (
        <>
          <BiomeLightFixture
            fixtureType={L.fixtureType}
            color={L.fixtureColor}
            position={[l1x, 0.02, l1z]}
            armRotationY={0}
            flickerSeed={1.1}
          />
          <BiomeLightFixture
            fixtureType={L.fixtureType}
            color={L.fixtureColor}
            position={[l2x, 0.02, l2z]}
            armRotationY={Math.PI}
            flickerSeed={4.3}
          />
        </>
      )}

      {/* Scene-preset torches, braziers, arcane glow & magma point lights */}
      <ScenePointLights theme={theme} />

      {/* 5 Floating Biome Wisps / Bioluminescent Spores / Magma Sparks */}
      {wispAnchors.map((anchor, idx) => (
        <BiomeWisp
          key={`wisp-${idx}`}
          anchor={anchor}
          coreColor={L.wispCore}
          glowColor={
            biome.id === 'cavern' && idx % 2 === 1 ? '#a855f7' : L.wispGlow
          }
          phase={idx * 1.45}
        />
      ))}

      {/* Biome Weather / Particles */}
      <BiomeParticles weather={L.weather} color={L.particleColor} />
    </group>
  );
}

export default Atmosphere;
