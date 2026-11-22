import * as THREE from 'three';
import { getBiomeConfig, getTerrainTraits } from '../engine/biomeRegistry.js';
import { applySceneTheme, getSurfaceColors } from '../engine/scenePresets.js';

/**
 * Fast deterministic 2D hash & smooth value noise / FBM for pure DataTexture synthesis.
 * Pure RGBA Uint8Array synthesis for Three.js DataTexture (WebGL GPU textures only).
 */
function hash2(ix, iy) {
  let h = (Math.imul(ix | 0, 374761393) + Math.imul(iy | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function valueNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y) {
  let v = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    v += amp * valueNoise(x * freq, y * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return v;
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : v | 0;
}

function mix3(c1, c2, t) {
  const k = t < 0 ? 0 : t > 1 ? 1 : t;
  return [
    c1[0] + (c2[0] - c1[0]) * k,
    c1[1] + (c2[1] - c1[1]) * k,
    c1[2] + (c2[2] - c1[2]) * k,
  ];
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function sampleCellMask(grid, gx, gz, predicate) {
  const cx = Math.max(0, Math.min(11, gx - 0.5));
  const cz = Math.max(0, Math.min(11, gz - 0.5));
  const x0 = Math.floor(cx);
  const z0 = Math.floor(cz);
  const x1 = Math.min(11, x0 + 1);
  const z1 = Math.min(11, z0 + 1);
  const sx = smoothstep(0, 1, cx - x0);
  const sz = smoothstep(0, 1, cz - z0);

  const v00 = predicate(grid?.[z0]?.[x0]) ? 1 : 0;
  const v10 = predicate(grid?.[z0]?.[x1]) ? 1 : 0;
  const v01 = predicate(grid?.[z1]?.[x0]) ? 1 : 0;
  const v11 = predicate(grid?.[z1]?.[x1]) ? 1 : 0;

  return (v00 * (1 - sx) + v10 * sx) * (1 - sz) + (v01 * (1 - sx) + v11 * sx) * sz;
}

/**
 * Builds the 1024x1024 seamless painted battle-mat DataTexture for any biome
 * (`'forest' | 'cavern' | 'crypt' | 'volcano'`):
 * - Biome-authentic base floor (mossy grass, damp slate, cracked gothic flagstones, charred basalt)
 * - Organic road / mine-track / ceremonial aisle / obsidian walkway following actual road cells
 * - Recessed water / bioluminescent pool / dark chasm / bubbling molten lava hazards
 * - Crisp, thin dark-charcoal 12x12 grid lines inked directly onto the texture
 */
export function createBattleMatDataTexture(
  grid,
  size = 1024,
  environment = 'forest',
  theme = null
) {
  const biome = applySceneTheme(getBiomeConfig(environment), theme);
  const surf = getSurfaceColors(theme);
  // Bespoke scene presets opt in to the legacy back-right waterfall pool via `theme.corner`.
  const showCorner = theme ? theme.corner === true : true;
  const isHazardAt = (c) => Boolean(c && getTerrainTraits(c.terrain).blocksMovement);

  // Ritual circle geometry: painted as concentric rings + spokes around the centroid of all 'o' cells
  let ritual = null;
  {
    let sx = 0;
    let sz = 0;
    let n = 0;
    for (let z = 0; z < 12; z++) {
      for (let x = 0; x < 12; x++) {
        if (grid?.[z]?.[x]?.terrain === 'ritual_circle') {
          sx += x + 0.5;
          sz += z + 0.5;
          n += 1;
        }
      }
    }
    if (n > 0) {
      const cx = sx / n;
      const cz = sz / n;
      let maxR = 0.5;
      for (let z = 0; z < 12; z++) {
        for (let x = 0; x < 12; x++) {
          if (grid?.[z]?.[x]?.terrain === 'ritual_circle') {
            maxR = Math.max(maxR, Math.hypot(x + 0.5 - cx, z + 0.5 - cz) + 0.35);
          }
        }
      }
      ritual = { cx, cz, maxR };
    }
  }
  const pal = biome.palette;
  const roadTerrain = biome.terrains.road;
  const data = new Uint8Array(size * size * 4);

  const isRoadCell = (c) => c?.terrain === roadTerrain || c?.terrain === 'cobble';
  const isHazardCell = (c) => Boolean(c && getTerrainTraits(c.terrain).blocksMovement);

  for (let py = 0; py < size; py++) {
    const v = (py + 0.5) / size;
    const gz = (1 - v) * 12;
    const cellZ = Math.min(11, Math.max(0, Math.floor(gz)));

    for (let px = 0; px < size; px++) {
      const u = (px + 0.5) / size;
      const gx = u * 12;
      const cellX = Math.min(11, Math.max(0, Math.floor(gx)));
      const cell = grid?.[cellZ]?.[cellX];

      const nMacro = fbm(gx * 0.85 + 3.1, gz * 0.85 + 7.4);
      const nDetail = fbm(gx * 4.2 + 11.3, gz * 4.2 + 5.7);
      const nMicro = valueNoise(gx * 18.0, gz * 18.0);

      // 1. Base biome ground surface
      let rgb = mix3(pal.baseDark, pal.baseLight, smoothstep(0.28, 0.72, nMacro));
      rgb = mix3(rgb, pal.baseAccent, nDetail * 0.55);

      const patchMask = smoothstep(0.6, 0.84, fbm(gx * 1.35 + 21.0, gz * 1.35 + 9.2));
      rgb = mix3(rgb, pal.patch, patchMask * 0.6);

      // Crypt base floor: carved gothic flagstones with recessed mortar joints
      if (biome.id === 'crypt') {
        const sRow = Math.floor(gz * 2.0);
        const sCol = gx * 1.5 + (sRow % 2) * 0.5 + (nDetail - 0.5) * 0.08;
        const fx = sCol - Math.floor(sCol);
        const fz = gz * 2.0 - Math.floor(gz * 2.0);
        const joint = 1 - smoothstep(0.03, 0.09, Math.min(fx, 1 - fx, fz, 1 - fz));
        const slabShade = hash2(Math.floor(sCol) + 7, sRow + 13) * 0.25;
        rgb = mix3(rgb, pal.baseLight, slabShade);
        rgb = mix3(rgb, pal.mortar, joint * 0.78);
      } else if (biome.id === 'volcano') {
        // Glowing orange magma hairline fissures in charred basalt
        const crackWave = Math.abs(fbm(gx * 2.7 + 4.5, gz * 2.7 + 8.1) - 0.5);
        const fissure = 1 - smoothstep(0.0, 0.028, crackWave);
        if (fissure > 0.02) {
          rgb = mix3(rgb, [235, 92, 22], fissure * 0.68);
        }
      } else if (biome.id === 'cavern') {
        // Subtle bioluminescent cyan mineral flecks in damp slate
        const fleck = smoothstep(0.78, 0.92, valueNoise(gx * 9.5 + 3.0, gz * 9.5 + 9.0));
        if (fleck > 0.02) {
          rgb = mix3(rgb, [45, 168, 198], fleck * 0.35);
        }
      }

      // Difficult terrain tint (briars / scree / bone rubble / ash drifts)
      if (cell && getTerrainTraits(cell.terrain).cover === 'half') {
        rgb = mix3(rgb, pal.difficultTint, 0.46);
      }

      // 2. Smoothly blended road / mine-track / ceremonial aisle / obsidian walkway
      const rawRoad = sampleCellMask(grid, gx + (nMacro - 0.5) * 0.28, gz + (nMacro - 0.5) * 0.28, isRoadCell);
      const roadBlend = smoothstep(0.24, 0.68, rawRoad);

      if (roadBlend > 0.005) {
        const rowIdx = Math.floor(gz * 3.5);
        const stagger = (rowIdx % 2) * 0.45;
        const colCoord = gx * 2.6 + stagger + (nDetail - 0.5) * 0.2;
        const rowCoord = gz * 3.5 + (nDetail - 0.5) * 0.16;
        const fx = colCoord - Math.floor(colCoord);
        const fz = rowCoord - Math.floor(rowCoord);

        const edgeDist = Math.min(fx, 1 - fx, fz, 1 - fz);
        const mortar = 1 - smoothstep(0.04, 0.12, edgeDist);
        const stoneHash = hash2(Math.floor(colCoord) + 19, rowIdx + 47);

        let stoneCol = mix3(pal.roadA, pal.roadB, stoneHash);
        if (stoneHash > 0.7) {
          stoneCol = mix3(stoneCol, pal.roadC, 0.5);
        }

        if (biome.id === 'cavern') {
          // Packed dirt track + timber rail ties every ~0.65 tile
          const tie = 1 - smoothstep(0.05, 0.12, Math.abs(((gx * 1.6) % 1) - 0.5));
          const rail =
            1 -
            smoothstep(0.03, 0.07, Math.min(Math.abs(gz - 5.45), Math.abs(gz - 6.55)));
          let trackCol = mix3(pal.roadA, pal.roadB, nDetail);
          trackCol = mix3(trackCol, [62, 42, 26], tie * 0.5);
          trackCol = mix3(trackCol, [118, 126, 138], rail * 0.42);
          rgb = mix3(rgb, trackCol, roadBlend);
        } else {
          const mortarStrength = biome.id === 'volcano' ? 0.55 : 0.82;
          const pavedCol = mix3(stoneCol, pal.mortar, mortar * mortarStrength);
          rgb = mix3(rgb, pavedCol, roadBlend);
        }
      }

      // 2b. Phase 6C scene surfaces (bridges, dais, marble, webs, ritual circles)
      if (cell) {
        const lx = gx - cellX;
        const lz = 1 - (gz - cellZ);
        const t = cell.terrain;
        if (t === 'plank_bridge') {
          const spansX =
            isHazardAt(grid?.[cellZ]?.[cellX - 1]) || isHazardAt(grid?.[cellZ]?.[cellX + 1]);
          const along = (spansX ? gx : gz) * 7.5;
          const plank = Math.floor(along);
          const f = along - plank;
          const seam = 1 - smoothstep(0.04, 0.1, Math.min(f, 1 - f));
          let col = mix3(surf.plank, [surf.plank[0] * 0.7, surf.plank[1] * 0.7, surf.plank[2] * 0.7], hash2(plank + 3, cellX + cellZ * 7));
          col = mix3(col, [18, 12, 8], seam * 0.7);
          rgb = mix3(rgb, col, 0.96);
        } else if (t === 'stone_bridge') {
          const colI = Math.floor(gx * 3);
          const rowI = Math.floor(gz * 3 + (colI % 2) * 0.5);
          const fx = gx * 3 - colI;
          const fz = gz * 3 + (colI % 2) * 0.5 - rowI;
          const edge = 1 - smoothstep(0.05, 0.12, Math.min(fx, 1 - fx, fz, 1 - fz));
          let col = mix3(surf.stoneBridge, [surf.stoneBridge[0] * 1.35, surf.stoneBridge[1] * 1.35, surf.stoneBridge[2] * 1.35], hash2(colI + 5, rowI + 11) * 0.6);
          col = mix3(col, pal.mortar, edge * 0.6);
          rgb = mix3(rgb, col, 0.97);
        } else if (t === 'dais') {
          const slab = hash2(Math.floor(gx * 2) + 9, Math.floor(gz * 2) + 4) * 0.22;
          let col = mix3(surf.dais, [surf.dais[0] * 1.25, surf.dais[1] * 1.25, surf.dais[2] * 1.25], slab);
          const sameE = (nx, nz) => {
            const n = grid?.[nz]?.[nx];
            return n && n.terrain === 'dais' && n.elevation === cell.elevation;
          };
          const stepEdge = Math.max(
            sameE(cellX - 1, cellZ) ? 0 : 1 - smoothstep(0.0, 0.1, lx),
            sameE(cellX + 1, cellZ) ? 0 : 1 - smoothstep(0.0, 0.1, 1 - lx),
            sameE(cellX, cellZ + 1) ? 0 : 1 - smoothstep(0.0, 0.1, lz),
            sameE(cellX, cellZ - 1) ? 0 : 1 - smoothstep(0.0, 0.1, 1 - lz)
          );
          col = mix3(col, [Math.min(255, col[0] * 1.5), Math.min(255, col[1] * 1.5), Math.min(255, col[2] * 1.5)], stepEdge * 0.55);
          rgb = mix3(rgb, col, 0.96);
        } else if (t === 'marble') {
          const checker = (cellX + cellZ) % 2 === 0;
          const base = checker ? surf.marbleA : surf.marbleB;
          const vein = smoothstep(0.62, 0.72, Math.abs(fbm(gx * 3.1 + 2.0, gz * 3.1 + 6.0) - 0.5) * 2.0);
          let col = mix3(base, [base[0] * 0.78, base[1] * 0.78, base[2] * 0.82], vein * 0.55);
          col = mix3(col, base, 0.35);
          rgb = mix3(rgb, col, 0.97);
        } else if (t === 'web') {
          const wx = lx - 0.5;
          const wz = lz - 0.5;
          const r = Math.hypot(wx, wz);
          const a = Math.atan2(wz, wx);
          const spoke = 1 - smoothstep(0.0, 0.07, Math.abs(Math.sin(a * 4.0)) * Math.min(1, r * 3.2));
          const ring = 1 - smoothstep(0.0, 0.05, Math.abs(((r * 5.0) % 1) - 0.5) - 0.38);
          const strands = Math.max(spoke * 0.65, Math.max(0, ring) * 0.55);
          rgb = mix3(rgb, mix3(rgb, surf.web, 0.35), 0.55);
          rgb = mix3(rgb, surf.web, Math.min(1, strands) * 0.75);
        } else if (t === 'ritual_circle' && ritual) {
          const dr = Math.hypot(gx - ritual.cx, gz - ritual.cz);
          const nr = dr / ritual.maxR;
          const ringLine = (rad, w) => 1 - smoothstep(0.0, w, Math.abs(nr - rad));
          const rings = Math.max(ringLine(0.95, 0.045), ringLine(0.62, 0.035), ringLine(0.3, 0.03));
          const ang = Math.atan2(gz - ritual.cz, gx - ritual.cx);
          const spokes = (1 - smoothstep(0.0, 0.05, Math.abs(Math.sin(ang * 4.0)) * 0.9)) * smoothstep(0.1, 0.35, nr) * (1 - smoothstep(0.9, 1.0, nr));
          const glow = 0.28 + 0.5 * Math.max(rings, spokes * 0.8);
          rgb = mix3(rgb, [surf.ritual[0] * 0.5, surf.ritual[1] * 0.5, surf.ritual[2] * 0.5], 0.4);
          rgb = mix3(rgb, surf.ritual, Math.min(1, glow));
        }
      }

      // 3. Craggy corner rock apron around (x >= 8, z <= 2.6)
      const cliffDist = Math.hypot(Math.max(0, 8.3 - gx), Math.max(0, gz - 2.7));
      const rockFloorBlend = showCorner ? 1 - smoothstep(0.0, 0.85, cliffDist) : 0;
      if (rockFloorBlend > 0.01) {
        const cragCol = mix3(pal.cragA, pal.cragB, nDetail);
        rgb = mix3(rgb, cragCol, rockFloorBlend * 0.85);
      }

      // 4. Hazard pools (plunge pool + any extra water / chasm / lava tiles)
      const poolDx = (gx - 10.05) / 1.15;
      const poolDz = (gz - 1.95) / 1.08;
      const poolRad = Math.hypot(poolDx, poolDz) + (nDetail - 0.5) * 0.18;
      const cornerPoolMask = showCorner ? 1 - smoothstep(0.72, 1.05, poolRad) : 0;
      const cellHazardMask = smoothstep(
        0.28,
        0.72,
        sampleCellMask(grid, gx + (nDetail - 0.5) * 0.22, gz + (nDetail - 0.5) * 0.22, isHazardCell)
      );
      const poolMask = Math.max(cornerPoolMask, cellHazardMask);

      if (poolMask > 0.01) {
        let hazCol = mix3(pal.poolDeep, pal.poolBright, smoothstep(0.2, 0.82, nDetail * 0.65 + poolMask * 0.35));
        const ripple = Math.sin((gx * 5.2 + gz * 5.2) + nMicro * 2.5) * 0.5 + 0.5;
        if (ripple > 0.76) {
          hazCol = mix3(hazCol, pal.poolFoam, biome.id === 'volcano' ? 0.65 : 0.42);
        }
        rgb = mix3(rgb, hazCol, poolMask);
      }

      // 5. Micro surface grain
      const grain = (nMicro - 0.5) * 11;
      rgb[0] += grain;
      rgb[1] += grain;
      rgb[2] += grain;

      // 6. Crisp, thin dark-charcoal 12x12 tactical grid lines inked onto the mat
      const cellFx = gx - Math.floor(gx);
      const cellFz = gz - Math.floor(gz);
      const distToGridLine = Math.min(cellFx, 1 - cellFx, cellFz, 1 - cellFz);
      const lineAlpha = 1 - smoothstep(0.009, 0.021, distToGridLine);
      if (lineAlpha > 0.01) {
        rgb = mix3(rgb, pal.gridLine, lineAlpha * 0.62);
      }

      const idx = (py * size + px) * 4;
      data[idx] = clampByte(rgb[0]);
      data[idx + 1] = clampByte(rgb[1]);
      data[idx + 2] = clampByte(rgb[2]);
      data[idx + 3] = 255;
    }
  }

  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Procedural rich dark varnished walnut wood-grain DataTexture (256x256).
 * Warm amber-walnut palette (#3b2314 / #4a2c18) that stays warm even under moonlight.
 */
export function createWalnutDataTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const ny = y / size;
    for (let x = 0; x < size; x++) {
      const nx = x / size;
      const warp = fbm(nx * 3.2, ny * 6.5) * 0.3;
      const ring = Math.sin((ny * 24.0 + warp * 15.0) * Math.PI);
      const streak = fbm(nx * 2.4, ny * 40.0);
      const t = 0.52 + 0.3 * ring + 0.28 * (streak - 0.5);

      const deepHeartwood = [64, 36, 18];
      const warmVarnishedWalnut = [134, 78, 41];
      const rgb = mix3(deepHeartwood, warmVarnishedWalnut, t);

      const idx = (y * size + x) * 4;
      data[idx] = clampByte(rgb[0]);
      data[idx + 1] = clampByte(rgb[1]);
      data[idx + 2] = clampByte(rgb[2]);
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural scrolling cascade DataTexture (128x256):
 * - Frothy white-aqua waterfall in `forest`
 * - Bioluminescent cyan cave cascade in `cavern`
 * - Spectral teal mist cascade in `crypt`
 * - Glowing molten orange-gold lava cascade in `volcano`
 */
export function createWaterfallDataTexture(
  width = 128,
  height = 256,
  environment = 'forest'
) {
  const biome = getBiomeConfig(environment);
  const data = new Uint8Array(width * height * 4);

  const baseCol =
    biome.id === 'volcano'
      ? [210, 56, 10]
      : biome.id === 'cavern'
        ? [28, 165, 205]
        : biome.id === 'crypt'
          ? [24, 96, 94]
          : [78, 198, 226];
  const crestCol =
    biome.id === 'volcano'
      ? [255, 232, 92]
      : biome.id === 'cavern'
        ? [196, 252, 255]
        : biome.id === 'crypt'
          ? [153, 246, 228]
          : [246, 253, 255];

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const angle = ny * Math.PI * 2;
      const streak = fbm(nx * 9.0, Math.sin(angle) * 2.4 + Math.cos(angle) * 2.4 + 4.1);
      const edgeFoam = 1 - Math.abs(nx - 0.5) * 1.4;
      const foamAmt = smoothstep(0.36, 0.72, streak * 0.8 + edgeFoam * 0.35);

      const rgb = mix3(baseCol, crestCol, foamAmt);
      const idx = (y * width + x) * 4;
      data[idx] = clampByte(rgb[0]);
      data[idx + 1] = clampByte(rgb[1]);
      data[idx + 2] = clampByte(rgb[2]);
      data[idx + 3] = clampByte((biome.id === 'crypt' ? 140 : 215) + foamAmt * 40);
    }
  }

  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural aged parchment quest scroll DataTexture (128x128) with ink lines & crimson wax seal.
 */
export function createParchmentDataTexture(width = 128, height = 128) {
  const data = new Uint8Array(width * height * 4);

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const n = fbm(nx * 6, ny * 6);
      let rgb = mix3([206, 176, 122], [242, 220, 176], n);

      const edge = Math.min(nx, 1 - nx, ny, 1 - ny);
      if (edge < 0.06) {
        rgb = mix3([118, 82, 44], rgb, edge / 0.06);
      }

      const invY = 1 - ny;
      if (
        nx > 0.14 &&
        nx < 0.84 &&
        invY > 0.16 &&
        invY < 0.72 &&
        Math.sin(invY * 56) > 0.5 &&
        nx < 0.66 + hash2(Math.floor(invY * 18), 3) * 0.2
      ) {
        rgb = [48, 28, 16];
      }

      const sealDist = Math.hypot(nx - 0.72, invY - 0.8);
      if (sealDist < 0.105) {
        rgb = sealDist < 0.068 ? [220, 36, 36] : [148, 20, 20];
      }

      const idx = (y * width + x) * 4;
      data[idx] = clampByte(rgb[0]);
      data[idx + 1] = clampByte(rgb[1]);
      data[idx + 2] = clampByte(rgb[2]);
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Bright, high-contrast painted fantasy portrait fallback DataTexture (256x256)
 * for Hero (warm royal-blue & gold knight) and Companion Aelar (teal & silver elven ranger).
 */
export function createPortraitFallbackDataTexture(isHero = true, size = 256) {
  const data = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const ny = 1 - y / size;
    for (let x = 0; x < size; x++) {
      const nx = x / size;
      const rad = Math.hypot(nx - 0.5, ny - 0.42);
      // Warm rim-lit painted backdrop
      let rgb = isHero
        ? mix3([92, 146, 232], [22, 36, 68], Math.min(1, rad * 1.45))
        : mix3([56, 178, 162], [16, 42, 46], Math.min(1, rad * 1.45));

      // Subtle golden halo behind head
      if (rad < 0.34 && rad > 0.24) {
        rgb = mix3(rgb, isHero ? [245, 198, 92] : [142, 242, 218], 0.35);
      }

      // Cloaked shoulders & pauldrons
      const shDist = Math.hypot((nx - 0.5) / 0.38, (ny - 0.9) / 0.3);
      if (shDist < 1.0) {
        rgb = isHero ? [68, 92, 138] : [32, 98, 82];
        if (shDist > 0.84 && ny < 0.82) {
          rgb = isHero ? [234, 184, 72] : [126, 224, 202]; // Gold / silver collar trim
        }
      }

      // Neck & Lit Face
      if (Math.abs(nx - 0.5) < 0.065 && ny > 0.56 && ny < 0.68) {
        rgb = [204, 154, 120];
      }
      const headDist = Math.hypot((nx - 0.5) / 0.165, (ny - 0.45) / 0.205);
      if (headDist < 1.0) {
        const lightShade = nx < 0.53 ? 1.06 : 0.92;
        rgb = [238 * lightShade, 190 * lightShade, 154 * lightShade];
      }

      // Hair / Ranger Hood + Circlet
      if (ny < 0.43 && Math.hypot((nx - 0.5) / 0.19, (ny - 0.41) / 0.19) < 1.0) {
        rgb = isHero ? [74, 46, 26] : [228, 236, 246];
      }
      if (Math.abs(ny - 0.36) < 0.016 && Math.abs(nx - 0.5) < 0.155) {
        rgb = isHero ? [246, 198, 74] : [72, 212, 186];
      }

      // Crisp Eyes
      if (
        Math.abs(ny - 0.45) < 0.016 &&
        (Math.abs(nx - 0.44) < 0.026 || Math.abs(nx - 0.56) < 0.026)
      ) {
        rgb = [22, 30, 46];
      }

      const idx = (y * size + x) * 4;
      data[idx] = clampByte(rgb[0]);
      data[idx + 1] = clampByte(rgb[1]);
      data[idx + 2] = clampByte(rgb[2]);
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Complete 5x7 pixel-font glyph bitmaps for pure WebGL DataTexture combat callouts
 * (`-7 DMG`, `CRIT! -12 DMG`, `MISS!`, `19 VS AC 15 (+2)`).
 */
const GLYPHS_5X7 = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '11110', '10001', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  '!': ['00100', '00100', '00100', '00100', '00100', '00000', '00100'],
  '(': ['00010', '00100', '01000', '01000', '01000', '00100', '00010'],
  ')': ['01000', '00100', '00010', '00010', '00010', '00100', '01000'],
  '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
  ':': ['00000', '00100', '00100', '00000', '00100', '00100', '00000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '00100', '00100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

function measureBitmapWidth(text, scale) {
  const str = String(text || '').toUpperCase();
  if (!str.length) return 0;
  return str.length * 6 * scale - scale;
}

function drawRoundedPillBadge(data, width, height, pillW, pillH, borderRGB) {
  const halfW = pillW * 0.5;
  const halfH = pillH * 0.5;
  const radius = Math.min(26, halfH);
  const cx = width * 0.5;
  const cy = height * 0.5;

  for (let py = 0; py < height; py++) {
    const dy = Math.max(0, Math.abs(py - cy) - (halfH - radius));
    if (dy > radius + 2) continue;
    const row = height - 1 - py;
    for (let px = 0; px < width; px++) {
      const dx = Math.max(0, Math.abs(px - cx) - (halfW - radius));
      if (dx > radius + 2) continue;
      const dist = Math.hypot(dx, dy);
      if (dist > radius) continue;

      const idx = (row * width + px) * 4;
      const isBorder = dist >= radius - 3.2;
      if (isBorder) {
        data[idx] = borderRGB[0];
        data[idx + 1] = borderRGB[1];
        data[idx + 2] = borderRGB[2];
        data[idx + 3] = 245;
      } else {
        data[idx] = 12;
        data[idx + 1] = 13;
        data[idx + 2] = 18;
        data[idx + 3] = 224;
      }
    }
  }
}

function stampBitmapString(data, width, height, text, centerY, scale, fillRGB) {
  const str = String(text || '').toUpperCase();
  if (!str) return;
  const charAdvance = 6 * scale;
  const totalW = str.length * charAdvance - scale;
  const startX = Math.floor((width - totalW) / 2);
  const startY = Math.floor(centerY - (7 * scale) / 2);

  const setPx = (px, py, r, g, b, a) => {
    if (px < 0 || px >= width || py < 0 || py >= height) return;
    // Flip Y for DataTexture (row 0 = bottom)
    const row = height - 1 - py;
    const idx = (row * width + px) * 4;
    data[idx] = r;
    data[idx + 1] = g;
    data[idx + 2] = b;
    data[idx + 3] = a;
  };

  // Pass 1: Crisp dark outline shadow
  for (let ci = 0; ci < str.length; ci++) {
    const glyph = GLYPHS_5X7[str[ci]] || GLYPHS_5X7[' '];
    const gx0 = startX + ci * charAdvance;
    for (let gy = 0; gy < 7; gy++) {
      for (let gx = 0; gx < 5; gx++) {
        if (glyph[gy][gx] !== '1') continue;
        for (let dy = -3; dy <= scale + 2; dy++) {
          for (let dx = -3; dx <= scale + 2; dx++) {
            setPx(gx0 + gx * scale + dx, startY + gy * scale + dy, 6, 7, 10, 250);
          }
        }
      }
    }
  }

  // Pass 2: Bright foreground fill
  for (let ci = 0; ci < str.length; ci++) {
    const glyph = GLYPHS_5X7[str[ci]] || GLYPHS_5X7[' '];
    const gx0 = startX + ci * charAdvance;
    for (let gy = 0; gy < 7; gy++) {
      for (let gx = 0; gx < 5; gx++) {
        if (glyph[gy][gx] !== '1') continue;
        for (let dy = 0; dy < scale; dy++) {
          for (let dx = 0; dx < scale; dx++) {
            setPx(
              gx0 + gx * scale + dx,
              startY + gy * scale + dy,
              fillRGB[0],
              fillRGB[1],
              fillRGB[2],
              255
            );
          }
        }
      }
    }
  }
}

/**
 * Creates a crisp 512x256 transparent RGBA DataTexture pill badge for floating board
 * combat callouts (`-7 DMG`, `CRIT! -12 DMG`, `MISS!`) with zero 2D Canvas usage.
 */
export function createCalloutDataTexture(
  primaryText,
  subText = '',
  primaryRGB = [255, 224, 102],
  subRGB = [203, 213, 225]
) {
  const width = 512;
  const height = 256;
  const data = new Uint8Array(width * height * 4);

  const mainScale = String(primaryText || '').length > 11 ? 5 : 6;
  const subScale = 3;
  const contentW = Math.max(
    measureBitmapWidth(primaryText, mainScale),
    measureBitmapWidth(subText, subScale)
  );
  const pillW = Math.min(width - 16, Math.max(188, contentW + 48));
  const pillH = subText ? 148 : 108;

  drawRoundedPillBadge(data, width, height, pillW, pillH, primaryRGB);

  if (subText) {
    stampBitmapString(data, width, height, primaryText, 104, mainScale, primaryRGB);
    stampBitmapString(data, width, height, subText, 164, subScale, subRGB);
  } else {
    stampBitmapString(data, width, height, primaryText, 128, mainScale, primaryRGB);
  }

  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
