import { useEffect, useState, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { gridToWorld } from './sceneCoords.js';
import { sampleContinuousGroundY } from './TacticalGrid.jsx';
import { createCalloutDataTexture } from './proceduralTextures.js';

const NO_RAYCAST = () => null;

const SPARK_DIRS = [
  [1, 0.7, 0.2],
  [-1, 0.8, -0.2],
  [0.3, 0.9, 1],
  [-0.3, 0.75, -1],
  [0.8, 0.4, -0.7],
  [-0.8, 0.5, 0.7],
  [0.6, 1.1, 0.5],
  [-0.6, 1.0, -0.5],
];

/**
 * Single self-contained 3D combat VFX instance:
 * - Ranged glowing amber arrow/bolt streak along a parabolic trajectory
 * - Metallic spark burst + shock ring at impact
 * - Rising & fading Y-billboarded floating roll callout (`-6`, `CRIT! -11`, `MISS`, `+2 AC COVER`)
 */
function AttackEffectInstance({ effect, onExpire }) {
  const arrowRef = useRef(null);
  const sparkGroupRef = useRef(null);
  const sparkShardRefs = useRef([]);
  const flashLightRef = useRef(null);
  const calloutRef = useRef(null);
  const calloutMatRef = useRef(null);
  const elapsedRef = useRef(0);
  const expiredRef = useRef(false);

  useEffect(() => {
    return () => {
      effect.calloutTex?.dispose();
    };
  }, [effect]);

  useFrame(({ camera }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const flightDur = effect.isRanged ? 0.26 : 0.0;
    const impactStart = effect.isRanged ? 0.24 : 0.08;
    const sparkDur = 0.28;
    const calloutStart = impactStart;
    const calloutDur = 1.75;
    const totalDur = calloutStart + calloutDur + 0.05;

    // 1. Ranged Glowing Amber Arrow Streak
    if (arrowRef.current) {
      if (effect.isRanged && t <= flightDur) {
        arrowRef.current.visible = true;
        const u = Math.min(1, t / flightDur);
        const ax = THREE.MathUtils.lerp(effect.from.x, effect.to.x, u);
        const az = THREE.MathUtils.lerp(effect.from.z, effect.to.z, u);
        const arc = 4 * u * (1 - u) * 0.55;
        const ay = THREE.MathUtils.lerp(effect.from.y, effect.to.y, u) + arc;
        arrowRef.current.position.set(ax, ay, az);

        // Look along tangent of trajectory
        const uNext = Math.min(1, u + 0.04);
        const nx = THREE.MathUtils.lerp(effect.from.x, effect.to.x, uNext);
        const nz = THREE.MathUtils.lerp(effect.from.z, effect.to.z, uNext);
        const ny =
          THREE.MathUtils.lerp(effect.from.y, effect.to.y, uNext) +
          4 * uNext * (1 - uNext) * 0.55;
        arrowRef.current.lookAt(nx, ny, nz);
      } else {
        arrowRef.current.visible = false;
      }
    }

    // 2. Metallic Spark Flash Burst at Impact
    if (sparkGroupRef.current) {
      const st = (t - impactStart) / sparkDur;
      if (st >= 0 && st <= 1) {
        sparkGroupRef.current.visible = true;
        const easeOut = 1 - (1 - st) * (1 - st);
        SPARK_DIRS.forEach((dir, idx) => {
          const shard = sparkShardRefs.current[idx];
          if (!shard) return;
          const r = 0.08 + easeOut * (effect.hit ? 0.62 : 0.35);
          shard.position.set(dir[0] * r, dir[1] * r - st * st * 0.22, dir[2] * r);
          shard.scale.setScalar(Math.max(0.05, 1 - st));
        });
        if (flashLightRef.current) {
          flashLightRef.current.intensity = (1 - st) * (effect.isCrit ? 7.5 : 4.5);
        }
      } else {
        sparkGroupRef.current.visible = false;
      }
    }

    // 3. Rising & Fading Billboarded Floating DMG / MISS Badge Above Target Character
    if (calloutRef.current && calloutMatRef.current) {
      const ct = (t - calloutStart) / calloutDur;
      if (ct >= 0 && ct <= 1) {
        calloutRef.current.visible = true;
        const rise = (1 - Math.pow(1 - ct, 2.1)) * 0.95;
        calloutRef.current.position.set(
          effect.to.x,
          effect.to.y + 0.92 + effect.stackOffsetY + rise,
          effect.to.z
        );
        calloutRef.current.quaternion.copy(camera.quaternion);
        // Crisp pop-in bounce then steady float
        const pop =
          ct < 0.12
            ? 0.68 + (ct / 0.12) * 0.48
            : 1.16 - Math.min(0.16, (ct - 0.12) * 0.55);
        calloutRef.current.scale.setScalar(pop * (effect.isCrit ? 1.15 : 1.0));
        calloutMatRef.current.opacity =
          ct > 0.72 ? Math.max(0, 1 - (ct - 0.72) / 0.28) : 1;
      } else {
        calloutRef.current.visible = false;
      }
    }

    if (t >= totalDur && !expiredRef.current) {
      expiredRef.current = true;
      onExpire(effect.id);
    }
  });

  return (
    <group raycast={NO_RAYCAST}>
      {/* Ranged Glowing Amber Arrow / Bolt Streak */}
      <group ref={arrowRef} visible={false} raycast={NO_RAYCAST}>
        <mesh rotation={[Math.PI / 2, 0, 0]} raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.022, 0.008, 0.78, 8]} />
          <meshBasicMaterial color="#fff3b0" />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} raycast={NO_RAYCAST}>
          <cylinderGeometry args={[0.055, 0.015, 0.95, 8]} />
          <meshBasicMaterial
            color="#ff9f1c"
            transparent
            opacity={0.48}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <pointLight color="#ffaa33" intensity={3.8} distance={3.8} />
      </group>

      {/* Metallic Spark Burst at Target */}
      <group
        ref={sparkGroupRef}
        position={[effect.to.x, effect.to.y + 0.12, effect.to.z]}
        visible={false}
        raycast={NO_RAYCAST}
      >
        {SPARK_DIRS.map((_, idx) => (
          <mesh
            key={`spark-${idx}`}
            ref={(el) => {
              sparkShardRefs.current[idx] = el;
            }}
            raycast={NO_RAYCAST}
          >
            <dodecahedronGeometry args={[0.055, 0]} />
            <meshBasicMaterial color={effect.hit ? '#fde047' : '#cbd5e1'} />
          </mesh>
        ))}
        <pointLight
          ref={flashLightRef}
          color={effect.hit ? '#ffbb33' : '#94a3b8'}
          intensity={0}
          distance={3.6}
        />
      </group>

      {/* Always-Visible Floating DMG / MISS Callout Above Hit/Missed Unit */}
      <group ref={calloutRef} visible={false} renderOrder={999} raycast={NO_RAYCAST}>
        <mesh renderOrder={999} raycast={NO_RAYCAST}>
          <planeGeometry args={[2.15, 1.08]} />
          <meshBasicMaterial
            ref={calloutMatRef}
            map={effect.calloutTex}
            transparent
            opacity={1}
            depthTest={false}
            depthWrite={false}
            toneMapped={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Watches `lastAttack` and spawns 3D ranged arrow streaks, melee spark bursts,
 * and floating board DMG / MISS badges directly above hit or missed characters.
 */
export function CombatEffects({ grid, lastAttack }) {
  const [effects, setEffects] = useState([]);
  const seenAttackIdRef = useRef(null);

  useEffect(() => {
    if (!lastAttack || lastAttack.id === seenAttackIdRef.current) return;
    seenAttackIdRef.current = lastAttack.id;

    const { fromPos, toPos, weapon, cover, result } = lastAttack;
    if (!fromPos || !toPos) return;

    const [fx, , fz] = gridToWorld(fromPos.x, fromPos.z, 0);
    const [tx, , tz] = gridToWorld(toPos.x, toPos.z, 0);
    const fy = sampleContinuousGroundY(grid, fx, fz) + 0.65;
    const ty = sampleContinuousGroundY(grid, tx, tz) + 0.58;

    const isRanged =
      weapon?.type === 'ranged' || (typeof weapon?.range === 'number' && weapon.range > 10);
    const hit = Boolean(result?.hit);
    const isCrit = Boolean(result?.isCrit);
    const damage = result?.damage ?? 0;

    let primaryText = 'MISS!';
    let primaryRGB = [226, 232, 240]; // crisp icy silver-slate
    if (hit) {
      if (isCrit) {
        primaryText = `CRIT! -${damage} DMG`;
        primaryRGB = [253, 224, 71]; // bright crit gold
      } else {
        primaryText = `-${damage} DMG`;
        primaryRGB = [255, 102, 92]; // vivid crimson-coral
      }
    }

    let subText = '';
    if (result?.totalAttack != null && result?.targetAc != null) {
      subText = `${result.totalAttack} VS AC ${result.targetAc}${
        cover === 'half' ? ' (+2)' : ''
      }`;
    } else if (cover === 'half') {
      subText = '+2 AC COVER';
    }
    const subRGB = cover === 'half' ? [125, 211, 252] : [214, 199, 176];
    const calloutTex = createCalloutDataTexture(primaryText, subText, primaryRGB, subRGB);

    setEffects((prev) => {
      const sameTargetCount = prev.filter(
        (p) => Math.hypot(p.to.x - tx, p.to.z - tz) < 0.25
      ).length;
      return [
        ...prev.slice(-4),
        {
          id: lastAttack.id,
          isRanged,
          hit,
          isCrit,
          stackOffsetY: sameTargetCount * 0.42,
          from: { x: fx, y: fy, z: fz },
          to: { x: tx, y: ty, z: tz },
          calloutTex,
        },
      ];
    });
  }, [lastAttack, grid]);

  const handleExpire = (id) => {
    setEffects((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <group name="combat-effects" raycast={NO_RAYCAST}>
      {effects.map((eff) => (
        <AttackEffectInstance key={eff.id} effect={eff} onExpire={handleExpire} />
      ))}
    </group>
  );
}

export default CombatEffects;
