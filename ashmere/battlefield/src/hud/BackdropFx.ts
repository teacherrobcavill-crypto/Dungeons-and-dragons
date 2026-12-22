/**
 * Animation layer for a painting. In battle it lives between the backdrop and the
 * fighters, so nothing here can cover the fight; story illustrations use it too.
 *
 * Three canvases: the painting with its distance softened, a WebGL pass that bends parts
 * of it (leaves, flags, water, sky), and a 2D pass for flames, mist, weather and the like.
 */

import { ART_SCENES } from "./artScenes.js";
import { resolveWeatherPreset } from "../stage/weather.js";
import { BACKDROP_SCENES, type BackdropEffect, type BackdropScene, type WarpZone } from "./backdropScenes.js";
import { BREEZE, Swarm, WEATHER_LOOKS, gustAt, type View, type WeatherLook, type Wind } from "./debris.js";
import { blobSprite, emberSprite, flameSprite, puffSprite, snowSprite, streakSprite } from "./fxSprites.js";
import { softenDistance } from "./softFocus.js";

const MAX_ZONES = 12;
const FRAME_MS = 1000 / 30;
const ART_BEND = 0.65;
const WARP_MODE: Record<WarpZone["kind"], number> = { leaves: 0, cloth: 1, water: 2, sky: 3 };

/** Where the painting lands on the canvas; mirrors CSS `object-fit: cover` at `center <anchorY>`. */
export function coverRect(
  canvasW: number,
  canvasH: number,
  imageW: number,
  imageH: number,
  anchorY = 0.42
): { x: number; y: number; w: number; h: number } {
  const scale = Math.max(canvasW / imageW, canvasH / imageH);
  const w = imageW * scale;
  const h = imageH * scale;
  return { x: (canvasW - w) * 0.5, y: (canvasH - h) * anchorY, w, h };
}

export function sceneForBackdrop(url: string): BackdropScene | undefined {
  const name = url.split("/").pop()?.replace(/\.\w+$/, "") ?? "";
  return BACKDROP_SCENES[name];
}

/** Story illustrations are keyed by their path under assets/art. */
export function sceneForArt(url: string): BackdropScene | undefined {
  const key = /assets\/art\/(.+)\.\w+(?:\?.*)?$/.exec(url)?.[1];
  return key ? ART_SCENES[key] : undefined;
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
uniform float force;
uniform float amount;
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
        * 0.0095 * gust * force + vec2(sin(t * 1.3 + uv.y * 14.0) * 0.0022 * gust * force, 0.0);
    } else if (mode[i] < 1.5) {
      float wave = sin(uv.x * 70.0 + uv.y * 34.0 - t * 3.2 + z.x * 20.0);
      d = vec2(wave * 0.0026, wave * 0.0034) * force;
    } else if (mode[i] < 2.5) {
      // Mostly vertical, so piers and pillars standing in the water stay straight.
      d = vec2(sin(uv.y * 160.0 - t * 2.2) * 0.0005,
               noise(uv * vec2(40.0, 120.0) + vec2(0.0, t * 1.4)) * 0.0045);
    } else {
      d = vec2(noise(uv * 9.0 + vec2(t * 0.22, 0.0)), noise(uv * 9.0 + vec2(3.1, t * 0.17)))
        * vec2(0.01, 0.006);
    }
    shift += d * m * amount;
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
  /** Falling things move with the wind instead of on a fixed path. */
  swarm?: Swarm;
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

  private image: HTMLImageElement | null = null;
  /** What the warp pass bends: the painting as it appears on screen. */
  private texture: TexImageSource | null = null;
  private paused = false;
  /** Vertical `object-position` of the painting underneath. */
  private readonly anchorY: number;
  /** A story illustration, shown sharp; battle backdrops have their distance softened. */
  private readonly art: boolean;
  /** The image as shown: distance softened. */
  private painting: HTMLCanvasElement | null = null;
  private transform = "";
  private retireTimer: ReturnType<typeof setTimeout> | null = null;
  private air = NEUTRAL_AIR;
  private scene: BackdropScene | null = null;
  private emitters: Emitter[] = [];
  private weatherId = "";
  private weather: WeatherLook | null = null;
  private weatherSwarm: Swarm | null = null;
  private weatherBolts: Emitter[] = [];
  private windBase = BREEZE;
  private wind: Wind = { speed: BREEZE, gust: 0 };
  /** Runs faster in strong wind, so the painting's leaves and cloth thrash rather than sway. */
  private swayTime = 0;
  private rafId: number | null = null;
  private lastFrame = 0;
  private time = 0;
  private url = "";
  private disposed = false;

  constructor(parent: HTMLElement, options: { art?: boolean } = {}) {
    this.art = options.art ?? false;
    this.anchorY = this.art ? 0.5 : 0.42;
    this.warpCanvas = document.createElement("canvas");
    this.fxCanvas = document.createElement("canvas");
    this.warpCanvas.className = this.art ? "ash-art-fx" : "ab-arena-fx";
    this.fxCanvas.className = this.warpCanvas.className;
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
      this.air = airColour(image);
      if (this.art) {
        this.texture = image;
        this.scene = sceneForArt(url) ?? null;
      } else {
        const painting = softenDistance(image, this.air);
        this.texture = painting;
        this.showPainting(painting);
        this.scene = sceneForBackdrop(url) ?? null;
      }
      this.emitters = (this.scene?.effects ?? []).map(toEmitter);
      this.initWarp();
      this.start();
    };
    image.src = url;
  }

  /** Active battle weather, drawn behind the fighters. */
  public setWeather(weatherId: string | null): void {
    const id = weatherId ?? "";
    if (id === this.weatherId) return;
    this.weatherId = id;
    this.weather = WEATHER_LOOKS[id] ?? null;
    this.weatherSwarm = this.weather ? new Swarm(this.weather.what, this.weather.count) : null;
    this.weatherBolts = this.weather?.lightning
      ? ([[0.36, 0.1], [0.66, 0.14]] as const).map(([u, v]) => toEmitter({ kind: "lightning", u, v }))
      : [];
  }

  public setTransform(transform: string): void {
    this.transform = transform;
    if (this.painting) this.painting.style.transform = transform;
    this.warpCanvas.style.transform = transform;
    this.fxCanvas.style.transform = transform;
  }

  /** Lay the canvases over a picture at this spot in their parent. */
  public place(left: number, top: number, width: number, height: number): void {
    for (const canvas of [this.warpCanvas, this.fxCanvas]) {
      Object.assign(canvas.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
    }
  }

  /** Stop drawing while the painting is scrolled out of sight. */
  public setPaused(paused: boolean): void {
    this.paused = paused;
    if (paused) {
      if (this.rafId !== null) cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.lastFrame = 0;
    } else if (this.image) {
      this.start();
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    // iOS caps live WebGL contexts, so hand this one back now rather than at GC.
    this.gl?.getExtension("WEBGL_lose_context")?.loseContext();
    this.gl = null;
    if (this.retireTimer !== null) clearTimeout(this.retireTimer);
    this.painting?.remove?.();
    this.warpCanvas.remove?.();
    this.fxCanvas.remove?.();
  }

  /** Fade the new painting in over the last one, as the plain backdrop does. */
  private showPainting(painting: HTMLCanvasElement): void {
    const previous = this.painting;
    this.painting = painting;
    painting.className = "ab-arena-bg-soft";
    painting.setAttribute("aria-hidden", "true");
    painting.style.transform = this.transform;
    this.warpCanvas.parentElement?.insertBefore(painting, this.warpCanvas);
    // The first one appears at once; later ones (a phase or weather change) cross-fade.
    if (previous) requestAnimationFrame(() => painting.classList.add("is-ready"));
    else painting.classList.add("is-ready");
    if (this.retireTimer !== null) clearTimeout(this.retireTimer);
    this.retireTimer = setTimeout(() => {
      this.warpCanvas.parentElement
        ?.querySelectorAll(".ab-arena-bg-soft")
        .forEach((old) => old !== this.painting && old.remove());
    }, 600);
  }

  private initWarp(): void {
    const zones = this.scene?.warps ?? [];
    this.warpCanvas.style.display = zones.length ? "" : "none";
    if (!zones.length || !this.texture) return;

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

    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.texture);
    } catch {
      // A page opened straight from disk cannot read its pixels: no warping there.
      this.warpCanvas.style.display = "none";
      return;
    }
    const rects = new Float32Array(MAX_ZONES * 4);
    const modes = new Float32Array(MAX_ZONES);
    zones.slice(0, MAX_ZONES).forEach((z, i) => {
      rects.set([z.u, z.v, z.ru, z.rv], i * 4);
      modes[i] = WARP_MODE[z.kind];
    });
    gl.uniform4fv(gl.getUniformLocation(this.program, "zone"), rects);
    gl.uniform1fv(gl.getUniformLocation(this.program, "mode"), modes);
    // Story pictures are sharp and read up close, so they bend less than a softened backdrop.
    gl.uniform1f(gl.getUniformLocation(this.program, "amount"), this.art ? ART_BEND : 1);
  }

  private start(): void {
    if (this.rafId !== null || this.paused || typeof requestAnimationFrame === "undefined") return;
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

    // Debris gets full phone sharpness; the bent painting has no detail to gain past 1.5.
    const dpr = window.devicePixelRatio || 1;
    const resize = (canvas: HTMLCanvasElement, ratio: number) => {
      const w = Math.round(cssW * ratio);
      const h = Math.round(cssH * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize(this.warpCanvas, Math.min(dpr, 1.5));
    resize(this.fxCanvas, Math.min(dpr, 2));
    const iw = image.naturalWidth || 1280;
    const ih = image.naturalHeight || 720;

    // Ease into a new wind rather than snapping when the weather turns.
    this.windBase += ((this.weather?.wind ?? BREEZE) - this.windBase) * Math.min(1, dt * 1.2);
    const gust = gustAt(this.time);
    this.wind = { speed: this.windBase * (0.65 + gust * 1.2), gust };
    const force = 0.75 + Math.min(1.4, Math.abs(this.wind.speed) / 260);
    this.swayTime += dt * (0.5 + force * 0.5);

    const gl = this.gl;
    if (gl && this.program && this.scene?.warps.length) {
      const w = this.warpCanvas.width;
      const h = this.warpCanvas.height;
      const rect = coverRect(w, h, iw, ih, this.anchorY);
      gl.viewport(0, 0, w, h);
      gl.uniform2f(gl.getUniformLocation(this.program, "size"), w, h);
      gl.uniform4f(gl.getUniformLocation(this.program, "rect"), rect.x, rect.y, rect.w, rect.h);
      gl.uniform1f(gl.getUniformLocation(this.program, "t"), this.swayTime % 600);
      gl.uniform1f(gl.getUniformLocation(this.program, "force"), force);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    const ctx = this.ctx;
    if (!ctx) return;
    const w = this.fxCanvas.width;
    const h = this.fxCanvas.height;
    const rect = coverRect(w, h, iw, ih, this.anchorY);
    ctx.clearRect(0, 0, w, h);

    // The slice of the painting actually on screen, so falling weather stays dense on phones.
    const view: Box = { u: -rect.x / rect.w, v: -rect.y / rect.h, w: w / rect.w, h: h / rect.h };
    const px = (u: number) => rect.x + u * rect.w;
    const py = (v: number) => rect.y + v * rect.h;
    const unit = rect.h / 720;

    if (this.weather) this.drawHaze(ctx, this.weatherId, w, h);
    for (const emitter of this.emitters) {
      this.drawEffect(ctx, emitter, dt, view, px, py, unit);
    }
    if (this.weatherSwarm) this.drawSwarm(ctx, this.weatherSwarm, dt, view, px, py, unit);
    for (const bolt of this.weatherBolts) {
      this.drawEffect(ctx, bolt, dt, view, px, py, unit);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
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
    this.stamp(ctx, blobSprite(rgb), x, y, rx * 2, ry * 2, alpha);
  }

  private stamp(
    ctx: CanvasRenderingContext2D,
    image: HTMLCanvasElement,
    x: number,
    y: number,
    w: number,
    h: number,
    alpha: number,
    angle = 0
  ): void {
    if (alpha <= 0) return;
    ctx.globalAlpha = Math.min(1, alpha);
    if (!angle) {
      ctx.drawImage(image, x - w / 2, y - h / 2, w, h);
      return;
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.drawImage(image, -w / 2, -h / 2, w, h);
    ctx.restore();
  }

  /** A wash of the weather's colour over the painting. */
  private drawHaze(ctx: CanvasRenderingContext2D, weatherId: string, w: number, h: number): void {
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = cssHex(resolveWeatherPreset(weatherId).fogColor);
    ctx.fillRect(0, 0, w, h);
  }

  private drawSwarm(
    ctx: CanvasRenderingContext2D,
    swarm: Swarm,
    dt: number,
    view: Box,
    px: (u: number) => number,
    py: (v: number) => number,
    unit: number
  ): void {
    const span: View = { left: view.u * 1280, width: view.w * 1280 };
    ctx.globalCompositeOperation = "source-over";
    swarm.update(this.time, dt, this.wind, span);
    swarm.draw(ctx, this.time, span, (x) => px(x / 1280), (y) => py(y / 720), unit, this.air);
  }

  private drawEffect(
    ctx: CanvasRenderingContext2D,
    { effect, particles, swarm }: Emitter,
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
        const scale = unit * size;
        const lean = Math.max(-0.5, Math.min(0.5, this.wind.speed / 600));
        this.dot(ctx, core, x, y, 70 * scale * (0.9 + flicker * 0.15), 70 * scale * (0.9 + flicker * 0.15), 0.3 * flicker);
        const flame = flameSprite(Boolean(effect.green));
        for (const p of particles) {
          p.age += dt * (1.1 + p.r);
          if (p.age >= 1) p.age -= 1;
          const rise = p.age;
          if (p.r > 0.68) {
            const sway = Math.sin(t * 5 + p.r * 30) * 14 * scale * rise + lean * 70 * scale * rise;
            const r = (7 - rise * 3) * scale;
            const spark = effect.green ? blobSprite(core) : emberSprite();
            this.stamp(ctx, spark, x + (p.x - 0.5) * 24 * scale + sway, y - rise * 100 * scale, r, r * 1.5, 1 - rise, lean);
            continue;
          }
          const tall = (34 - rise * 16) * (0.8 + p.r * 0.5) * scale;
          const tip = x + (p.x - 0.5) * 20 * scale * (1 - rise * 0.5) + lean * 30 * scale * rise;
          const tilt = lean * 0.8 + Math.sin(t * 7 + p.r * 40) * 0.18;
          this.stamp(ctx, flame, tip, y + 8 * scale - rise * 26 * scale - tall * 0.28, tall * 0.7, tall, Math.sin(rise * Math.PI) * 0.62, tilt);
        }
        break;
      }
      case "smoke": {
        const dark = effect.dark ? "62,52,48" : "196,200,208";
        const push = this.wind.speed * 0.35;
        const size = (effect.size ?? 1) * unit;
        for (const p of particles) {
          p.age += dt * 0.14;
          if (p.age >= 1) p.age -= 1;
          const x = px(effect.u) + (p.age * push + Math.sin(t * 0.9 + p.r * 20) * 7) * size;
          const y = py(effect.v) - p.age * 110 * size;
          const r = (20 + p.age * 74) * size;
          const alpha = Math.sin(p.age * Math.PI) * (effect.dark ? 0.9 : 0.6);
          this.stamp(ctx, puffSprite(dark, Math.floor(p.r * 3)), x, y, r, r, alpha, p.r * 6 + t * (p.r - 0.5) * 0.5);
        }
        break;
      }
      case "mist": {
        for (const p of particles) {
          p.x = wrap(p.x + (0.012 + p.r * 0.018) * dt);
          const u = view.u - 0.15 + p.x * (view.w + 0.3);
          const v = effect.v + (p.y - 0.5) * 0.07 + Math.sin(t * 0.3 + p.r * 25) * 0.008;
          const puff = puffSprite("206,214,224", Math.floor(p.r * 3));
          this.stamp(ctx, puff, px(u), py(v), (300 + p.r * 240) * unit, (66 + p.r * 56) * unit, effect.alpha * Math.sin(p.x * Math.PI) * 2.2);
        }
        break;
      }
      case "fall": {
        if (swarm) this.drawSwarm(ctx, swarm, dt, view, px, py, unit);
        break;
      }
      case "motes": {
        ctx.globalCompositeOperation = "lighter";
        for (const p of particles) {
          p.x = wrap(p.x + Math.sin(t * 0.4 + p.r * 30) * 0.03 * dt + 0.008 * dt);
          p.y = wrap(p.y - (0.01 + p.r * 0.02) * dt);
          const r = (1.4 + p.r * 1.6) * unit;
          this.dot(ctx, "255,230,170", px(effect.u + p.x * effect.w), py(effect.v + p.y * effect.h), r, r, 0.4 * Math.sin(p.y * Math.PI) * (0.6 + 0.4 * Math.sin(t * 2 + p.r * 50)));
        }
        break;
      }
      case "embers": {
        ctx.globalCompositeOperation = "lighter";
        for (const p of particles) {
          p.y = wrap(p.y - (0.08 + p.r * 0.16) * dt);
          p.x = wrap(p.x + Math.sin(t * 1.6 + p.r * 30) * 0.02 * dt);
          const r = (4 + p.r * 5) * unit;
          const x = px(effect.u + p.x * effect.w);
          const y = py(effect.v + p.y * effect.h);
          this.stamp(ctx, emberSprite(), x, y, r, r * 1.5, Math.sin(p.y * Math.PI) * 0.75, this.wind.speed / 500);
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
        const streak = streakSprite("186,224,232");
        for (const p of particles) {
          p.y = wrap(p.y + (0.8 + p.r * 0.6) * dt);
          const x = px(effect.u + p.x * effect.w);
          const y = py(effect.v + p.y * effect.h);
          const long = (14 + p.r * 18) * unit;
          this.stamp(ctx, streak, x, y - long / 2, 3.4 * unit, long, 0.7 * Math.sin(p.y * Math.PI));
          if (p.r > 0.6) this.stamp(ctx, snowSprite(0), x, y, 4.5 * unit, 4.5 * unit, 0.45 * Math.sin(p.y * Math.PI));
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
}

const NEUTRAL_AIR = "120,120,128";

/** Average colour of the middle distance, where the drifting things are. */
function airColour(image: HTMLImageElement): string {
  try {
    const probe = document.createElement("canvas");
    probe.width = probe.height = 1;
    const ctx = probe.getContext("2d")!;
    const h = image.naturalHeight;
    ctx.drawImage(image, 0, h * 0.18, image.naturalWidth, h * 0.36, 0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    // Rounded, so near-identical paintings share their tinted textures.
    return [r!, g!, b!].map((c) => Math.round(c / 16) * 16).join(",");
  } catch {
    return NEUTRAL_AIR; // a page opened straight from disk cannot read its pixels
  }
}

function toEmitter(effect: BackdropEffect): Emitter {
  if (effect.kind === "fall") {
    return { effect, particles: [], swarm: new Swarm(effect.what, effect.count) };
  }
  return { effect, particles: seedParticles(effect) };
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

function cssHex(hex: number): string {
  return `#${hex.toString(16).padStart(6, "0")}`;
}
