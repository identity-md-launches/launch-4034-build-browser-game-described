// Where things are: the room, the easel, the shape of the ground outside, and
// the one projection that ties the canvas to the valley. A spot on the canvas
// is a direction from the painter's eye out through the big window, so what is
// dabbed on the canvas stands exactly there in the view.
import * as THREE from 'three';
import { clamp, fbm, noise, smooth } from './util';

export const ROOM = { x: 5, z: 4, wall: 3.1, ridge: 4.9 };
export const WINDOW = { left: -3, right: 2.6, bottom: 0.7, top: 2.95 };
export const DOOR = { left: 3.3, right: 4.45, top: 2.2 };
export const PORCH_EDGE = -6.4;
export const EYE = 1.62;

/** The painter's place in front of the easel. */
export const SPOT = { x: 0.4, z: -0.95 };
export const CANVAS_W = 1.2;
export const CANVAS_H = 0.8;
export const CANVAS_TILT = 0.436;
export const CANVAS_AT = new THREE.Vector3(SPOT.x, 0.88, -2.14);
/** Where the finished painting hangs, on the wall across from the window. */
export const WALL_AT = new THREE.Vector3(0.6, 1.85, 3.8);

export const LAKE = { x: -5, z: -56, rx: 25, rz: 12.5, level: -6.1 };

/** 1 in the middle of the lake, 0 at its shore, below 0 on land. */
export function lakeDepth(x: number, z: number): number {
  const a = Math.atan2(z - LAKE.z, x - LAKE.x);
  const wobble = 1 + Math.sin(a * 3 + 1) * 0.07 + Math.sin(a * 5) * 0.05;
  return 1 - Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz) / wobble;
}

/** The height of the ground anywhere outside. */
export function groundAt(x: number, z: number): number {
  const d = -z;
  const near = smooth(9, 44, d);
  let y = -0.5 - near * 5.4;
  const rise = Math.max(0, d - 76);
  y += rise * 0.125 * smooth(76, 130, d) + (fbm(x * 0.016 + 4, z * 0.016, 3) - 0.42) * 26 * smooth(84, 190, d);
  const side = Math.max(0, Math.abs(x) - 26 - near * 10);
  y += side * 0.17 * smooth(0, 30, side);
  y += (noise(x * 0.09, z * 0.09) - 0.5) * 1.1 * smooth(8, 22, Math.hypot(x, z + 2));
  if (d < -6) y += (-6 - d) * 0.09;
  y -= smooth(225, 300, d) * 30;
  const lake = lakeDepth(x, z);
  if (lake > -0.35) {
    const shore = smooth(-0.35, 0.02, lake);
    y = y * (1 - shore) + (LAKE.level + 0.15) * shore - smooth(0, 0.3, lake) * 1.4;
  }
  return y;
}

/** The height the player stands at: floor, porch, steps or grass. */
export function footAt(x: number, z: number): number {
  if (z > PORCH_EDGE && Math.abs(x) < 5.3) return 0;
  const ground = groundAt(x, z);
  if (z > PORCH_EDGE - 1.5 && Math.abs(x) < 5.3) return Math.max(ground, ground * clamp((PORCH_EDGE - z) / 1.5, 0, 1));
  return ground;
}

// ---- the canvas and the view -------------------------------------------------
const eye = new THREE.Vector3(SPOT.x, EYE, SPOT.z);
const TAN_V = Math.tan(THREE.MathUtils.degToRad(19));
const TAN_H = TAN_V * (CANVAS_W / CANVAS_H);
const PITCH = THREE.MathUtils.degToRad(3.5);
const forward = new THREE.Vector3(0, Math.sin(PITCH), -Math.cos(PITCH));
const up = new THREE.Vector3(0, Math.cos(PITCH), Math.sin(PITCH));

/** The direction from the painter's eye through a spot on the canvas. u runs right, v runs down. */
export function canvasRay(u: number, v: number, out: THREE.Vector3): THREE.Vector3 {
  return out.copy(forward).addScaledVector(up, (1 - 2 * v) * TAN_V).setX((2 * u - 1) * TAN_H).normalize();
}

const rel = new THREE.Vector3();
/** Where a point of the valley falls on the canvas, and how many canvas heights one metre takes there. */
export function toCanvas(p: THREE.Vector3): { u: number; v: number; scale: number } {
  rel.copy(p).sub(eye);
  const depth = Math.max(1, rel.dot(forward));
  return { u: 0.5 + rel.x / depth / TAN_H / 2, v: 0.5 - rel.dot(up) / depth / TAN_V / 2, scale: 1 / (2 * depth * TAN_V) };
}

const ray = new THREE.Vector3();
/** The ground seen through a spot on the canvas. Above the hills it is the skyline under that spot. */
export function groundThrough(u: number, v: number, out: THREE.Vector3): { sky: boolean; distance: number } {
  canvasRay(u, v, ray);
  const flat = Math.hypot(ray.x, ray.z);
  const dx = ray.x / flat;
  const dz = ray.z / flat;
  const slope = ray.y / flat;
  let last = 9;
  for (let d = 9; d < 240; d += 0.5 + d * 0.022) {
    if (eye.y + slope * d <= groundAt(eye.x + dx * d, eye.z + dz * d)) {
      let lo = last;
      let hi = d;
      for (let i = 0; i < 7; i += 1) {
        const m = (lo + hi) / 2;
        if (eye.y + slope * m <= groundAt(eye.x + dx * m, eye.z + dz * m)) hi = m; else lo = m;
      }
      out.set(eye.x + dx * hi, 0, eye.z + dz * hi);
      out.y = groundAt(out.x, out.z);
      return { sky: false, distance: hi };
    }
    last = d;
  }
  let best = -9;
  let at = 150;
  for (let d = 90; d < 225; d += 5) {
    const s = (groundAt(eye.x + dx * d, eye.z + dz * d) - eye.y) / d;
    if (s > best) { best = s; at = d; }
  }
  out.set(eye.x + dx * at, 0, eye.z + dz * at);
  out.y = groundAt(out.x, out.z);
  return { sky: true, distance: at };
}

/** A point in the air through a spot on the canvas, at a given distance along the ground. */
export function airThrough(u: number, v: number, distance: number, out: THREE.Vector3): THREE.Vector3 {
  canvasRay(u, v, ray);
  return out.copy(eye).addScaledVector(ray, distance / Math.hypot(ray.x, ray.z));
}

// ---- where the player may stand ----------------------------------------------
export interface Circle { x: number; z: number; r: number }

/** Keeps the player inside the room, on the porch or in the valley. */
export function keepIn(p: THREE.Vector3, circles: Circle[]): void {
  for (const c of circles) {
    const dx = p.x - c.x;
    const dz = p.z - c.z;
    const d = Math.hypot(dx, dz);
    const r = c.r + 0.25;
    if (d < r && d > 0.0001) { p.x = c.x + (dx / d) * r; p.z = c.z + (dz / d) * r; }
  }
  const lake = lakeDepth(p.x, p.z);
  if (lake > 0.02) {
    const dx = p.x - LAKE.x;
    const dz = p.z - LAKE.z;
    const k = 1 + lake * 0.5;
    p.x = LAKE.x + dx * k;
    p.z = LAKE.z + dz * k;
  }
  const inDoor = p.x > DOOR.left + 0.22 && p.x < DOOR.right - 0.22;
  if (p.z > -4.02) {
    p.x = clamp(p.x, -ROOM.x + 0.45, ROOM.x - 0.45);
    p.z = Math.min(p.z, ROOM.z - 0.5);
    if (!inDoor || p.x > DOOR.right || p.x < DOOR.left) p.z = Math.max(p.z, -ROOM.z + 0.45);
    if (p.z < -ROOM.z + 0.45) p.x = clamp(p.x, DOOR.left + 0.24, DOOR.right - 0.24);
  } else {
    if (p.z > -4.45) {
      if (inDoor) p.x = clamp(p.x, DOOR.left + 0.24, DOOR.right - 0.24); else p.z = -4.45;
    }
    p.x = clamp(p.x, -42, 42);
    p.z = Math.max(p.z, -104);
  }
}
