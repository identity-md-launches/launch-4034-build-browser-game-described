// Every surface is painted here, in code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, fbm, makeRng, noise } from './util';

type Shade = (x: number, y: number) => [number, number, number];

/** Fills a square canvas from a function of 0 to 1 coordinates. */
function fill(kit: Kit, size: number, shade: Shade, colour: boolean, repeat = true): THREE.CanvasTexture {
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const [r, g, b] = shade(x / size, y / size);
      const k = (y * size + x) * 4;
      image.data[k] = clamp(r, 0, 1) * 255;
      image.data[k + 1] = clamp(g, 0, 1) * 255;
      image.data[k + 2] = clamp(b, 0, 1) * 255;
      image.data[k + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) { texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping; }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Noise that tiles: the far edge fades into the near one. */
const tiled = (f: (x: number, y: number) => number, x: number, y: number): number => {
  const ex = clamp((x - 0.8) * 5, 0, 1);
  const ey = clamp((y - 0.8) * 5, 0, 1);
  const a = f(x, y) * (1 - ex) + f(x - 1, y) * ex;
  const b = f(x, y - 1) * (1 - ex) + f(x - 1, y - 1) * ex;
  return a * (1 - ey) + b * ey;
};

export interface Surfaces {
  wood: THREE.CanvasTexture;
  planks: THREE.CanvasTexture;
  bark: THREE.CanvasTexture;
  stone: THREE.CanvasTexture;
  cloth: THREE.CanvasTexture;
  fleck: THREE.CanvasTexture;
  ground: THREE.CanvasTexture;
  water: THREE.CanvasTexture;
  glow: THREE.CanvasTexture;
  patch: THREE.CanvasTexture;
}

export function makeSurfaces(kit: Kit): Surfaces {
  const grain = (x: number, y: number) => {
    const wave = fbm(x * 3 + 5, y * 9, 3);
    const rings = Math.abs(Math.sin((y * 9 + wave * 2.2) * Math.PI));
    return 0.74 + rings * 0.13 + (noise(x * 9, y * 90) - 0.5) * 0.12;
  };
  const wood = fill(kit, 256, (x, y) => { const g = tiled(grain, x, y); return [g, g * 0.97, g * 0.93]; }, true);
  const planks = fill(kit, 512, (x, y) => {
    const row = Math.floor(y * 6);
    const inRow = y * 6 - row;
    const shift = (row * 0.37) % 1;
    const col = (x + shift) % 1;
    const seam = Math.min(inRow, 1 - inRow) < 0.025 || Math.min(col, 1 - col) < 0.004 ? 0.4 : 1;
    const tone = 0.8 + noise(row * 7.3, 3) * 0.32;
    const g = tiled((a, b) => grain(a + row * 0.31, b * 1.3 + row), x, y) * tone * seam;
    return [g, g * 0.96, g * 0.9];
  }, true);
  const bark = fill(kit, 256, (x, y) => {
    const g = 0.62 + tiled((a, b) => fbm(a * 5, b * 22, 3), x, y) * 0.46;
    return [g, g * 0.97, g * 0.94];
  }, true);
  const stone = fill(kit, 256, (x, y) => {
    let near = 9;
    let next = 9;
    let id = 0;
    for (let j = -1; j < 6; j += 1) for (let i = -1; i < 6; i += 1) {
      const wx = (i + 5) % 5;
      const wy = (j + 5) % 5;
      const cx = (i + 0.2 + noise(wx * 9.1, wy * 5.3) * 0.7) / 5;
      const cy = (j + 0.2 + noise(wx * 3.7 + 20, wy * 8.9) * 0.7) / 5;
      const d = Math.hypot((x - cx) * 1.0, (y - cy) * 1.35);
      if (d < near) { next = near; near = d; id = wx * 7 + wy; } else if (d < next) next = d;
    }
    const edge = clamp((next - near) * 28, 0, 1);
    const g = (0.36 + edge * 0.4) * (0.85 + noise(id * 3.3, 1) * 0.3) + (tiled((a, b) => fbm(a * 14, b * 14, 3), x, y) - 0.5) * 0.22;
    return [g, g * 0.98, g * 0.95];
  }, true);
  const cloth = fill(kit, 128, (x, y) => {
    const weave = Math.sin(x * 128 * Math.PI * 0.5) * Math.sin(y * 128 * Math.PI * 0.5);
    const g = 0.82 + weave * 0.12 + (noise(x * 40, y * 40) - 0.5) * 0.1;
    return [g, g, g];
  }, false);
  const fleck = fill(kit, 256, (x, y) => {
    const g = 0.45 + tiled((a, b) => fbm(a * 26, b * 26, 3), x, y) * 0.8;
    return [g, g, g];
  }, true);
  const ground = fill(kit, 512, (x, y) => {
    const big = tiled((a, b) => fbm(a * 6, b * 6, 3), x, y);
    const fine = tiled((a, b) => fbm(a * 60, b * 60, 2), x, y);
    const g = 0.68 + big * 0.2 + fine * 0.2;
    return [g, g, g * 0.96];
  }, true);
  const water = fill(kit, 256, (x, y) => {
    const g = 0.6 + tiled((a, b) => fbm(a * 6, b * 24, 3), x, y) * 0.5;
    return [g, g, g];
  }, false);

  const round = (size: number, stops: Array<[number, string]>): THREE.CanvasTexture => {
    const canvas = kit.canvas2d(size, size);
    const ctx = canvas.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (const [at, color] of stops) g.addColorStop(at, color);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  };
  const glow = round(64, [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']]);
  const patch = round(64, [[0, 'rgba(0,0,0,0.6)'], [0.5, 'rgba(0,0,0,0.38)'], [1, 'rgba(0,0,0,0)']]);
  return { wood, planks, bark, stone, cloth, fleck, ground, water, glow, patch };
}

/** A round braided rug. */
export function rugTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 512);
  const ctx = canvas.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;
  const rings = ['#7a2f2a', '#c9a15a', '#35505c', '#d8c59a', '#8a3b30', '#466a5e', '#c9a15a', '#5c2a2c'];
  rings.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(256, 256, 252 - i * 31, 0, Math.PI * 2);
    ctx.fill();
  });
  const rand = makeRng(5);
  for (let r = 6; r < 252; r += 7) {
    const steps = Math.floor(r * 0.7);
    for (let i = 0; i < steps; i += 1) {
      const a = (i / steps) * Math.PI * 2 + (r % 14) * 0.02;
      ctx.strokeStyle = rand() < 0.5 ? 'rgba(255,240,210,0.16)' : 'rgba(20,10,8,0.2)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(256, 256, r, a, a + 4 / r);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
