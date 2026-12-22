/**
 * Combat weather's mood on the 3D stage: fog and lighting. Its particles are drawn behind
 * the fighters by the HUD's backdrop layer, using the colours and motion defined here.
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
  gilded_noon: {
    ...WEATHER_PRESETS.clear,
    fogColor: 0xc9a45a,
    keyColor: 0xffe2a0
  },
  chaff_gale: {
    ...WEATHER_PRESETS.sandstorm,
    fogColor: 0x6b5526
  },
  summer_thunder: {
    ...WEATHER_PRESETS.cleansing_rain,
    fogColor: 0x121726,
    fogDensity: 0.04,
    keyColor: 0xaebbe0,
    rimColor: 0x7d8fd0
  },
  scorch_smoke: {
    ...WEATHER_PRESETS.scorched_earth,
    fogColor: 0x241c18,
    fogDensity: 0.046
  },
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
  still_dawn: WEATHER_PRESETS.clear,
  // Book 4: The Tethered Isles
  sky_clear: {
    ...WEATHER_PRESETS.clear,
    fogColor: 0x1a2733,
    fogDensity: 0.016,
    keyColor: 0xfff4dc,
    rimColor: 0xbfe3f0,
    particleColor: 0xf4fbff,
    particleOpacity: 0.28,
    particleSize: 0.14,
    velocity: { x: -1.2, y: 0.1, z: 0.1 },
    swirl: 0.2
  },
  becalm: {
    ...WEATHER_PRESETS.darkness,
    fogColor: 0x8c8a84,
    fogDensity: 0.05,
    keyColor: 0xe8e4da,
    rimColor: 0xbab6ac,
    particleColor: 0xf2efe8,
    particleOpacity: 0.4,
    particleSize: 0.3,
    velocity: { x: 0, y: -0.04, z: 0 },
    swirl: 0.05
  },
  squall_line: {
    ...WEATHER_PRESETS.cleansing_rain,
    fogColor: 0x141c24,
    fogDensity: 0.038,
    keyColor: 0xb8cad8,
    rimColor: 0x7fa6c2,
    particleColor: 0xcfdde8,
    particleOpacity: 0.78,
    particleSize: 0.15,
    velocity: { x: -5.2, y: -3.4, z: 0.3 },
    swirl: 0.55
  },
  drag_tide: {
    ...WEATHER_PRESETS.darkness,
    fogColor: 0x1c2a30,
    fogDensity: 0.04,
    keyColor: 0xa9c4c8,
    rimColor: 0x3f5f6e,
    particleColor: 0xd6e4e6,
    particleOpacity: 0.55,
    particleSize: 0.22,
    velocity: { x: 0.2, y: -1.8, z: 0.05 },
    swirl: 0.35
  },
  // Book 4 Cloud-Surge: the cloud-sea floods up over the deck — pale, dense, rising mist.
  cloud_surge: {
    ...WEATHER_PRESETS.darkness,
    fogColor: 0xb8c8d4,
    fogDensity: 0.055,
    keyColor: 0xe4eef4,
    rimColor: 0x8fb0c4,
    particleColor: 0xf2f6f8,
    particleOpacity: 0.5,
    particleSize: 0.32,
    velocity: { x: 0.35, y: 0.9, z: 0.1 },
    swirl: 0.6
  },
  // Book 5: Ashmere under the Custodians' collection, then the Keeping itself.
  lamp_clear: {
    ...WEATHER_PRESETS.clear
  },
  chalk_still: {
    ...WEATHER_PRESETS.darkness,
    fogColor: 0x9a9890,
    fogDensity: 0.045,
    keyColor: 0xd8d4c8,
    rimColor: 0x8a8f96,
    particleColor: 0xc9c6bc,
    particleOpacity: 0.45,
    particleSize: 0.12,
    velocity: { x: 0.05, y: -0.25, z: 0.02 },
    swirl: 0.08
  },
  lead_squall: {
    ...WEATHER_PRESETS.cleansing_rain,
    fogColor: 0x2a2c30,
    fogDensity: 0.04,
    keyColor: 0xb4b8be,
    rimColor: 0x6c727a,
    particleColor: 0x9ea3aa,
    particleOpacity: 0.75,
    particleSize: 0.14,
    velocity: { x: -3.6, y: -4.2, z: 0.2 },
    swirl: 0.4
  },
  vault_hush: {
    ...WEATHER_PRESETS.darkness,
    fogColor: 0x1e1c22,
    fogDensity: 0.05,
    keyColor: 0xe8c890,
    rimColor: 0x5b5148,
    particleColor: 0xf0dcb0,
    particleOpacity: 0.3,
    particleSize: 0.08,
    velocity: { x: 0, y: 0.15, z: 0 },
    swirl: 0.05
  },
  audit_glare: {
    ...WEATHER_PRESETS.clear,
    fogColor: 0xe8e6e0,
    fogDensity: 0.02,
    keyColor: 0xffffff,
    rimColor: 0xd8d6cf,
    particleColor: 0xffffff,
    particleOpacity: 0.2,
    particleSize: 0.06,
    velocity: { x: 0, y: 0.3, z: 0 },
    swirl: 0.1
  }
};

export function resolveWeatherPreset(weatherId: string | null | undefined): WeatherPreset {
  if (!weatherId) return WEATHER_PRESETS.clear;
  return (
    WEATHER_PRESETS[weatherId as WeatherPresetId] ??
    EXTRA_WEATHER_VISUALS[weatherId] ??
    WEATHER_PRESETS.clear
  );
}

export class WeatherController {
  private readonly scene: THREE.Scene;
  private readonly fog: THREE.FogExp2;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly keyLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.DirectionalLight;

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
    this.scene.background = null;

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
  }

  public update(dt: number): void {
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
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.scene.fog = null;
  }
}
