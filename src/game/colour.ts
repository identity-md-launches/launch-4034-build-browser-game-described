// Paint. Colours mix the way paint does (blue and yellow make green), and each
// season has its own natural colours for a clean brush and for the valley.
import * as THREE from 'three';

export type Season = 'summer' | 'autumn' | 'winter';
export const SEASONS: Season[] = ['summer', 'autumn', 'winter'];

export interface Pigment { name: string; color: THREE.Color }
const pigment = (name: string, hex: number): Pigment => ({ name, color: new THREE.Color(hex) });
export const PIGMENTS: Pigment[] = [
  pigment('Titanium white', 0xf7f4ea),
  pigment('Cadmium yellow', 0xffd21f),
  pigment('Yellow ochre', 0xc98f2e),
  pigment('Bright red', 0xe23a22),
  pigment('Crimson', 0xa3204a),
  pigment('Phthalo blue', 0x1f63b8),
  pigment('Sap green', 0x4c7a2a),
  pigment('Van Dyke brown', 0x5b3a22),
];

/** The number of the petal paint on the brush, after the eight on the palette. */
export const PETAL = PIGMENTS.length;

/** What is on the brush: each paint and how much of it. */
export class Load {
  readonly amounts = [...PIGMENTS.map(() => 0), 0];
  /** The color of today's petal paint. */
  readonly petal = new THREE.Color(0xffffff);
  readonly color = new THREE.Color(0xe9dfc8);
  get empty(): boolean { return this.count === 0; }
  get count(): number { return this.amounts.filter((a) => a > 0.05).length; }

  /** Petal paint on the brush makes whatever is painted shine. */
  get shines(): boolean { return this.amounts[PETAL] > 0.05; }

  add(index: number): void {
    const total = this.amounts.reduce((a, b) => a + b, 0);
    // Keep the brush to four touches of paint, so a new colour always shows.
    if (total > 3) for (let i = 0; i < this.amounts.length; i += 1) this.amounts[i] *= 3 / total;
    this.amounts[index] += 1;
    this.blend();
  }

  wash(): void {
    this.amounts.fill(0);
    this.blend();
  }

  /** Paint takes light away, so colours are averaged as absorption, not as light. */
  private blend(): void {
    let total = 0;
    let r = 0;
    let g = 0;
    let b = 0;
    this.amounts.forEach((amount, i) => {
      const c = i === PETAL ? this.petal : PIGMENTS[i].color;
      total += amount;
      r += amount * Math.log(c.r + 0.02);
      g += amount * Math.log(c.g + 0.02);
      b += amount * Math.log(c.b + 0.02);
    });
    if (total === 0) { this.color.set(0xe9dfc8); return; }
    this.color.setRGB(Math.max(0, Math.exp(r / total) - 0.02), Math.max(0, Math.exp(g / total) - 0.02), Math.max(0, Math.exp(b / total) - 0.02));
  }

  /** The mixture in words: its paints, most first. */
  names(): string {
    const parts = this.amounts.map((amount, i) => ({ amount, name: i === PETAL ? 'Petal paint' : PIGMENTS[i].name })).filter((p) => p.amount > 0.05);
    parts.sort((a, b) => b.amount - a.amount);
    if (parts.length === 0) return 'Clean brush';
    if (parts.length === 1) return parts[0].name;
    if (parts.length === 2) return `${parts[0].name} and ${parts[1].name.toLowerCase()}`;
    return `A mix of ${parts.length} paints`;
  }
}

export interface Look {
  grass: THREE.Color;
  grassDry: THREE.Color;
  far: THREE.Color;
  shore: THREE.Color;
  water: THREE.Color;
  fir: THREE.Color[];
  leaf: THREE.Color[];
  flower: THREE.Color[];
}
const many = (...hex: number[]): THREE.Color[] => hex.map((h) => new THREE.Color(h));
const one = (hex: number): THREE.Color => new THREE.Color(hex);

export const LOOKS: Record<Season, Look> = {
  summer: {
    grass: one(0x6f9440), grassDry: one(0xa8a653), far: one(0x5f8a55), shore: one(0xb7a57a), water: one(0x3d7391),
    fir: many(0x3b6b3c, 0x2f5f45, 0x4a7a3a), leaf: many(0x7ba23a, 0x5f9440, 0x93b04a), flower: many(0xf2c53d, 0xe8e4f4, 0xd9669a, 0x8a74d8),
  },
  autumn: {
    grass: one(0x9a8b42), grassDry: one(0xc09a4c), far: one(0x8a7a48), shore: one(0xb09a72), water: one(0x3a6680),
    fir: many(0x3f6440, 0x4d6a3c, 0x35573f), leaf: many(0xd8842c, 0xc4502a, 0xe0b03a), flower: many(0xc8742f, 0xd8b64a, 0x9a5a9c),
  },
  winter: {
    grass: one(0xe4e9ee), grassDry: one(0xcfd6d8), far: one(0xc2cfd8), shore: one(0xcdd6dc), water: one(0x7fa3b8),
    fir: many(0x55786a, 0x466a62, 0x6a8a78), leaf: many(0xb8a58c, 0xc4b49c, 0xa8988a), flower: many(0xe9eef6, 0xc8d8ee, 0xe8c8d4),
  },
};
