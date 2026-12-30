// The squirrel on the sill, and the friends it brings: rabbits, a deer,
// bluebirds and ducks. One comes to the valley each time it is fed.
import * as THREE from 'three';
import { groundAt, LAKE } from './place';
import type { Surfaces } from './textures';
import { acornGeometry } from './cabin';
import { join, lumpy, soften, tint } from './util';

const ball = (r: number, sx: number, sy: number, sz: number, x: number, y: number, z: number, color: number, seed = 0): THREE.BufferGeometry => {
  const ico = new THREE.IcosahedronGeometry(r, 3);
  const g = seed ? lumpy(ico, 0.12, 2 / r, seed) : soften(ico);
  return tint(g.scale(sx, sy, sz).translate(x, y, z), color, 0.16, seed + 1);
};
const rod = (r: number, r2: number, h: number, x: number, y: number, z: number, color: number, rx = 0, rz = 0): THREE.BufferGeometry => tint(new THREE.CylinderGeometry(r, r2, h, 9).rotateX(rx).rotateZ(rz).translate(x, y, z), color, 0.1);

function fur(tex: Surfaces): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, map: tex.ground, bumpMap: tex.ground, bumpScale: 0.7 });
}

export class Squirrel {
  readonly group = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly head = new THREE.Group();
  private readonly tail = new THREE.Group();
  private readonly nut: THREE.Mesh;
  private eating = 0;
  private hop = 0;

  constructor(tex: Surfaces, at: THREE.Vector3) {
    const m = fur(tex);
    const red = 0xa8602c;
    const cream = 0xf0dcc0;
    const add = (parent: THREE.Object3D, parts: THREE.BufferGeometry[]): THREE.Mesh => {
      const mesh = new THREE.Mesh(join(parts), m);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    };
    add(this.body, [
      ball(0.06, 0.95, 1.25, 1, 0, 0.075, 0, red, 3), ball(0.045, 0.85, 1.2, 0.6, 0, 0.078, 0.032, cream, 4),
      ball(0.036, 0.8, 1.05, 1.25, -0.043, 0.04, 0.008, red, 5), ball(0.036, 0.8, 1.05, 1.25, 0.043, 0.04, 0.008, red, 6),
      ball(0.016, 0.9, 0.55, 2, -0.036, 0.009, 0.05, cream), ball(0.016, 0.9, 0.55, 2, 0.036, 0.009, 0.05, cream),
      rod(0.0095, 0.012, 0.062, -0.027, 0.105, 0.052, red, 1.1), rod(0.0095, 0.012, 0.062, 0.027, 0.105, 0.052, red, 1.1),
    ]);
    this.head.position.set(0, 0.162, 0.022);
    add(this.head, [
      ball(0.041, 0.92, 0.95, 1.08, 0, 0, 0, red, 7), ball(0.022, 1, 0.8, 1.1, 0, -0.012, 0.036, cream),
      ball(0.0065, 1.2, 0.9, 0.9, 0, -0.004, 0.06, 0x3a2420),
      ball(0.0082, 0.7, 1, 1, -0.031, 0.009, 0.026, 0x120c0a), ball(0.0082, 0.7, 1, 1, 0.031, 0.009, 0.026, 0x120c0a),
      tint(new THREE.ConeGeometry(0.014, 0.042, 8).rotateZ(0.2).translate(-0.022, 0.048, -0.008), red), tint(new THREE.ConeGeometry(0.014, 0.042, 8).rotateZ(-0.2).translate(0.022, 0.048, -0.008), red),
    ]);
    const plume: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 9; i += 1) {
      const k = i / 8;
      plume.push(ball(0.028 + Math.sin(k * Math.PI * 0.85) * 0.026, 0.8, 1, 1, 0, 0.02 + k * 0.205, -0.03 - Math.sin(k * 2.5) * 0.062 - (k > 0.8 ? (k - 0.8) * 0.12 : 0), i % 3 ? red : 0xb06a34, i + 11));
    }
    this.tail.position.set(0, 0.012, -0.04);
    add(this.tail, plume);
    this.nut = new THREE.Mesh(acornGeometry(), m);
    this.nut.position.set(0, 0.118, 0.088);
    this.nut.visible = false;
    this.body.add(this.head, this.tail, this.nut);
    this.group.add(this.body);
    this.group.position.copy(at);
    this.group.scale.setScalar(1.35);
  }

  feed(): void { this.eating = 7; this.hop = 1; }
  reset(): void { this.eating = 0; this.nut.visible = false; }

  update(dt: number, clock: number, player: THREE.Vector3, calm: boolean): void {
    this.eating = Math.max(0, this.eating - dt);
    this.hop = Math.max(0, this.hop - dt * 1.6);
    this.nut.visible = this.eating > 0;
    this.nut.scale.setScalar(Math.min(1, this.eating / 5 + 0.2));
    const dx = player.x - this.group.position.x;
    const dz = player.z - this.group.position.z;
    const close = Math.hypot(dx, dz) < 3.2;
    const want = this.eating > 0 || close ? Math.atan2(dx, dz) : 0.5 + Math.sin(clock * 0.23) * 1.1;
    const d = Math.atan2(Math.sin(want - this.group.rotation.y), Math.cos(want - this.group.rotation.y));
    this.group.rotation.y += d * Math.min(1, dt * 3);
    this.body.position.y = Math.abs(Math.sin(this.hop * Math.PI * 2)) * this.hop * 0.09;
    this.head.rotation.x = this.eating > 0 && !calm ? 0.2 + Math.sin(clock * 19) * 0.05 : Math.sin(clock * 0.9) * 0.08 - (close ? 0.22 : 0);
    this.head.rotation.y = this.eating > 0 ? 0 : Math.sin(clock * 0.7) * 0.3;
    this.head.rotation.z = close && this.eating <= 0 ? Math.sin(clock * 0.5) * 0.2 : 0;
    this.tail.rotation.x = Math.sin(clock * 2.2) * 0.06 + (this.eating > 0 ? Math.sin(clock * 9) * 0.05 : 0);
  }
}

/** The friends, in the order they come. */
export const FRIENDS: Array<{ name: string; line: string }> = [
  { name: 'rabbits', line: 'Look there, by the porch. Two rabbits came to say hello.' },
  { name: 'a deer', line: 'Well now, a deer has come down to the water.' },
  { name: 'bluebirds', line: 'Bluebirds. A sky likes to have somebody in it.' },
  { name: 'ducks', line: 'Ducks on the lake. That is a fine thing to share an acorn for.' },
];

interface Animal { root: THREE.Group; legs: THREE.Object3D[]; wings: THREE.Object3D[]; x: number; z: number; seed: number }

export class Friends {
  readonly group = new THREE.Group();
  private readonly packs: Animal[][];
  private count = 0;
  private readonly shown = [0, 0, 0, 0];

  constructor(tex: Surfaces) {
    const m = fur(tex);
    const animal = (parts: THREE.BufferGeometry[], x: number, z: number, seed: number, scale: number): Animal => {
      const root = new THREE.Group();
      const mesh = new THREE.Mesh(join(parts), m);
      mesh.castShadow = true;
      root.add(mesh);
      root.scale.setScalar(scale);
      this.group.add(root);
      root.visible = false;
      return { root, legs: [], wings: [], x, z, seed };
    };
    const rabbit = (c: number): THREE.BufferGeometry[] => [
      ball(0.13, 0.85, 0.95, 1.3, 0, 0.13, -0.03, c, 2), ball(0.075, 0.9, 1, 1.1, 0, 0.27, 0.12, c, 3), ball(0.045, 1, 1, 1, 0, 0.15, -0.2, 0xf4efe6),
      ball(0.03, 0.62, 3.1, 0.4, -0.032, 0.4, 0.09, c), ball(0.03, 0.62, 3.1, 0.4, 0.032, 0.4, 0.09, c), ball(0.05, 0.8, 0.5, 1.7, -0.07, 0.03, 0.05, c), ball(0.05, 0.8, 0.5, 1.7, 0.07, 0.03, 0.05, c),
      ball(0.011, 1, 1, 1, -0.06, 0.29, 0.155, 0x15100e), ball(0.011, 1, 1, 1, 0.06, 0.29, 0.155, 0x15100e),
    ];
    const hide = 0xa8794e;
    const deer: THREE.BufferGeometry[] = [
      ball(0.3, 0.72, 0.8, 1.55, 0, 0.95, 0, hide, 4), ball(0.2, 0.7, 0.7, 1.3, 0, 0.88, 0.02, 0xd8bc94, 5), rod(0.09, 0.14, 0.5, 0, 1.27, 0.5, hide, 0.5),
      ball(0.115, 0.8, 0.9, 1.5, 0, 1.55, 0.68, hide, 6), ball(0.05, 1, 0.9, 1, 0, 1.51, 0.85, 0x3a2a22), ball(0.07, 0.45, 1.5, 0.5, -0.13, 1.66, 0.58, hide), ball(0.07, 0.45, 1.5, 0.5, 0.13, 1.66, 0.58, hide),
      ball(0.07, 0.8, 1.1, 0.7, 0, 1.02, -0.47, 0xf4efe6), ball(0.018, 1, 1, 1, -0.088, 1.58, 0.74, 0x120d0b), ball(0.018, 1, 1, 1, 0.088, 1.58, 0.74, 0x120d0b),
    ];
    for (const sx of [-0.12, 0.12]) {
      for (const sz of [-0.32, 0.32]) deer.push(rod(0.05, 0.026, 0.82, sx, 0.42, sz, hide));
      deer.push(rod(0.012, 0.018, 0.36, sx * 0.8, 1.84, 0.56, 0xcdb48c, -0.2, -sx * 3), rod(0.008, 0.012, 0.2, sx * 1.55, 1.93, 0.62, 0xcdb48c, 0.7, 0), rod(0.008, 0.012, 0.18, sx * 1.75, 2.06, 0.5, 0xcdb48c, -0.4, -sx * 2));
    }
    const duck = (c: number): THREE.BufferGeometry[] => [
      ball(0.17, 0.85, 0.62, 1.45, 0, 0.05, 0, 0x9a8a72, 7), ball(0.08, 0.7, 0.6, 1.4, 0, 0.13, -0.24, 0x5a4c3e), rod(0.035, 0.05, 0.17, 0, 0.18, 0.17, 0xe8e0d0), ball(0.075, 0.9, 0.95, 1.05, 0, 0.29, 0.2, c, 8), ball(0.035, 0.9, 0.4, 1.7, 0, 0.27, 0.3, 0xd8a03a),
    ];
    const bird = (seed: number): Animal => {
      const a = animal([ball(0.1, 0.75, 0.75, 1.5, 0, 0, 0, 0x3f72c0, 9), ball(0.075, 0.8, 0.7, 1.2, 0, -0.03, 0.03, 0xd08448), ball(0.062, 1, 1, 1, 0, 0.05, 0.15, 0x3f72c0), rod(0.001, 0.014, 0.05, 0, 0.045, 0.225, 0x2a2420, Math.PI / 2), tint(new THREE.BoxGeometry(0.07, 0.01, 0.18).translate(0, 0.01, -0.2), 0x33589a)], 0, 0, seed, 1.7);
      for (const s of [-1, 1]) {
        const wing = new THREE.Mesh(tint(new THREE.SphereGeometry(0.1, 12, 8).scale(1.9, 0.1, 0.85).translate(s * 0.19, 0, 0), 0x355f9f, 0.2), m);
        a.root.add(wing);
        a.wings.push(wing);
      }
      return a;
    };
    this.packs = [
      [animal(rabbit(0x9a8468), -1.6, -11.2, 1, 1.25), animal(rabbit(0xcdbda4), -0.2, -12, 2, 1.1)],
      [animal(deer, 9.5, -40.5, 3, 1.6)],
      [bird(4), bird(5), bird(6), bird(7), bird(8)],
      [animal(duck(0x2f6a4c), 0, 0, 9, 2.1), animal(duck(0x8a6a4a), 0, 0, 10, 1.9), animal(duck(0x8a6a4a), 0, 0, 11, 1.2)],
    ];
  }

  get many(): number { return this.count; }
  clear(): void { this.count = 0; this.shown.fill(0); for (const pack of this.packs) for (const a of pack) a.root.visible = false; }
  /** Invite the next friend. Returns its number, or -1 when all of them are here. */
  invite(): number {
    if (this.count >= this.packs.length) return -1;
    this.count += 1;
    return this.count - 1;
  }
  /** Where a pack is, for a sparkle. */
  where(pack: number, out: THREE.Vector3): THREE.Vector3 { return this.packs[pack][0].root.getWorldPosition(out); }

  update(dt: number, clock: number, calm: boolean): void {
    this.packs.forEach((pack, i) => {
      const here = i < this.count;
      this.shown[i] = Math.min(1, this.shown[i] + (here ? dt * 0.7 : 0));
      if (!here) return;
      const grow = this.shown[i];
      pack.forEach((a, n) => {
        a.root.visible = true;
        const base = i === 2 ? 1.7 : i === 0 ? 1.2 : i === 1 ? 1.6 : n === 2 ? 1.25 : 2;
        a.root.scale.setScalar(base * grow * grow * (3 - 2 * grow));
        if (i === 0) {
          // A few hops, then a while of nothing much.
          const cycle = clock * 0.16 + a.seed * 0.43;
          const part = cycle % 1;
          const leg = Math.floor(cycle);
          const go = part < 0.35 ? part / 0.35 : 1;
          const at = (k: number): [number, number] => [a.x + Math.sin(k * 2.3 + a.seed) * 1.9, a.z + Math.cos(k * 1.7 + a.seed) * 1.3];
          const [x0, z0] = at(leg);
          const [x1, z1] = at(leg + 1);
          const x = x0 + (x1 - x0) * go;
          const z = z0 + (z1 - z0) * go;
          a.root.position.set(x, groundAt(x, z) + (go < 1 && !calm ? Math.abs(Math.sin(go * Math.PI * 4)) * 0.2 : 0), z);
          a.root.rotation.y = Math.atan2(x1 - x0, z1 - z0);
        } else if (i === 1) {
          a.root.position.set(a.x, groundAt(a.x, a.z) - 0.03, a.z);
          a.root.rotation.set(Math.max(0, Math.sin(clock * 0.21)) * 0.1, -1.9 + Math.sin(clock * 0.11) * 0.3, 0);
        } else if (i === 2) {
          const t = clock * 0.32 + n * 0.23;
          const r = 13 + n * 1.3;
          a.root.position.set(Math.cos(t) * r + 1, 4.6 + Math.sin(t * 2.3 + n) * 1.5 + n * 0.35, -31 + Math.sin(t) * r * 0.75);
          a.root.rotation.set(0, Math.atan2(-Math.sin(t), Math.cos(t) * 0.75), 0.25);
          const flap = calm ? 0.2 : Math.sin(clock * 13 + n * 1.7) * 0.75;
          a.wings[0].rotation.z = -flap;
          a.wings[1].rotation.z = flap;
        } else {
          const t = clock * 0.07 - n * 0.14;
          a.root.position.set(LAKE.x + Math.cos(t) * LAKE.rx * 0.5, LAKE.level + Math.sin(clock * 1.3 + n) * 0.03, LAKE.z + Math.sin(t) * LAKE.rz * 0.5);
          a.root.rotation.set(0, Math.atan2(-Math.sin(t) * LAKE.rx, Math.cos(t) * LAKE.rz), Math.sin(clock * 1.1 + n) * 0.04);
        }
      });
    });
  }
}
