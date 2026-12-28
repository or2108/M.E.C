import * as THREE from 'three';

/**
 * Shared stage math.
 *
 * One camera contract for every scene, plus small deterministic helpers used by
 * the scroll choreography. Keeping this pure (no React, no DOM reads except the
 * explicit `readSeat`) means scenes and the DOM overlay agree on framing.
 */

export const STAGE = {
  cameraZ: 5,
  fov: 38,
  /** Full assembled bottle height in world units (profile spans -1.42 → 1.36). */
  bottleHeight: 2.78,
} as const;

export const DEG2RAD = Math.PI / 180;

/** Visible world height at a given camera z. */
export function visibleHeightAt(z = STAGE.cameraZ, fov = STAGE.fov): number {
  return 2 * z * Math.tan(fov * DEG2RAD * 0.5);
}

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function smoothstep(edge0: number, edge1: number, v: number): number {
  if (edge0 === edge1) return v < edge0 ? 0 : 1;
  const t = clamp01((v - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function mapRange(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  if (inMax === inMin) return outMin;
  return outMin + ((clamp01((v - inMin) / (inMax - inMin)) * (outMax - outMin)));
}

/** Framerate-independent exponential damping. */
export function damp(current: number, target: number, lambda: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * Math.min(dt, 0.1)));
}

export function dampVector(
  current: THREE.Vector3,
  target: THREE.Vector3,
  lambda: number,
  dt: number,
): THREE.Vector3 {
  const k = 1 - Math.exp(-lambda * Math.min(dt, 0.1));
  current.x += (target.x - current.x) * k;
  current.y += (target.y - current.y) * k;
  current.z += (target.z - current.z) * k;
  return current;
}

/** Piecewise keyframe sampler. Keys must be sorted by `at`. */
export type Keyframe<T extends Record<string, number>> = { at: number } & T;

export function sampleKeyframes<T extends Record<string, number>>(
  frames: ReadonlyArray<Keyframe<T>>,
  progress: number,
  out: T,
): T {
  const p = clamp01(progress);
  let a = frames[0];
  let b = frames[frames.length - 1];

  for (let i = 0; i < frames.length - 1; i += 1) {
    if (p >= frames[i].at && p <= frames[i + 1].at) {
      a = frames[i];
      b = frames[i + 1];
      break;
    }
  }

  const span = b.at - a.at;
  const local = span <= 0 ? 0 : smoothstep(0, 1, (p - a.at) / span);

  const target = out as Record<string, number>;
  const from = a as Record<string, number>;
  const to = b as Record<string, number>;
  Object.keys(from).forEach((key) => {
    if (key === 'at') return;
    target[key] = from[key] + (to[key] - from[key]) * local;
  });

  return out;
}

/* -------------------------------------------------------------------------- */
/*  Seat projection — maps a DOM rect into the fixed stage's world space      */
/* -------------------------------------------------------------------------- */

export type SeatRect = {
  cx: number;
  cy: number;
  width: number;
  height: number;
  vw: number;
  vh: number;
};

export type SeatPlacement = {
  x: number;
  y: number;
  scale: number;
};

export function readSeat(el: HTMLElement | null): SeatRect | null {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;
  return {
    cx: rect.left + rect.width / 2,
    cy: rect.top + rect.height / 2,
    width: rect.width,
    height: rect.height,
    vw: window.innerWidth,
    vh: window.innerHeight,
  };
}

/**
 * Place a world-space object of `contentHeight` so it visually covers a seat
 * rect at z = 0, assuming the camera sits at `cameraZ` looking down -z.
 */
export function seatPlacement(
  seat: SeatRect,
  contentHeight = STAGE.bottleHeight,
  cameraZ = STAGE.cameraZ,
): SeatPlacement {
  const visibleHeight = visibleHeightAt(cameraZ);
  const visibleWidth = visibleHeight * (seat.vw / Math.max(seat.vh, 1));

  const nx = (seat.cx / seat.vw) * 2 - 1;
  const ny = (seat.cy / seat.vh) * 2 - 1;

  return {
    x: (nx * visibleWidth) / 2,
    y: (-ny * visibleHeight) / 2,
    scale: ((seat.height / seat.vh) * visibleHeight) / Math.max(contentHeight, 0.001),
  };
}

/** Project a world point into CSS pixel space for DOM callouts. */
export function projectToScreen(
  point: THREE.Vector3,
  camera: THREE.Camera,
  width: number,
  height: number,
  out = { x: 0, y: 0, visible: false },
) {
  const projected = point.clone().project(camera);
  out.x = (projected.x * 0.5 + 0.5) * width;
  out.y = (-projected.y * 0.5 + 0.5) * height;
  out.visible = projected.z > -1 && projected.z < 1;
  return out;
}

/** Deterministic pseudo-random in [0, 1) — keeps procedural scenes stable. */
export function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}
