import { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { getBiomeConfig } from '../engine/biomeRegistry.js';
import { applySceneTheme } from '../engine/scenePresets.js';
import { TavernTable } from './TavernTable.jsx';
import { TacticalGrid } from './TacticalGrid.jsx';
import { TokenLayer } from './TokenPiece.jsx';
import { EnvironmentProps } from './EnvironmentProps.jsx';
import { Atmosphere } from './Atmosphere.jsx';
import { CombatEffects } from './CombatEffects.jsx';

/**
 * Keeps the 45° diamond wooden table cleanly framed inside the open viewport
 * across wide, square, and split-panel aspect ratios.
 */
function ResponsiveViewportFov({ baseFov = 30 }) {
  const { camera, size } = useThree();

  useEffect(() => {
    if (!camera || !camera.isPerspectiveCamera) return;
    const aspect = Math.max(0.35, size.width / Math.max(1, size.height));
    const nextFov =
      aspect < 1.1
        ? Math.min(50, baseFov / Math.pow(aspect / 1.1, 0.58))
        : baseFov;
    if (Math.abs(camera.fov - nextFov) > 0.1) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
  }, [camera, size.width, size.height, baseFov]);

  return null;
}

function canUseWebGL() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (typeof window.ResizeObserver === 'undefined') return false;
  try {
    const probe = document.createElement('canvas');
    return Boolean(
      probe.getContext('webgl2') ||
        probe.getContext('webgl') ||
        probe.getContext('experimental-webgl')
    );
  } catch {
    return false;
  }
}

/**
 * Unobstructed 3D WebGL stage filling its parent container (`flex-1 relative min-w-0`),
 * with minimal +/- zoom buttons in the top-left corner.
 */
export function DioramaCanvas({ battle, children, overlay }) {
  const controlsRef = useRef(null);
  const environment = battle?.environment || 'forest';
  const sceneTheme = battle?.sceneTheme || null;
  const biome = useMemo(
    () => applySceneTheme(getBiomeConfig(environment), sceneTheme),
    [environment, sceneTheme]
  );
  const webglAvailable = useMemo(() => canUseWebGL(), []);

  const handleZoom = (factor) => {
    const ctrl = controlsRef.current;
    if (!ctrl || !ctrl.object) return;
    const cam = ctrl.object;
    const target = ctrl.target;
    const offset = cam.position.clone().sub(target);
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, 11, 32);
    offset.setLength(nextLen);
    cam.position.copy(target).add(offset);
    ctrl.update();
  };

  return (
    <div
      data-testid="diorama-canvas-stage"
      data-environment={environment}
      className="relative w-full h-full min-w-0 overflow-hidden select-none touch-none"
      style={{ backgroundColor: biome.lighting.background }}
    >
      {webglAvailable ? (
        <Canvas
          shadows={{ type: THREE.PCFSoftShadowMap }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.18,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <color attach="background" args={[biome.lighting.background]} />
        <fog attach="fog" args={[biome.lighting.fog, 26, 58]} />

        {/* 45° Diamond Isometric Camera at [15, 12.2, 15] -> [0, 0.25, 0] */}
        <PerspectiveCamera
          makeDefault
          position={[15, 12.2, 15]}
          fov={30}
          near={0.1}
          far={100}
          onUpdate={(cam) => cam.lookAt(0, 0.25, 0)}
        />
        <ResponsiveViewportFov baseFov={30} />

        {/* Smooth Horizontal Orbit around [0, 0.25, 0] */}
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableDamping
          dampingFactor={0.08}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.2}
          minDistance={11}
          maxDistance={32}
          target={[0, 0.25, 0]}
        />

        {/* Dynamic Biome Lighting, Fixtures, Wisps & Weather */}
        <Atmosphere environment={environment} theme={sceneTheme} />

        {/* Warm Varnished Walnut Tavern Table */}
        <TavernTable />

        {battle && (
          <>
            {/* Seamless 12x12 Sculpted Ground Mesh + 1024x1024 Biome Battle Mat */}
            <TacticalGrid
              environment={environment}
              theme={sceneTheme}
              grid={battle.grid}
              units={battle.units}
              unitPositions={battle.unitPositions}
              activeUnitId={battle.activeUnitId}
              selectedMode={battle.selectedMode}
              hoveredTile={battle.hoveredTile}
              setHoveredTile={battle.setHoveredTile}
              reachableTiles={battle.reachableTiles}
              hoveredPath={battle.hoveredPath}
              aoePreview={battle.aoePreview}
              validTargetIds={battle.validTargetIds}
              isAnimating={battle.isAnimating}
              selectAlly={battle.selectAlly}
              moveUnit={battle.moveUnit}
              attackTarget={battle.attackTarget}
              castSpell={battle.castSpell}
              consumeItem={battle.consumeItem}
              activateFeature={battle.activateFeature}
            />

            {/* Dynamic 3D Biome Props, Corner Landmark & Walnut Rim Dressing */}
            <EnvironmentProps grid={battle.grid} environment={environment} theme={sceneTheme} />

            {/* Clickable Ally Medallion Pawns & Painted 3D Goblin Miniatures */}
            <TokenLayer
              grid={battle.grid}
              units={battle.units}
              unitPositions={battle.unitPositions}
              turnPhase={battle.turnPhase}
              unitTurnState={battle.unitTurnState}
              activeUnitId={battle.activeUnitId}
              validTargetIds={battle.validTargetIds}
              selectedMode={battle.selectedMode}
              isAnimating={battle.isAnimating}
              lastMoveEvent={battle.lastMoveEvent}
              lastAttack={battle.lastAttack}
              lastBoardEffect={battle.lastBoardEffect}
              selectAlly={battle.selectAlly}
              setHoveredTile={battle.setHoveredTile}
              attackTarget={battle.attackTarget}
              castSpell={battle.castSpell}
              consumeItem={battle.consumeItem}
              activateFeature={battle.activateFeature}
            />

            {/* Weapon Streaks, Elemental Spell Bursts, Heal Shimmers & Floating Callouts */}
            <CombatEffects
              grid={battle.grid}
              units={battle.units}
              lastAttack={battle.lastAttack}
              lastBoardEffect={battle.lastBoardEffect}
            />
          </>
        )}

        {children}
        </Canvas>
      ) : (
        <div
          data-testid="diorama-webgl-fallback"
          className="w-full h-full flex items-center justify-center text-xs font-mono text-amber-200/70"
        >
          3D Tactical Tabletop Stage ({biome.label})
        </div>
      )}

      {/* Minimal Top-Left +/- Zoom Controls */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-1">
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => handleZoom(0.88)}
          className="w-7 h-7 rounded bg-[#14110e]/85 hover:bg-[#221b14] border border-amber-900/50 text-[#f2e5c9] font-mono text-sm font-bold flex items-center justify-center shadow"
        >
          +
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => handleZoom(1.14)}
          className="w-7 h-7 rounded bg-[#14110e]/85 hover:bg-[#221b14] border border-amber-900/50 text-[#f2e5c9] font-mono text-sm font-bold flex items-center justify-center shadow"
        >
          −
        </button>
      </div>

      {overlay}
    </div>
  );
}

export default DioramaCanvas;
