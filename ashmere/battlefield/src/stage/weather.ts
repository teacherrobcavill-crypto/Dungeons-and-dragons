/**
 * 5 Weather Lighting & Particle Presets (+ Clear default) for the 2.5D Diorama Stage.
 *
 * Presets:
 * - clear          (Ashmere twilight baseline)
 * - darkness       (Sea-Fog)
 * - sandstorm      (Salt-Squall)
 * - scorched_earth (Furnace Ash)
 * - cleansing_rain (Estuary Deluge)
 * - arcane_winds   (Lantern Gale)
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
    particleOpacity: 0.22,
    particleSize: 0.07,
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
    particleOpacity: 0.45,
    particleSize: 0.22,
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
    particleOpacity: 0.68,
    particleSize: 0.1,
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
    particleOpacity: 0.85,
    particleSize: 0.12,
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
    particleOpacity: 0.65,
    particleSize: 0.09,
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
    particleOpacity: 0.78,
    particleSize: 0.13,
    velocity: { x: 1.4, y: 0.95, z: -0.25 },
    swirl: 1.15
  }
};

export function resolveWeatherPreset(weatherId: string | null | undefined): WeatherPreset {
  if (!weatherId) return WEATHER_PRESETS.clear;
  return WEATHER_PRESETS[weatherId as WeatherPresetId] ?? WEATHER_PRESETS.clear;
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

  private readonly positions: Float32Array;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.PointsMaterial;

  private targetPreset: WeatherPreset = WEATHER_PRESETS.clear;
  private readonly tmpColor = new THREE.Color();
  private disposed = false;

  constructor(
    scene: THREE.Scene,
    hemiLight: THREE.HemisphereLight,
    keyLight: THREE.DirectionalLight,
    rimLight: THREE.DirectionalLight
  ) {
    this.scene = scene;
    this.hemiLight = hemiLight;
    this.keyLight = keyLight;
    this.rimLight = rimLight;

    this.fog = new THREE.FogExp2(this.targetPreset.fogColor, this.targetPreset.fogDensity);
    this.scene.fog = this.fog;
    this.scene.background = new THREE.Color(this.targetPreset.fogColor);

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
      size: this.targetPreset.particleSize,
      transparent: true,
      opacity: this.targetPreset.particleOpacity,
      depthWrite: false
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.scene.add(this.points);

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
    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.setHex(p.fogColor);
    }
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

  public update(dt: number, elapsedSec: number): void {
    if (this.disposed) return;

    const p = this.targetPreset;
    const lerpAlpha = Math.min(1, dt * 3.5);

    this.tmpColor.setHex(p.fogColor);
    this.fog.color.lerp(this.tmpColor, lerpAlpha);
    this.fog.density += (p.fogDensity - this.fog.density) * lerpAlpha;
    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.lerp(this.tmpColor, lerpAlpha);
    }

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

    // Animate particles in single Float32Array pass
    const posAttr = this.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 3;
      let x = this.positions[idx]! + p.velocity.x * dt;
      let y = this.positions[idx + 1]! + p.velocity.y * dt;
      let z = this.positions[idx + 2]! + p.velocity.z * dt;

      if (p.swirl > 0) {
        x += Math.sin(elapsedSec * 1.8 + i) * p.swirl * dt;
        z += Math.cos(elapsedSec * 1.5 + i) * p.swirl * dt;
      }

      if (x < -BOUNDS.x) x += BOUNDS.x * 2;
      if (x > BOUNDS.x) x -= BOUNDS.x * 2;
      if (y < 0.1) y += BOUNDS.y;
      if (y > BOUNDS.y + 0.2) y -= BOUNDS.y;
      if (z < -BOUNDS.z) z += BOUNDS.z * 2;
      if (z > BOUNDS.z) z -= BOUNDS.z * 2;

      this.positions[idx] = x;
      this.positions[idx + 1] = y;
      this.positions[idx + 2] = z;
    }
    posAttr.needsUpdate = true;
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.scene.remove(this.points);
    this.geometry.dispose();
    this.material.dispose();
  }
}
