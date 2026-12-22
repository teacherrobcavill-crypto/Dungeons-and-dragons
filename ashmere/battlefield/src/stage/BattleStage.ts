/**
 * Three.js 2.5D Diorama Battle Stage with iPhone Safari WebGL Guards.
 *
 * Enforces:
 * - DPR <= 2 (Math.min(devicePixelRatio, 2))
 * - 1024px shadow maps on mobile (2048px desktop)
 * - visibilitychange pause/resume
 * - webglcontextlost / webglcontextrestored recovery
 * - strict dispose() releasing all geometries, materials, textures, listeners, and RAF
 */

import * as THREE from "three";
import type { FamilyId } from "../data/types.js";
import type { Side, TurnEvent } from "../engine/types.js";
import { ArenaDiorama } from "./arena.js";
import {
  computeCameraFraming,
  computeCameraOffset,
  computeStageLayout,
  type CameraFraming
} from "./camera.js";
import { TurnEventPlayer, type StageAnimationDriver } from "./eventPlayer.js";
import {
  FAMILY_COLORS,
  StandeeRig,
  setStandeeMaxAnisotropy
} from "./standee.js";
import type {
  BattleStageController,
  CameraMode,
  FloatingCallout,
  PlayEventsContext,
  StageOptions,
  StageUnitSpec
} from "./types.js";
import { WeatherController } from "./weather.js";

export function detectMobileViewport(override?: boolean): boolean {
  if (override !== undefined) return override;
  if (typeof window === "undefined") return false;
  const narrow = window.innerWidth <= 820;
  const coarse =
    typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
  return narrow || coarse;
}

function createSlashVfxTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 256, 256);
  ctx.save();
  ctx.translate(128, 128);
  ctx.rotate(-0.45);

  // Outer glowing crescent arc
  const grad = ctx.createLinearGradient(-100, -40, 100, 40);
  grad.addColorStop(0, "rgba(255, 224, 150, 0)");
  grad.addColorStop(0.35, "rgba(255, 210, 110, 0.92)");
  grad.addColorStop(0.75, "rgba(255, 248, 220, 1)");
  grad.addColorStop(1, "rgba(255, 224, 150, 0)");

  ctx.beginPath();
  ctx.arc(0, 28, 96, Math.PI * 1.12, Math.PI * 1.88, false);
  ctx.arc(0, 46, 84, Math.PI * 1.88, Math.PI * 1.12, true);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Sharp white core streak
  ctx.beginPath();
  ctx.arc(0, 32, 92, Math.PI * 1.2, Math.PI * 1.82, false);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createAuraVfxTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 256, 256);
  const rad = ctx.createRadialGradient(128, 128, 36, 128, 128, 120);
  rad.addColorStop(0, "rgba(255, 255, 255, 0)");
  rad.addColorStop(0.55, "rgba(255, 255, 255, 0.25)");
  rad.addColorStop(0.76, "rgba(255, 255, 255, 0.92)");
  rad.addColorStop(0.88, "rgba(255, 255, 255, 0.3)");
  rad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class BattleStage implements BattleStageController {
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly arena: ArenaDiorama;
  private readonly weather: WeatherController;
  private readonly standees: Record<Side, StandeeRig>;
  private readonly backlineStandees: Record<Side, [StandeeRig, StandeeRig]>;
  private readonly projectileGroup: THREE.Group;
  private readonly projectileCoreMat: THREE.MeshBasicMaterial;
  private readonly projectileHaloMat: THREE.MeshBasicMaterial;
  private projectileFrom: THREE.Vector3 = new THREE.Vector3();
  private projectileTo: THREE.Vector3 = new THREE.Vector3();
  private projectileTimer = 0;
  private readonly projectileDuration = 0.28;
  private readonly slashMesh: THREE.Mesh;
  private readonly slashMat: THREE.MeshBasicMaterial;
  private readonly slashTex: THREE.CanvasTexture | null;
  private slashTimer = 0;
  private readonly slashDuration = 0.26;
  private readonly auraMesh: THREE.Mesh;
  private readonly auraMat: THREE.MeshBasicMaterial;
  private readonly auraTex: THREE.CanvasTexture | null;
  private auraTimer = 0;
  private readonly auraDuration = 0.42;
  private readonly player: TurnEventPlayer;
  private readonly onCallout?: (callout: FloatingCallout) => void;
  private readonly onEvent?: (event: TurnEvent) => void;
  private readonly onBackdropChange?: (url: string) => void;
  private readonly onParallaxChange?: (offsetX: number) => void;
  private readonly phaseBackdrops: Readonly<Record<string, string>>;
  private readonly weatherBackdrops: Readonly<Record<string, string>>;

  private readonly hemiLight: THREE.HemisphereLight;
  private readonly keyLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.DirectionalLight;

  private cameraMode: CameraMode;
  private framing: CameraFraming;
  private focusLeanTarget = 0;
  private focusLeanCurrent = 0;
  private shakeIntensity = 0;

  private rafId: number | null = null;
  private lastTimestamp = 0;
  private elapsedSec = 0;
  private paused = false;
  private contextLost = false;
  private disposed = false;

  private resizeObserver: ResizeObserver | null = null;
  private readonly handleVisibilityBound: () => void;
  private readonly handleResizeBound: () => void;
  private readonly handleContextLostBound: (e: Event) => void;
  private readonly handleContextRestoredBound: () => void;

  constructor(options: StageOptions) {
    this.container = options.container;
    this.cameraMode = options.cameraMode ?? "gentle_pan";
    this.onCallout = options.onCallout;
    this.onEvent = options.onEvent;
    this.onBackdropChange = options.onBackdropChange;
    this.onParallaxChange = options.onParallaxChange;
    this.phaseBackdrops = options.phaseBackdrops ?? {};
    this.weatherBackdrops = options.weatherBackdrops ?? {};

    const isMobile = detectMobileViewport(options.isMobile);
    const width = Math.max(1, this.container.clientWidth || 800);
    const height = Math.max(1, this.container.clientHeight || 450);

    // WebGL Renderer with iPhone Safari guards (DPR <= 2, powerPreference, transparent alpha)
    this.renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setClearColor(0x000000, 0);
    setStandeeMaxAnisotropy(this.renderer.capabilities.getMaxAnisotropy());
    const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.renderer.domElement.style.display = "block";
    this.container.appendChild(this.renderer.domElement);

    // Scene & Camera
    this.scene = new THREE.Scene();
    this.framing = computeCameraFraming(width, height);
    this.camera = new THREE.PerspectiveCamera(this.framing.fov, width / height, 0.2, 60);
    this.applyCameraPosition(0);

    // Three-point diorama lighting with 1024px mobile / 2048px desktop shadow map
    this.hemiLight = new THREE.HemisphereLight(0x7e94b8, 0x2a241e, 0.85);
    this.scene.add(this.hemiLight);

    const shadowMapSize = isMobile ? 1024 : 2048;
    this.keyLight = new THREE.DirectionalLight(0xffe4be, 1.55);
    this.keyLight.position.set(4.5, 9.5, 6.0);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.width = shadowMapSize;
    this.keyLight.shadow.mapSize.height = shadowMapSize;
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 26;
    this.keyLight.shadow.camera.left = -7;
    this.keyLight.shadow.camera.right = 7;
    this.keyLight.shadow.camera.top = 7;
    this.keyLight.shadow.camera.bottom = -5;
    this.keyLight.shadow.bias = -0.0005;
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x6c92c4, 0.55);
    this.rimLight.position.set(-5.0, 5.5, -5.5);
    this.scene.add(this.rimLight);

    // Arena, Weather, and Standees
    this.arena = new ArenaDiorama(options.arenaBackdropUrl, options.arenaForegroundUrl);
    this.scene.add(this.arena.group);

    this.weather = new WeatherController(
      this.scene,
      this.hemiLight,
      this.keyLight,
      this.rimLight,
      options.arenaId
    );

    this.standees = {
      player: new StandeeRig("player"),
      enemy: new StandeeRig("enemy")
    };
    this.scene.add(this.standees.player.group);
    this.scene.add(this.standees.enemy.group);

    const reserve = (side: Side) => new StandeeRig(side, { isReserve: true });
    this.backlineStandees = {
      player: [reserve("player"), reserve("player")],
      enemy: [reserve("enemy"), reserve("enemy")]
    };
    for (const side of ["player", "enemy"] as const) {
      for (const rig of this.backlineStandees[side]) {
        rig.setVisible(false);
        this.scene.add(rig.group);
      }
    }

    this.applyLayout(width, height);

    // Reusable 3D spell projectile (core orb + soft halo)
    this.projectileGroup = new THREE.Group();
    this.projectileCoreMat = new THREE.MeshBasicMaterial({ color: 0xf5d488 });
    this.projectileHaloMat = new THREE.MeshBasicMaterial({
      color: 0xf5d488,
      transparent: true,
      opacity: 0.35
    });
    const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), this.projectileCoreMat);
    const haloMesh = new THREE.Mesh(new THREE.SphereGeometry(0.44, 16, 12), this.projectileHaloMat);
    this.projectileGroup.add(coreMesh, haloMesh);
    this.projectileGroup.visible = false;
    this.scene.add(this.projectileGroup);

    // Animated crescent slash-arc VFX mesh
    this.slashTex = createSlashVfxTexture();
    this.slashMat = new THREE.MeshBasicMaterial({
      color: 0xffdf9e,
      map: this.slashTex ?? undefined,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    });
    this.slashMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), this.slashMat);
    this.slashMesh.visible = false;
    this.slashMesh.renderOrder = 10;
    this.scene.add(this.slashMesh);

    // Animated expanding ward/heal ring VFX mesh
    this.auraTex = createAuraVfxTexture();
    this.auraMat = new THREE.MeshBasicMaterial({
      color: 0x9ce2ff,
      map: this.auraTex ?? undefined,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    });
    this.auraMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), this.auraMat);
    this.auraMesh.visible = false;
    this.auraMesh.renderOrder = 9;
    this.scene.add(this.auraMesh);

    // Sequential TurnEvent[] Animation Player
    this.player = new TurnEventPlayer(this.createAnimationDriver());

    // Bind lifecycle & iPhone Safari WebGL guards
    this.handleVisibilityBound = () => {
      if (typeof document !== "undefined" && document.hidden) {
        this.pause();
      } else {
        this.resume();
      }
    };
    this.handleResizeBound = () => this.resize();
    this.handleContextLostBound = (e: Event) => {
      e.preventDefault();
      this.contextLost = true;
      this.stopLoop();
    };
    this.handleContextRestoredBound = () => {
      this.contextLost = false;
      this.resize();
      if (!this.paused && !this.disposed) {
        this.startLoop();
      }
    };

    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", this.handleVisibilityBound);
    }
    if (typeof window !== "undefined") {
      window.addEventListener("resize", this.handleResizeBound);
    }
    this.renderer.domElement.addEventListener("webglcontextlost", this.handleContextLostBound);
    this.renderer.domElement.addEventListener(
      "webglcontextrestored",
      this.handleContextRestoredBound
    );

    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.container);
    }

    this.startLoop();
  }

  private createAnimationDriver(): StageAnimationDriver {
    return {
      lunge: (side) => this.standees[side].triggerLunge(),
      castLift: (side) => {
        this.standees[side].triggerCastLift();
        this.triggerAuraVfx(side, "ward");
      },
      launchProjectile: (fromSide, family) => this.launchProjectile(fromSide, family),
      hitFlash: (side, kind) => {
        this.standees[side].triggerHitFlash(kind);
        this.triggerSlashVfx(side, kind);
      },
      healPulse: (side) => {
        this.standees[side].triggerHealPulse();
        this.triggerAuraVfx(side, "heal");
      },
      dodge: (side) => this.standees[side].triggerDodge(),
      ko: (side) => this.standees[side].triggerKO(),
      setStatusVisual: (side, statusId, active) =>
        this.standees[side].setStatusVisual(statusId, active),
      setWeather: (weatherId) => this.setWeather(weatherId),
      setArenaBackdrop: (keyOrUrl) => this.setArenaBackdrop(keyOrUrl),
      setUnitSprite: (side, url) => this.setUnitSprite(side, url),
      swapUnit: (side, unit) => this.swapUnit(side, unit),
      focusSide: (side) => {
        this.focusLeanTarget = side === "player" ? -0.45 : side === "enemy" ? 0.45 : 0;
      },
      shake: (intensity) => {
        this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
      },
      emitCallout: (callout) => this.onCallout?.(callout),
      onEvent: (event) => this.onEvent?.(event)
    };
  }

  public setUnits(player: StageUnitSpec, enemy: StageUnitSpec): void {
    if (this.disposed) return;
    this.standees.player.setUnit(player);
    this.standees.enemy.setUnit(enemy);
  }

  private applyLayout(width: number, height: number): void {
    const layout = computeStageLayout(width, height);
    for (const side of ["player", "enemy"] as const) {
      // The enemy stands a half-step further back for depth
      const depth = side === "enemy" ? -0.3 : 0;
      const { lead } = layout;
      this.standees[side].setLayout(lead.x, lead.z + depth, lead.scale, layout.maxLeadWidth);
      this.backlineStandees[side].forEach((rig, i) => {
        const slot = layout.reserves[i]!;
        rig.setLayout(slot.x, slot.z + depth, slot.scale);
      });
    }
  }

  public setReserves(
    playerReserves: readonly StageUnitSpec[],
    enemyReserves: readonly StageUnitSpec[]
  ): void {
    if (this.disposed) return;
    const bySide: Record<Side, readonly StageUnitSpec[]> = {
      player: playerReserves,
      enemy: enemyReserves
    };
    for (const side of ["player", "enemy"] as const) {
      const specs = bySide[side];
      const rigs = this.backlineStandees[side];
      for (let i = 0; i < rigs.length; i++) {
        const rig = rigs[i]!;
        const spec = specs[i];
        if (!spec || spec.hp <= 0) {
          rig.setVisible(false);
        } else if (rig.getCurrentUnitId() !== spec.unitId || !rig.group.visible) {
          rig.setUnit(spec);
        }
      }
    }
  }

  public async swapUnit(side: Side, unit: StageUnitSpec): Promise<void> {
    if (this.disposed) return;
    const rig = this.standees[side];
    rig.setSwapVisibility(false);
    await new Promise<void>((resolve) => setTimeout(resolve, 160));
    if (this.disposed) return;
    rig.setUnit(unit);
    rig.setSwapVisibility(true);
  }

  public triggerAuraVfx(side: Side, mode: "ward" | "heal"): void {
    if (this.disposed) return;
    const pos = this.standees[side].getPosition();
    this.auraMesh.position.set(pos.x, 1.55, pos.z + 0.35);
    this.auraMesh.scale.set(0.55, 0.55, 1);
    this.auraMat.color.setHex(mode === "heal" ? 0x7ef2a6 : 0x9ad8ff);
    this.auraMat.opacity = 0.9;
    this.auraMesh.visible = true;
    this.auraTimer = this.auraDuration;
  }

  public triggerSlashVfx(
    targetSide: Side,
    kind: "normal" | "strong" | "weak" | "dot" = "normal"
  ): void {
    if (this.disposed || kind === "dot") return;
    const pos = this.standees[targetSide].getPosition();
    this.slashMesh.position.set(pos.x, 1.65, pos.z + 0.45);
    const dir = targetSide === "enemy" ? 1 : -1;
    this.slashMesh.scale.set(dir * 0.85, 0.85, 1);
    this.slashMesh.rotation.set(0, 0, dir * 0.25);
    this.slashMat.color.setHex(
      kind === "strong" ? 0xffe484 : kind === "weak" ? 0xbfd4e6 : 0xffdfaa
    );
    this.slashMat.opacity = 1;
    this.slashMesh.visible = true;
    this.slashTimer = this.slashDuration;
  }

  public launchProjectile(fromSide: Side, family: FamilyId): void {
    if (this.disposed) return;
    const toSide: Side = fromSide === "player" ? "enemy" : "player";
    const fromPos = this.standees[fromSide].getPosition();
    const toPos = this.standees[toSide].getPosition();
    this.projectileFrom.set(fromPos.x, 1.55, fromPos.z);
    this.projectileTo.set(toPos.x, 1.45, toPos.z);
    const colorHex = FAMILY_COLORS[family] ?? "#f5d488";
    this.projectileCoreMat.color.set(colorHex);
    this.projectileHaloMat.color.set(colorHex);
    this.projectileGroup.position.copy(this.projectileFrom);
    this.projectileGroup.visible = true;
    this.projectileTimer = this.projectileDuration;
  }

  public setArenaBackdrop(keyOrUrl: string): void {
    if (this.disposed || !keyOrUrl) return;
    const resolved = this.phaseBackdrops[keyOrUrl] ?? keyOrUrl;
    this.arena.setBackdrop(resolved);
    this.onBackdropChange?.(resolved);
  }

  public setUnitSprite(side: Side, url: string): void {
    if (this.disposed || !url) return;
    this.standees[side].setSpriteUrl(url);
  }

  public setWeather(weatherId: string | null): void {
    if (this.disposed) return;
    this.weather.setWeather(weatherId);
    if (weatherId && this.weatherBackdrops[weatherId]) {
      const nextUrl = this.weatherBackdrops[weatherId]!;
      this.arena.setBackdrop(nextUrl);
      this.onBackdropChange?.(nextUrl);
    }
  }

  public setCameraMode(mode: CameraMode): void {
    this.cameraMode = mode;
    if (mode === "static") {
      this.focusLeanCurrent = 0;
      this.shakeIntensity = 0;
    }
  }

  public getCameraMode(): CameraMode {
    return this.cameraMode;
  }

  public playEvents(events: readonly TurnEvent[], context?: PlayEventsContext): Promise<void> {
    if (this.disposed) return Promise.resolve();
    return this.player.play(events, context);
  }

  public cancelPlayback(): void {
    this.player.cancel();
  }

  public resize(explicitWidth?: number, explicitHeight?: number): void {
    if (this.disposed) return;
    const width = Math.max(1, explicitWidth ?? this.container.clientWidth ?? 800);
    const height = Math.max(1, explicitHeight ?? this.container.clientHeight ?? 450);

    const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);

    this.framing = computeCameraFraming(width, height);
    this.camera.fov = this.framing.fov;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.applyCameraPosition(0);
    this.applyLayout(width, height);
  }

  public pause(): void {
    this.paused = true;
    this.stopLoop();
  }

  public resume(): void {
    if (this.disposed || this.contextLost) return;
    this.paused = false;
    this.lastTimestamp = 0;
    this.startLoop();
  }

  private startLoop(): void {
    if (this.rafId !== null || this.paused || this.contextLost || this.disposed) return;
    const tick = (now: number) => {
      if (this.paused || this.contextLost || this.disposed) {
        this.rafId = null;
        return;
      }
      const dt = this.lastTimestamp > 0 ? Math.min(0.05, (now - this.lastTimestamp) / 1000) : 0.016;
      this.lastTimestamp = now;
      this.elapsedSec += dt;

      this.update(dt);
      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private update(dt: number): void {
    this.standees.player.update(dt, this.elapsedSec);
    this.standees.enemy.update(dt, this.elapsedSec);
    for (const side of ["player", "enemy"] as const) {
      for (const rig of this.backlineStandees[side]) {
        if (rig.group.visible) {
          rig.update(dt, this.elapsedSec);
        }
      }
    }
    if (this.projectileTimer > 0) {
      this.projectileTimer = Math.max(0, this.projectileTimer - dt);
      const p = 1 - this.projectileTimer / this.projectileDuration;
      this.projectileGroup.position.lerpVectors(this.projectileFrom, this.projectileTo, p);
      this.projectileGroup.position.y += Math.sin(p * Math.PI) * 0.65;
      const pulse = 0.9 + Math.sin(p * Math.PI) * 0.35;
      this.projectileGroup.scale.setScalar(pulse);
      if (this.projectileTimer <= 0) {
        this.projectileGroup.visible = false;
      }
    }
    if (this.slashTimer > 0) {
      this.slashTimer = Math.max(0, this.slashTimer - dt);
      const p = 1 - this.slashTimer / this.slashDuration;
      const s = 0.75 + p * 0.65;
      this.slashMesh.scale.set(this.slashMesh.scale.x < 0 ? -s : s, s, 1);
      this.slashMesh.rotation.z += dt * (this.slashMesh.scale.x < 0 ? 1.8 : -1.8);
      this.slashMat.opacity = Math.sin(p * Math.PI) * 0.95;
      if (this.slashTimer <= 0) {
        this.slashMesh.visible = false;
      }
    }
    if (this.auraTimer > 0) {
      this.auraTimer = Math.max(0, this.auraTimer - dt);
      const p = 1 - this.auraTimer / this.auraDuration;
      const s = 0.55 + p * 0.95;
      this.auraMesh.scale.set(s, s, 1);
      this.auraMat.opacity = Math.sin(p * Math.PI) * 0.88;
      if (this.auraTimer <= 0) {
        this.auraMesh.visible = false;
      }
    }
    this.arena.update(dt);
    this.weather.update(dt, this.elapsedSec);
    this.applyCameraPosition(dt);
  }

  private applyCameraPosition(dt: number): void {
    if (dt > 0) {
      this.focusLeanCurrent += (this.focusLeanTarget - this.focusLeanCurrent) * Math.min(1, dt * 5);
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 1.4);
    }

    const offset = computeCameraOffset(
      this.cameraMode,
      this.elapsedSec,
      this.focusLeanCurrent,
      this.shakeIntensity
    );

    const parallaxX = this.cameraMode === "static" ? 0 : offset.x;
    if (this.arena) {
      this.arena.setParallaxOffset(parallaxX);
    }
    this.onParallaxChange?.(parallaxX);

    // Keep camera Y locked to the painted floor perspective (only shake moves Y, never idle pan)
    const shakeY =
      this.cameraMode !== "static" && this.shakeIntensity > 0.001
        ? Math.cos(this.elapsedSec * 49) * this.shakeIntensity * 0.6
        : 0;

    this.camera.position.set(
      this.framing.x + offset.x,
      this.framing.y + shakeY,
      this.framing.z + offset.z
    );
    this.camera.lookAt(this.framing.lookAtX, this.framing.lookAtY, this.framing.lookAtZ);
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.player.cancel();
    this.stopLoop();

    if (typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", this.handleVisibilityBound);
    }
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this.handleResizeBound);
    }
    this.renderer.domElement.removeEventListener("webglcontextlost", this.handleContextLostBound);
    this.renderer.domElement.removeEventListener(
      "webglcontextrestored",
      this.handleContextRestoredBound
    );

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    this.standees.player.dispose();
    this.standees.enemy.dispose();
    for (const side of ["player", "enemy"] as const) {
      for (const rig of this.backlineStandees[side]) {
        rig.dispose();
      }
    }
    this.slashTex?.dispose();
    this.slashMesh.geometry.dispose();
    this.slashMat.dispose();
    this.auraTex?.dispose();
    this.auraMesh.geometry.dispose();
    this.auraMat.dispose();
    this.arena.dispose();
    this.weather.dispose();

    // Defensive sweep for any remaining GPU resources
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const mat of mats) {
          mat?.dispose();
        }
      }
    });

    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
