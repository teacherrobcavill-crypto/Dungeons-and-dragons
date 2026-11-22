import { useMemo, useEffect, useState, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { gridToWorld } from './sceneCoords.js';
import { sampleContinuousGroundY } from './TacticalGrid.jsx';
import { createPortraitFallbackDataTexture } from './proceduralTextures.js';
import { resolveMonsterVisualSpec } from '../engine/monsterBestiary.js';
import { isTouchPointerEvent } from '../engine/touchInteraction.js';
import { canCastSpellAtTile, parseSpellTacticalProfile } from '../engine/spellTemplates.js';
import { MonsterMiniature } from './MonsterMiniatures.jsx';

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

const specCache = new Map();

/** Stable-identity monster visual spec per distinct unit descriptor (keeps `React.memo` hits across HP updates). */
function getCachedMonsterSpec(unit) {
  const first = unit.weapons?.[0] || unit.actions?.[0] || null;
  const key = [
    unit.monsterId || '',
    unit.id || '',
    unit.name || '',
    unit.type || '',
    unit.isBoss ? 1 : 0,
    unit.isBossMedallion ? 1 : 0,
    unit.prefersRanged ? 1 : 0,
    first?.type || '',
    first?.range ?? '',
  ].join('|');
  let spec = specCache.get(key);
  if (!spec) {
    spec = resolveMonsterVisualSpec(unit);
    specCache.set(key, spec);
  }
  return spec;
}

/** Shortest-arc yaw (radians) for a world-space direction on the XZ plane (model front = +Z). */
function yawFromDelta(dx, dz) {
  return Math.atan2(dx, dz);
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
  actorPos = null,
  turnPhase = 'party',
  unitTurn = null,
  isActive = false,
  isValidTarget = false,
  selectedMode = 'move',
  selectedSpell = null,
  selectedItem = null,
  selectedFeature = null,
  isPlayerControlledTurn = true,
  isAnimating = false,
  lastMoveEvent = null,
  lastAttack = null,
  lastBoardEffect = null,
  pendingTouchAction = null,
  handleBoardPointerAction,
  gestureTracker = null,
  onSelectAlly,
  onHoverTile,
  onAttackTarget,
  onCastSpell,
  onConsumeItem,
  onActivateFeature,
}) {
  const groupRef = useRef(null);
  const tiltRef = useRef(null);
  const facingRef = useRef(null);
  const facingTargetRef = useRef(null);
  const flashRef = useRef(null);
  const flashMatRef = useRef(null);
  const flashStateRef = useRef({ id: null, elapsed: 0, duration: 0.42, active: false });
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
  const monsterSpec = unit.isEnemy ? getCachedMonsterSpec(unit) : null;
  const hitRadius = monsterSpec?.hitbox.radius ?? 0.42;
  const hitHeight = monsterSpec?.hitbox.height ?? 1.0;
  const labelHeight = monsterSpec?.labelHeight ?? 1.34;
  const bobPhase = useMemo(
    () => (unit.id ? unit.id.charCodeAt(unit.id.length - 1) * 0.9 : 0),
    [unit.id]
  );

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
      if (lastAttack.fromPos && lastAttack.toPos) {
        const [ffx, , ffz] = gridToWorld(lastAttack.fromPos.x, lastAttack.fromPos.z, 0);
        const [ttx, , ttz] = gridToWorld(lastAttack.toPos.x, lastAttack.toPos.z, 0);
        if (Math.hypot(ttx - ffx, ttz - ffz) > 0.01) {
          facingTargetRef.current = yawFromDelta(ttx - ffx, ttz - ffz);
        }
      }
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

  // Damage flash + recoil when this unit is struck by a weapon or damaging spell
  useEffect(() => {
    if (
      lastAttack &&
      lastAttack.defenderId === unit.id &&
      lastAttack.id !== flashStateRef.current.id &&
      lastAttack.result?.hit
    ) {
      flashStateRef.current = { id: lastAttack.id, elapsed: 0, duration: 0.42, active: true };
    }
  }, [lastAttack, unit.id]);

  useEffect(() => {
    if (!lastBoardEffect || lastBoardEffect.id === flashStateRef.current.id) return;
    const struck = (lastBoardEffect.impacts || []).some(
      (imp) => imp.unitId === unit.id && !imp.isHeal && imp.hit !== false && (imp.amount ?? 1) > 0
    );
    if (struck && lastBoardEffect.kind === 'spell') {
      flashStateRef.current = { id: lastBoardEffect.id, elapsed: 0, duration: 0.42, active: true };
    }
  }, [lastBoardEffect, unit.id]);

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

    // 1b. Smooth facing lerp toward movement direction / attacked target (miniatures only)
    if (facingRef.current) {
      if (facingTargetRef.current === null) {
        facingRef.current.rotation.y = defaultFacingY;
        facingTargetRef.current = defaultFacingY;
      }
      const curHop = hopStateRef.current;
      if (curHop.active && curHop.worldWaypoints.length >= 2) {
        const sa = curHop.worldWaypoints[Math.min(curHop.segIndex, curHop.worldWaypoints.length - 2)];
        const sb = curHop.worldWaypoints[Math.min(curHop.segIndex + 1, curHop.worldWaypoints.length - 1)];
        if (Math.hypot(sb.wx - sa.wx, sb.wz - sa.wz) > 0.01) {
          facingTargetRef.current = yawFromDelta(sb.wx - sa.wx, sb.wz - sa.wz);
        }
      }
      let diff = facingTargetRef.current - facingRef.current.rotation.y;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      facingRef.current.rotation.y += diff * Math.min(1, delta * 11);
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

    // 4. Damage flash overlay + brief recoil shake
    let recoilX = 0;
    const flash = flashStateRef.current;
    if (flash.active) {
      flash.elapsed += delta;
      const fp = flash.elapsed / flash.duration;
      if (fp >= 1) {
        flash.active = false;
        if (flashRef.current) flashRef.current.visible = false;
      } else {
        const pulse = Math.sin(fp * Math.PI);
        if (flashRef.current) flashRef.current.visible = true;
        if (flashMatRef.current) flashMatRef.current.opacity = pulse * 0.55;
        recoilX = Math.sin(fp * 46) * 0.035 * (1 - fp);
      }
    }
    if (tiltRef.current) {
      tiltRef.current.rotation.z = hopPitchZ;
      tiltRef.current.position.x = recoilX;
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
        if (isTouchPointerEvent(e)) return;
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
        if (isTouchPointerEvent(e) || pendingTouchAction?.tile) return;
        onHoverTile?.((prev) =>
          prev && prev.x === position.x && prev.z === position.z ? null : prev
        );
      }}
      onClick={(e) => {
        if ((isDefeated && !canInteractDeadAlly) || isAnimating) return;
        e.stopPropagation();

        const gesture = gestureTracker
          ? gestureTracker.inspectClick(e)
          : {
              pointerType: isTouchPointerEvent(e) ? 'touch' : 'mouse',
              dragDeltaPx: 0,
              multiTouch: false,
              suppressed: false,
            };
        if (gesture.suppressed) return;

        if (handleBoardPointerAction) {
          const tile = { x: position.x, z: position.z };
          let candidate = null;

          if (isPlayerControlledTurn && selectedMode === 'spell') {
            if (isValidTarget) {
              candidate = {
                kind: 'spell',
                mode: 'spell',
                spellId: selectedSpell?.id || null,
                targetUnitId: unit.id,
                tile,
              };
            } else if (selectedSpell && actorPos) {
              const prof = selectedSpell.tactical || parseSpellTacticalProfile(selectedSpell);
              if (prof.isAoE && canCastSpellAtTile(grid, actorPos, tile, prof)) {
                candidate = {
                  kind: 'spell',
                  mode: 'spell',
                  spellId: selectedSpell.id || null,
                  targetUnitId: null,
                  tile,
                };
              }
            }
          } else if (isPlayerControlledTurn && selectedMode === 'item' && isValidTarget) {
            candidate = {
              kind: 'item',
              mode: 'item',
              itemId: selectedItem?.id || null,
              targetUnitId: unit.id,
              tile,
            };
          } else if (isPlayerControlledTurn && selectedMode === 'skill' && isValidTarget) {
            candidate = {
              kind: 'skill',
              mode: 'skill',
              featureId: selectedFeature?.id || null,
              targetUnitId: unit.id,
              tile,
            };
          } else if (!unit.isEnemy && turnPhase === 'party') {
            candidate = {
              kind: 'select_ally',
              mode: selectedMode,
              targetUnitId: unit.id,
              tile,
            };
          } else if (
            !isDefeated &&
            isPlayerControlledTurn &&
            isValidTarget &&
            (selectedMode === 'melee' || selectedMode === 'ranged')
          ) {
            candidate = {
              kind: 'attack',
              mode: selectedMode,
              targetUnitId: unit.id,
              tile,
            };
          }

          handleBoardPointerAction({
            pointerType: gesture.pointerType,
            dragDeltaPx: gesture.dragDeltaPx,
            multiTouch: gesture.multiTouch,
            candidate,
          });
          return;
        }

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
        {monsterSpec ? (
          <group ref={facingRef}>
            <MonsterMiniature spec={monsterSpec} isDefeated={isDefeated} phase={bobPhase} />
          </group>
        ) : (
          <PortraitMedallionPawn unit={unit} />
        )}

        {/* Damage flash overlay (additive red), sized to the unit's uniform hit-cylinder */}
        <mesh
          ref={flashRef}
          visible={false}
          position={[0, hitHeight / 2 + 0.04, 0]}
          raycast={NO_RAYCAST}
          renderOrder={5}
        >
          <cylinderGeometry args={[hitRadius * 0.92, hitRadius * 0.92, hitHeight, 16]} />
          <meshBasicMaterial
            ref={flashMatRef}
            color="#ff3b30"
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      </group>

      {isDamaged && (
        <FloatingHealthBar hp={unit.hp} maxHp={unit.maxHp} y={labelHeight - 0.08} />
      )}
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
  selectedSpell = null,
  selectedItem = null,
  selectedFeature = null,
  isAnimating = false,
  lastMoveEvent = null,
  lastAttack = null,
  lastBoardEffect = null,
  pendingTouchAction = null,
  handleBoardPointerAction,
  gestureTracker = null,
  selectAlly,
  setHoveredTile,
  attackTarget,
  castSpell,
  consumeItem,
  activateFeature,
}) {
  const validTargetSet = useMemo(() => new Set(validTargetIds), [validTargetIds]);
  const isPlayerControlledTurn = turnPhase === 'party';
  const actorPos = activeUnitId ? unitPositions[activeUnitId] || null : null;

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
            actorPos={actorPos}
            turnPhase={turnPhase}
            unitTurn={unitTurnState[unit.id]}
            isActive={unit.id === activeUnitId}
            isValidTarget={validTargetSet.has(unit.id)}
            selectedMode={selectedMode}
            selectedSpell={selectedSpell}
            selectedItem={selectedItem}
            selectedFeature={selectedFeature}
            isPlayerControlledTurn={isPlayerControlledTurn}
            isAnimating={isAnimating}
            lastMoveEvent={lastMoveEvent}
            lastAttack={lastAttack}
            lastBoardEffect={lastBoardEffect}
            pendingTouchAction={pendingTouchAction}
            handleBoardPointerAction={handleBoardPointerAction}
            gestureTracker={gestureTracker}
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
