// Remembering a finished painting. The kit keeps sixteen short texts for a game,
// and each of the four frames on the wall has three of them. A painting of up to
// fifty-one things is kept as its dabs, and is painted again just as it was. A
// fuller one is kept as a small picture of the whole canvas, so nothing on it is
// left out.
import * as THREE from 'three';
import { SEASONS, type Season } from './colour';
import { KINDS, makeThing, sownSize, YOUNG, type Thing } from './things';
import { clamp } from './util';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const PAGE = 120;
export const PAGES = 3;
/** Letters one thing takes, and how many things fit after the letter that says which form this is. */
const THING = 7;
const MOST = Math.floor((PAGE * PAGES - 1) / THING);

/** The size of the small picture. It has the shape of the canvas, and with its sixteen colors just fits. */
export const SMALL = { cols: 27, rows: 18 };
/** Three numbers for each cell, 0 to 255, row by row. */
export type Small = number[];

/** A finished painting as it was kept: its things, or a small picture of it. */
export interface Kept { season: Season; things: Thing[]; small: Small | null }

/** Packs whole numbers into letters, six bits to a letter. */
class Writer {
  text = '';
  private held = 0;
  private bits = 0;
  put(value: number, width: number): void {
    for (let i = width - 1; i >= 0; i -= 1) {
      this.held = this.held * 2 + ((value >> i) & 1);
      this.bits += 1;
      if (this.bits === 6) { this.text += LETTERS.charAt(this.held); this.held = 0; this.bits = 0; }
    }
  }
}
class Reader {
  private at = 0;
  constructor(private readonly text: string) {}
  take(width: number): number {
    let value = 0;
    for (let i = 0; i < width; i += 1) {
      const six = Math.max(0, LETTERS.indexOf(this.text.charAt(Math.floor(this.at / 6))));
      value = value * 2 + ((six >> (5 - (this.at % 6))) & 1);
      this.at += 1;
    }
    return value;
  }
}

const level = (v: number, top: number): number => Math.round(clamp(v, 0, 1) * top);

/** `picture` is asked for only when the painting is too full to keep thing by thing. */
export function writeKept(things: Thing[], season: Season, picture: () => Small): string[] {
  const w = new Writer();
  const first = SEASONS.indexOf(season);
  let text = '';
  if (things.length <= MOST && things.every((t) => t.seed < 2048)) {
    for (const t of things) {
      const c = t.color.getRGB({ r: 0, g: 0, b: 0 }, THREE.SRGBColorSpace);
      w.put(t.sown === 'no' ? KINDS.indexOf(t.kind) : t.sown === 'young' ? 6 : 7, 3);
      w.put(t.shine ? 1 : 0, 1);
      w.put(t.mixed ? 1 : 0, 1);
      w.put(t.seed, 11);
      w.put(level(t.u, 127), 7);
      w.put(level(t.v, 127), 7);
      for (const v of [c.r, c.g, c.b]) w.put(level(v, 15), 4);
    }
    text = LETTERS.charAt(3 + first) + w.text;
  } else {
    const small = picture();
    const colors = sixteen(small);
    for (const c of colors) for (const v of c) w.put(v, 4);
    for (let i = 0; i < small.length; i += 3) w.put(nearest(colors, small[i], small[i + 1], small[i + 2]), 4);
    text = LETTERS.charAt(6 + first) + w.text;
  }
  return Array.from({ length: PAGES }, (_, page) => text.slice(page * PAGE, (page + 1) * PAGE));
}

export function readKept(pages: string[]): Kept {
  const form = LETTERS.indexOf(pages[0].charAt(0));
  const season = SEASONS[form % 3] ?? 'summer';
  if (form < 3) return { season, things: readOld(pages, season), small: null };
  const text = pages.join('').slice(1);
  const r = new Reader(text);
  if (form < 6) {
    const things: Thing[] = [];
    for (let i = 0; i < Math.floor(text.length / THING); i += 1) {
      const what = r.take(3);
      const shine = r.take(1) === 1;
      const mixed = r.take(1) === 1;
      const seed = r.take(11);
      const thing = makeThing(what > 5 ? 'leaf' : KINDS[what], r.take(7) / 127, r.take(7) / 127, seed, null, season);
      thing.color.setRGB(r.take(4) / 15, r.take(4) / 15, r.take(4) / 15, THREE.SRGBColorSpace);
      thing.shine = shine;
      thing.mixed = mixed;
      if (what > 5) { thing.sown = what === 6 ? 'young' : 'grown'; thing.size = sownSize(seed) * (what === 6 ? YOUNG : 1); }
      things.push(thing);
    }
    return { season, things, small: null };
  }
  const colors = Array.from({ length: 16 }, () => [r.take(4) * 17, r.take(4) * 17, r.take(4) * 17]);
  const small: Small = [];
  for (let i = 0; i < SMALL.cols * SMALL.rows; i += 1) small.push(...colors[r.take(4)]);
  return { season, things: [], small };
}

/** Paintings kept by the first version of the game: five letters a dab, and each page starts with the season. */
function readOld(pages: string[], season: Season): Thing[] {
  const things: Thing[] = [];
  for (const text of pages) for (let i = 1; i + 4 < text.length; i += 5) {
    const n = [0, 1, 2, 3, 4].map((k) => LETTERS.indexOf(text.charAt(i + k)));
    const kind = KINDS[Math.floor(n[0] / 10)];
    if (!kind || n.some((x) => x < 0)) continue;
    const thing = makeThing(kind, n[1] / 63, n[2] / 63, (n[0] % 10) + 10 * things.length, null, season);
    const bits = n[3] * 64 + n[4];
    thing.color.setRGB(((bits >> 8) & 15) / 15, ((bits >> 4) & 15) / 15, (bits & 15) / 15, THREE.SRGBColorSpace);
    things.push(thing);
  }
  return things;
}

// ---- sixteen colors for a picture ----------------------------------------------
function nearest(colors: number[][], r: number, g: number, b: number): number {
  let best = 0;
  let least = Infinity;
  colors.forEach((c, i) => {
    const d = (c[0] * 17 - r) ** 2 * 0.5 + (c[1] * 17 - g) ** 2 + (c[2] * 17 - b) ** 2 * 0.35;
    if (d < least) { least = d; best = i; }
  });
  return best;
}

/**
 * The colors that serve a picture best, each part 0 to 15. It starts from the colors that differ most, so one
 * small cabin in a big wood keeps its brown, and then moves each to the middle of the cells it stands for.
 */
function sixteen(small: Small): number[][] {
  const all: number[][] = [];
  for (let i = 0; i < small.length; i += 3) all.push([small[i], small[i + 1], small[i + 2]]);
  const apart = (a: number[], b: number[]): number => (a[0] - b[0]) ** 2 * 0.5 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 * 0.35;
  let colors = [all[0]];
  while (colors.length < 16) {
    const far = all.map((c) => Math.min(...colors.map((k) => apart(c, k))));
    colors.push(all[far.indexOf(Math.max(...far))]);
  }
  for (let turn = 0; turn < 3; turn += 1) {
    const sums = colors.map(() => [0, 0, 0, 0]);
    for (const c of all) {
      const near = colors.map((k) => apart(c, k));
      const sum = sums[near.indexOf(Math.min(...near))];
      for (let part = 0; part < 3; part += 1) sum[part] += c[part];
      sum[3] += 1;
    }
    colors = colors.map((c, i) => (sums[i][3] > 0 ? [0, 1, 2].map((part) => sums[i][part] / sums[i][3]) : c));
  }
  return colors.map((c) => c.map((v) => Math.round(v / 17)));
}
