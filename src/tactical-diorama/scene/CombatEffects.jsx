import { useEffect, useState, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { gridToWorld } from './sceneCoords.js';
import { sampleContinuousGroundY } from './TacticalGrid.jsx';
import { createCalloutDataTexture } from './proceduralTextures.js';
import { getUnitLabelHeight } from '../engine/monsterBestiary.js';

/** Default callout apex above ground is ~1.5; lift it clear of tall brutes and dragon wings. */
const DEFAULT_CALLOUT_CLEARANCE = 1.5;

function getCalloutLift(units, unitId) {
  const target = Array.isArray(units) ? units.find((u) => u.id === unitId) : null;
  if (!target || !target.isEnemy) return 0;
  return Math.max(0, getUnitLabelHeight(target) + 0.1 - DEFAULT_CALLOUT_CLEARANCE);
}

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

const SHIMMER_ANGLES = [0, 1.05, 2.1, 3.15, 4.2, 5.25];

/**
 * Single self-contained 3D weapon attack VFX instance:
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

    if (arrowRef.current) {
      if (effect.isRanged && t <= flightDur) {
        arrowRef.current.visible = true;
        const u = Math.min(1, t / flightDur);
        const ax = THREE.MathUtils.lerp(effect.from.x, effect.to.x, u);
        const az = THREE.MathUtils.lerp(effect.from.z, effect.to.z, u);
        const arc = 4 * u * (1 - u) * 0.55;
        const ay = THREE.MathUtils.lerp(effect.from.y, effect.to.y, u) + arc;
        arrowRef.current.position.set(ax, ay, az);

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

    if (calloutRef.current && calloutMatRef.current) {
      const ct = (t - calloutStart) / calloutDur;
      if (ct >= 0 && ct <= 1) {
        calloutRef.current.visible = true;
        const rise = (1 - Math.pow(1 - ct, 2.1)) * 0.95;
        calloutRef.current.position.set(
          effect.to.x,
          effect.to.y + 0.92 + (effect.labelLift || 0) + effect.stackOffsetY + rise,
          effect.to.z
        );
        calloutRef.current.quaternion.copy(camera.quaternion);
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
 * 3D Spell, AoE Ground Burst, and Emerald/Gold Heal & Buff Shimmer VFX Instance:
 * - Spell projectile orb + expanding ground shockwave burst ring(s) matching `damageType`
 * - Rising emerald/gold shimmer column + sparkles + `+HP` floating DataTexture callouts for heals
 */
function SpellAndHealEffectInstance({ effect, onExpire }) {
  const projectileRef = useRef(null);
  const burstGroupRef = useRef(null);
  const burstRingRefs = useRef([]);
  const burstLightRef = useRef(null);
  const shimmerGroupRefs = useRef([]);
  const calloutRefs = useRef([]);
  const calloutMatRefs = useRef([]);
  const elapsedRef = useRef(0);
  const expiredRef = useRef(false);

  useEffect(() => {
    return () => {
      effect.callouts?.forEach((c) => c.tex?.dispose());
    };
  }, [effect]);

  useFrame(({ camera }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const flightDur = effect.hasProjectile ? 0.28 : 0.0;
    const burstStart = effect.hasProjectile ? 0.25 : 0.02;
    const burstDur = 0.65;
    const calloutStart = burstStart;
    const calloutDur = 1.8;
    const totalDur = calloutStart + calloutDur + 0.05;

    // 1. Arcane / Elemental Projectile Orb
    if (projectileRef.current) {
      if (effect.hasProjectile && t <= flightDur) {
        projectileRef.current.visible = true;
        const u = Math.min(1, t / flightDur);
        const px = THREE.MathUtils.lerp(effect.from.x, effect.to.x, u);
        const pz = THREE.MathUtils.lerp(effect.from.z, effect.to.z, u);
        const py =
          THREE.MathUtils.lerp(effect.from.y, effect.to.y, u) +
          4 * u * (1 - u) * 0.72;
        projectileRef.current.position.set(px, py, pz);
        projectileRef.current.rotation.y += dt * 9;
      } else {
        projectileRef.current.visible = false;
      }
    }

    // 2. Ground Burst Shockwave Rings on Target / AoE Tiles
    if (burstGroupRef.current) {
      const bt = (t - burstStart) / burstDur;
      if (bt >= 0 && bt <= 1) {
        burstGroupRef.current.visible = true;
        const ease = 1 - Math.pow(1 - bt, 2.2);
        burstRingRefs.current.forEach((ring) => {
          if (!ring) return;
          const sc = 0.35 + ease * (effect.isAoE ? 0.92 : 1.15);
          ring.scale.set(sc, sc, 1);
          if (ring.material) {
            ring.material.opacity = Math.max(0, (1 - bt) * 0.82);
          }
        });
        if (burstLightRef.current) {
          burstLightRef.current.intensity = (1 - bt) * (effect.isAoE ? 9.0 : 6.0);
        }
      } else {
        burstGroupRef.current.visible = false;
      }
    }

    // 3. Emerald / Gold Rising Heal & Buff Shimmer Pillars
    shimmerGroupRefs.current.forEach((grp) => {
      if (!grp) return;
      const st = (t - burstStart) / 0.95;
      if (st >= 0 && st <= 1) {
        grp.visible = true;
        grp.position.y = st * 0.65;
        grp.rotation.y = st * Math.PI * 1.8;
        grp.children.forEach((child) => {
          if (child.material && 'opacity' in child.material) {
            child.material.opacity = Math.sin(st * Math.PI) * 0.65;
          }
        });
      } else {
        grp.visible = false;
      }
    });

    // 4. Floating Per-Unit DataTexture Callouts (+HP, -DMG, SAVED, DODGING)
    effect.callouts.forEach((item, idx) => {
      const grp = calloutRefs.current[idx];
      const mat = calloutMatRefs.current[idx];
      if (!grp || !mat) return;
      const ct = (t - calloutStart) / calloutDur;
      if (ct >= 0 && ct <= 1) {
        grp.visible = true;
        const rise = (1 - Math.pow(1 - ct, 2.1)) * 0.98;
        grp.position.set(
          item.world.x,
          item.world.y + 0.96 + idx * 0.12 + rise,
          item.world.z
        );
        grp.quaternion.copy(camera.quaternion);
        const pop =
          ct < 0.12
            ? 0.68 + (ct / 0.12) * 0.46
            : 1.14 - Math.min(0.14, (ct - 0.12) * 0.5);
        grp.scale.setScalar(pop);
        mat.opacity = ct > 0.72 ? Math.max(0, 1 - (ct - 0.72) / 0.28) : 1;
      } else {
        grp.visible = false;
      }
    });

    if (t >= totalDur && !expiredRef.current) {
      expiredRef.current = true;
      onExpire(effect.id);
    }
  });

  const isHealOrBuff = effect.kind === 'heal' || effect.kind === 'buff';

  return (
    <group raycast={NO_RAYCAST}>
      {/* Elemental / Arcane Projectile Orb */}
      <group ref={projectileRef} visible={false} raycast={NO_RAYCAST}>
        <mesh raycast={NO_RAYCAST}>
          <icosahedronGeometry args={[0.14, 1]} />
          <meshBasicMaterial color={effect.glowHex} />
        </mesh>
        <mesh raycast={NO_RAYCAST}>
          <sphereGeometry args={[0.24, 12, 12]} />
          <meshBasicMaterial
            color={effect.themeHex}
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <pointLight color={effect.themeHex} intensity={5.2} distance={4.5} />
      </group>

      {/* Expanding Ground Burst Ring(s) on Target / AoE Tiles */}
      <group ref={burstGroupRef} visible={false} raycast={NO_RAYCAST}>
        {effect.burstCenters.map((pt, idx) => (
          <mesh
            key={`burst-${idx}`}
            ref={(el) => {
              burstRingRefs.current[idx] = el;
            }}
            position={[pt.x, pt.y + 0.035, pt.z]}
            rotation={[-Math.PI / 2, 0, 0]}
            raycast={NO_RAYCAST}
          >
            <ringGeometry args={[0.24, 0.46, 28]} />
            <meshBasicMaterial
              color={effect.themeHex}
              transparent
              opacity={0.8}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        ))}
        <pointLight
          ref={burstLightRef}
          position={[effect.to.x, effect.to.y + 0.5, effect.to.z]}
          color={effect.themeHex}
          intensity={0}
          distance={effect.isAoE ? 7.5 : 4.2}
        />
      </group>

      {/* Rising Emerald & Gold Heal / Buff Shimmer Pillars */}
      {isHealOrBuff &&
        effect.callouts.map((item, idx) => (
          <group
            key={`shim-wrap-${idx}`}
            position={[item.world.x, item.world.y - 0.42, item.world.z]}
            raycast={NO_RAYCAST}
          >
            <group
              ref={(el) => {
                shimmerGroupRefs.current[idx] = el;
              }}
              visible={false}
              raycast={NO_RAYCAST}
            >
              <mesh position={[0, 0.5, 0]} raycast={NO_RAYCAST}>
                <cylinderGeometry args={[0.36, 0.42, 1.05, 18, 1, true]} />
                <meshBasicMaterial
                  color={effect.kind === 'heal' ? '#34d399' : effect.themeHex}
                  transparent
                  opacity={0.45}
                  blending={THREE.AdditiveBlending}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
              {SHIMMER_ANGLES.map((ang, sIdx) => (
                <mesh
                  key={`mote-${sIdx}`}
                  position={[
                    Math.cos(ang) * 0.34,
                    0.18 + (sIdx % 3) * 0.28,
                    Math.sin(ang) * 0.34,
                  ]}
                  raycast={NO_RAYCAST}
                >
                  <octahedronGeometry args={[0.055, 0]} />
                  <meshBasicMaterial
                    color={sIdx % 2 === 0 ? '#fde047' : '#6ee7b7'}
                    transparent
                    opacity={0.8}
                  />
                </mesh>
              ))}
            </group>
          </group>
        ))}

      {/* Floating DataTexture Callouts (+HP, -DMG, SAVED, DODGING) */}
      {effect.callouts.map((item, idx) => (
        <group
          key={`spl-callout-${idx}`}
          ref={(el) => {
            calloutRefs.current[idx] = el;
          }}
          visible={false}
          renderOrder={999}
          raycast={NO_RAYCAST}
        >
          <mesh renderOrder={999} raycast={NO_RAYCAST}>
            <planeGeometry args={[2.2, 1.1]} />
            <meshBasicMaterial
              ref={(el) => {
                calloutMatRefs.current[idx] = el;
              }}
              map={item.tex}
              transparent
              opacity={1}
              depthTest={false}
              depthWrite={false}
              toneMapped={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Watches `lastAttack` and `lastBoardEffect` and spawns 3D ranged arrow streaks,
 * melee spark bursts, arcane/elemental spell bursts, emerald/gold heal shimmers,
 * and floating board callouts directly above impacted characters.
 */
export function CombatEffects({ grid, units = [], lastAttack, lastBoardEffect }) {
  const [attackEffects, setAttackEffects] = useState([]);
  const [boardEffects, setBoardEffects] = useState([]);
  const seenAttackIdRef = useRef(null);
  const seenBoardIdRef = useRef(null);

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
    let primaryRGB = [226, 232, 240];
    if (hit) {
      if (isCrit) {
        primaryText = `CRIT! -${damage} DMG`;
        primaryRGB = [253, 224, 71];
      } else {
        primaryText = `-${damage} DMG`;
        primaryRGB = [255, 102, 92];
      }
    }

    let subText = '';
    if (result?.smiteConsumedSlot > 0 && hit) {
      subText = 'DIVINE SMITE!';
    } else if (result?.totalAttack != null && result?.targetAc != null) {
      subText = `${result.totalAttack} VS AC ${result.targetAc}${
        cover === 'half' ? ' (+2)' : ''
      }`;
    } else if (cover === 'half') {
      subText = '+2 AC COVER';
    }
    const subRGB =
      result?.smiteConsumedSlot > 0
        ? [253, 224, 71]
        : cover === 'half'
          ? [125, 211, 252]
          : [214, 199, 176];
    const calloutTex = createCalloutDataTexture(primaryText, subText, primaryRGB, subRGB);
    const labelLift = getCalloutLift(units, lastAttack.defenderId);

    setAttackEffects((prev) => {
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
          labelLift,
          from: { x: fx, y: fy, z: fz },
          to: { x: tx, y: ty, z: tz },
          calloutTex,
        },
      ];
    });
  }, [lastAttack, grid, units]);

  useEffect(() => {
    if (!lastBoardEffect || lastBoardEffect.id === seenBoardIdRef.current) return;
    seenBoardIdRef.current = lastBoardEffect.id;

    const {
      fromPos,
      targetPos,
      aoeTiles = [],
      impacts = [],
      kind = 'spell',
      themeHex = '#c084fc',
      glowHex = '#fde047',
      calloutRGB = [216, 180, 254],
      spellName = 'Spell',
    } = lastBoardEffect;

    const originGrid = fromPos || targetPos || { x: 1, z: 6 };
    const destGrid = targetPos || fromPos || originGrid;

    const [fx, , fz] = gridToWorld(originGrid.x, originGrid.z, 0);
    const [tx, , tz] = gridToWorld(destGrid.x, destGrid.z, 0);
    const fy = sampleContinuousGroundY(grid, fx, fz) + 0.7;
    const ty = sampleContinuousGroundY(grid, tx, tz) + 0.55;

    const hasProjectile =
      kind === 'spell' && Math.hypot(fx - tx, fz - tz) > 0.35;

    const rawBurstTiles =
      aoeTiles.length > 0 ? aoeTiles.slice(0, 25) : [destGrid];
    const burstCenters = rawBurstTiles.map((tile) => {
      const [bx, , bz] = gridToWorld(tile.x, tile.z, 0);
      const by = sampleContinuousGroundY(grid, bx, bz);
      return { x: bx, y: by, z: bz };
    });

    const calloutSource =
      impacts.length > 0
        ? impacts
        : [
            {
              pos: destGrid,
              isHeal: kind === 'heal',
              hit: true,
              label: spellName.toUpperCase(),
              subLabel: '',
            },
          ];

    const callouts = calloutSource.slice(0, 6).map((imp) => {
      const gPos = imp.pos || destGrid;
      const [ux, , uz] = gridToWorld(gPos.x, gPos.z, 0);
      const uy =
        sampleContinuousGroundY(grid, ux, uz) + 0.58 + getCalloutLift(units, imp.unitId);
      const rgb = imp.isHeal
        ? [74, 222, 128]
        : imp.hit === false
          ? [226, 232, 240]
          : calloutRGB;
      const subRgb = imp.isHeal ? [253, 224, 71] : [214, 199, 176];
      const tex = createCalloutDataTexture(
        imp.label || spellName.toUpperCase(),
        imp.subLabel || '',
        rgb,
        subRgb
      );
      return {
        world: { x: ux, y: uy, z: uz },
        tex,
      };
    });

    setBoardEffects((prev) => [
      ...prev.slice(-4),
      {
        id: lastBoardEffect.id,
        kind,
        themeHex,
        glowHex,
        hasProjectile,
        isAoE: aoeTiles.length > 1,
        from: { x: fx, y: fy, z: fz },
        to: { x: tx, y: ty, z: tz },
        burstCenters,
        callouts,
      },
    ]);
  }, [lastBoardEffect, grid, units]);

  const handleExpireAttack = (id) => {
    setAttackEffects((prev) => prev.filter((item) => item.id !== id));
  };

  const handleExpireBoard = (id) => {
    setBoardEffects((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <group name="combat-effects" raycast={NO_RAYCAST}>
      {attackEffects.map((eff) => (
        <AttackEffectInstance key={eff.id} effect={eff} onExpire={handleExpireAttack} />
      ))}
      {boardEffects.map((eff) => (
        <SpellAndHealEffectInstance
          key={eff.id}
          effect={eff}
          onExpire={handleExpireBoard}
        />
      ))}
    </group>
  );
}

export default CombatEffects;
