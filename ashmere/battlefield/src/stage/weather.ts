/**
 * Dual-Layer Atmosphere & Weather Controller for the 2.5D Diorama Stage:
 *
 * 1. Arena Ambient Atmosphere (always active, independent of mechanical weather):
 *    Bespoke per-arena falling snow, rising Hearth-Amber brazier embers, creeping
 *    Rime-Hush motes, sunlit harvest chaff, or coastal estuary drizzle.
 * 2. Mechanical Combat Weather (driven by active battle weather state):
 *    Supports Book 1, Book 2, and Book 3 weather IDs, modulating 3D lighting,
 *    fog density, and weather bursts on top of the arena's natural atmosphere.
 */

import * as THREE from "three";

export type WeatherPresetId =
  | "clear"
  | "darkness"
  | "sandstorm"
  | "scorched_earth"
  | "cleansing_rain"
  | "arcane_winds";

export interface WeatherPreset {
  readonly id: WeatherPresetId;
  readonly fogColor: number;
  readonly fogDensity: number;
  readonly skyColor: number;
  readonly groundColor: number;
  readonly hemiIntensity: number;
  readonly keyColor: number;
  readonly keyIntensity: number;
  readonly rimColor: number;
  readonly rimIntensity: number;
  readonly particleColor: number;
  readonly particleOpacity: number;
  readonly particleSize: number;
  readonly velocity: { x: number; y: number; z: number };
  readonly swirl: number;
}

export const WEATHER_PRESETS: Readonly<Record<WeatherPresetId, WeatherPreset>> = {
  clear: {
    id: "clear",
    fogColor: 0x161b24,
    fogDensity: 0.022,
    skyColor: 0x7e94b8,
    groundColor: 0x2a241e,
    hemiIntensity: 0.85,
    keyColor: 0xffe4be,
    keyIntensity: 1.55,
    rimColor: 0x6c92c4,
    rimIntensity: 0.55,
    particleColor: 0xd9d2c0,
    particleOpacity: 0.14,
    particleSize: 0.08,
    velocity: { x: 0.18, y: 0.08, z: 0.04 },
    swirl: 0.15
  },
  darkness: {
    id: "darkness",
    fogColor: 0x0c111b,
    fogDensity: 0.052,
    skyColor: 0x3b4f70,
    groundColor: 0x101318,
    hemiIntensity: 0.55,
    keyColor: 0x8ea9cc,
    keyIntensity: 0.9,
    rimColor: 0x5c7ca8,
    rimIntensity: 0.65,
    particleColor: 0x9fb4cc,
    particleOpacity: 0.5,
    particleSize: 0.28,
    velocity: { x: 0.55, y: 0.05, z: 0.12 },
    swirl: 0.35
  },
  sandstorm: {
    id: "sandstorm",
    fogColor: 0x3b3124,
    fogDensity: 0.044,
    skyColor: 0xc2a986,
    groundColor: 0x3d3020,
    hemiIntensity: 0.8,
    keyColor: 0xffd7a3,
    keyIntensity: 1.45,
    rimColor: 0xc9a775,
    rimIntensity: 0.5,
    particleColor: 0xe6d3b3,
    particleOpacity: 0.72,
    particleSize: 0.14,
    velocity: { x: -5.4, y: -0.65, z: 0.3 },
    swirl: 0.4
  },
  scorched_earth: {
    id: "scorched_earth",
    fogColor: 0x2b1410,
    fogDensity: 0.036,
    skyColor: 0xd96b38,
    groundColor: 0x38150c,
    hemiIntensity: 0.78,
    keyColor: 0xff9a52,
    keyIntensity: 1.65,
    rimColor: 0xff5a2b,
    rimIntensity: 0.9,
    particleColor: 0xff8c38,
    particleOpacity: 0.88,
    particleSize: 0.16,
    velocity: { x: 0.35, y: 1.65, z: 0.1 },
    swirl: 0.55
  },
  cleansing_rain: {
    id: "cleansing_rain",
    fogColor: 0x132230,
    fogDensity: 0.038,
    skyColor: 0x6ea5c9,
    groundColor: 0x182530,
    hemiIntensity: 0.75,
    keyColor: 0xb8dcf2,
    keyIntensity: 1.25,
    rimColor: 0x52a8d4,
    rimIntensity: 0.75,
    particleColor: 0xaadbf5,
    particleOpacity: 0.7,
    particleSize: 0.14,
    velocity: { x: -0.9, y: -6.8, z: 0.1 },
    swirl: 0.05
  },
  arcane_winds: {
    id: "arcane_winds",
    fogColor: 0x17142b,
    fogDensity: 0.035,
    skyColor: 0x8e72d9,
    groundColor: 0x1c1833,
    hemiIntensity: 0.8,
    keyColor: 0xb5f0f2,
    keyIntensity: 1.4,
    rimColor: 0x9b6eff,
    rimIntensity: 0.95,
    particleColor: 0x99f2ff,
    particleOpacity: 0.8,
    particleSize: 0.18,
    velocity: { x: 1.4, y: 0.95, z: -0.25 },
    swirl: 1.15
  }
};

// Book 2 & Book 3 mechanical weather visual aliases
const EXTRA_WEATHER_VISUALS: Readonly<Record<string, WeatherPreset>> = {
  star_clear: WEATHER_PRESETS.clear,
  glass_sleet: {
    ...WEATHER_PRESETS.cleansing_rain,
    fogColor: 0x121d2b,
    fogDensity: 0.032,
    keyColor: 0xd4ecff,
    rimColor: 0x88c8f5,
    particleColor: 0xdcf2ff,
    particleOpacity: 0.82,
    particleSize: 0.17,
    velocity: { x: -2.4, y: -4.2, z: 0.2 },
    swirl: 0.25
  },
  rime_hush: {
    ...WEATHER_PRESETS.darkness,
    fogColor: 0x18202c,
    fogDensity: 0.042,
    keyColor: 0xc2d4e8,
    rimColor: 0x8ea9cc,
    particleColor: 0xe6f0fa,
    particleOpacity: 0.62,
    particleSize: 0.26,
    velocity: { x: 0.35, y: -0.35, z: 0.08 },
    swirl: 0.45
  },
  thaw_gale: {
    ...WEATHER_PRESETS.scorched_earth,
    fogColor: 0x241914,
    fogDensity: 0.034,
    keyColor: 0xffc178,
    rimColor: 0xff8a42,
    particleColor: 0xffb366,
    particleOpacity: 0.82,
    particleSize: 0.16,
    velocity: { x: -3.6, y: 0.65, z: 0.2 },
    swirl: 0.65
  },
  bell_fog: {
    ...WEATHER_PRESETS.arcane_winds,
    fogColor: 0x171e2b,
    fogDensity: 0.044,
    keyColor: 0xc8daf0,
    rimColor: 0x99bfe8,
    particleColor: 0xdbe9f8,
    particleOpacity: 0.68,
    particleSize: 0.24,
    velocity: { x: 0.55, y: 0.25, z: 0.1 },
    swirl: 0.85
  },
  wyrms_breath: {
    ...WEATHER_PRESETS.darkness,
    fogColor: 0x262014,
    fogDensity: 0.036,
    keyColor: 0xffe0a6,
    rimColor: 0xd9a84e,
    particleColor: 0xf7df9c,
    particleOpacity: 0.68,
    particleSize: 0.22,
    velocity: { x: 0.45, y: 0.4, z: 0.1 },
    swirl: 0.6
  },
  hearth_ash: WEATHER_PRESETS.scorched_earth,
  harvest_wind: WEATHER_PRESETS.sandstorm,
  sun_glare: WEATHER_PRESETS.clear,
  still_dawn: WEATHER_PRESETS.clear
};

export function resolveWeatherPreset(weatherId: string | null | undefined): WeatherPreset {
  if (!weatherId) return WEATHER_PRESETS.clear;
  return (
    WEATHER_PRESETS[weatherId as WeatherPresetId] ??
    EXTRA_WEATHER_VISUALS[weatherId] ??
    WEATHER_PRESETS.clear
  );
}

interface AmbientParticleLayerSpec {
  readonly count: number;
  readonly color: number;
  readonly opacity: number;
  readonly size: number;
  readonly velocity: { x: number; y: number; z: number };
  readonly swirl: number;
  readonly additive?: boolean;
}

function resolveArenaAmbientLayers(arenaId?: string): readonly AmbientParticleLayerSpec[] {
  switch (arenaId) {
    case "season-gates":
      return [
        // Gentle falling winter snow across the causeway
        {
          count: 110,
          color: 0xdff0ff,
          opacity: 0.68,
          size: 0.16,
          velocity: { x: -0.55, y: -1.15, z: 0.08 },
          swirl: 0.38
        },
        // Warm rising Hearth-Amber brazier embers
        {
          count: 34,
          color: 0xffa63d,
          opacity: 0.85,
          size: 0.15,
          velocity: { x: 0.15, y: 0.95, z: 0.05 },
          swirl: 0.55,
          additive: true
        }
      ];
    case "unnamed-hamlet":
      return [
        // Slow luminous Rime-Hush snowflakes & frost-motes
        {
          count: 120,
          color: 0xeaf4ff,
          opacity: 0.62,
          size: 0.2,
          velocity: { x: 0.22, y: -0.55, z: 0.06 },
          swirl: 0.5
        }
      ];
    case "thaw-border-camp":
      return [
        // Wind-driven sleet & warm camp sparks
        {
          count: 90,
          color: 0xcbe4f8,
          opacity: 0.56,
          size: 0.14,
          velocity: { x: -1.8, y: -1.45, z: 0.1 },
          swirl: 0.25
        },
        {
          count: 42,
          color: 0xff9436,
          opacity: 0.88,
          size: 0.15,
          velocity: { x: -1.35, y: 1.1, z: 0.08 },
          swirl: 0.65,
          additive: true
        }
      ];
    case "solstice-dais":
      return [
        // Ethereal slow star-lit snow drifting through the crystal dome
        {
          count: 130,
          color: 0xe8f4ff,
          opacity: 0.72,
          size: 0.18,
          velocity: { x: 0.12, y: -0.42, z: 0.04 },
          swirl: 0.45,
          additive: true
        }
      ];
    case "salt-refinery":
    case "scorched-ring":
    case "living-hoard":
      return [
        {
          count: 55,
          color: 0xffaa44,
          opacity: 0.76,
          size: 0.15,
          velocity: { x: 0.25, y: 0.95, z: 0.05 },
          swirl: 0.5,
          additive: true
        }
      ];
    case "greenwood":
    case "old-harrow-manor":
    case "granary-mill":
    case "tourney-ground":
    case "gaunts-keep":
      return [
        // Warm sunlit golden pollen / wheat-chaff motes
        {
          count: 75,
          color: 0xf6de9c,
          opacity: 0.55,
          size: 0.14,
          velocity: { x: 0.45, y: -0.15, z: 0.05 },
          swirl: 0.42,
          additive: true
        }
      ];
    default:
      // Ashmere / fallback: soft coastal mist motes & sea drizzle
      return [
        {
          count: 80,
          color: 0xc8d8e6,
          opacity: 0.48,
          size: 0.16,
          velocity: { x: -0.45, y: -0.8, z: 0.06 },
          swirl: 0.3
        }
      ];
  }
}

function createSoftParticleTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 64, 64);
  const rad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  rad.addColorStop(0, "rgba(255, 255, 255, 1)");
  rad.addColorStop(0.38, "rgba(255, 255, 255, 0.72)");
  rad.addColorStop(0.75, "rgba(255, 255, 255, 0.18)");
  rad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

interface AmbientLayerRuntime {
  spec: AmbientParticleLayerSpec;
  positions: Float32Array;
  geometry: THREE.BufferGeometry;
  material: THREE.PointsMaterial;
  points: THREE.Points;
}

const PARTICLE_COUNT = 160;
const BOUNDS = { x: 7.5, y: 6.5, z: 5.5 };

export class WeatherController {
  public readonly points: THREE.Points;

  private readonly scene: THREE.Scene;
  private readonly fog: THREE.FogExp2;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly keyLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.DirectionalLight;

  private readonly spriteTexture: THREE.CanvasTexture | null;
  private readonly positions: Float32Array;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.PointsMaterial;
  private readonly ambientLayers: AmbientLayerRuntime[] = [];

  private targetPreset: WeatherPreset = WEATHER_PRESETS.clear;
  private readonly tmpColor = new THREE.Color();
  private disposed = false;

  constructor(
    scene: THREE.Scene,
    hemiLight: THREE.HemisphereLight,
    keyLight: THREE.DirectionalLight,
    rimLight: THREE.DirectionalLight,
    arenaId?: string
  ) {
    this.scene = scene;
    this.hemiLight = hemiLight;
    this.keyLight = keyLight;
    this.rimLight = rimLight;

    this.fog = new THREE.FogExp2(this.targetPreset.fogColor, this.targetPreset.fogDensity);
    this.scene.fog = this.fog;
    this.scene.background = null;

    this.spriteTexture = createSoftParticleTexture();

    this.positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Deterministic golden-ratio spread so particles look evenly distributed immediately
      this.positions[i * 3] = (((i * 0.6180339) % 1) * 2 - 1) * BOUNDS.x;
      this.positions[i * 3 + 1] = ((i * 0.381966) % 1) * BOUNDS.y + 0.2;
      this.positions[i * 3 + 2] = (((i * 0.754877) % 1) * 2 - 1) * BOUNDS.z;
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute("position", new THREE.BufferAttribute(this.positions, 3));

    this.material = new THREE.PointsMaterial({
      color: this.targetPreset.particleColor,
      map: this.spriteTexture ?? undefined,
      size: this.targetPreset.particleSize,
      transparent: true,
      opacity: this.targetPreset.particleOpacity,
      depthWrite: false
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.scene.add(this.points);

    // Arena-specific ambient atmosphere layers (independent of mechanical combat weather)
    const specs = resolveArenaAmbientLayers(arenaId);
    for (let s = 0; s < specs.length; s++) {
      const spec = specs[s]!;
      const pos = new Float32Array(spec.count * 3);
      for (let i = 0; i < spec.count; i++) {
        const seed = i + s * 97 + 13;
        pos[i * 3] = (((seed * 0.6180339) % 1) * 2 - 1) * BOUNDS.x;
        pos[i * 3 + 1] = ((seed * 0.381966) % 1) * BOUNDS.y + 0.15;
        pos[i * 3 + 2] = (((seed * 0.754877) % 1) * 2 - 1) * BOUNDS.z;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        color: spec.color,
        map: this.spriteTexture ?? undefined,
        size: spec.size,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
        blending: spec.additive ? THREE.AdditiveBlending : THREE.NormalBlending
      });
      const pts = new THREE.Points(geo, mat);
      this.scene.add(pts);
      this.ambientLayers.push({ spec, positions: pos, geometry: geo, material: mat, points: pts });
    }

    this.applyImmediate(this.targetPreset);
  }

  public setWeather(weatherId: string | null): void {
    this.targetPreset = resolveWeatherPreset(weatherId);
  }

  public getWeatherId(): WeatherPresetId {
    return this.targetPreset.id;
  }

  private applyImmediate(p: WeatherPreset): void {
    this.fog.color.setHex(p.fogColor);
    this.fog.density = p.fogDensity;
    this.hemiLight.color.setHex(p.skyColor);
    this.hemiLight.groundColor.setHex(p.groundColor);
    this.hemiLight.intensity = p.hemiIntensity;
    this.keyLight.color.setHex(p.keyColor);
    this.keyLight.intensity = p.keyIntensity;
    this.rimLight.color.setHex(p.rimColor);
    this.rimLight.intensity = p.rimIntensity;
    this.material.color.setHex(p.particleColor);
    this.material.opacity = p.particleOpacity;
    this.material.size = p.particleSize;
  }

  private stepParticles(
    positions: Float32Array,
    geometry: THREE.BufferGeometry,
    count: number,
    velocity: { x: number; y: number; z: number },
    swirl: number,
    dt: number,
    elapsedSec: number
  ): void {
    const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      let x = positions[idx]! + velocity.x * dt;
      let y = positions[idx + 1]! + velocity.y * dt;
      let z = positions[idx + 2]! + velocity.z * dt;

      if (swirl > 0) {
        x += Math.sin(elapsedSec * 1.8 + i) * swirl * dt;
        z += Math.cos(elapsedSec * 1.5 + i) * swirl * dt;
      }

      if (x < -BOUNDS.x) x += BOUNDS.x * 2;
      if (x > BOUNDS.x) x -= BOUNDS.x * 2;
      if (y < 0.1) y += BOUNDS.y;
      if (y > BOUNDS.y + 0.2) y -= BOUNDS.y;
      if (z < -BOUNDS.z) z += BOUNDS.z * 2;
      if (z > BOUNDS.z) z -= BOUNDS.z * 2;

      positions[idx] = x;
      positions[idx + 1] = y;
      positions[idx + 2] = z;
    }
    posAttr.needsUpdate = true;
  }

  public update(dt: number, elapsedSec: number): void {
    if (this.disposed) return;

    const p = this.targetPreset;
    const lerpAlpha = Math.min(1, dt * 3.5);

    this.tmpColor.setHex(p.fogColor);
    this.fog.color.lerp(this.tmpColor, lerpAlpha);
    this.fog.density += (p.fogDensity - this.fog.density) * lerpAlpha;

    this.tmpColor.setHex(p.skyColor);
    this.hemiLight.color.lerp(this.tmpColor, lerpAlpha);
    this.tmpColor.setHex(p.groundColor);
    this.hemiLight.groundColor.lerp(this.tmpColor, lerpAlpha);
    this.hemiLight.intensity += (p.hemiIntensity - this.hemiLight.intensity) * lerpAlpha;

    this.tmpColor.setHex(p.keyColor);
    this.keyLight.color.lerp(this.tmpColor, lerpAlpha);
    this.keyLight.intensity += (p.keyIntensity - this.keyLight.intensity) * lerpAlpha;

    this.tmpColor.setHex(p.rimColor);
    this.rimLight.color.lerp(this.tmpColor, lerpAlpha);
    this.rimLight.intensity += (p.rimIntensity - this.rimLight.intensity) * lerpAlpha;

    this.tmpColor.setHex(p.particleColor);
    this.material.color.lerp(this.tmpColor, lerpAlpha);
    this.material.opacity += (p.particleOpacity - this.material.opacity) * lerpAlpha;
    this.material.size += (p.particleSize - this.material.size) * lerpAlpha;

    this.stepParticles(
      this.positions,
      this.geometry,
      PARTICLE_COUNT,
      p.velocity,
      p.swirl,
      dt,
      elapsedSec
    );

    for (const layer of this.ambientLayers) {
      this.stepParticles(
        layer.positions,
        layer.geometry,
        layer.spec.count,
        layer.spec.velocity,
        layer.spec.swirl,
        dt,
        elapsedSec
      );
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.scene.remove(this.points);
    this.geometry.dispose();
    this.material.dispose();
    for (const layer of this.ambientLayers) {
      this.scene.remove(layer.points);
      layer.geometry.dispose();
      layer.material.dispose();
    }
    this.ambientLayers.length = 0;
    this.spriteTexture?.dispose();
  }
}
