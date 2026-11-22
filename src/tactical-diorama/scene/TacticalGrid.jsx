import { useMemo, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { getCell, coordKey } from '../engine/gridEngine.js';
import {
  getBiomeConfig,
  getPropTraits,
  getTerrainTraits,
} from '../engine/biomeRegistry.js';
import { gridToWorld, ELEVATION_WORLD_SCALE } from './sceneCoords.js';
import { createBattleMatDataTexture } from './proceduralTextures.js';
import { applySceneTheme } from '../engine/scenePresets.js';
import { isTouchPointerEvent } from '../engine/touchInteraction.js';
import { canCastSpellAtTile, parseSpellTacticalProfile } from '../engine/spellTemplates.js';

const NO_RAYCAST = () => null;

/**
 * Smoothly samples terrain worldY at continuous world coordinates (wx, wz) in [-6, +6]
 * so the single 12x12 battle-mat mesh has organic 3D relief with zero gaps or seams,
 * while matching `cell.elevation * 0.35` at cell centers across all biomes.
 */
export function sampleContinuousGroundY(grid, wx, wz) {
  const gx = Math.max(0, Math.min(11, wx + 5.5));
  const gz = Math.max(0, Math.min(11, wz + 5.5));

  const x0 = Math.floor(gx);
  const z0 = Math.floor(gz);
  const x1 = Math.min(11, x0 + 1);
  const z1 = Math.min(11, z0 + 1);

  const tx = gx - x0;
  const tz = gz - z0;
  const sx = tx * tx * (3 - 2 * tx);
  const sz = tz * tz * (3 - 2 * tz);

  const cellHeight = (cx, cz) => {
    const c = getCell(grid, cx, cz);
    if (!c) return 0;
    const tTraits = getTerrainTraits(c.terrain);
    if (typeof tTraits.recessedY === 'number') return tTraits.recessedY;
    const pTraits = c.obstacle ? getPropTraits(c.obstacle) : null;
    if (typeof pTraits?.clampGroundY === 'number') {
      return Math.min(pTraits.clampGroundY, (c.elevation || 0) * ELEVATION_WORLD_SCALE);
    }
    return (c.elevation || 0) * ELEVATION_WORLD_SCALE;
  };

  const h00 = cellHeight(x0, z0);
  const h10 = cellHeight(x1, z0);
  const h01 = cellHeight(x0, z1);
  const h11 = cellHeight(x1, z1);

  const hx0 = h00 + (h10 - h00) * sx;
  const hx1 = h01 + (h11 - h01) * sx;
  return hx0 + (hx1 - hx0) * sz;
}

/**
 * Thin L-shaped tactical corner brackets for subtle reachable movement tiles
 * and gold tile hover highlights — never obscures painted terrain underneath.
 */
function TileCornerBrackets({
  y = 0.012,
  color = '#34d399',
  size = 0.88,
  armLength = 0.2,
  thickness = 0.028,
  opacity = 0.72,
}) {
  const half = size / 2;
  const armOffset = half - armLength / 2;
  const edgeOffset = half - thickness / 2;

  const corners = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ];

  return (
    <group position={[0, y, 0]} raycast={NO_RAYCAST}>
      {corners.map(([sx, sz], idx) => (
        <group key={`cb-${idx}`}>
          {/* Horizontal arm along X */}
          <mesh position={[sx * armOffset, 0, sz * edgeOffset]} raycast={NO_RAYCAST}>
            <boxGeometry args={[armLength, 0.01, thickness]} />
            <meshBasicMaterial
              color={color}
              transparent={opacity < 1}
              opacity={opacity}
              depthWrite={false}
            />
          </mesh>
          {/* Vertical arm along Z */}
          <mesh position={[sx * edgeOffset, 0, sz * armOffset]} raycast={NO_RAYCAST}>
            <boxGeometry args={[thickness, 0.01, armLength]} />
            <meshBasicMaterial
              color={color}
              transparent={opacity < 1}
              opacity={opacity}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Pulsing golden confirmation ring shown on a touch-previewed tile or target (`pendingTouchAction`).
 */
function TouchConfirmationRing({ grid, tile }) {
  const ringRef = useRef(null);
  const matRef = useRef(null);
  const [wx, , wz] = gridToWorld(tile.x, tile.z, 0);
  const wy = sampleContinuousGroundY(grid, wx, wz);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const s = 1 + Math.sin(t * 6.2) * 0.11;
    if (ringRef.current) ringRef.current.scale.set(s, s, 1);
    if (matRef.current) matRef.current.opacity = 0.78 + Math.sin(t * 6.2) * 0.22;
  });

  return (
    <group position={[wx, wy, wz]} raycast={NO_RAYCAST}>
      <mesh
        ref={ringRef}
        position={[0, 0.032, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        raycast={NO_RAYCAST}
      >
        <ringGeometry args={[0.37, 0.51, 36]} />
        <meshBasicMaterial
          ref={matRef}
          color="#fbbf24"
          transparent
          opacity={0.92}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <TileCornerBrackets
        y={0.03}
        color="#fde047"
        size={0.96}
        armLength={0.28}
        thickness={0.042}
        opacity={1}
      />
    </group>
  );
}

/**
 * Renders ONE seamless 12x12 sculpted ground mesh with a 1024x1024 procedural
 * battle-mat DataTexture (inked 12x12 charcoal grid lines, mossy grass, organic dirt,
 * worn stone road, and recessed plunge pool) plus subtle 0.14 emerald move overlays.
 */
export function TacticalGrid({
  environment = 'forest',
  theme = null,
  grid,
  units = [],
  unitPositions = {},
  activeUnitId,
  selectedMode = 'move',
  selectedSpell = null,
  selectedItem = null,
  selectedFeature = null,
  hoveredTile,
  setHoveredTile,
  pendingTouchAction = null,
  handleBoardPointerAction,
  gestureTracker = null,
  reachableTiles = [],
  hoveredPath = [],
  aoePreview = null,
  validTargetIds = [],
  isAnimating = false,
  selectAlly,
  moveUnit,
  attackTarget,
  castSpell,
  consumeItem,
  activateFeature,
}) {
  const biome = useMemo(
    () => applySceneTheme(getBiomeConfig(environment), theme),
    [environment, theme]
  );
  const showCornerPool = theme ? theme.corner === true : true;

  // High-res 1024x1024 seamless painted battle-mat DataTexture for active biome
  const battleMatTex = useMemo(
    () => createBattleMatDataTexture(grid, 1024, biome.id, theme),
    [grid, biome.id, theme]
  );

  // Continuous 12x12 sculpted PlaneGeometry (96x96 segments, zero tile gaps)
  const groundGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(12, 12, 96, 96);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i);
      const wz = pos.getZ(i);
      const y = sampleContinuousGroundY(grid, wx, wz);
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }, [grid]);

  useEffect(() => {
    return () => {
      battleMatTex?.dispose();
      groundGeometry?.dispose();
    };
  }, [battleMatTex, groundGeometry]);

  const activeUnit = useMemo(
    () => units.find((u) => u.id === activeUnitId),
    [units, activeUnitId]
  );
  const isAllyTurn = Boolean(activeUnit && !activeUnit.isEnemy);

  const showMoveHighlights = selectedMode === 'move' && isAllyTurn && !isAnimating;

  const reachableKeySet = useMemo(() => {
    if (!showMoveHighlights) return new Set();
    return new Set(reachableTiles.map((t) => coordKey(t.x, t.z)));
  }, [reachableTiles, showMoveHighlights]);

  const validTargetSet = useMemo(() => new Set(validTargetIds), [validTargetIds]);

  const unitByCoord = useMemo(() => {
    const map = new Map();
    for (const u of units) {
      if ((u.hp > 0 || !u.isEnemy) && unitPositions[u.id]) {
        const pos = unitPositions[u.id];
        const key = coordKey(pos.x, pos.z);
        if (!map.has(key) || u.hp > 0) {
          map.set(key, u);
        }
      }
    }
    return map;
  }, [units, unitPositions]);

  const pointToCellCoords = (point) => {
    const x = Math.min(11, Math.max(0, Math.floor(point.x + 6)));
    const z = Math.min(11, Math.max(0, Math.floor(point.z + 6)));
    return { x, z };
  };

  const handlePointerMove = (e) => {
    e.stopPropagation();
    if (isTouchPointerEvent(e)) return;
    const { x, z } = pointToCellCoords(e.point);
    setHoveredTile?.((prev) => (prev && prev.x === x && prev.z === z ? prev : { x, z }));
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    if (isTouchPointerEvent(e) || pendingTouchAction?.tile) return;
    setHoveredTile?.(null);
  };

  const buildTileCandidate = ({ x, z }) => {
    const key = coordKey(x, z);
    const occupant = unitByCoord.get(key);
    const actorPos = activeUnit ? unitPositions[activeUnit.id] : null;

    if (selectedMode === 'spell') {
      if (occupant && validTargetSet.has(occupant.id)) {
        return {
          kind: 'spell',
          mode: 'spell',
          spellId: selectedSpell?.id || null,
          targetUnitId: occupant.id,
          tile: { x, z },
        };
      }
      if (selectedSpell && actorPos) {
        const prof = selectedSpell.tactical || parseSpellTacticalProfile(selectedSpell);
        if (prof.isAoE && canCastSpellAtTile(grid, actorPos, { x, z }, prof)) {
          return {
            kind: 'spell',
            mode: 'spell',
            spellId: selectedSpell.id || null,
            targetUnitId: null,
            tile: { x, z },
          };
        }
      }
      return null;
    }

    if (selectedMode === 'item') {
      if (occupant && validTargetSet.has(occupant.id)) {
        return {
          kind: 'item',
          mode: 'item',
          itemId: selectedItem?.id || null,
          targetUnitId: occupant.id,
          tile: { x, z },
        };
      }
    }

    if (selectedMode === 'skill') {
      if (occupant && validTargetSet.has(occupant.id)) {
        return {
          kind: 'skill',
          mode: 'skill',
          featureId: selectedFeature?.id || null,
          targetUnitId: occupant.id,
          tile: { x, z },
        };
      }
    }

    if (occupant && !occupant.isEnemy && occupant.hp > 0) {
      return {
        kind: 'select_ally',
        mode: selectedMode,
        targetUnitId: occupant.id,
        tile: { x, z },
      };
    }

    if (selectedMode === 'move' && reachableKeySet.has(key)) {
      return {
        kind: 'move',
        mode: 'move',
        targetUnitId: null,
        tile: { x, z },
      };
    }

    if (
      occupant &&
      occupant.hp > 0 &&
      validTargetSet.has(occupant.id) &&
      (selectedMode === 'melee' || selectedMode === 'ranged')
    ) {
      return {
        kind: 'attack',
        mode: selectedMode,
        targetUnitId: occupant.id,
        tile: { x, z },
      };
    }

    return null;
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (!isAllyTurn || isAnimating) return;

    const gesture = gestureTracker
      ? gestureTracker.inspectClick(e)
      : {
          pointerType: isTouchPointerEvent(e) ? 'touch' : 'mouse',
          dragDeltaPx: 0,
          multiTouch: false,
          suppressed: false,
        };
    if (gesture.suppressed) return;

    const { x, z } = pointToCellCoords(e.point);

    if (handleBoardPointerAction) {
      const candidate = buildTileCandidate({ x, z });
      handleBoardPointerAction({
        pointerType: gesture.pointerType,
        dragDeltaPx: gesture.dragDeltaPx,
        multiTouch: gesture.multiTouch,
        candidate,
      });
      return;
    }

    const key = coordKey(x, z);
    const occupant = unitByCoord.get(key);

    if (selectedMode === 'spell') {
      if (occupant && validTargetSet.has(occupant.id)) {
        castSpell?.(occupant.id);
      } else {
        castSpell?.({ x, z });
      }
      return;
    }

    if (selectedMode === 'item') {
      if (occupant && validTargetSet.has(occupant.id)) {
        consumeItem?.(occupant.id);
        return;
      }
    }

    if (selectedMode === 'skill') {
      if (occupant && validTargetSet.has(occupant.id)) {
        activateFeature?.(null, occupant.id);
        return;
      }
    }

    if (occupant && !occupant.isEnemy && occupant.hp > 0) {
      selectAlly?.(occupant.id);
      return;
    }

    if (selectedMode === 'move' && reachableKeySet.has(key)) {
      moveUnit?.({ x, z });
      return;
    }

    if (
      occupant &&
      occupant.hp > 0 &&
      validTargetSet.has(occupant.id) &&
      (selectedMode === 'melee' || selectedMode === 'ranged')
    ) {
      attackTarget?.(occupant.id);
    }
  };

  // Plunge / Crystal / Chasm / Lava pool world center around (9.75, 1.65)
  const [poolWorldX, , poolWorldZ] = gridToWorld(9.75, 1.65, 0);
  const pal = biome.palette;

  return (
    <group name="tactical-grid">
      {/* ONE Seamless 12x12 Sculpted Battle Mat Mesh (1024x1024 Inked DataTexture) */}
      <mesh
        geometry={groundGeometry}
        receiveShadow
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <meshStandardMaterial
          map={battleMatTex}
          roughness={biome.id === 'crypt' ? 0.72 : 0.84}
          metalness={biome.id === 'volcano' ? 0.12 : 0.04}
        />
      </mesh>

      {/* Recessed Hazard Surface (Teal Water / Bioluminescent Pool / Spectral Chasm / Molten Lava) */}
      {showCornerPool && (
      <mesh
        position={[poolWorldX, biome.id === 'crypt' ? -0.14 : -0.055, poolWorldZ]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        raycast={NO_RAYCAST}
      >
        <circleGeometry args={[1.28, 32]} />
        <meshStandardMaterial
          color={pal.liquidColor}
          emissive={pal.liquidEmissive}
          emissiveIntensity={pal.liquidEmissiveIntensity}
          roughness={biome.id === 'volcano' ? 0.35 : 0.08}
          metalness={biome.id === 'volcano' ? 0.1 : 0.35}
          transparent
          opacity={pal.liquidOpacity}
        />
      </mesh>
      )}
      {showCornerPool && biome.id === 'volcano' && (
        <pointLight
          position={[poolWorldX, 0.45, poolWorldZ]}
          color="#ff5a1f"
          intensity={5.5}
          distance={6.5}
        />
      )}

      {/* Subtle Reachable Move Highlights (0.14 Emerald Tint + Thin Corner Brackets) */}
      {showMoveHighlights &&
        reachableTiles.map((t) => {
          const [wx, , wz] = gridToWorld(t.x, t.z, 0);
          const groundY = sampleContinuousGroundY(grid, wx, wz);
          return (
            <group key={`reach-${t.x}-${t.z}`} position={[wx, groundY, wz]} raycast={NO_RAYCAST}>
              <mesh
                position={[0, 0.012, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                raycast={NO_RAYCAST}
              >
                <planeGeometry args={[0.88, 0.88]} />
                <meshBasicMaterial
                  color="#10b981"
                  transparent
                  opacity={0.14}
                  depthWrite={false}
                />
              </mesh>
              <TileCornerBrackets
                y={0.016}
                color="#34d399"
                size={0.9}
                armLength={0.2}
                thickness={0.026}
                opacity={0.68}
              />
            </group>
          );
        })}

      {/* Hovered Tile Gold Corner Brackets */}
      {hoveredTile && (() => {
        const [hx, , hz] = gridToWorld(hoveredTile.x, hoveredTile.z, 0);
        const hy = sampleContinuousGroundY(grid, hx, hz);
        return (
          <group position={[hx, hy, hz]} raycast={NO_RAYCAST}>
            <TileCornerBrackets
              y={0.022}
              color="#fbbf24"
              size={0.94}
              armLength={0.26}
              thickness={0.036}
              opacity={0.95}
            />
          </group>
        );
      })()}

      {/* Pulsing Gold Confirmation Ring for Touch Preview (`pendingTouchAction`) */}
      {pendingTouchAction?.tile && (
        <TouchConfirmationRing grid={grid} tile={pendingTouchAction.tile} />
      )}

      {/* Spell / AoE Hover Template Highlights (Color-matched to damageType) */}
      {aoePreview &&
        Array.isArray(aoePreview.tiles) &&
        aoePreview.tiles.map((t) => {
          const [wx, , wz] = gridToWorld(t.x, t.z, 0);
          const groundY = sampleContinuousGroundY(grid, wx, wz);
          return (
            <group
              key={`aoe-${t.x}-${t.z}`}
              position={[wx, groundY, wz]}
              raycast={NO_RAYCAST}
            >
              <mesh
                position={[0, 0.018, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                raycast={NO_RAYCAST}
              >
                <planeGeometry args={[0.9, 0.9]} />
                <meshBasicMaterial
                  color={aoePreview.themeHex || '#f97316'}
                  transparent
                  opacity={0.26}
                  depthWrite={false}
                />
              </mesh>
              <TileCornerBrackets
                y={0.024}
                color={aoePreview.glowHex || '#fde047'}
                size={0.92}
                armLength={0.23}
                thickness={0.032}
                opacity={0.9}
              />
            </group>
          );
        })}

      {/* A* Hovered Movement Path Dots */}
      {showMoveHighlights &&
        hoveredPath.map((step, idx) => {
          const [wx, , wz] = gridToWorld(step.x, step.z, 0);
          const wy = sampleContinuousGroundY(grid, wx, wz);
          const isFinal = idx === hoveredPath.length - 1;
          return (
            <mesh
              key={`path-dot-${step.x}-${step.z}-${idx}`}
              position={[wx, wy + 0.075, wz]}
              castShadow
              raycast={NO_RAYCAST}
            >
              <sphereGeometry args={[isFinal ? 0.1 : 0.062, 14, 14]} />
              <meshStandardMaterial
                color={isFinal ? '#fbbf24' : '#34d399'}
                emissive={isFinal ? '#f59e0b' : '#10b981'}
                emissiveIntensity={0.9}
                roughness={0.25}
              />
            </mesh>
          );
        })}
    </group>
  );
}

export default TacticalGrid;
