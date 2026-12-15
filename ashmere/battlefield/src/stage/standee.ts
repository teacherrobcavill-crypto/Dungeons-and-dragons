/**
 * 2.5D Bottom-Center Standee Plinths, Auto-Mirrored Enemies,
 * and Procedural Placeholder Fallback for Missing WebPs.
 */

import * as THREE from "three";
import { CANONICAL_FAMILY_NAMES, type FamilyId } from "../data/types.js";
import { FAMILY_COLORS } from "../engine/families.js";
import type { Side } from "../engine/types.js";
import type { StageUnitSpec } from "./types.js";

export { FAMILY_COLORS };

export const STANDEE_POSITIONS: Readonly<Record<Side, { x: number; z: number }>> = {
  player: { x: -1.35, z: 0.35 },
  enemy: { x: 1.35, z: -0.15 }
};

export const BACKLINE_POSITIONS: Readonly<
  Record<Side, readonly [{ x: number; z: number }, { x: number; z: number }]>
> = {
  player: [
    { x: -3.25, z: -0.75 },
    { x: -4.15, z: -1.65 }
  ],
  enemy: [
    { x: 3.25, z: -1.15 },
    { x: 4.15, z: -1.95 }
  ]
};

const PLINTH_HEIGHT = 0.015;
const PLINTH_RADIUS = 0.92;
const BASE_STANDEE_HEIGHT = 3.1;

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

  // Dark fantasy upright standee silhouette with 5% bottom margin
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

  // Subtle inner crest circle
  ctx.beginPath();
  ctx.arc(256, 200, 74, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = accent;
  ctx.stroke();

  // Initials inside crest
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

  // Unit Name
  ctx.fillStyle = "#f2ead8";
  ctx.font = "700 30px Georgia, serif";
  ctx.fillText(name.slice(0, 18), 256, 336);

  // Canonical Family Name
  ctx.fillStyle = accent;
  ctx.font = "600 22px system-ui, sans-serif";
  ctx.fillText(CANONICAL_FAMILY_NAMES[family].toUpperCase(), 256, 382);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export class StandeeRig {
  public readonly side: Side;
  public readonly group: THREE.Group;

  private readonly plinthMesh: THREE.Mesh;
  private readonly shadowTexture: THREE.CanvasTexture | null;
  private readonly ringMesh: THREE.Mesh;
  private readonly spritePivot: THREE.Group;
  private readonly spriteMesh: THREE.Mesh;
  private readonly spriteMaterial: THREE.MeshStandardMaterial;
  private readonly textureLoader: THREE.TextureLoader;

  private currentTexture: THREE.Texture | null = null;
  private currentUnitId: string | null = null;
  private loadToken = 0;
  private basePos: { x: number; z: number };
  private readonly rigScaleMult: number;
  private readonly isReserve: boolean;
  private baseScale = 1.0;
  private isPlaceholder = true;

  // Animation state
  private dashTimer = 0;
  private readonly dashDuration = 0.48;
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
    options?: { position?: { x: number; z: number }; scaleMult?: number; isReserve?: boolean }
  ) {
    this.side = side;
    this.basePos = options?.position ?? STANDEE_POSITIONS[side];
    this.rigScaleMult = options?.scaleMult ?? 1.0;
    this.isReserve = Boolean(options?.isReserve);
    this.textureLoader = new THREE.TextureLoader();

    this.group = new THREE.Group();
    this.group.position.set(this.basePos.x, 0, this.basePos.z);
    if (this.rigScaleMult !== 1.0) {
      this.group.scale.setScalar(this.rigScaleMult);
    }

    // Soft feathered ground contact shadow (no opaque floating hockey puck)
    this.shadowTexture = createUnitShadowTexture();
    const plinthGeo = new THREE.CircleGeometry(PLINTH_RADIUS * 1.18, 32);
    plinthGeo.rotateX(-Math.PI / 2);
    const plinthMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: this.shadowTexture ?? undefined,
      transparent: true,
      opacity: this.isReserve ? 0.72 : 0.94,
      depthWrite: false
    });
    this.plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    this.plinthMesh.position.y = 0.01;
    this.group.add(this.plinthMesh);

    // Subtle, tight family ground ring tucked close under the fighter's boots
    const ringGeo = new THREE.RingGeometry(PLINTH_RADIUS * 0.68, PLINTH_RADIUS * 0.75, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd4a65a,
      transparent: true,
      opacity: this.isReserve ? 0.22 : 0.38,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.ringMesh = new THREE.Mesh(ringGeo, ringMat);
    this.ringMesh.position.y = 0.014;
    this.group.add(this.ringMesh);

    // Bottom-center pivot for the standee cutout
    this.spritePivot = new THREE.Group();
    this.spritePivot.position.y = PLINTH_HEIGHT;
    this.group.add(this.spritePivot);

    // Plane geometry shifted up by +0.5 height so local y=0 is bottom-center right under the boots!
    const planeGeo = new THREE.PlaneGeometry(BASE_STANDEE_HEIGHT, BASE_STANDEE_HEIGHT);
    planeGeo.translate(0, BASE_STANDEE_HEIGHT / 2 - 0.155, 0);

    this.spriteMaterial = new THREE.MeshStandardMaterial({
      color: this.isReserve ? 0xbdb8b0 : 0xffffff,
      transparent: true,
      alphaTest: 0.18,
      roughness: 0.78,
      metalness: 0.05,
      side: THREE.DoubleSide
    });

    this.spriteMesh = new THREE.Mesh(planeGeo, this.spriteMaterial);
    this.spriteMesh.castShadow = true;
    this.spriteMesh.receiveShadow = false;
    this.spritePivot.add(this.spriteMesh);
  }

  public getCurrentUnitId(): string | null {
    return this.currentUnitId;
  }

  public setVisible(visible: boolean): void {
    this.group.visible = visible;
    if (!visible) {
      this.currentUnitId = null;
    }
  }

  public setUnit(unit: StageUnitSpec): void {
    if (this.disposed) return;

    this.currentUnitId = unit.unitId;
    this.group.visible = true;
    this.baseScale = unit.scale ?? (unit.isBoss ? 1.35 : 1.0);
    this.stunned = false;
    this.deflecting = false;
    this.immortal = false;
    this.targetOpacity = unit.hp > 0 ? 1 : 0.25;
    this.currentOpacity = this.targetOpacity;
    this.targetTiltZ = unit.hp > 0 ? 0 : this.side === "player" ? 0.55 : -0.55;
    this.currentTiltZ = this.targetTiltZ;

    // Update plinth family color ring
    const ringMat = this.ringMesh.material as THREE.MeshBasicMaterial;
    ringMat.color.set(FAMILY_COLORS[unit.family] ?? "#d4a65a");

    // Apply immediate procedural placeholder so there is never a blank frame
    this.applyPlaceholder(unit.name, unit.family);

    // Load WebP sprite if provided
    const token = ++this.loadToken;
    if (unit.sprite) {
      this.textureLoader.load(
        unit.sprite,
        (tex) => {
          if (this.disposed || token !== this.loadToken) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          this.setTexture(tex, false);
        },
        undefined,
        () => {
          // Keep procedural placeholder fallback cleanly on load error
        }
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
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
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
    this.spriteMaterial.map = tex;
    this.spriteMaterial.needsUpdate = true;
    this.applyScaleAndMirror();
  }

  private applyScaleAndMirror(): void {
    // Auto-mirror enemy WebP sprites so they face LEFT toward the player.
    // Keep procedural placeholder text unmirrored so labels remain readable.
    const mirrorSign = this.side === "enemy" && !this.isPlaceholder ? -1 : 1;
    this.spriteMesh.scale.set(mirrorSign * this.baseScale, this.baseScale, 1);
  }

  public triggerLunge(): void {
    this.dashTimer = this.dashDuration;
    this.hopOffset = 0.16;
  }

  public triggerCastLift(): void {
    this.hopOffset = 0.42;
    this.flashColor.set(0xf5d488);
    this.flashTimer = 0.32;
  }

  public triggerHitFlash(kind: "normal" | "strong" | "weak"): void {
    this.recoilOffset = this.side === "player" ? -0.52 : 0.52;
    this.flashColor.set(kind === "strong" ? 0xff5a3a : kind === "weak" ? 0x99b3cc : 0xffffff);
    this.flashTimer = kind === "strong" ? 0.35 : 0.22;
  }

  public triggerHealPulse(): void {
    this.hopOffset = 0.26;
    this.flashColor.set(0x5ee89b);
    this.flashTimer = 0.36;
  }

  public triggerDodge(): void {
    this.recoilOffset = this.side === "player" ? -0.65 : 0.65;
    this.hopOffset = 0.24;
  }

  public triggerKO(): void {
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

    const damp = Math.min(1, dt * 11);
    let dashOffset = 0;
    let dashTilt = 0;
    if (this.dashTimer > 0) {
      this.dashTimer = Math.max(0, this.dashTimer - dt);
      const elapsed = this.dashDuration - this.dashTimer;
      const dir = this.side === "player" ? 1 : -1;
      const reach = 1.65;
      if (elapsed < 0.16) {
        // Phase 1: smooth ease-out slide forward into strike
        const p = elapsed / 0.16;
        const ease = 1 - (1 - p) * (1 - p);
        dashOffset = dir * reach * ease;
        dashTilt = -dir * 0.18 * ease;
      } else if (elapsed < 0.24) {
        // Phase 2: impact hold
        dashOffset = dir * reach;
        dashTilt = -dir * 0.18;
      } else {
        // Phase 3: smooth slide back to plinth
        const p = Math.min(1, (elapsed - 0.24) / (this.dashDuration - 0.24));
        const ease = 1 - p * p * (3 - 2 * p);
        dashOffset = dir * reach * ease;
        dashTilt = -dir * 0.14 * ease;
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
      this.targetOpacity > 0.5 && !this.stunned
        ? 1 + Math.sin(elapsedSec * 2.1 + phaseOffset) * 0.014
        : 1;
    const stunSway = this.stunned ? Math.sin(elapsedSec * 7.5) * 0.09 : 0;

    this.group.position.x = this.basePos.x + dashOffset + this.swapSlideOffset + this.recoilOffset;
    this.spritePivot.position.y = PLINTH_HEIGHT + Math.max(0, this.hopOffset);
    this.spritePivot.scale.set(1, breathScaleY, 1);
    this.spritePivot.rotation.z = this.currentTiltZ + dashTilt + stunSway;

    this.spriteMaterial.opacity = this.currentOpacity;

    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      const strength = Math.min(1, this.flashTimer * 3.5);
      this.spriteMaterial.emissive.copy(this.flashColor);
      this.spriteMaterial.emissiveIntensity = strength * 0.75;
    } else if (this.deflecting) {
      this.spriteMaterial.emissive.set(0x7cc8ff);
      this.spriteMaterial.emissiveIntensity = 0.28 + Math.sin(elapsedSec * 6) * 0.1;
    } else if (this.immortal) {
      this.spriteMaterial.emissive.set(0x52c788);
      this.spriteMaterial.emissiveIntensity = 0.32 + Math.sin(elapsedSec * 5) * 0.12;
    } else {
      this.spriteMaterial.emissive.set(0x000000);
      this.spriteMaterial.emissiveIntensity = 0;
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.loadToken += 1;

    if (this.currentTexture) {
      this.currentTexture.dispose();
      this.currentTexture = null;
    }
    this.shadowTexture?.dispose();
    this.plinthMesh.geometry.dispose();
    (this.plinthMesh.material as THREE.Material).dispose();
    this.ringMesh.geometry.dispose();
    (this.ringMesh.material as THREE.Material).dispose();
    this.spriteMesh.geometry.dispose();
    this.spriteMaterial.dispose();
  }
}
