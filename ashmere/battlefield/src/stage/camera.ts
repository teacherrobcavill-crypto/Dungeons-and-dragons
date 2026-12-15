/**
 * Responsive 2.5D Diorama Camera Framing & Gentle Pan / Locked Static Rig.
 *
 * Baseline desktop anchor: (0, 4.1, 11.8) looking at (0, 1.35, 0).
 * Portrait-first adaptation on narrow viewports (e.g. iPhone Safari portrait)
 * pulls the camera back and widens framing slightly so both standees, plinths,
 * and top/bottom HUD safe zones stay cleanly framed.
 */

import type { CameraMode } from "./types.js";

export const DESKTOP_CAMERA_POS = { x: 0, y: 4.1, z: 11.8 } as const;
export const CAMERA_LOOK_AT = { x: 0, y: 2.35, z: 0 } as const;

export interface CameraFraming {
  x: number;
  y: number;
  z: number;
  lookAtX: number;
  lookAtY: number;
  lookAtZ: number;
  fov: number;
  isPortrait: boolean;
}

/**
 * Pure framing solver (unit-testable in Node without WebGL).
 */
export function computeCameraFraming(width: number, height: number): CameraFraming {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const aspect = safeW / safeH;

  // Landscape / desktop (>= 1.15 aspect): canonical (0, 4.1, 11.8) anchor
  if (aspect >= 1.15) {
    return {
      x: DESKTOP_CAMERA_POS.x,
      y: DESKTOP_CAMERA_POS.y,
      z: DESKTOP_CAMERA_POS.z,
      lookAtX: CAMERA_LOOK_AT.x,
      lookAtY: CAMERA_LOOK_AT.y,
      lookAtZ: CAMERA_LOOK_AT.z,
      fov: 38,
      isPortrait: false
    };
  }

  // Portrait / narrow mobile (< 1.15 aspect): pull back smoothly as aspect narrows
  // so the ~7.2-unit horizontal span (left & right standees) fits inside the viewport.
  const t = Math.max(0, Math.min(1, (1.15 - aspect) / (1.15 - 0.45)));
  const z = DESKTOP_CAMERA_POS.z + t * 5.8; // up to ~17.6 on narrow portrait phones
  const y = DESKTOP_CAMERA_POS.y + t * 1.15; // slightly higher vantage for top/bottom HUD clearance
  const fov = 38 + t * 6; // 38 -> 44 deg

  return {
    x: 0,
    y: Number(y.toFixed(3)),
    z: Number(z.toFixed(3)),
    lookAtX: 0,
    lookAtY: Number((CAMERA_LOOK_AT.y - t * 1.15).toFixed(3)),
    lookAtZ: 0,
    fov: Number(fov.toFixed(2)),
    isPortrait: aspect < 1.0
  };
}

export interface CameraOffset {
  x: number;
  y: number;
  z: number;
}

/**
 * Computes Gentle Pan sinusoidal drift + transient shake/lean offset.
 * Returns zero drift in "static" mode.
 */
export function computeCameraOffset(
  mode: CameraMode,
  elapsedSec: number,
  focusLeanX: number,
  shakeIntensity: number
): CameraOffset {
  if (mode === "static") {
    return { x: 0, y: 0, z: 0 };
  }

  const panX = Math.sin(elapsedSec * 0.42) * 0.34;
  const panY = Math.cos(elapsedSec * 0.31) * 0.11;
  const shakeX = shakeIntensity > 0.001 ? Math.sin(elapsedSec * 58) * shakeIntensity : 0;
  const shakeY = shakeIntensity > 0.001 ? Math.cos(elapsedSec * 49) * shakeIntensity * 0.6 : 0;

  return {
    x: panX + focusLeanX + shakeX,
    y: panY + shakeY,
    z: 0
  };
}
