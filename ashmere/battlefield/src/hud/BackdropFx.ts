/**
 * Animation layer that lives between the painted backdrop and the fighters, so nothing
 * here can ever cover the battle.
 *
 * Two canvases: a small WebGL pass that bends parts of the painting (leaves, flags,
 * water, sky) and a 2D pass for flames, mist, falling weather and the like.
 */

import { WEATHER_PRESETS, resolveWeatherPreset, type WeatherPreset } from "../stage/weather.js";
import { BACKDROP_SCENES, type BackdropEffect, type BackdropScene, type WarpZone } from "./backdropScenes.js";

const MAX_ZONES = 12;
const FRAME_MS = 1000 / 30;
const WARP_MODE: Record<WarpZone["kind"], number> = { leaves: 0, cloth: 1, water: 2, sky: 3 };

/** Where the painting lands on the canvas; mirrors CSS `object-fit: cover` at `center 42%`. */
export function coverRect(
  canvasW: number,
  canvasH: number,
  imageW: number,
  imageH: number
): { x: number; y: number; w: number; h: number } {
  const scale = Math.max(canvasW / imageW, canvasH / imageH);
  const w = imageW * scale;
  const h = imageH * scale;
  return { x: (canvasW - w) * 0.5, y: (canvasH - h) * 0.42, w, h };
}

export function sceneForBackdrop(url: string): BackdropScene | undefined {
  const name = url.split("/").pop()?.replace(/\.\w+$/, "") ?? "";
  return BACKDROP_SCENES[name];
}

const VERTEX = `
attribute vec2 pos;
uniform vec2 size;
uniform vec4 rect;
varying vec2 uv;
void main() {
  uv = (pos * size - rect.xy) / rect.zw;
  gl_Position = vec4(pos.x * 2.0 - 1.0, 1.0 - pos.y * 2.0, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D img;
uniform float t;
uniform vec4 zone[${MAX_ZONES}];
uniform float mode[${MAX_ZONES}];

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y) - 0.5;
}

void main() {
  vec2 shift = vec2(0.0);
  float cover = 0.0;
  for (int i = 0; i < ${MAX_ZONES}; i++) {
    vec4 z = zone[i];
    if (z.z <= 0.0) continue;
    float m = 1.0 - smoothstep(0.55, 1.0, length((uv - z.xy) / z.zw));
    if (m <= 0.0) continue;
    vec2 d;
    if (mode[i] < 0.5) {
      float gust = 0.7 + 0.3 * sin(t * 0.7 + z.x * 9.0);
      d = vec2(noise(uv * 46.0 + vec2(t * 2.1, 0.0)), noise(uv * 46.0 + vec2(7.3, t * 1.7)))
        * 0.0095 * gust + vec2(sin(t * 1.3 + uv.y * 14.0) * 0.0022 * gust, 0.0);
    } else if (mode[i] < 1.5) {
      float wave = sin(uv.x * 70.0 + uv.y * 34.0 - t * 3.2 + z.x * 20.0);
      d = vec2(wave * 0.0026, wave * 0.0034);
    } else if (mode[i] < 2.5) {
      // Mostly vertical, so piers and pillars standing in the water stay straight.
      d = vec2(sin(uv.y * 160.0 - t * 2.2) * 0.0005,
               noise(uv * vec2(40.0, 120.0) + vec2(0.0, t * 1.4)) * 0.0045);
    } else {
      d = vec2(noise(uv * 9.0 + vec2(t * 0.22, 0.0)), noise(uv * 9.0 + vec2(3.1, t * 0.17)))
        * vec2(0.01, 0.006);
    }
    shift += d * m;
    cover = max(cover, m);
  }
  if (cover <= 0.0 || uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
  float a = smoothstep(0.0, 0.25, cover);
  gl_FragColor = vec4(texture2D(img, uv + shift).rgb * a, a);
}`;

interface Particle {
  x: number;
  y: number;
  /** Per-particle random seed, 0..1. */
  r: number;
  /** Progress through its life, 0..1. */
  age: number;
}

interface Emitter {
  effect: BackdropEffect;
  particles: Particle[];
}

interface Box {
  u: number;
  v: number;
  w: number;
  h: number;
}

const rand = Math.random;

export class BackdropFx {
  private readonly warpCanvas: HTMLCanvasElement;
  private readonly fxCanvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private gl: WebGLRenderingContext | null = null;
  private program: WebGLProgram | null = null;
  private readonly sprites = new Map<string, HTMLCanvasElement>();

  private image: HTMLImageElement | null = null;
  private scene: BackdropScene | null = null;
  private emitters: Emitter[] = [];
  private weather: WeatherPreset | null = null;
  private weatherParticles: Particle[] = [];
  private rafId: number | null = null;
  private lastFrame = 0;
  private time = 0;
  private url = "";
  private disposed = false;

  constructor(parent: HTMLElement) {
    this.warpCanvas = document.createElement("canvas");
    this.fxCanvas = document.createElement("canvas");
    this.warpCanvas.className = "ab-arena-fx";
    this.fxCanvas.className = "ab-arena-fx";
    this.warpCanvas.setAttribute?.("aria-hidden", "true");
    this.fxCanvas.setAttribute?.("aria-hidden", "true");
    parent.append(this.warpCanvas, this.fxCanvas);
    this.ctx = this.fxCanvas.getContext?.("2d") ?? null;
  }

  public setBackdrop(url: string): void {
    if (this.disposed || url === this.url || typeof Image === "undefined") return;
    this.url = url;
    const image = new Image();
    image.onload = () => {
      if (this.disposed || this.url !== url) return;
      this.image = image;
      this.scene = sceneForBackdrop(url) ?? null;
      this.emitters = (this.scene?.effects ?? []).map((effect) => ({
        effect,
        particles: seedParticles(effect)
      }));
      this.initWarp();
      this.start();
    };
    image.src = url;
  }

  /** Active battle weather, drawn behind the fighters. */
  public setWeather(weatherId: string | null): void {
    const preset = weatherId ? resolveWeatherPreset(weatherId) : null;
    const next = preset && preset !== WEATHER_PRESETS.clear ? preset : null;
    if (next === this.weather) return;
    this.weather = next;
    this.weatherParticles = next
      ? Array.from({ length: Math.round(60 + next.particleOpacity * 90) }, () => ({
          x: rand(),
          y: rand(),
          r: rand(),
          age: rand()
        }))
      : [];
  }

  public setTransform(transform: string): void {
    this.warpCanvas.style.transform = transform;
    this.fxCanvas.style.transform = transform;
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    // iOS caps live WebGL contexts, so hand this one back now rather than at GC.
    this.gl?.getExtension("WEBGL_lose_context")?.loseContext();
    this.gl = null;
    this.warpCanvas.remove?.();
    this.fxCanvas.remove?.();
  }

  private initWarp(): void {
    const zones = this.scene?.warps ?? [];
    this.warpCanvas.style.display = zones.length ? "" : "none";
    if (!zones.length || !this.image) return;

    this.gl ??= this.warpCanvas.getContext?.("webgl") ?? null;
    const gl = this.gl;
    if (!gl) return;

    if (!this.program) {
      const program = gl.createProgram()!;
      for (const [type, source] of [
        [gl.VERTEX_SHADER, VERTEX],
        [gl.FRAGMENT_SHADER, FRAGMENT]
      ] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        // The still painting underneath stands in if a device cannot run the shader.
        console.warn("[AshmereBattlefield] Backdrop shader failed:", gl.getProgramInfoLog(program));
        this.gl = null;
        return;
      }
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
      const pos = gl.getAttribLocation(program, "pos");
      gl.enableVertexAttribArray(pos);
      gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      this.program = program;
    }

    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.image);
    const rects = new Float32Array(MAX_ZONES * 4);
    const modes = new Float32Array(MAX_ZONES);
    zones.slice(0, MAX_ZONES).forEach((z, i) => {
      rects.set([z.u, z.v, z.ru, z.rv], i * 4);
      modes[i] = WARP_MODE[z.kind];
    });
    gl.uniform4fv(gl.getUniformLocation(this.program, "zone"), rects);
    gl.uniform1fv(gl.getUniformLocation(this.program, "mode"), modes);
  }

  private start(): void {
    if (this.rafId !== null || typeof requestAnimationFrame === "undefined") return;
    const tick = (now: number) => {
      if (this.disposed) return;
      this.rafId = requestAnimationFrame(tick);
      if (now - this.lastFrame < FRAME_MS - 2) return;
      const dt = this.lastFrame ? Math.min(0.1, (now - this.lastFrame) / 1000) : FRAME_MS / 1000;
      this.lastFrame = now;
      this.time += dt;
      this.render(dt);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private render(dt: number): void {
    const image = this.image;
    const cssW = this.fxCanvas.clientWidth;
    const cssH = this.fxCanvas.clientHeight;
    if (!image || !cssW || !cssH) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.round(cssW * ratio);
    const h = Math.round(cssH * ratio);
    for (const canvas of [this.warpCanvas, this.fxCanvas]) {
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }
    const rect = coverRect(w, h, image.naturalWidth || 1280, image.naturalHeight || 720);

    const gl = this.gl;
    if (gl && this.program && this.scene?.warps.length) {
      gl.viewport(0, 0, w, h);
      gl.uniform2f(gl.getUniformLocation(this.program, "size"), w, h);
      gl.uniform4f(gl.getUniformLocation(this.program, "rect"), rect.x, rect.y, rect.w, rect.h);
      gl.uniform1f(gl.getUniformLocation(this.program, "t"), this.time % 600);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    const ctx = this.ctx;
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    // The slice of the painting actually on screen, so falling weather stays dense on phones.
    const view: Box = { u: -rect.x / rect.w, v: -rect.y / rect.h, w: w / rect.w, h: h / rect.h };
    const px = (u: number) => rect.x + u * rect.w;
    const py = (v: number) => rect.y + v * rect.h;
    const unit = rect.h / 720;

    if (this.weather) this.drawWeather(ctx, this.weather, dt, w, h, unit);
    for (const emitter of this.emitters) {
      this.drawEffect(ctx, emitter, dt, view, px, py, unit);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  /** A soft round blob of one colour, cached. `rgb` is "r,g,b". */
  private blob(rgb: string): HTMLCanvasElement {
    let sprite = this.sprites.get(rgb);
    if (!sprite) {
      sprite = document.createElement("canvas");
      sprite.width = sprite.height = 64;
      const ctx = sprite.getContext("2d")!;
      const fill = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      fill.addColorStop(0, `rgba(${rgb},1)`);
      fill.addColorStop(0.45, `rgba(${rgb},0.5)`);
      fill.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = fill;
      ctx.fillRect(0, 0, 64, 64);
      this.sprites.set(rgb, sprite);
    }
    return sprite;
  }

  private dot(
    ctx: CanvasRenderingContext2D,
    rgb: string,
    x: number,
    y: number,
    rx: number,
    ry: number,
    alpha: number
  ): void {
    if (alpha <= 0) return;
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.drawImage(this.blob(rgb), x - rx, y - ry, rx * 2, ry * 2);
  }

  private drawWeather(
    ctx: CanvasRenderingContext2D,
    weather: WeatherPreset,
    dt: number,
    w: number,
    h: number,
    unit: number
  ): void {
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = cssHex(weather.fogColor);
    ctx.fillRect(0, 0, w, h);

    const vx = weather.velocity.x / 14;
    const vy = -weather.velocity.y / 9;
    const rgb = rgbHex(weather.particleColor);
    const streaks = weather.velocity.y < -3;
    const radius = weather.particleSize * 22 * unit;
    ctx.strokeStyle = cssHex(weather.particleColor);
    ctx.lineWidth = Math.max(1, 1.6 * unit);
    for (const p of this.weatherParticles) {
      p.x = wrap(p.x + (vx + Math.sin(this.time * 1.8 + p.r * 40) * weather.swirl * 0.04) * dt * (0.7 + p.r * 0.6));
      p.y = wrap(p.y + (vy || 0.01) * dt * (0.7 + p.r * 0.6));
      const x = p.x * w;
      const y = p.y * h;
      if (streaks) {
        line(ctx, x, y, x - vx * w * 0.035, y - vy * h * 0.035, weather.particleOpacity * 0.6);
      } else {
        this.dot(ctx, rgb, x, y, radius * (0.6 + p.r), radius * (0.6 + p.r), weather.particleOpacity * 0.75);
      }
    }
  }

  private drawEffect(
    ctx: CanvasRenderingContext2D,
    { effect, particles }: Emitter,
    dt: number,
    view: Box,
    px: (u: number) => number,
    py: (v: number) => number,
    unit: number
  ): void {
    const t = this.time;
    ctx.globalCompositeOperation = "source-over";

    switch (effect.kind) {
      case "fire":
      case "lamp": {
        ctx.globalCompositeOperation = "lighter";
        const x = px(effect.u);
        const y = py(effect.v);
        const seed = effect.u * 97 + effect.v * 53;
        const flicker =
          0.72 + 0.16 * Math.sin(t * 11 + seed) + 0.12 * Math.sin(t * 23 + seed * 2.7);
        const size = effect.size ?? 1;
        if (effect.kind === "lamp") {
          const r = 34 * size * unit * (0.92 + flicker * 0.12);
          this.dot(ctx, "255,186,92", x, y, r, r, 0.34 * flicker);
          break;
        }
        const core = effect.green ? "120,255,170" : "255,178,74";
        const hot = effect.green ? "210,255,225" : "255,235,160";
        const glow = 70 * size * unit * (0.9 + flicker * 0.15);
        this.dot(ctx, core, x, y, glow, glow, 0.3 * flicker);
        const scale = unit * size;
        for (const p of particles) {
          p.age += dt * (1.2 + p.r);
          if (p.age >= 1) p.age -= 1;
          const spark = p.r > 0.7;
          const sway = Math.sin(t * 5 + p.r * 30) * (spark ? 14 : 5) * scale * p.age;
          const bx = x + (p.x - 0.5) * 22 * scale + sway;
          const by = y + 6 * scale - p.age * (spark ? 95 : 34) * scale;
          const r = (spark ? 2.6 : 11 * (1 - p.age * 0.6)) * scale;
          const colour = !spark && p.r > 0.35 ? hot : core;
          this.dot(ctx, colour, bx, by, r, r * (spark ? 1 : 1.5), (1 - p.age) * (spark ? 0.9 : 0.55));
        }
        break;
      }
      case "smoke": {
        for (const p of particles) {
          p.age += dt * 0.16;
          if (p.age >= 1) p.age -= 1;
          const x = px(effect.u) + (p.age * 46 + Math.sin(t * 0.9 + p.r * 20) * 7) * unit;
          const y = py(effect.v) - p.age * 96 * unit;
          const r = (9 + p.age * 30) * unit;
          this.dot(ctx, effect.dark ? "62,52,48" : "196,200,208", x, y, r, r, Math.sin(p.age * Math.PI) * (effect.dark ? 0.55 : 0.3));
        }
        break;
      }
      case "mist": {
        for (const p of particles) {
          p.x = wrap(p.x + (0.012 + p.r * 0.018) * dt);
          const u = view.u - 0.15 + p.x * (view.w + 0.3);
          const v = effect.v + (p.y - 0.5) * 0.07 + Math.sin(t * 0.3 + p.r * 25) * 0.008;
          this.dot(ctx, "206,214,224", px(u), py(v), (110 + p.r * 90) * unit, (24 + p.r * 22) * unit, effect.alpha * Math.sin(p.x * Math.PI) * 1.4);
        }
        break;
      }
      case "fall": {
        this.drawFall(ctx, effect.what, particles, dt, view, px, py, unit);
        break;
      }
      case "motes": {
        ctx.globalCompositeOperation = "lighter";
        for (const p of particles) {
          p.x = wrap(p.x + Math.sin(t * 0.4 + p.r * 30) * 0.03 * dt + 0.008 * dt);
          p.y = wrap(p.y - (0.01 + p.r * 0.02) * dt);
          const r = (2 + p.r * 2.5) * unit;
          this.dot(ctx, "255,230,170", px(effect.u + p.x * effect.w), py(effect.v + p.y * effect.h), r, r, 0.55 * Math.sin(p.y * Math.PI) * (0.6 + 0.4 * Math.sin(t * 2 + p.r * 50)));
        }
        break;
      }
      case "embers": {
        ctx.globalCompositeOperation = "lighter";
        for (const p of particles) {
          p.y = wrap(p.y - (0.08 + p.r * 0.16) * dt);
          p.x = wrap(p.x + Math.sin(t * 1.6 + p.r * 30) * 0.02 * dt);
          const r = (2 + p.r * 2.6) * unit;
          this.dot(ctx, "255,142,54", px(effect.u + p.x * effect.w), py(effect.v + p.y * effect.h), r, r, Math.sin(p.y * Math.PI) * 0.9);
        }
        break;
      }
      case "glint": {
        ctx.globalCompositeOperation = "lighter";
        for (const p of particles) {
          p.age += dt * (0.25 + p.r * 0.35);
          if (p.age >= 1) {
            p.age -= 1;
            p.x = rand();
            p.y = rand();
          }
          const flash = Math.max(0, Math.sin(p.age * Math.PI * 3 - Math.PI * 2));
          const x = px(effect.u + p.x * effect.w);
          const y = py(effect.v + p.y * effect.h);
          const len = (5 + p.r * 6) * unit * flash;
          this.dot(ctx, "255,248,220", x, y, len, 1.4 * unit, flash);
          this.dot(ctx, "255,248,220", x, y, 1.4 * unit, len, flash);
        }
        break;
      }
      case "drip": {
        ctx.strokeStyle = "rgb(186,224,232)";
        ctx.lineWidth = Math.max(1, 1.8 * unit);
        for (const p of particles) {
          p.y = wrap(p.y + (0.8 + p.r * 0.6) * dt);
          const x = px(effect.u + p.x * effect.w);
          const y = py(effect.v + p.y * effect.h);
          line(ctx, x, y, x, y - (10 + p.r * 14) * unit, 0.5 * Math.sin(p.y * Math.PI));
        }
        break;
      }
      case "lightning": {
        const p = particles[0]!;
        p.age += dt;
        // A double flicker, then a random wait.
        const wait = 4 + p.r * 9;
        if (p.age > wait + 0.45) {
          p.age = 0;
          p.r = rand();
          break;
        }
        const since = p.age - wait;
        if (since < 0) break;
        const strength = since < 0.1 ? 1 : since < 0.18 ? 0.25 : Math.max(0, 1 - (since - 0.18) * 3.7);
        ctx.globalCompositeOperation = "lighter";
        this.dot(ctx, "190,205,255", px(effect.u), py(effect.v), 300 * unit, 170 * unit, strength * 0.6);
        break;
      }
    }
  }

  private drawFall(
    ctx: CanvasRenderingContext2D,
    what: "snow" | "rain" | "leaves" | "ash" | "pages",
    particles: Particle[],
    dt: number,
    view: Box,
    px: (u: number) => number,
    py: (v: number) => number,
    unit: number
  ): void {
    const t = this.time;
    const speed = { snow: 0.055, rain: 1.1, leaves: 0.07, ash: 0.035, pages: 0.045 }[what];
    const drift = { snow: 0.012, rain: -0.14, leaves: 0.035, ash: 0.01, pages: 0.03 }[what];
    ctx.strokeStyle = "rgb(190,208,226)";
    ctx.lineWidth = Math.max(1, 1.1 * unit);
    for (const p of particles) {
      p.y = wrap(p.y + speed * (0.6 + p.r * 0.8) * dt);
      p.x = wrap(p.x + (drift + Math.sin(t * 1.3 + p.r * 40) * (what === "rain" ? 0 : 0.03)) * dt);
      // Weather stops short of the foreground floor, staying visibly behind the fighting.
      const x = px(view.u + p.x * view.w);
      const y = py(p.y * 0.92);
      const fade = Math.min(1, (1 - p.y) * 5, p.y * 8);
      if (what === "rain") {
        line(ctx, x, y, x + 3.4 * unit, y - (20 + p.r * 16) * unit, 0.34 * fade);
      } else if (what === "snow" || what === "ash") {
        const r = (what === "snow" ? 2.4 + p.r * 3 : 1.8 + p.r * 2.6) * unit;
        this.dot(ctx, what === "snow" ? "244,249,255" : "186,180,172", x, y, r, r, 0.85 * fade);
      } else {
        const long = (what === "leaves" ? 6 + p.r * 4 : 9 + p.r * 6) * unit;
        const flip = Math.abs(Math.sin(t * 2 + p.r * 30));
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.sin(t * 0.9 + p.r * 20) * 1.2 + p.r * 6);
        ctx.globalAlpha = 0.85 * fade;
        ctx.fillStyle = what === "pages" ? "#d9cfb6" : p.r > 0.5 ? "#c8752a" : "#a9501f";
        ctx.beginPath();
        if (what === "pages") ctx.rect(-long / 2, (-long * flip) / 3, long, long * 0.7 * flip + unit);
        else ctx.ellipse(0, 0, long, long * 0.45 * flip + unit, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }
}

function seedParticles(effect: BackdropEffect): Particle[] {
  const count =
    "count" in effect
      ? effect.count
      : effect.kind === "fire"
        ? 16
        : effect.kind === "smoke"
          ? 9
          : effect.kind === "mist"
            ? 9
            : effect.kind === "lightning"
              ? 1
              : 0;
  return Array.from({ length: count }, (_, i) => ({
    x: rand(),
    y: rand(),
    r: rand(),
    age: effect.kind === "lightning" ? 0 : (i + rand()) / count
  }));
}

function wrap(value: number): number {
  return value - Math.floor(value);
}

function line(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, alpha: number): void {
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function cssHex(hex: number): string {
  return `#${hex.toString(16).padStart(6, "0")}`;
}

function rgbHex(hex: number): string {
  return `${(hex >> 16) & 255},${(hex >> 8) & 255},${hex & 255}`;
}
