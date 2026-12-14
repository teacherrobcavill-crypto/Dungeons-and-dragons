/**
 * Stone Diorama Arena Slab, Painted District Backdrop (with Crossfade),
 * and Optional Parallax Foreground Silhouette Layer.
 */

import * as THREE from "three";

function createStoneFloorTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Weathered dark estuary stone base
  const rad = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
  rad.addColorStop(0, "#383d46");
  rad.addColorStop(0.7, "#262a31");
  rad.addColorStop(1, "#181b21");
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concentric stone rings and mortar lines
  ctx.strokeStyle = "rgba(10, 12, 16, 0.45)";
  ctx.lineWidth = 3;
  for (const r of [90, 165, 228]) {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(angle) * 90, 256 + Math.sin(angle) * 90);
    ctx.lineTo(256 + Math.cos(angle) * 245, 256 + Math.sin(angle) * 245);
    ctx.stroke();
  }

  // Subtle salt-ash speckle
  for (let i = 0; i < 420; i++) {
    const x = (i * 73) % 512;
    const y = (i * 197 + 31) % 512;
    ctx.fillStyle = i % 3 === 0 ? "rgba(215, 210, 195, 0.08)" : "rgba(0, 0, 0, 0.12)";
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class ArenaDiorama {
  public readonly group: THREE.Group;

  private readonly slabMesh: THREE.Mesh;
  private readonly rimMesh: THREE.Mesh;
  private readonly backdropMesh: THREE.Mesh;
  private readonly backdropFadeMesh: THREE.Mesh;
  private readonly foregroundMesh: THREE.Mesh;
  private readonly stoneTexture: THREE.CanvasTexture | null;
  private backdropTexture: THREE.Texture | null = null;
  private pendingBackdropTexture: THREE.Texture | null = null;
  private foregroundTexture: THREE.Texture | null = null;
  private fadeProgress = 1;
  private readonly fadeDuration = 0.45;
  private readonly textureLoader = new THREE.TextureLoader();
  private loadToken = 0;
  private disposed = false;

  constructor(backdropUrl?: string, foregroundUrl?: string) {
    this.group = new THREE.Group();
    this.stoneTexture = createStoneFloorTexture();

    // Main circular weathered stone diorama platform
    const slabGeo = new THREE.CylinderGeometry(5.6, 6.0, 0.75, 48);
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: this.stoneTexture ?? undefined,
      roughness: 0.92,
      metalness: 0.08
    });
    this.slabMesh = new THREE.Mesh(slabGeo, slabMat);
    this.slabMesh.position.y = -0.375;
    this.slabMesh.receiveShadow = true;
    this.group.add(this.slabMesh);

    // Raised stone rim bevel
    const rimGeo = new THREE.TorusGeometry(5.55, 0.14, 10, 48);
    rimGeo.rotateX(Math.PI / 2);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x3b3f47,
      roughness: 0.86,
      metalness: 0.12
    });
    this.rimMesh = new THREE.Mesh(rimGeo, rimMat);
    this.rimMesh.position.y = 0.02;
    this.rimMesh.receiveShadow = true;
    this.group.add(this.rimMesh);

    // Distant painted district backdrop plane
    const backdropGeo = new THREE.PlaneGeometry(24, 12.5);
    const backdropMat = new THREE.MeshBasicMaterial({
      color: 0x1b2029,
      fog: true
    });
    this.backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    this.backdropMesh.position.set(0, 4.4, -7.2);
    this.group.add(this.backdropMesh);

    // Crossfade overlay plane for smooth Boss Phase 2 / Weather backdrop shifts
    const fadeGeo = new THREE.PlaneGeometry(24, 12.5);
    const fadeMat = new THREE.MeshBasicMaterial({
      color: 0xc8ced6,
      fog: true,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    this.backdropFadeMesh = new THREE.Mesh(fadeGeo, fadeMat);
    this.backdropFadeMesh.position.set(0, 4.4, -7.15);
    this.backdropFadeMesh.visible = false;
    this.group.add(this.backdropFadeMesh);

    // Optional parallax foreground framing silhouette layer (Book 3+)
    const fgGeo = new THREE.PlaneGeometry(16, 8.4);
    const fgMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });
    this.foregroundMesh = new THREE.Mesh(fgGeo, fgMat);
    this.foregroundMesh.position.set(0, 3.0, 4.6);
    this.foregroundMesh.visible = false;
    this.group.add(this.foregroundMesh);

    if (backdropUrl) {
      this.setBackdrop(backdropUrl);
    }
    if (foregroundUrl) {
      this.setForegroundLayer(foregroundUrl);
    }
  }

  public setBackdrop(url: string): void {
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
        if (!this.backdropTexture) {
          this.backdropTexture = tex;
          const mat = this.backdropMesh.material as THREE.MeshBasicMaterial;
          mat.map = tex;
          mat.color.set(0xc8ced6);
          mat.needsUpdate = true;
          return;
        }
        if (this.pendingBackdropTexture) {
          this.pendingBackdropTexture.dispose();
        }
        this.pendingBackdropTexture = tex;
        const fadeMat = this.backdropFadeMesh.material as THREE.MeshBasicMaterial;
        fadeMat.map = tex;
        fadeMat.opacity = 0;
        fadeMat.needsUpdate = true;
        this.backdropFadeMesh.visible = true;
        this.fadeProgress = 0;
      },
      undefined,
      () => {
        // Keep existing backdrop cleanly on missing/unloaded phase variant
      }
    );
  }

  public setForegroundLayer(url: string): void {
    if (this.disposed || !url) return;
    this.textureLoader.load(
      url,
      (tex) => {
        if (this.disposed) {
          tex.dispose();
          return;
        }
        if (this.foregroundTexture) {
          this.foregroundTexture.dispose();
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        this.foregroundTexture = tex;
        const mat = this.foregroundMesh.material as THREE.MeshBasicMaterial;
        mat.map = tex;
        mat.needsUpdate = true;
        this.foregroundMesh.visible = true;
      },
      undefined,
      () => {
        this.foregroundMesh.visible = false;
      }
    );
  }

  /**
   * Shifts distant backdrop and near foreground planes in opposite parallax proportions.
   * Caller passes 0 when cameraMode === "static".
   */
  public setParallaxOffset(offsetX: number): void {
    this.backdropMesh.position.x = -offsetX * 0.45;
    this.backdropFadeMesh.position.x = -offsetX * 0.45;
    this.foregroundMesh.position.x = offsetX * 0.85;
  }

  public update(dt: number): void {
    if (this.disposed || !this.pendingBackdropTexture) return;
    this.fadeProgress = Math.min(1, this.fadeProgress + dt / this.fadeDuration);
    const fadeMat = this.backdropFadeMesh.material as THREE.MeshBasicMaterial;
    fadeMat.opacity = this.fadeProgress;
    if (this.fadeProgress >= 1) {
      if (this.backdropTexture) {
        this.backdropTexture.dispose();
      }
      this.backdropTexture = this.pendingBackdropTexture;
      this.pendingBackdropTexture = null;
      const baseMat = this.backdropMesh.material as THREE.MeshBasicMaterial;
      baseMat.map = this.backdropTexture;
      baseMat.color.set(0xc8ced6);
      baseMat.needsUpdate = true;
      fadeMat.map = null;
      fadeMat.opacity = 0;
      this.backdropFadeMesh.visible = false;
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.stoneTexture?.dispose();
    this.backdropTexture?.dispose();
    this.pendingBackdropTexture?.dispose();
    this.foregroundTexture?.dispose();
    this.slabMesh.geometry.dispose();
    (this.slabMesh.material as THREE.Material).dispose();
    this.rimMesh.geometry.dispose();
    (this.rimMesh.material as THREE.Material).dispose();
    this.backdropMesh.geometry.dispose();
    (this.backdropMesh.material as THREE.Material).dispose();
    this.backdropFadeMesh.geometry.dispose();
    (this.backdropFadeMesh.material as THREE.Material).dispose();
    this.foregroundMesh.geometry.dispose();
    (this.foregroundMesh.material as THREE.Material).dispose();
  }
}
