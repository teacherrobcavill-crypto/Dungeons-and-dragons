import { useMemo, useEffect, useState, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { gridToWorld } from './sceneCoords.js';
import { sampleContinuousGroundY } from './TacticalGrid.jsx';
import { createPortraitFallbackDataTexture } from './proceduralTextures.js';

const NO_RAYCAST = () => null;

/**
 * Loads `portraitUrl` with `THREE.SRGBColorSpace` and falls back to a crisp
 * `256x256` `THREE.DataTexture` painted fantasy portrait (zero 2D Canvas calls).
 */
function usePortraitTexture(portraitUrl, isHero) {
  const fallbackTex = useMemo(
    () => createPortraitFallbackDataTexture(isHero, 256),
    [isHero]
  );
  const [loadedTex, setLoadedTex] = useState(null);

  useEffect(() => {
    if (!portraitUrl || typeof window === 'undefined') return undefined;

    let cancelled = false;
    let activeTex = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      portraitUrl,
      (tex) => {
        if (cancelled) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        tex.needsUpdate = true;
        activeTex = tex;
        setLoadedTex(tex);
      },
      undefined,
      () => {
        if (!cancelled) setLoadedTex(null);
      }
    );

    return () => {
      cancelled = true;
      activeTex?.dispose();
    };
  }, [portraitUrl]);

  useEffect(() => {
    return () => {
      fallbackTex?.dispose();
    };
  }, [fallbackTex]);

  return loadedTex || fallbackTex;
}

/**
 * Rotating golden rune ring beneath the currently active unit.
 */
function ActiveGoldRing() {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 1.4;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.025, 0]} raycast={NO_RAYCAST}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} raycast={NO_RAYCAST}>
        <ringGeometry args={[0.42, 0.5, 36]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={0.95}
          roughness={0.22}
          metalness={0.82}
          side={THREE.DoubleSide}
        />
      </mesh>
      {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((angle, i) => (
        <mesh
          key={`pip-${i}`}
          position={[Math.cos(angle) * 0.48, 0.012, Math.sin(angle) * 0.48]}
          raycast={NO_RAYCAST}
        >
          <boxGeometry args={[0.065, 0.022, 0.065]} />
          <meshBasicMaterial color="#fde68a" />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Pulsing crimson targeting ring around valid enemy targets.
 */
function PulsingCrimsonRing() {
  const ringRef = useRef(null);
  const matRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const s = 1 + Math.sin(t * 5.5) * 0.1;
    if (ringRef.current) ringRef.current.scale.set(s, s, 1);
    if (matRef.current) matRef.current.opacity = 0.72 + Math.sin(t * 5.5) * 0.25;
  });

  return (
    <mesh
      ref={ringRef}
      position={[0, 0.028, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      raycast={NO_RAYCAST}
    >
      <ringGeometry args={[0.41, 0.52, 32]} />
      <meshBasicMaterial
        ref={matRef}
        color="#ef4444"
        transparent
        opacity={0.88}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Compact Y-billboarded floating HP bar shown above damaged living units.
 */
function FloatingHealthBar({ hp, maxHp, y = 1.28 }) {
  const barRef = useRef(null);
  const ratio = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
  const barWidth = 0.64;
  const fillWidth = Math.max(0.02, barWidth * ratio);
  const fillColor = ratio > 0.55 ? '#22c55e' : ratio > 0.28 ? '#f59e0b' : '#ef4444';

  useFrame(({ camera }) => {
    if (!barRef.current) return;
    const worldPos = new THREE.Vector3();
    barRef.current.getWorldPosition(worldPos);
    barRef.current.rotation.y = Math.atan2(
      camera.position.x - worldPos.x,
      camera.position.z - worldPos.z
    );
  });

  return (
    <group ref={barRef} position={[0, y, 0]} raycast={NO_RAYCAST}>
      <mesh position={[0, 0, 0]} raycast={NO_RAYCAST}>
        <planeGeometry args={[barWidth + 0.06, 0.11]} />
        <meshBasicMaterial color="#090d14" transparent opacity={0.92} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.002]} raycast={NO_RAYCAST}>
        <planeGeometry args={[barWidth, 0.068]} />
        <meshBasicMaterial color="#1e293b" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-(barWidth - fillWidth) / 2, 0, 0.004]} raycast={NO_RAYCAST}>
        <planeGeometry args={[fillWidth, 0.068]} />
        <meshBasicMaterial color={fillColor} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function getDefaultPortraitUrl() {
  let baseUrl = '/';
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) {
      baseUrl = import.meta.env.BASE_URL;
    }
  } catch {
    baseUrl = '/';
  }
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${cleanBase}images/human.png`;
}

/**
 * Hero, Companion, & Boss Portrait Medallion Pawn (~1.14 units tall):
 * - Bosses with entries in `MONSTER_IMAGES` render as radiant gold-rimmed portrait medallions.
 * - Uses `MeshBasicMaterial` on the circular portrait disc so portraits stay bright at night.
 */
function PortraitMedallionPawn({ unit }) {
  const isHero = unit.id === 'player';
  const isBoss = Boolean(unit.isEnemy && (unit.isBossMedallion || unit.portrait));
  const trimColor = isBoss ? '#f59e0b' : isHero ? '#2563eb' : '#14b8a6';
  const trimEmissive = isBoss ? '#b45309' : isHero ? '#1d4ed8' : '#0d9488';
  const basePedestalColor = isBoss ? '#3b0d0c' : '#1b1f28';
  const rimGoldColor = isBoss ? '#fbbf24' : '#d6a54c';
  const rimEmissive = isBoss ? '#d97706' : '#4a3110';
  const rimEmissiveIntensity = isBoss ? 0.62 : 0.25;
  const pawnScale = isBoss ? 1.12 : 1;

  const portraitTex = usePortraitTexture(
    unit.portrait || getDefaultPortraitUrl(),
    isHero || isBoss
  );
  const billboardRef = useRef(null);

  useFrame(({ camera }) => {
    if (!billboardRef.current) return;
    const worldPos = new THREE.Vector3();
    billboardRef.current.getWorldPosition(worldPos);
    billboardRef.current.rotation.y = Math.atan2(
      camera.position.x - worldPos.x,
      camera.position.z - worldPos.z
    );
  });

  return (
    <group scale={pawnScale}>
      {/* Heavy Bevelled Dark-Stone / Crimson Pedestal Base */}
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.37, 0.43, 0.12, 32]} />
        <meshStandardMaterial color={basePedestalColor} roughness={0.54} metalness={0.34} />
      </mesh>

      {/* Team / Boss Gold Enamel Trim Ring */}
      <mesh position={[0, 0.135, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.37, 0.045, 32]} />
        <meshStandardMaterial
          color={trimColor}
          emissive={trimEmissive}
          emissiveIntensity={isBoss ? 0.72 : 0.48}
          roughness={0.26}
          metalness={isBoss ? 0.78 : 0.35}
        />
      </mesh>

      {/* Brass / Gold Filigree Neck */}
      <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.3, 0.11, 28]} />
        <meshStandardMaterial color={rimGoldColor} roughness={0.25} metalness={0.85} />
      </mesh>

      {/* Tilted (~25°) Gold-Rimmed Circular Portrait Medallion */}
      <group ref={billboardRef} position={[0, 0.69, 0]}>
        <group rotation={[-THREE.MathUtils.degToRad(25), 0, 0]}>
          {/* Gold / Brass Medallion Outer Rim */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.43, 0.43, 0.075, 36]} />
            <meshStandardMaterial
              color={rimGoldColor}
              emissive={rimEmissive}
              emissiveIntensity={rimEmissiveIntensity}
              roughness={0.22}
              metalness={0.88}
            />
          </mesh>

          {/* Team / Boss Gold Accent Inner Ring */}
          <mesh position={[0, 0, 0.039]}>
            <ringGeometry args={[0.375, 0.415, 36]} />
            <meshBasicMaterial color={isBoss ? '#fde68a' : trimColor} />
          </mesh>

          {/* Lit Character / Boss Portrait Disc (MeshBasicMaterial for night readability) */}
          <mesh position={[0, 0, 0.041]}>
            <circleGeometry args={[0.378, 36]} />
            <meshBasicMaterial map={portraitTex} color="#ffffff" />
          </mesh>

          {/* Engraved Medallion Backplate */}
          <mesh position={[0, 0, -0.041]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[0.39, 32]} />
            <meshStandardMaterial color="#2a221b" roughness={0.58} metalness={0.52} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/**
 * Painted 3D Monster Miniature (~1.06 units tall), tinted dynamically per monster archetype.
 */
function GoblinMiniature({ unit, isDefeated }) {
  const bodyRef = useRef(null);
  const profile = unit.visualProfile || null;
  const skinColor = profile?.bodyColor || '#558b2f';
  const cloakColor = profile?.accentColor || '#3c2d25';
  const eyeColor = profile?.eyeColor || '#fde047';
  const creatureScale = 1.58 * Math.min(1.22, Math.max(0.88, profile?.scale || 1));

  const useBow =
    Boolean(unit.prefersRanged) ||
    unit.id === 'goblin_3' ||
    unit.id === 'goblin_4';

  const phaseOffset = useMemo(
    () => (unit.id ? unit.id.charCodeAt(unit.id.length - 1) * 0.9 : 0),
    [unit.id]
  );

  useFrame(({ clock }) => {
    if (!bodyRef.current || isDefeated) return;
    const t = clock.getElapsedTime() + phaseOffset;
    bodyRef.current.position.y = 0.03 + Math.sin(t * 2.6) * 0.015;
  });

  return (
    <group>
      {/* Crimson Bevelled Tabletop Base */}
      <mesh position={[0, 0.055, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.35, 0.41, 0.11, 28]} />
        <meshStandardMaterial color="#8c1d1d" roughness={0.46} metalness={0.24} />
      </mesh>
      <mesh position={[0, 0.115, 0]} receiveShadow>
        <cylinderGeometry args={[0.31, 0.33, 0.02, 24]} />
        <meshStandardMaterial color="#262322" roughness={0.88} />
      </mesh>

      <group ref={bodyRef} position={[0, 0.03, 0]} scale={creatureScale}>
        <mesh position={[-0.085, 0.16, 0.02]} rotation={[0.15, 0, -0.08]} castShadow>
          <cylinderGeometry args={[0.044, 0.038, 0.19, 8]} />
          <meshStandardMaterial color="#3d2f24" roughness={0.85} />
        </mesh>
        <mesh position={[0.085, 0.16, -0.02]} rotation={[-0.12, 0, 0.08]} castShadow>
          <cylinderGeometry args={[0.044, 0.038, 0.19, 8]} />
          <meshStandardMaterial color="#3d2f24" roughness={0.85} />
        </mesh>

        <mesh position={[0, 0.32, 0.02]} rotation={[0.34, 0, 0]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color={cloakColor} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.31, -0.065]} rotation={[0.42, 0, 0]} castShadow receiveShadow>
          <coneGeometry args={[0.19, 0.38, 7]} />
          <meshStandardMaterial color="#251c18" roughness={0.9} />
        </mesh>

        <group position={[0, 0.48, 0.085]} rotation={[0.15, 0, 0]}>
          <mesh castShadow>
            <dodecahedronGeometry args={[0.11, 1]} />
            <meshStandardMaterial color={skinColor} roughness={0.68} />
          </mesh>
          <mesh position={[0, 0.036, -0.03]} rotation={[-0.35, 0, 0]} castShadow>
            <coneGeometry args={[0.132, 0.2, 7]} />
            <meshStandardMaterial color="#2d211c" roughness={0.88} />
          </mesh>
          <mesh position={[-0.145, 0.018, -0.01]} rotation={[0, 0, 1.18]} castShadow>
            <coneGeometry args={[0.036, 0.165, 5]} />
            <meshStandardMaterial color={skinColor} roughness={0.68} />
          </mesh>
          <mesh position={[0.145, 0.018, -0.01]} rotation={[0, 0, -1.18]} castShadow>
            <coneGeometry args={[0.036, 0.165, 5]} />
            <meshStandardMaterial color={skinColor} roughness={0.68} />
          </mesh>
          <mesh position={[-0.04, 0.012, 0.098]}>
            <sphereGeometry args={[0.019, 8, 8]} />
            <meshBasicMaterial color={eyeColor} />
          </mesh>
          <mesh position={[0.04, 0.012, 0.098]}>
            <sphereGeometry args={[0.019, 8, 8]} />
            <meshBasicMaterial color={eyeColor} />
          </mesh>
        </group>

        <mesh position={[-0.155, 0.35, 0.06]} rotation={[0.6, 0, 0.35]} castShadow>
          <cylinderGeometry args={[0.034, 0.03, 0.19, 7]} />
          <meshStandardMaterial color={skinColor} roughness={0.72} />
        </mesh>
        <mesh position={[0.155, 0.35, 0.07]} rotation={[0.75, 0, -0.35]} castShadow>
          <cylinderGeometry args={[0.034, 0.03, 0.19, 7]} />
          <meshStandardMaterial color={skinColor} roughness={0.72} />
        </mesh>

        {!useBow ? (
          <group position={[0.21, 0.36, 0.17]} rotation={[0.45, 0.2, -0.25]}>
            <mesh position={[0, -0.05, 0]} castShadow>
              <cylinderGeometry args={[0.018, 0.018, 0.1, 6]} />
              <meshStandardMaterial color="#4e3420" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.1, 0.02]} rotation={[-0.18, 0, 0]} castShadow>
              <boxGeometry args={[0.025, 0.27, 0.058]} />
              <meshStandardMaterial color="#dce4ee" roughness={0.26} metalness={0.85} />
            </mesh>
          </group>
        ) : (
          <group position={[-0.21, 0.37, 0.16]} rotation={[0.15, 0.35, 0.2]}>
            <mesh rotation={[0, Math.PI / 2, -Math.PI / 2]} castShadow>
              <torusGeometry args={[0.18, 0.02, 8, 16, Math.PI * 0.92]} />
              <meshStandardMaterial color="#734926" roughness={0.78} />
            </mesh>
            <mesh position={[0, 0, -0.015]}>
              <cylinderGeometry args={[0.005, 0.005, 0.35, 4]} />
              <meshBasicMaterial color="#e2e8f0" />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
}

/**
 * Subtle teal/blue ready ring beneath unselected allies who still have actions or movement.
 */
function AllyReadyRing({ isHero = false }) {
  const matRef = useRef(null);
  const color = isHero ? '#3b82f6' : '#2dd4bf';

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.opacity = 0.45 + Math.sin(clock.getElapsedTime() * 3.0) * 0.14;
    }
  });

  return (
    <mesh position={[0, 0.023, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={NO_RAYCAST}>
      <ringGeometry args={[0.41, 0.475, 32]} />
      <meshBasicMaterial
        ref={matRef}
        color={color}
        transparent
        opacity={0.55}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Single tabletop token with:
 * - Direct 3D pawn click-to-select for allies during Shared Party Turn
 * - Step-by-step A* path hop animation (`0.35`-unit parabolic Y hop per square, zero setState)
 * - Melee attack lunge toward defender and back
 * - Defeated `0 HP` miniature topple-onto-side + sink/fade out
 */
export function TokenPiece({
  grid,
  unit,
  position,
  turnPhase = 'party',
  unitTurn = null,
  isActive = false,
  isValidTarget = false,
  selectedMode = 'move',
  isPlayerControlledTurn = true,
  isAnimating = false,
  lastMoveEvent = null,
  lastAttack = null,
  onSelectAlly,
  onHoverTile,
  onAttackTarget,
  onCastSpell,
  onConsumeItem,
  onActivateFeature,
}) {
  const groupRef = useRef(null);
  const tiltRef = useRef(null);
  const initializedRef = useRef(false);

  // Mutable animation state inside useFrame (zero React re-renders per frame)
  const hopStateRef = useRef({
    eventId: null,
    worldWaypoints: [],
    segIndex: 0,
    segProgress: 0,
    stepSeconds: 0.18,
    active: false,
  });

  const lungeStateRef = useRef({
    attackId: null,
    dirX: 0,
    dirZ: 0,
    elapsed: 0,
    duration: 0.32,
    active: false,
  });

  const defeatProgressRef = useRef(0);

  const [targetX, , targetZ] = gridToWorld(position.x, position.z, 0);
  const targetY = sampleContinuousGroundY(grid, targetX, targetZ);
  const defaultFacingY = unit.isEnemy ? -Math.PI * 0.35 : Math.PI * 0.35;

  // Trigger step-by-step tabletop hop sequence when this unit moves
  useEffect(() => {
    if (
      lastMoveEvent &&
      lastMoveEvent.unitId === unit.id &&
      lastMoveEvent.id !== hopStateRef.current.eventId &&
      Array.isArray(lastMoveEvent.waypoints) &&
      lastMoveEvent.waypoints.length >= 2
    ) {
      const worldPts = lastMoveEvent.waypoints.map((wp) => {
        const [wx, , wz] = gridToWorld(wp.x, wp.z, 0);
        return { wx, wy: sampleContinuousGroundY(grid, wx, wz), wz };
      });
      hopStateRef.current = {
        eventId: lastMoveEvent.id,
        worldWaypoints: worldPts,
        segIndex: 0,
        segProgress: 0,
        stepSeconds: (lastMoveEvent.stepDurationMs || 180) / 1000,
        active: true,
      };
      if (groupRef.current) {
        groupRef.current.position.set(worldPts[0].wx, worldPts[0].wy, worldPts[0].wz);
      }
    }
  }, [lastMoveEvent, unit.id, grid]);

  // Trigger quick melee lunge toward defender when performing a melee strike
  useEffect(() => {
    if (
      lastAttack &&
      lastAttack.attackerId === unit.id &&
      lastAttack.id !== lungeStateRef.current.attackId
    ) {
      const isMelee =
        lastAttack.weapon?.type === 'melee' || (lastAttack.weapon?.range ?? 5) <= 10;
      if (isMelee && lastAttack.fromPos && lastAttack.toPos) {
        const [fx, , fz] = gridToWorld(lastAttack.fromPos.x, lastAttack.fromPos.z, 0);
        const [tx, , tz] = gridToWorld(lastAttack.toPos.x, lastAttack.toPos.z, 0);
        const dx = tx - fx;
        const dz = tz - fz;
        const len = Math.hypot(dx, dz) || 1;
        lungeStateRef.current = {
          attackId: lastAttack.id,
          dirX: (dx / len) * 0.46,
          dirZ: (dz / len) * 0.46,
          elapsed: 0,
          duration: 0.32,
          active: true,
        };
      }
    }
  }, [lastAttack, unit.id]);

  // Reset defeat sink when battle resets
  useEffect(() => {
    if (unit.hp > 0) {
      defeatProgressRef.current = 0;
      if (groupRef.current) {
        groupRef.current.visible = true;
        groupRef.current.scale.setScalar(1);
      }
      if (tiltRef.current) {
        tiltRef.current.rotation.set(0, 0, 0);
      }
    }
  }, [unit.hp]);

  useFrame((_, rawDelta) => {
    if (!groupRef.current) return;
    const delta = Math.min(rawDelta, 0.05);

    if (!initializedRef.current) {
      groupRef.current.position.set(targetX, targetY, targetZ);
      initializedRef.current = true;
    }

    // 1. Defeated 0 HP Miniature Topple & Sink-Out (Downed allies rest visibly on tabletop for revival)
    if (unit.hp <= 0) {
      if (!unit.isEnemy) {
        defeatProgressRef.current = Math.min(1, defeatProgressRef.current + delta * 2.2);
        const p = defeatProgressRef.current;
        if (tiltRef.current) {
          tiltRef.current.rotation.z = Math.min(Math.PI * 0.44, p * 1.4);
          tiltRef.current.rotation.x = p * 0.15;
        }
        groupRef.current.visible = true;
        groupRef.current.position.set(targetX, targetY + 0.04, targetZ);
        groupRef.current.scale.setScalar(0.95);
        return;
      }

      if (defeatProgressRef.current < 1) {
        defeatProgressRef.current = Math.min(1, defeatProgressRef.current + delta * 1.15);
        const p = defeatProgressRef.current;
        const ease = p * p;
        if (tiltRef.current) {
          tiltRef.current.rotation.z = Math.min(Math.PI * 0.48, p * 1.9);
          tiltRef.current.rotation.x = p * 0.25;
        }
        groupRef.current.position.set(targetX, targetY - ease * 0.62, targetZ);
        groupRef.current.scale.setScalar(Math.max(0.01, 1 - ease * 0.45));
      } else {
        groupRef.current.visible = false;
      }
      return;
    }

    // 2. Step-by-Step Parabolic Tabletop Hop Movement (0.35-unit peak hop per square)
    let baseX = targetX;
    let baseY = targetY;
    let baseZ = targetZ;
    let hopArcY = 0;
    let hopPitchZ = 0;

    const hop = hopStateRef.current;
    if (hop.active && hop.worldWaypoints.length >= 2) {
      hop.segProgress += delta / hop.stepSeconds;
      while (hop.segProgress >= 1 && hop.segIndex < hop.worldWaypoints.length - 2) {
        hop.segProgress -= 1;
        hop.segIndex += 1;
      }

      if (hop.segProgress >= 1 && hop.segIndex >= hop.worldWaypoints.length - 2) {
        const lastPt = hop.worldWaypoints[hop.worldWaypoints.length - 1];
        baseX = lastPt.wx;
        baseY = lastPt.wy;
        baseZ = lastPt.wz;
        hop.active = false;
      } else {
        const a = hop.worldWaypoints[hop.segIndex];
        const b = hop.worldWaypoints[hop.segIndex + 1];
        const t = Math.max(0, Math.min(1, hop.segProgress));
        baseX = THREE.MathUtils.lerp(a.wx, b.wx, t);
        baseY = THREE.MathUtils.lerp(a.wy, b.wy, t);
        baseZ = THREE.MathUtils.lerp(a.wz, b.wz, t);
        // Parabolic miniature hop peaking at +0.35 units mid-square
        hopArcY = 4 * t * (1 - t) * 0.35;
        hopPitchZ = Math.sin(t * Math.PI * 2) * 0.08;
      }
    } else {
      const alpha = Math.min(1, delta * 12);
      baseX = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, alpha);
      baseY = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, alpha);
      baseZ = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, alpha);
    }

    // 3. Melee Attack Lunge Offset
    let lungeX = 0;
    let lungeY = 0;
    let lungeZ = 0;
    const lunge = lungeStateRef.current;
    if (lunge.active) {
      lunge.elapsed += delta;
      if (lunge.elapsed >= lunge.duration) {
        lunge.active = false;
      } else {
        const s = Math.sin((lunge.elapsed / lunge.duration) * Math.PI);
        lungeX = lunge.dirX * s;
        lungeZ = lunge.dirZ * s;
        lungeY = s * 0.14;
      }
    }

    groupRef.current.position.set(baseX + lungeX, baseY + hopArcY + lungeY, baseZ + lungeZ);
    if (tiltRef.current) {
      tiltRef.current.rotation.z = hopPitchZ;
    }
  });

  const isDefeated = unit.hp <= 0;
  const isDownedAlly = isDefeated && !unit.isEnemy;
  const isDamaged = !isDefeated && unit.hp < unit.maxHp;
  const hasAllyReadyResources =
    !unit.isEnemy &&
    !isDefeated &&
    turnPhase === 'party' &&
    (!unitTurn?.hasActed || (unitTurn?.remainingMovePoints ?? 0) > 0);
  const canInteractDeadAlly =
    isDownedAlly &&
    turnPhase === 'party' &&
    (isValidTarget || unit.id === 'player');

  return (
    <group
      ref={groupRef}
      raycast={isDefeated && !canInteractDeadAlly ? NO_RAYCAST : undefined}
      onPointerOver={(e) => {
        if (isDefeated && !canInteractDeadAlly) return;
        e.stopPropagation();
        onHoverTile?.({ x: position.x, z: position.z });
        if (
          typeof document !== 'undefined' &&
          !isAnimating &&
          ((!unit.isEnemy && turnPhase === 'party') ||
            (isValidTarget && selectedMode !== 'move'))
        ) {
          document.body.style.cursor = 'pointer';
        }
      }}
      onPointerOut={(e) => {
        if (isDefeated && !canInteractDeadAlly) return;
        e.stopPropagation();
        if (typeof document !== 'undefined') {
          document.body.style.cursor = 'auto';
        }
        onHoverTile?.((prev) =>
          prev && prev.x === position.x && prev.z === position.z ? null : prev
        );
      }}
      onClick={(e) => {
        if ((isDefeated && !canInteractDeadAlly) || isAnimating) return;
        e.stopPropagation();

        if (isPlayerControlledTurn && selectedMode === 'spell') {
          if (isValidTarget) {
            onCastSpell?.(unit.id);
          } else {
            onCastSpell?.({ x: position.x, z: position.z });
          }
          return;
        }

        if (isPlayerControlledTurn && selectedMode === 'item' && isValidTarget) {
          onConsumeItem?.(unit.id);
          return;
        }

        if (isPlayerControlledTurn && selectedMode === 'skill' && isValidTarget) {
          onActivateFeature?.(null, unit.id);
          return;
        }

        if (!unit.isEnemy && turnPhase === 'party') {
          onSelectAlly?.(unit.id);
          return;
        }

        if (
          !isDefeated &&
          isPlayerControlledTurn &&
          isValidTarget &&
          (selectedMode === 'melee' || selectedMode === 'ranged')
        ) {
          onAttackTarget?.(unit.id);
        }
      }}
    >
      {!isDefeated && isActive && <ActiveGoldRing />}
      {!isDefeated && !isActive && hasAllyReadyResources && (
        <AllyReadyRing isHero={unit.id === 'player'} />
      )}
      {(!isDefeated || isDownedAlly) &&
        !isAnimating &&
        isValidTarget &&
        selectedMode !== 'move' && <PulsingCrimsonRing />}

      <group ref={tiltRef}>
        {unit.isEnemy && !unit.isBossMedallion && !unit.portrait ? (
          <group rotation={[0, defaultFacingY, 0]}>
            <GoblinMiniature unit={unit} isDefeated={isDefeated} />
          </group>
        ) : (
          <PortraitMedallionPawn unit={unit} />
        )}
      </group>

      {isDamaged && <FloatingHealthBar hp={unit.hp} maxHp={unit.maxHp} y={1.26} />}
    </group>
  );
}

/**
 * Renders all tabletop unit pieces (including defeated miniatures during their topple/sink-out).
 */
export function TokenLayer({
  grid,
  units = [],
  unitPositions = {},
  turnPhase = 'party',
  unitTurnState = {},
  activeUnitId,
  validTargetIds = [],
  selectedMode = 'move',
  isAnimating = false,
  lastMoveEvent = null,
  lastAttack = null,
  selectAlly,
  setHoveredTile,
  attackTarget,
  castSpell,
  consumeItem,
  activateFeature,
}) {
  const validTargetSet = useMemo(() => new Set(validTargetIds), [validTargetIds]);
  const isPlayerControlledTurn = turnPhase === 'party';

  return (
    <group name="tabletop-tokens">
      {units
        .filter((u) => unitPositions[u.id])
        .map((unit) => (
          <TokenPiece
            key={unit.id}
            grid={grid}
            unit={unit}
            position={unitPositions[unit.id]}
            turnPhase={turnPhase}
            unitTurn={unitTurnState[unit.id]}
            isActive={unit.id === activeUnitId}
            isValidTarget={validTargetSet.has(unit.id)}
            selectedMode={selectedMode}
            isPlayerControlledTurn={isPlayerControlledTurn}
            isAnimating={isAnimating}
            lastMoveEvent={lastMoveEvent}
            lastAttack={lastAttack}
            onSelectAlly={selectAlly}
            onHoverTile={setHoveredTile}
            onAttackTarget={attackTarget}
            onCastSpell={castSpell}
            onConsumeItem={consumeItem}
            onActivateFeature={activateFeature}
          />
        ))}
    </group>
  );
}

export default TokenPiece;
