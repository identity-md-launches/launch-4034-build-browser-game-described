// A canvas and the paint on it. Every dab becomes a run of small bristle
// strokes, laid down over a moment. The strokes go onto a layer by distance, so
// a far hill never covers a near tree, whatever order they were painted in.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { SMALL, type Small } from './album';
import { LOOKS, type Season } from './colour';
import { groundThrough, lakeDepth, toCanvas } from './place';
import { MOUNTAIN_FOOT, type Thing } from './things';
import { clamp, css, fbm, makeRng, noise } from './util';

type Stroke = { layer: number; draw: (ctx: CanvasRenderingContext2D) => void };

const LAYERS = 9; // the sky wash, mountains, clouds, the land wash, then five depths of ground
const LAND = 3;
const layerOf = (t: Thing): number => {
  if (t.kind === 'mountain') return 1;
  if (t.kind === 'cloud' && !t.mist) return 2;
  return t.distance > 115 ? 4 : t.distance > 68 ? 5 : t.distance > 40 ? 6 : t.distance > 22 ? 7 : 8;
};

/** What lies under each cell of the canvas: worked out once, the same for every painting. */
interface Cell { kind: 'sky' | 'land' | 'lake' | 'shore'; distance: number; x: number; z: number }
const COLS = 72;
const ROWS = 48;
let survey: Cell[] | null = null;
function surveyed(): Cell[] {
  if (survey) return survey;
  const cells: Cell[] = [];
  const p = new THREE.Vector3();
  for (let j = 0; j < ROWS; j += 1) for (let i = 0; i < COLS; i += 1) {
    const hit = groundThrough((i + 0.5) / COLS, (j + 0.5) / ROWS, p);
    const lake = hit.sky ? -1 : lakeDepth(p.x, p.z);
    cells.push({ kind: hit.sky ? 'sky' : lake > 0.02 ? 'lake' : lake > -0.08 ? 'shore' : 'land', distance: hit.distance, x: p.x, z: p.z });
  }
  survey = cells;
  return cells;
}

/** One pull of a brush: a few bristles side by side, each its own shade. */
function pull(ctx: CanvasRenderingContext2D, x: number, y: number, length: number, width: number, angle: number, color: THREE.Color, shade: number, alpha: number, rand: () => number): void {
  const bristles = Math.max(2, Math.min(7, Math.round(width / 1.6)));
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  ctx.lineCap = 'round';
  for (let i = 0; i < bristles; i += 1) {
    const across = ((i + 0.5) / bristles - 0.5) * width;
    const from = (rand() - 0.5) * length * 0.18;
    const to = length * (0.82 + rand() * 0.3);
    ctx.strokeStyle = css(color, shade * (0.86 + rand() * 0.28), alpha * (0.7 + rand() * 0.3));
    ctx.lineWidth = (width / bristles) * (1 + rand() * 0.7);
    ctx.beginPath();
    ctx.moveTo(x - dy * across + dx * from, y + dx * across + dy * from);
    ctx.lineTo(x - dy * across + dx * to, y + dx * across + dy * to);
    ctx.stroke();
  }
}

const SNOW = new THREE.Color(0xf4f5fa);
const TRUNK = new THREE.Color(0x4a3423);
const ROOF = new THREE.Color(0x4a3b38);
const GLASS = new THREE.Color(0xffd98a);
const STEM = new THREE.Color(0x5a7a3a);

export class Painting {
  readonly texture: THREE.CanvasTexture;
  readonly things: Thing[] = [];
  private readonly layers: CanvasRenderingContext2D[] = [];
  private readonly top: CanvasRenderingContext2D;
  private readonly w: number;
  private readonly h: number;
  private strokes: Stroke[] = [];
  private season: Season = 'summer';
  private dirty = true;

  constructor(private readonly kit: Kit, width: number) {
    this.w = width;
    this.h = Math.round(width / 1.5);
    const canvas = kit.canvas2d(this.w, this.h);
    this.top = canvas.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;
    for (let i = 0; i < LAYERS; i += 1) this.layers.push(kit.canvas2d(this.w, this.h).getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D);
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
  }

  /** A new canvas with only a thin wash of the empty valley on it. */
  clear(season: Season): void {
    this.season = season;
    this.things.length = 0;
    this.strokes = [];
    for (const ctx of this.layers) ctx.clearRect(0, 0, this.w, this.h);
    this.wash(this.layers[0], this.layers[LAND]);
    this.compose();
  }

  /** Lays a thing down. `instead` is the younger self it has outgrown, if any. */
  dab(thing: Thing, instead: Thing | null = null): void {
    const old = instead ? this.things.indexOf(instead) : -1;
    if (old >= 0) this.things.splice(old, 1);
    this.things.push(thing);
    this.strokes.push(...this.strokesFor(thing));
  }

  /** Puts a whole painting down at once. */
  fill(things: Thing[]): void {
    for (const t of things) this.dab(t);
    this.finish();
  }

  /** The whole canvas as a small picture: the average color of each cell. */
  small(): Small {
    const dots = this.top.getImageData(0, 0, this.w, this.h).data;
    const sums = new Float64Array(SMALL.cols * SMALL.rows * 3);
    const counts = new Float64Array(SMALL.cols * SMALL.rows);
    for (let y = 0; y < this.h; y += 1) for (let x = 0; x < this.w; x += 1) {
      const cell = Math.floor((y * SMALL.rows) / this.h) * SMALL.cols + Math.floor((x * SMALL.cols) / this.w);
      const i = (y * this.w + x) * 4;
      counts[cell] += 1;
      for (let k = 0; k < 3; k += 1) sums[cell * 3 + k] += dots[i + k];
    }
    return Array.from(sums, (sum, i) => sum / counts[Math.floor(i / 3)]);
  }

  /** Paints from a small picture, in broad strokes that take their color from it. */
  show(small: Small): void {
    this.things.length = 0;
    this.strokes = [];
    for (const ctx of this.layers) ctx.clearRect(0, 0, this.w, this.h);
    const tiny = this.kit.canvas2d(SMALL.cols, SMALL.rows).getContext('2d') as CanvasRenderingContext2D;
    for (let i = 0; i < SMALL.cols * SMALL.rows; i += 1) {
      tiny.fillStyle = `rgb(${Math.round(small[i * 3])},${Math.round(small[i * 3 + 1])},${Math.round(small[i * 3 + 2])})`;
      tiny.fillRect(i % SMALL.cols, Math.floor(i / SMALL.cols), 1, 1);
    }
    const ctx = this.layers[0];
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(tiny.canvas, 0, 0, this.w, this.h);
    // A soft ground from the cells, then two rows of strokes to a cell, each in the color of its own cell.
    const rand = makeRng(41);
    const color = new THREE.Color();
    const cell = this.w / SMALL.cols;
    const step = cell / 2;
    for (let y = step / 2; y < this.h; y += step) for (let x = step / 2; x < this.w; x += step) {
      const i = (Math.min(SMALL.rows - 1, Math.floor(y / cell)) * SMALL.cols + Math.min(SMALL.cols - 1, Math.floor(x / cell))) * 3;
      color.setRGB(small[i] / 255, small[i + 1] / 255, small[i + 2] / 255, THREE.SRGBColorSpace);
      const angle = (noise(x / step / 5, y / step / 5) - 0.5) * 2;
      const long = step * 1.25;
      pull(ctx, x - Math.cos(angle) * long * 0.5, y - Math.sin(angle) * long * 0.5, long, step * 0.85, angle, color, 1, 0.75, rand);
    }
    this.compose();
  }

  finish(): void {
    for (const s of this.strokes) s.draw(this.layers[s.layer]);
    this.strokes = [];
    this.compose();
  }

  /** Lays down waiting strokes, a few each frame. */
  update(dt: number): void {
    if (this.strokes.length > 0) {
      const n = Math.max(1, Math.ceil(dt * Math.max(80, this.strokes.length * 3)));
      for (const s of this.strokes.splice(0, n)) s.draw(this.layers[s.layer]);
      this.dirty = true;
    }
    if (this.dirty) this.compose();
  }

  private compose(): void {
    this.dirty = false;
    for (const ctx of this.layers) this.top.drawImage(ctx.canvas, 0, 0);
    this.texture.needsUpdate = true;
  }

  private wash(ctx: CanvasRenderingContext2D, land: CanvasRenderingContext2D): void {
    const look = LOOKS[this.season];
    const rand = makeRng(77);
    const paper = new THREE.Color(0xf3ecdc);
    const sky = this.season === 'winter' ? new THREE.Color(0xb9cbdc) : new THREE.Color(0x7ab6e4);
    const low = new THREE.Color(0xf4dcc0);
    const c = new THREE.Color();
    ctx.fillStyle = css(paper);
    ctx.fillRect(0, 0, this.w, this.h);
    const cw = this.w / COLS;
    const ch = this.h / ROWS;
    surveyed().forEach((cell, k) => {
      const i = k % COLS;
      const j = Math.floor(k / COLS);
      if (cell.kind === 'sky') c.copy(sky).lerp(low, clamp(j / ROWS / 0.5, 0, 1) ** 1.6);
      else if (cell.kind === 'lake') c.copy(look.water).lerp(sky, 0.45);
      else if (cell.kind === 'shore') c.copy(look.shore);
      else c.copy(look.grass).lerp(look.grassDry, fbm(cell.x * 0.07, cell.z * 0.07, 2)).lerp(look.far, clamp(cell.distance / 170, 0, 1)).lerp(low, clamp(cell.distance / 420, 0, 0.45));
      c.lerp(paper, 0.14);
      const slant = cell.kind === 'land' ? (noise(i * 0.3, j * 0.3) - 0.5) * 0.5 : cell.kind === 'sky' ? (rand() - 0.5) * 0.9 : 0;
      pull(cell.kind === 'sky' ? ctx : land, i * cw - cw * 0.3, (j + 0.5) * ch, cw * 1.7, ch * 1.5, slant, c, 1, 0.9, rand);
    });
  }

  private strokesFor(t: Thing): Stroke[] {
    const out: Stroke[] = [];
    const layer = layerOf(t);
    const rand = makeRng(t.seed * 131 + 7);
    const at = toCanvas(t.pos);
    const x = at.u * this.w;
    const y = at.v * this.h;
    const px = at.scale * this.h * t.size; // the size of the thing, in dots
    const least = Math.max(1.1, this.w / 620);
    const push = (draw: Stroke['draw']) => out.push({ layer, draw });
    const haze = clamp((t.distance - 60) / 420, 0, 0.32);
    const color = t.color.clone().lerp(new THREE.Color(0xdfe4e6), haze);
    const light = color.clone().lerp(new THREE.Color(0xfff2c8), 0.3);

    if (t.island) {
      const w = px * 0.75;
      push((ctx) => {
        for (let i = 0; i < 5; i += 1) pull(ctx, x - w * (1 - i * 0.12), y + i * px * 0.035, w * 2 * (1 - i * 0.12), px * 0.06, 0, LOOKS[this.season].grass, 1 - i * 0.1, 0.95, rand);
      });
    }

    if (t.kind === 'fir') {
      push((ctx) => pull(ctx, x, y, px * 0.98, Math.max(least, px * 0.05), -Math.PI / 2, TRUNK, 1, 0.95, rand));
      const rows = 9;
      for (let i = 0; i < rows; i += 1) {
        const k = i / (rows - 1);
        const half = px * (0.035 + k * 0.27);
        const rowY = y - px * (0.99 - k * 0.86);
        push((ctx) => {
          for (const side of [-1, 1]) for (let n = 0; n < 3; n += 1) {
            const reach = half * (0.7 + rand() * 0.45);
            const lit = side < 0 && n < 2;
            pull(ctx, x + side * reach * 0.04, rowY + n * px * 0.026, reach, Math.max(least, px * 0.05), side < 0 ? Math.PI - 0.32 - rand() * 0.2 : 0.32 + rand() * 0.2, lit ? light : color, lit ? 1.02 : 0.68 + n * 0.08, 0.95, rand);
          }
          if (this.season === 'winter' && !t.mixed) pull(ctx, x - half * 0.7, rowY + px * 0.02, half * 0.8, Math.max(least, px * 0.022), 0.1, SNOW, 1, 0.9, rand);
        });
      }
    } else if (t.kind === 'leaf') {
      push((ctx) => {
        pull(ctx, x, y, px * 0.62, Math.max(least, px * 0.06), -Math.PI / 2, TRUNK, 1.05, 0.95, rand);
        pull(ctx, x, y - px * 0.4, px * 0.3, Math.max(least, px * 0.03), -Math.PI / 2 - 0.6, TRUNK, 1, 0.9, rand);
        pull(ctx, x, y - px * 0.36, px * 0.3, Math.max(least, px * 0.03), -Math.PI / 2 + 0.6, TRUNK, 0.9, 0.9, rand);
      });
      for (let i = 0; i < 16; i += 1) push((ctx) => {
        for (let n = 0; n < 6; n += 1) {
          const a = rand() * Math.PI * 2;
          const r = Math.sqrt(rand()) * px * 0.36;
          const lx = Math.cos(a) * r;
          const ly = Math.sin(a) * r * 0.85;
          const lit = clamp(0.5 - (lx + ly * 1.3) / px, 0, 1) * (0.4 + (i / 16) * 0.6);
          pull(ctx, x + lx, y - px * 0.66 + ly, px * 0.07, Math.max(least * 1.4, px * 0.075), a + 1.2, lit > 0.42 ? light : color, 0.6 + lit * 0.66, 0.92, rand);
        }
      });
    } else if (t.kind === 'cloud') {
      const w = px * 1.15;
      const h = px * (t.mist ? 0.3 : 0.5);
      const under = color.clone().lerp(new THREE.Color(0x9fb0c4), 0.45);
      for (let i = 0; i < 18; i += 1) push((ctx) => {
        for (let n = 0; n < 3; n += 1) {
          const a = rand() * Math.PI * 2;
          const r = Math.sqrt(rand());
          const hump = 0.6 + 0.4 * Math.sin((Math.cos(a) * r + t.seed) * 4);
          const cy = Math.sin(a) * r * h * hump - h * 0.2;
          const lower = cy > h * 0.12;
          const g = pull;
          g(ctx, x + Math.cos(a) * r * w * 0.8, y + Math.min(cy, h * 0.42), px * 0.22, px * 0.17, lower ? 0.05 : a + 1.5, lower ? under : color, lower ? 1 : 1.04, t.mist ? 0.3 : 0.62, rand);
        }
      });
    } else if (t.kind === 'mountain') {
      const foot = toCanvas(new THREE.Vector3(t.pos.x, MOUNTAIN_FOOT + t.size * 0.12, t.pos.z)).v * this.h;
      const tall = Math.max(8, foot - y);
      const half = tall * 1.08;
      const ridge = (k: number): number => (noise(k * 7 + t.seed, t.seed * 1.3) - 0.5) * half * 0.2;
      const lightRock = color.clone().lerp(SNOW, 0.35);
      for (let i = 0; i < 26; i += 1) {
        const k = i / 25;
        push((ctx) => {
          const rowY = y + tall * k;
          const mid = x + ridge(k) * k;
          const reach = half * Math.pow(k, 0.92) * (0.9 + noise(k * 9 + t.seed, 3) * 0.2) + 1;
          const thick = (tall / 25) * 1.9;
          const fade = 0.97 - Math.max(0, k - 0.62) * 1.6;
          const snow = k < 0.5 + (rand() - 0.5) * 0.14;
          pull(ctx, mid, rowY, reach, thick, 0.35, color, 0.62, fade, rand);
          pull(ctx, mid, rowY, reach, thick, Math.PI - 0.35, snow ? (t.mixed ? lightRock : SNOW) : lightRock, snow ? 1 : 0.86, fade, rand);
          if (snow) for (let n = 0; n < 3; n += 1) pull(ctx, mid + reach * (0.12 + rand() * 0.6), rowY, reach * 0.22, thick * 0.5, 0.7, t.mixed ? lightRock : SNOW, 0.86, fade * 0.8, rand);
        });
      }
    } else if (t.kind === 'cabin') {
      const w = px * 0.62;
      const h = px * 0.42;
      push((ctx) => { for (let i = 0; i < 6; i += 1) pull(ctx, x - w * 0.6, y - (i + 0.5) * (h / 6), w * 0.75, Math.max(least, h / 5.4), 0, color, 0.92 + (i % 2) * 0.12, 1, rand); });
      push((ctx) => { for (let i = 0; i < 6; i += 1) pull(ctx, x + w * 0.15, y - (i + 0.5) * (h / 6), w * 0.5, Math.max(least, h / 5.4), 0, color, 0.62 + (i % 2) * 0.08, 1, rand); });
      push((ctx) => {
        for (let i = 0; i < 7; i += 1) pull(ctx, x - w * 0.72 + i * w * 0.028, y - h * (1 + i * 0.09), w * 0.98, Math.max(least, h * 0.12), 0, this.season === 'winter' ? SNOW : ROOF, 1.15, 1, rand);
        for (let i = 0; i < 7; i += 1) pull(ctx, x + w * 0.22 - i * w * 0.0, y - h * (1 + i * 0.09), w * (0.56 - i * 0.06), Math.max(least, h * 0.12), 0, this.season === 'winter' ? SNOW : ROOF, 0.8, 1, rand);
      });
      push((ctx) => {
        pull(ctx, x - w * 0.36, y, h * 0.6, Math.max(least, w * 0.13), -Math.PI / 2, TRUNK, 0.8, 1, rand);
        pull(ctx, x - w * 0.12, y - h * 0.5, w * 0.12, Math.max(least, h * 0.2), 0, GLASS, 1, 1, rand);
        pull(ctx, x + w * 0.34, y - h * 0.5, w * 0.1, Math.max(least, h * 0.2), 0, GLASS, 0.95, 1, rand);
        pull(ctx, x + w * 0.05, y - h * 1.5, h * 0.42, Math.max(least, w * 0.09), -Math.PI / 2, ROOF, 1.5, 1, rand);
      });
      push((ctx) => { for (let i = 0; i < 5; i += 1) pull(ctx, x + w * (0.06 + i * 0.05), y - h * (1.98 + i * 0.22), w * 0.12, w * 0.1, -0.9, SNOW, 1, 0.3 - i * 0.04, rand); });
    } else {
      const heads = Math.round(clamp(px * 0.9, 9, 46));
      for (let i = 0; i < heads; i += 1) push((ctx) => {
        const a = rand() * Math.PI * 2;
        const r = Math.sqrt(rand());
        const fx = x + Math.cos(a) * r * px * 0.95;
        const fy = y + Math.sin(a) * r * px * 0.26;
        const tall = Math.max(2, px * 0.12);
        pull(ctx, fx, fy, tall, least, -Math.PI / 2, STEM, 0.9, 0.8, rand);
        ctx.fillStyle = css(rand() < 0.4 ? light : color, 0.9 + rand() * 0.25);
        ctx.beginPath();
        ctx.ellipse(fx, fy - tall, Math.max(1.3, px * 0.034), Math.max(1.1, px * 0.026), rand(), 0, Math.PI * 2);
        ctx.fill();
      });
    }
    if (t.shine) {
      // Petal paint leaves bright flecks.
      const spread = t.kind === 'mountain' ? this.h * 0.05 : Math.max(5, px * 0.3);
      const lift = t.kind === 'mountain' || t.kind === 'cloud' || t.kind === 'flower' ? 0 : px * 0.5;
      const fleck = color.clone().lerp(new THREE.Color(0xfff6d8), 0.72);
      for (let i = 0; i < 9; i += 1) push((ctx) => {
        ctx.fillStyle = css(fleck, 1, 0.95);
        ctx.beginPath();
        ctx.arc(x + (rand() - 0.5) * 2 * spread, y - lift + (rand() - 0.5) * 2 * spread * (t.kind === 'flower' ? 0.3 : 1), least * (0.8 + rand() * 0.9), 0, Math.PI * 2);
        ctx.fill();
      });
    }
    return out;
  }
}
