/**
 * Grounded Transparent Shadow-Catcher & Soft Radial Contact Plane.
 *
 * The painted arena artwork now envelops the entire battle card edge-to-edge
 * behind a transparent WebGL stage, so standees stand directly inside the scene
 * without a floating stone disc, flat billboard edges, or clipped foreground cutouts.
 */

import * as THREE from "three";

function createSoftContactTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 512, 512);
  const rad = ctx.createRadialGradient(256, 256, 24, 256, 256, 252);
  rad.addColorStop(0, "rgba(6, 8, 12, 0.56)");
  rad.addColorStop(0.55, "rgba(8, 10, 14, 0.34)");
  rad.addColorStop(0.82, "rgba(8, 10, 14, 0.12)");
  rad.addColorStop(1, "rgba(8, 10, 14, 0)");
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class ArenaDiorama {
  public readonly group: THREE.Group;

  private readonly shadowPlane: THREE.Mesh;
  private readonly contactPlane: THREE.Mesh;
  private readonly contactTexture: THREE.CanvasTexture | null;
  private disposed = false;

  constructor(_backdropUrl?: string, _foregroundUrl?: string) {
    this.group = new THREE.Group();
    this.contactTexture = createSoftContactTexture();

    // Transparent shadow-catcher receiving directional 3D shadows onto the full-bleed backdrop
    const shadowGeo = new THREE.PlaneGeometry(24, 16);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.ShadowMaterial({
      opacity: 0.42
    });
    this.shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    this.shadowPlane.position.y = 0;
    this.shadowPlane.receiveShadow = true;
    this.group.add(this.shadowPlane);

    // Feathered elliptical ground-contact shadow beneath the fighters' feet
    const contactGeo = new THREE.PlaneGeometry(11.2, 5.8);
    contactGeo.rotateX(-Math.PI / 2);
    const contactMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: this.contactTexture ?? undefined,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });
    this.contactPlane = new THREE.Mesh(contactGeo, contactMat);
    this.contactPlane.position.set(0, 0.004, 0.15);
    this.group.add(this.contactPlane);
  }

  public setBackdrop(_url: string): void {
    // Full-bleed arena backdrop is rendered at the battle-card container layer.
  }

  public setForegroundLayer(_url: string): void {
    // Clipped foreground silhouettes removed in favour of clean edge-to-edge backdrop parallax.
  }

  public setParallaxOffset(_offsetX: number): void {
    // Parallax is synchronized directly on the full-bleed battle-card backdrop.
  }

  public update(_dt: number): void {
    // No per-frame mesh animation required.
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.contactTexture?.dispose();
    this.shadowPlane.geometry.dispose();
    (this.shadowPlane.material as THREE.Material).dispose();
    this.contactPlane.geometry.dispose();
    (this.contactPlane.material as THREE.Material).dispose();
  }
}
