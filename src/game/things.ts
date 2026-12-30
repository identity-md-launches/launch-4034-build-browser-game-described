// The things a brush can paint. One dab is one Thing: the canvas draws it in
// brush strokes (painting.ts) and the valley grows it for real (valley.ts), both
// from the same place, size, colour and seed.
import * as THREE from 'three';
import { LOOKS, type Season } from './colour';
import { airThrough, groundThrough, lakeDepth } from './place';
import { clamp, makeRng } from './util';

export type Kind = 'fir' | 'leaf' | 'cloud' | 'mountain' | 'cabin' | 'flower';

export interface BrushInfo {
  kind: Kind;
  /** The brush, as it is picked up. */
  brush: string;
  /** What it paints. */
  paints: string;
  head: 'fan' | 'round' | 'flat' | 'knife' | 'fine';
}
export const BRUSHES: BrushInfo[] = [
  { kind: 'fir', brush: 'Fan brush', paints: 'Fir trees', head: 'fan' },
  { kind: 'leaf', brush: 'Round brush', paints: 'Leafy trees', head: 'round' },
  { kind: 'cloud', brush: 'Blending brush', paints: 'Clouds', head: 'flat' },
  { kind: 'mountain', brush: 'Palette knife', paints: 'Mountains', head: 'knife' },
  { kind: 'cabin', brush: 'Flat brush', paints: 'Little cabins', head: 'flat' },
  { kind: 'flower', brush: 'Fine brush', paints: 'Wildflowers', head: 'fine' },
];
export const KINDS: Kind[] = BRUSHES.map((b) => b.kind);

export interface Thing {
  kind: Kind;
  u: number;
  v: number;
  seed: number;
  color: THREE.Color;
  /** True where the player's own paint chose the colour. */
  mixed: boolean;
  /** The foot of it, or the middle of a cloud, or the peak of a mountain. */
  pos: THREE.Vector3;
  size: number;
  distance: number;
  /** Stands in the lake, so it gets a little island. */
  island: boolean;
  /** A cloud lying low over the ground. */
  mist: boolean;
  /** Painted with petal paint, so it glows as the light goes. */
  shine: boolean;
  /** Came from an acorn, and whether it has grown up. Its size is its own, not the canvas's. */
  sown: 'no' | 'young' | 'grown';
}

export const MOUNTAIN_AT = 236;
export const MOUNTAIN_FOOT = -4;
const SKY_AT = 170;
const BASE: Record<Kind, number> = { fir: 5.6, leaf: 4.8, cloud: 1, mountain: 1, cabin: 3.1, flower: 2.1 };
const WHITE = new THREE.Color(0xffffff);

export function naturalColor(kind: Kind, season: Season, r: number): THREE.Color {
  const look = LOOKS[season];
  const pick = (list: THREE.Color[]): THREE.Color => list[Math.floor(r * list.length) % list.length].clone();
  if (kind === 'fir') return pick(look.fir);
  if (kind === 'leaf') return pick(look.leaf);
  if (kind === 'flower') return pick(look.flower);
  if (kind === 'cloud') return new THREE.Color(0xfffaf2);
  if (kind === 'cabin') return new THREE.Color(0x8a5a36);
  return new THREE.Color(0x8496ad);
}

/** How tall a planted tree gets. */
export const sownSize = (seed: number): number => 4 + (seed % 5) * 0.35;
/** How much of that a sapling shows on the canvas. */
export const YOUNG = 0.22;

/** One dab. `paint` is the mixture on the brush, or null when the brush is clean. */
export function makeThing(kind: Kind, u: number, v: number, seed: number, paint: THREE.Color | null, season: Season): Thing {
  const rand = makeRng(seed * 7919 + 13);
  const r = rand();
  const color = paint ? paint.clone() : naturalColor(kind, season, rand());
  if (paint && kind === 'cloud') color.lerp(WHITE, 0.5);
  if (paint && kind === 'mountain') color.lerp(WHITE, 0.14);
  if (paint && (kind === 'fir' || kind === 'leaf')) color.multiplyScalar(0.92 + rand() * 0.16);
  const pos = new THREE.Vector3();
  let size = BASE[kind] * (0.85 + r * 0.32);
  let distance = 0;
  let island = false;
  let mist = false;
  if (kind === 'mountain') {
    airThrough(u, Math.min(v, 0.5), MOUNTAIN_AT, pos);
    pos.y = Math.max(pos.y, 20 + r * 6);
    size = pos.y - MOUNTAIN_FOOT;
    distance = MOUNTAIN_AT;
  } else {
    const hit = groundThrough(u, v, pos);
    distance = hit.distance;
    if (kind === 'cloud' && (hit.sky || distance > 130)) {
      airThrough(u, v, SKY_AT, pos);
      size = 13 + r * 9;
      distance = SKY_AT;
    } else if (kind === 'cloud') {
      mist = true;
      size = 2.6 + distance * 0.055;
      pos.y += size * 0.3;
    } else {
      size *= clamp(0.46 + distance / 55, 0.6, 3.3);
      island = lakeDepth(pos.x, pos.z) > -0.01;
      if (island) pos.y = -5.75;
    }
  }
  return { kind, u, v, seed, color, mixed: paint !== null, pos, size, distance, island, mist, shine: false, sown: 'no' };
}
