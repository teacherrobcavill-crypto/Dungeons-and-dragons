/**
 * 2.5D Grounded Standee Rigs with Crisp Un-Muddied Retina Rendering,
 * Multi-Pose Action Keyframes (Attack / Cast), and Spritesheet Attack Playback.
 */

import * as THREE from "three";
import { CANONICAL_FAMILY_NAMES, type FamilyId, type SpriteSheetDef } from "../data/types.js";
import { FAMILY_COLORS } from "../engine/families.js";
import type { Side } from "../engine/types.js";
import type { StageUnitSpec } from "./types.js";

export { FAMILY_COLORS };

export const STANDEE_POSITIONS: Readonly<Record<Side, { x: number; z: number }>> = {
  player: { x: -1.95, z: 0.35 },
  enemy: { x: 1.95, z: -0.15 }
};

/** Where the painted figure sits inside its image, as fractions of the frame. */
export interface ArtMetrics {
  centerX: number;
  bottomPad: number;
  width: number;
  height: number;
}

const DEFAULT_METRICS: ArtMetrics = { centerX: 0.5, bottomPad: 0.05, width: 0.9, height: 0.92 };

export function measureAlphaBounds(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number
): ArtMetrics {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (rgba[(y * width + x) * 4 + 3]! < 96) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX < 0) return DEFAULT_METRICS;
  return {
    centerX: (minX + maxX + 1) / 2 / width,
    bottomPad: 1 - (maxY + 1) / height,
    width: (maxX - minX + 1) / width,
    height: (maxY - minY + 1) / height
  };
}

/** Measures one frame (the first, for spritesheets) of a loaded texture. */
function measureTexture(tex: THREE.Texture, cols = 1, rows = 1): ArtMetrics {
  if (typeof document === "undefined") return DEFAULT_METRICS;
  const image = tex.image as (CanvasImageSource & { width: number; height: number }) | undefined;
  if (!image?.width) return DEFAULT_METRICS;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return DEFAULT_METRICS;
  ctx.drawImage(image, 0, 0, image.width / cols, image.height / rows, 0, 0, size, size);
  return measureAlphaBounds(ctx.getImageData(0, 0, size, size).data, size, size);
}

/** Nudges boots just into the ground so they sit mid-ring, not on its far edge. */
const FOOT_SINK = 0.06;
const HOVER_HEIGHT = 0.45;
const PLINTH_HEIGHT = 0.015;
const PLINTH_RADIUS = 0.92;
const BASE_STANDEE_HEIGHT = 3.1;

let maxTextureAnisotropy = 8;

export function setStandeeMaxAnisotropy(value: number): void {
  maxTextureAnisotropy = Math.max(1, Math.min(16, Math.floor(value || 1)));
}

function configureCrispTexture(tex: THREE.Texture): THREE.Texture {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = maxTextureAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createUnitShadowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 128, 128);
  const rad = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  rad.addColorStop(0, "rgba(4, 6, 10, 0.82)");
  rad.addColorStop(0.48, "rgba(4, 6, 10, 0.45)");
  rad.addColorStop(0.78, "rgba(4, 6, 10, 0.14)");
  rad.addColorStop(1, "rgba(4, 6, 10, 0)");
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a procedural 512x512 standee fallback texture (unit name + family badge)
 * so missing or failed WebPs never break the stage.
 */
export function createPlaceholderTexture(
  name: string,
  family: FamilyId
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const accent = FAMILY_COLORS[family] ?? "#c8b07a";
  ctx.clearRect(0, 0, 512, 512);

  const padBottom = 26;
  const cardX = 96;
  const cardY = 48;
  const cardW = 320;
  const cardH = 512 - cardY - padBottom;

  const grad = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
  grad.addColorStop(0, "#232833");
  grad.addColorStop(1, "#12151c");

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 28);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = accent;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(256, 200, 74, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = accent;
  ctx.stroke();

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
  ctx.fillStyle = accent;
  ctx.font = "700 58px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(initials || "?", 256, 202);

  ctx.fillStyle = "#f2ead8";
  ctx.font = "700 30px Georgia, serif";
  ctx.fillText(name.slice(0, 18), 256, 336);

  ctx.fillStyle = accent;
  ctx.font = "600 22px system-ui, sans-serif";
  ctx.fillText(CANONICAL_FAMILY_NAMES[family].toUpperCase(), 256, 382);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  return configureCrispTexture(texture) as THREE.CanvasTexture;
}

export class StandeeRig {
  public readonly side: Side;
  public readonly group: THREE.Group;

  private readonly plinthMesh: THREE.Mesh;
  private readonly shadowTexture: THREE.CanvasTexture | null;
  private readonly ringMesh: THREE.Mesh;
  private readonly spritePivot: THREE.Group;
  private readonly spriteMesh: THREE.Mesh;
  private readonly spriteMaterial: THREE.MeshBasicMaterial;
  private readonly textureLoader: THREE.TextureLoader;

  private currentTexture: THREE.Texture | null = null;
  private attackTexture: THREE.Texture | null = null;
  private castTexture: THREE.Texture | null = null;
  private attackSheetTexture: THREE.Texture | null = null;
  private attackSheetDef: SpriteSheetDef | null = null;
  private activePose: "idle" | "attack" | "cast" | "sheet" = "idle";
  private poseTimer = 0;
  private sheetElapsed = 0;

  private currentUnitId: string | null = null;
  private loadToken = 0;
  private basePos: { x: number; z: number };
  private readonly isReserve: boolean;
  private readonly baseTint: THREE.Color;
  private readonly tmpColor = new THREE.Color();
  private baseScale = 1.0;
  private layoutScale = 1.0;
  private maxArtWidth = Number.POSITIVE_INFINITY;
  private hovers = false;
  private idleMetrics = DEFAULT_METRICS;
  private attackMetrics = DEFAULT_METRICS;
  private castMetrics = DEFAULT_METRICS;
  private sheetMetrics = DEFAULT_METRICS;
  private isPlaceholder = true;

  // Animation state
  private dashTimer = 0;
  private readonly dashDuration = 0.52;
  private swapSlideOffset = 0;
  private targetSwapSlide = 0;
  private recoilOffset = 0;
  private hopOffset = 0;
  private flashTimer = 0;
  private flashColor = new THREE.Color(0xffffff);
  private targetOpacity = 1;
  private currentOpacity = 1;
  private targetTiltZ = 0;
  private currentTiltZ = 0;
  private stunned = false;
  private deflecting = false;
  private immortal = false;
  private disposed = false;

  constructor(
    side: Side,
    options?: { isReserve?: boolean }
  ) {
    this.side = side;
    this.basePos = STANDEE_POSITIONS[side];
    this.isReserve = Boolean(options?.isReserve);
    this.baseTint = new THREE.Color(this.isReserve ? 0xc8c3bb : 0xffffff);
    this.textureLoader = new THREE.TextureLoader();

    this.group = new THREE.Group();
    this.group.position.set(this.basePos.x, 0, this.basePos.z);

    // Soft feathered ground contact shadow (no opaque floating hockey puck)
    this.shadowTexture = createUnitShadowTexture();
    const plinthGeo = new THREE.CircleGeometry(PLINTH_RADIUS * 1.18, 32);
    plinthGeo.rotateX(-Math.PI / 2);
    const plinthMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: this.shadowTexture ?? undefined,
      transparent: true,
      opacity: this.isReserve ? 0.72 : 0.94,
      depthWrite: false,
      fog: false
    });
    this.plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    this.plinthMesh.position.y = 0.01;
    this.plinthMesh.renderOrder = 1;
    this.group.add(this.plinthMesh);

    // Subtle, tight family ground ring tucked close under the fighter's boots
    const ringGeo = new THREE.RingGeometry(PLINTH_RADIUS * 0.68, PLINTH_RADIUS * 0.75, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd4a65a,
      transparent: true,
      opacity: this.isReserve ? 0.22 : 0.38,
      side: THREE.DoubleSide,
      depthWrite: false,
      fog: false
    });
    this.ringMesh = new THREE.Mesh(ringGeo, ringMat);
    this.ringMesh.position.y = 0.014;
    this.ringMesh.renderOrder = 2;
    this.group.add(this.ringMesh);

    // Bottom-center pivot for the standee cutout
    this.spritePivot = new THREE.Group();
    this.spritePivot.position.y = PLINTH_HEIGHT;
    this.group.add(this.spritePivot);

    // Bottom-centre origin; applyScaleAndMirror sizes and places it from the art's measured bounds
    const planeGeo = new THREE.PlaneGeometry(BASE_STANDEE_HEIGHT, BASE_STANDEE_HEIGHT);
    planeGeo.translate(0, BASE_STANDEE_HEIGHT / 2, 0);

    // Smooth anti-aliased alpha blending (no binary alphaTest jaggies) + un-fogged vivid inkwork
    this.spriteMaterial = new THREE.MeshBasicMaterial({
      color: this.baseTint.clone(),
      transparent: true,
      alphaTest: 0.01,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide
    });

    this.spriteMesh = new THREE.Mesh(planeGeo, this.spriteMaterial);
    this.spriteMesh.castShadow = true;
    this.spriteMesh.receiveShadow = false;
    this.spriteMesh.renderOrder = this.isReserve ? 4 : 6;
    this.spritePivot.add(this.spriteMesh);
  }

  public getCurrentUnitId(): string | null {
    return this.currentUnitId;
  }

  public getPosition(): { x: number; z: number } {
    return this.basePos;
  }

  /** Re-seats the rig when the viewport shape changes. */
  public setLayout(x: number, z: number, scale: number, maxArtWidth = Number.POSITIVE_INFINITY): void {
    this.basePos = { x: this.side === "player" ? -x : x, z };
    this.layoutScale = scale;
    this.maxArtWidth = maxArtWidth;
    this.group.position.set(this.basePos.x, 0, z);
    this.applyScaleAndMirror();
  }

  public setVisible(visible: boolean): void {
    this.group.visible = visible;
    if (!visible) {
      this.currentUnitId = null;
    }
  }

  private clearActionTextures(): void {
    this.attackTexture?.dispose();
    this.attackTexture = null;
    this.castTexture?.dispose();
    this.castTexture = null;
    this.attackSheetTexture?.dispose();
    this.attackSheetTexture = null;
    this.attackSheetDef = null;
    this.activePose = "idle";
    this.poseTimer = 0;
    this.sheetElapsed = 0;
  }

  public setUnit(unit: StageUnitSpec): void {
    if (this.disposed) return;

    this.currentUnitId = unit.unitId;
    this.group.visible = true;
    this.baseScale = unit.scale ?? (unit.isBoss ? 1.35 : 1.0);
    this.hovers = unit.family === "flying";
    this.stunned = false;
    this.deflecting = false;
    this.immortal = false;
    this.targetOpacity = unit.hp > 0 ? 1 : 0.25;
    this.currentOpacity = this.targetOpacity;
    this.targetTiltZ = unit.hp > 0 ? 0 : this.side === "player" ? 0.55 : -0.55;
    this.currentTiltZ = this.targetTiltZ;
    this.clearActionTextures();

    const ringMat = this.ringMesh.material as THREE.MeshBasicMaterial;
    ringMat.color.set(FAMILY_COLORS[unit.family] ?? "#d4a65a");

    this.applyPlaceholder(unit.name, unit.family);

    const token = ++this.loadToken;
    if (unit.sprite) {
      this.textureLoader.load(
        unit.sprite,
        (tex) => {
          if (this.disposed || token !== this.loadToken) {
            tex.dispose();
            return;
          }
          configureCrispTexture(tex);
          this.setTexture(tex, false);
        },
        undefined,
        () => {
          // Keep procedural placeholder fallback cleanly on load error
        }
      );
    }

    // Preload optional Option-A action poses (crisp Attack / Cast keyframes)
    if (!this.isReserve && unit.attackSprite) {
      this.textureLoader.load(
        unit.attackSprite,
        (tex) => {
          if (this.disposed || token !== this.loadToken) {
            tex.dispose();
            return;
          }
          configureCrispTexture(tex);
          this.attackTexture?.dispose();
          this.attackTexture = tex;
          this.attackMetrics = measureTexture(tex);
        },
        undefined,
        () => {}
      );
    }
    if (!this.isReserve && unit.castSprite) {
      this.textureLoader.load(
        unit.castSprite,
        (tex) => {
          if (this.disposed || token !== this.loadToken) {
            tex.dispose();
            return;
          }
          configureCrispTexture(tex);
          this.castTexture?.dispose();
          this.castTexture = tex;
          this.castMetrics = measureTexture(tex);
        },
        undefined,
        () => {}
      );
    }

    // Preload optional Option-B animated attack spritesheet
    if (!this.isReserve && unit.attackSheet?.url) {
      const sheetDef = unit.attackSheet;
      this.attackSheetDef = sheetDef;
      this.textureLoader.load(
        sheetDef.url,
        (tex) => {
          if (this.disposed || token !== this.loadToken) {
            tex.dispose();
            return;
          }
          configureCrispTexture(tex);
          tex.wrapS = THREE.ClampToEdgeWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          tex.repeat.set(1 / sheetDef.cols, 1 / sheetDef.rows);
          tex.offset.set(0, 1 - 1 / sheetDef.rows);
          this.attackSheetTexture?.dispose();
          this.attackSheetTexture = tex;
          this.sheetMetrics = measureTexture(tex, sheetDef.cols, sheetDef.rows);
        },
        undefined,
        () => {}
      );
    }
  }

  /**
   * Swaps the standee's WebP sprite texture in place (e.g. for boss Phase-2 forms).
   * Keeps the existing texture cleanly if the new URL fails to load.
   */
  public setSpriteUrl(url: string): void {
    if (this.disposed || !url) return;
    const token = ++this.loadToken;
    this.textureLoader.load(
      url,
      (tex) => {
        if (this.disposed || token !== this.loadToken) {
          tex.dispose();
          return;
        }
        configureCrispTexture(tex);
        this.setTexture(tex, false);
      },
      undefined,
      () => {
        // Keep current texture on missing/unloaded phase sprite
      }
    );
  }

  private applyPlaceholder(name: string, family: FamilyId): void {
    const tex = createPlaceholderTexture(name, family);
    if (tex) {
      this.setTexture(tex, true);
    }
  }

  private setTexture(tex: THREE.Texture, isPlaceholder: boolean): void {
    if (this.currentTexture) {
      this.currentTexture.dispose();
    }
    this.currentTexture = tex;
    this.isPlaceholder = isPlaceholder;
    this.idleMetrics = isPlaceholder ? DEFAULT_METRICS : measureTexture(tex);
    if (this.activePose === "idle") {
      this.spriteMaterial.map = tex;
      this.spriteMaterial.needsUpdate = true;
    }
    this.applyScaleAndMirror();
  }

  private applyScaleAndMirror(): void {
    const mirrorSign = this.side === "enemy" && !this.isPlaceholder ? -1 : 1;
    const idle = this.idleMetrics;
    const idleSize = Math.min(
      this.baseScale * this.layoutScale,
      this.maxArtWidth / (idle.width * BASE_STANDEE_HEIGHT)
    );
    const art =
      this.activePose === "sheet"
        ? this.sheetMetrics
        : this.activePose === "attack"
          ? this.attackMetrics
          : this.activePose === "cast"
            ? this.castMetrics
            : idle;
    // Action frames draw the figure smaller and off-centre to leave room for effects;
    // match its height and footing to the standing art so it doesn't jump.
    const size = idleSize * (idle.height / art.height);
    const planeSize = BASE_STANDEE_HEIGHT * size;
    this.spriteMesh.scale.set(mirrorSign * size, size, 1);
    this.spriteMesh.position.set(
      -mirrorSign * (art.centerX - 0.5) * planeSize,
      -art.bottomPad * planeSize - FOOT_SINK,
      0
    );
    const footprint = Math.max(0.6, Math.min(1.5, (idle.width * BASE_STANDEE_HEIGHT * idleSize) / 2.2));
    this.plinthMesh.scale.set(footprint, 1, footprint);
    this.ringMesh.scale.set(footprint, 1, footprint);
  }

  private showIdleTexture(): void {
    this.activePose = "idle";
    this.poseTimer = 0;
    if (this.currentTexture) {
      this.spriteMaterial.map = this.currentTexture;
      this.spriteMaterial.needsUpdate = true;
    }
    this.applyScaleAndMirror();
  }

  public triggerLunge(): void {
    this.dashTimer = this.dashDuration;
    if (this.attackSheetTexture && this.attackSheetDef) {
      this.activePose = "sheet";
      this.sheetElapsed = 0;
      const fps = this.attackSheetDef.fps ?? 18;
      this.poseTimer = this.attackSheetDef.frames / fps;
      this.spriteMaterial.map = this.attackSheetTexture;
      this.spriteMaterial.needsUpdate = true;
      this.applyScaleAndMirror();
      return;
    }
    if (this.attackTexture) {
      this.activePose = "attack";
      this.poseTimer = 0.56;
      this.spriteMaterial.map = this.attackTexture;
      this.spriteMaterial.needsUpdate = true;
      this.applyScaleAndMirror();
    }
  }

  public triggerCastLift(): void {
    if (this.castTexture) {
      this.activePose = "cast";
      this.poseTimer = 0.58;
      this.spriteMaterial.map = this.castTexture;
      this.spriteMaterial.needsUpdate = true;
      this.applyScaleAndMirror();
      return;
    }
    if (this.attackSheetTexture && this.attackSheetDef) {
      this.activePose = "sheet";
      this.sheetElapsed = 0;
      const fps = this.attackSheetDef.fps ?? 18;
      this.poseTimer = this.attackSheetDef.frames / fps;
      this.spriteMaterial.map = this.attackSheetTexture;
      this.spriteMaterial.needsUpdate = true;
      this.applyScaleAndMirror();
      return;
    }
    this.hopOffset = 0.18;
  }

  public triggerHitFlash(kind: "normal" | "strong" | "weak" | "dot" = "normal"): void {
    if (kind !== "dot") this.recoilOffset = this.side === "player" ? -0.42 : 0.42;
    this.flashTimer = 0.28;
    if (kind === "strong") {
      this.flashColor.set(0xffe09e);
    } else if (kind === "dot") {
      this.flashColor.set(0xff8e78);
    } else {
      this.flashColor.set(0xffffff);
    }
  }

  public triggerHealPulse(): void {
    this.flashTimer = 0.32;
    this.flashColor.set(0x88f2ae);
  }

  public triggerDodge(): void {
    this.recoilOffset = this.side === "player" ? -0.65 : 0.65;
  }

  public triggerKO(): void {
    this.showIdleTexture();
    this.targetOpacity = 0.18;
    this.targetTiltZ = this.side === "player" ? 0.65 : -0.65;
  }

  public setStatusVisual(statusId: string, active: boolean): void {
    if (statusId === "stunned") this.stunned = active;
    if (statusId === "deflecting") this.deflecting = active;
    if (statusId === "undead_immortal") this.immortal = active;
  }

  public setSwapVisibility(visible: boolean): void {
    const flankOffset = this.side === "player" ? -2.0 : 2.0;
    if (visible) {
      this.swapSlideOffset = flankOffset;
      this.targetSwapSlide = 0;
      this.targetOpacity = 1;
    } else {
      this.targetSwapSlide = flankOffset;
      this.targetOpacity = 0;
    }
  }

  public update(dt: number, elapsedSec: number): void {
    if (this.disposed) return;

    // Step Option-A pose hold or Option-B frame-by-frame attack spritesheet
    if (this.activePose === "sheet" && this.attackSheetTexture && this.attackSheetDef) {
      this.sheetElapsed += dt;
      const fps = this.attackSheetDef.fps ?? 18;
      const frameIdx = Math.floor(this.sheetElapsed * fps);
      if (frameIdx >= this.attackSheetDef.frames) {
        this.showIdleTexture();
      } else {
        const col = frameIdx % this.attackSheetDef.cols;
        const row = Math.floor(frameIdx / this.attackSheetDef.cols);
        this.attackSheetTexture.offset.set(
          col / this.attackSheetDef.cols,
          1 - (row + 1) / this.attackSheetDef.rows
        );
      }
    } else if (this.activePose === "attack" || this.activePose === "cast") {
      this.poseTimer = Math.max(0, this.poseTimer - dt);
      if (this.poseTimer <= 0) {
        this.showIdleTexture();
      }
    }

    const damp = Math.min(1, dt * 11);
    let dashOffset = 0;
    let dashTilt = 0;
    if (this.dashTimer > 0) {
      this.dashTimer = Math.max(0, this.dashTimer - dt);
      const elapsed = this.dashDuration - this.dashTimer;
      const dir = this.side === "player" ? 1 : -1;
      // Spritesheet units animate in-place with subtle forward lean; multi-pose units lunge decisively
      const reach = this.activePose === "sheet" ? 0.55 : 1.55;
      const tiltAmt = this.activePose === "sheet" ? 0.04 : 0.14;
      if (elapsed < 0.15) {
        const p = elapsed / 0.15;
        const ease = 1 - (1 - p) * (1 - p);
        dashOffset = dir * reach * ease;
        dashTilt = -dir * tiltAmt * ease;
      } else if (elapsed < 0.28) {
        // Impact hold / hit-stop punch
        dashOffset = dir * reach;
        dashTilt = -dir * tiltAmt;
      } else {
        const p = Math.min(1, (elapsed - 0.28) / (this.dashDuration - 0.28));
        const ease = 1 - p * p * (3 - 2 * p);
        dashOffset = dir * reach * ease;
        dashTilt = -dir * (tiltAmt * 0.75) * ease;
      }
    }

    this.swapSlideOffset += (this.targetSwapSlide - this.swapSlideOffset) * damp;
    this.recoilOffset *= Math.max(0, 1 - dt * 8.5);
    this.hopOffset *= Math.max(0, 1 - dt * 6.5);
    this.currentOpacity += (this.targetOpacity - this.currentOpacity) * damp;
    this.currentTiltZ += (this.targetTiltZ - this.currentTiltZ) * damp;

    // Grounded idle: boots stay 100% locked to the floor; subtle bottom-anchored chest breath only
    const phaseOffset = this.side === "player" ? 0 : Math.PI * 0.7;
    const breathScaleY =
      this.activePose === "idle" && this.targetOpacity > 0.5 && !this.stunned
        ? 1 + Math.sin(elapsedSec * 2.1 + phaseOffset) * 0.014
        : 1;
    const stunSway = this.stunned ? Math.sin(elapsedSec * 7.5) * 0.09 : 0;

    this.group.position.x = this.basePos.x + dashOffset + this.swapSlideOffset + this.recoilOffset;
    const hover =
      this.hovers && this.targetOpacity > 0.5
        ? HOVER_HEIGHT + Math.sin(elapsedSec * 1.7 + phaseOffset) * 0.09
        : 0;
    this.spritePivot.position.y = PLINTH_HEIGHT + hover + Math.max(0, this.hopOffset);
    this.spritePivot.scale.set(1, breathScaleY, 1);
    this.spritePivot.rotation.z = this.currentTiltZ + dashTilt + stunSway;

    this.spriteMaterial.opacity = this.currentOpacity;

    // Clean tint modulation (preserves full crisp brightness at rest)
    this.tmpColor.copy(this.baseTint);
    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      const strength = Math.min(1, this.flashTimer * 3.5);
      this.tmpColor.lerp(this.flashColor, strength * 0.65);
    } else if (this.deflecting) {
      this.tmpColor.lerp(new THREE.Color(0x9bd6ff), 0.25 + Math.sin(elapsedSec * 6) * 0.08);
    } else if (this.immortal) {
      this.tmpColor.lerp(new THREE.Color(0x7be0a8), 0.28 + Math.sin(elapsedSec * 5) * 0.1);
    }
    this.spriteMaterial.color.copy(this.tmpColor);
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.loadToken += 1;

    if (this.currentTexture) {
      this.currentTexture.dispose();
      this.currentTexture = null;
    }
    this.clearActionTextures();
    this.shadowTexture?.dispose();
    this.plinthMesh.geometry.dispose();
    (this.plinthMesh.material as THREE.Material).dispose();
    this.ringMesh.geometry.dispose();
    (this.ringMesh.material as THREE.Material).dispose();
    this.spriteMesh.geometry.dispose();
    this.spriteMaterial.dispose();
  }
}
