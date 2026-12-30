// The painted things as solid things: firs, leafy trees, clouds, mountains,
// cabins and wildflowers. Each kind is a few instanced meshes; a new one grows
// out of the ground over a moment. When a batch of meshes is full another is
// made, so nothing the player has painted ever gives up its place.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Season } from './colour';
import { groundAt, type Circle } from './place';
import type { Surfaces } from './textures';
import { MOUNTAIN_FOOT, type Kind, type Thing } from './things';
import { clamp, fbm, join, lumpy, makeRng, noise, tint } from './util';

interface Part { mesh: THREE.InstancedMesh; tinted: boolean }
/** Makes the meshes for the next batch. `more` is false for the first one. */
type MakeBatch = (more: boolean) => Part[];
interface Grown { thing: Thing; age: number; turn: number; matrix: THREE.Matrix4 }

const GROW = 1.5;
/** How far off the ground leaves must hang to walk under them. */
const HEAD = 2.05;
/** Seconds a planted acorn takes to become a tree in dry weather. Rain makes it quicker. */
export const OAK_GROW = 120;
const white = new THREE.Color(0xffffff);
const tone = new THREE.Color();

class Grove {
  readonly grown: Grown[] = [];
  private readonly batches: Part[][] = [];
  private moving = false;
  /** Everything in the grove a little larger, for flowers after rain. */
  private swell = 1;
  private lift = 1;

  constructor(private readonly make: MakeBatch, private readonly cap: number, private readonly shape: (t: Thing, k: number, out: THREE.Vector3) => void, private readonly seconds = GROW) { this.batch(0); }

  /** The meshes that hold batch `n`, made when first needed and kept for the next day. */
  private batch(n: number): Part[] {
    while (this.batches.length <= n) {
      const parts = this.make(this.batches.length > 0);
      for (const p of parts) { p.mesh.count = 0; p.mesh.frustumCulled = false; }
      this.batches.push(parts);
    }
    return this.batches[n];
  }

  clear(): void {
    this.grown.length = 0;
    this.lift = 1;
    for (const parts of this.batches) for (const p of parts) p.mesh.count = 0;
  }

  fill(swell: number): void { if (Math.abs(swell - this.swell) > 0.004) { this.swell = swell; this.moving = true; for (const g of this.grown) if (g.age > this.seconds) g.age = this.seconds; } }

  /** Things in petal paint hold on to the light as the day goes. */
  shine(lift: number): void {
    if (Math.abs(lift - this.lift) < 0.03) return;
    this.lift = lift;
    this.grown.forEach((g, i) => {
      if (!g.thing.shine) return;
      for (const p of this.batches[Math.floor(i / this.cap)]) if (p.tinted) { p.mesh.setColorAt(i % this.cap, tone.copy(g.thing.color).addScalar(0.06).multiplyScalar(lift)); if (p.mesh.instanceColor) p.mesh.instanceColor.needsUpdate = true; }
    });
  }

  add(thing: Thing, still: boolean): void {
    const i = this.grown.length;
    const slot = i % this.cap;
    this.grown.push({ thing, age: still ? this.seconds : 0, turn: thing.kind === 'cabin' ? ((thing.seed % 7) - 3) * 0.16 : thing.kind === 'cloud' ? ((thing.seed % 7) - 3) * 0.12 : thing.kind === 'mountain' ? (thing.seed % 13) * 0.48 : (thing.seed * 2.399) % 6.28, matrix: new THREE.Matrix4() });
    for (const p of this.batch(Math.floor(i / this.cap))) {
      p.mesh.count = slot + 1;
      p.mesh.setColorAt(slot, p.tinted ? thing.color : white);
      if (p.mesh.instanceColor) p.mesh.instanceColor.needsUpdate = true;
    }
    if (thing.shine) this.lift = 0;
    this.moving = true;
  }

  private readonly at = new THREE.Vector3();
  private readonly scale = new THREE.Vector3();
  private readonly spin = new THREE.Quaternion();
  private static readonly axis = new THREE.Vector3(0, 1, 0);

  update(dt: number, clock: number, calm: boolean, drift: number): void {
    if (!this.moving && drift === 0) return;
    this.moving = false;
    this.grown.forEach((g, i) => {
      if (drift === 0 && g.age > this.seconds) return;
      g.age += dt;
      if (g.age < this.seconds) this.moving = true;
      const k = clamp(g.age / this.seconds, 0, 1);
      // Up quickly, a little too far, and settle.
      // A planted acorn is up in a breath, then takes its time.
      const eased = this.seconds > GROW ? 0.15 * clamp(g.age * 1.1, 0, 1) + 0.85 * k * k * (3 - 2 * k) : calm ? k * k * (3 - 2 * k) : 1 - Math.pow(1 - k, 3) * Math.cos(k * 7);
      this.shape(g.thing, Math.max(0.001, eased) * this.swell, this.scale);
      this.at.copy(g.thing.pos);
      if (g.thing.kind === 'mountain') this.at.y = MOUNTAIN_FOOT;
      if (g.thing.island) this.at.y -= 0.05;
      if (drift > 0) { this.at.x += Math.sin(clock * 0.03 + g.thing.seed) * drift * (g.thing.mist ? 0.15 : 1); this.at.y += Math.sin(clock * 0.11 + g.thing.seed * 2) * drift * 0.05; }
      this.spin.setFromAxisAngle(Grove.axis, g.turn);
      g.matrix.compose(this.at, this.spin, this.scale);
      for (const p of this.batches[Math.floor(i / this.cap)]) { p.mesh.setMatrixAt(i % this.cap, g.matrix); p.mesh.instanceMatrix.needsUpdate = true; }
    });
  }
}

/** Shapes laid down once and left there: the dark patches and the islands. It grows by whole batches too. */
class Laid {
  private readonly meshes: THREE.InstancedMesh[] = [];
  private count = 0;

  constructor(private readonly make: () => THREE.InstancedMesh, private readonly cap: number) {}

  clear(): void { this.count = 0; for (const m of this.meshes) m.count = 0; }

  add(matrix: THREE.Matrix4): void {
    const n = Math.floor(this.count / this.cap);
    if (n === this.meshes.length) { const made = this.make(); made.frustumCulled = false; this.meshes.push(made); }
    const slot = this.count % this.cap;
    this.meshes[n].setMatrixAt(slot, matrix);
    this.meshes[n].count = slot + 1;
    this.meshes[n].instanceMatrix.needsUpdate = true;
    this.count += 1;
  }
}

/** Small pointed leaves standing off a surface, so a crown ends in leaves and not in a smooth edge. */
function leaves(points: Array<{ at: THREE.Vector3; out: THREE.Vector3; shade: number }>, size: number, long: number, seed: number): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const at: number[] = [];
  const facing: number[] = [];
  const uv: number[] = [];
  const color: number[] = [];
  const side = new THREE.Vector3();
  const tip = new THREE.Vector3();
  for (const p of points) {
    side.set(rand() - 0.5, rand() - 0.5, rand() - 0.5).cross(p.out).normalize();
    tip.copy(p.out).multiplyScalar(0.5).addScaledVector(side.clone().cross(p.out), 0.9 * (rand() - 0.2)).normalize();
    const s = size * (0.7 + rand() * 0.6);
    const base = p.at.clone().addScaledVector(p.out, -s * 0.25);
    const mid = base.clone().addScaledVector(tip, s * long * 0.5);
    const [l, r, end] = [mid.clone().addScaledVector(side, -s * 0.42), mid.clone().addScaledVector(side, s * 0.42), base.clone().addScaledVector(tip, s * long)];
    const c = p.shade * (0.84 + rand() * 0.4);
    for (const v of [base, l, end, base, end, r]) { at.push(v.x, v.y, v.z); facing.push(p.out.x, p.out.y, p.out.z); uv.push(v.x * 3, v.y * 3); color.push(c * 1.02, c, c * 0.88); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(facing, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  return g;
}

function firShape(snow: boolean): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const rand = makeRng(9);
  const layers = 7;
  for (let i = 0; i < layers; i += 1) {
    const k = i / (layers - 1);
    const radius = 0.3 - k * 0.24;
    const height = 0.3 - k * 0.1;
    const g = new THREE.ConeGeometry(radius, height, 14, 3, true);
    const p = g.attributes.position;
    const color = new Float32Array(p.count * 3);
    for (let n = 0; n < p.count; n += 1) {
      const down = clamp(0.5 - p.getY(n) / height, 0, 1);
      const a = Math.atan2(p.getZ(n), p.getX(n));
      const lobe = Math.sin(a * 7 + i * 2.1) * 0.5 + 0.5;
      const push = 1 + (lobe - 0.5) * 0.42 * down + (rand() - 0.5) * 0.08;
      p.setXYZ(n, p.getX(n) * push, p.getY(n) - down * down * (0.05 + lobe * 0.05), p.getZ(n) * push);
      const shade = 0.52 + lobe * 0.35 * down + down * 0.22 + k * 0.1;
      const frost = snow && down < 0.86 ? 0.75 : 0;
      color[n * 3] = shade * (1.02 - frost) + frost * 8;
      color[n * 3 + 1] = shade * (1.02 - frost) + frost * 4;
      color[n * 3 + 2] = shade * (0.96 - frost) + frost * 5.2;
    }
    g.setAttribute('color', new THREE.BufferAttribute(color, 3));
    g.translate(0, 0.3 + k * 0.6, 0);
    g.rotateY(i * 0.7);
    g.computeVertexNormals();
    parts.push(g);
    // Twigs hang past the edge of each tier.
    const rim: Array<{ at: THREE.Vector3; out: THREE.Vector3; shade: number }> = [];
    const many = Math.round(26 - k * 14);
    for (let n = 0; n < many; n += 1) {
      const a = (n / many) * Math.PI * 2 + rand() * 0.2;
      const in1 = 0.72 + rand() * 0.3;
      const out = new THREE.Vector3(Math.cos(a), -0.35, Math.sin(a)).normalize();
      rim.push({ at: new THREE.Vector3(Math.cos(a) * radius * in1, 0.3 + k * 0.6 - height * (in1 - 0.5) - 0.03, Math.sin(a) * radius * in1), out, shade: snow ? 1.5 : 0.82 + k * 0.14 });
    }
    parts.push(leaves(rim, 0.05 - k * 0.018, 1.7, i + 60));
  }
  return join(parts);
}

/** `fine` is how smooth each clump is. Batches after the first are plainer: by then the wood is thick. */
function crownShape(fine: number): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const rand = makeRng(21);
  const blobs: Array<[number, number, number, number]> = [[0, 0.72, 0, 0.26], [0.2, 0.62, 0.05, 0.19], [-0.19, 0.6, 0.08, 0.2], [0.04, 0.58, -0.2, 0.19], [-0.05, 0.6, 0.21, 0.18], [0.1, 0.86, -0.04, 0.16], [-0.12, 0.8, -0.08, 0.17]];
  for (const [x, y, z, r] of blobs) {
    const g = lumpy(new THREE.IcosahedronGeometry(r, fine), 0.75, 11, Math.floor(rand() * 90));
    const p = g.attributes.position;
    const color = new Float32Array(p.count * 3);
    for (let n = 0; n < p.count; n += 1) {
      const s = 0.72 + (p.getY(n) / r) * 0.24 + (noise(p.getX(n) * 40, p.getZ(n) * 40 + p.getY(n) * 30) - 0.5) * 0.4;
      color.set([s, s, s * 0.94], n * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(color, 3));
    const spots: Array<{ at: THREE.Vector3; out: THREE.Vector3; shade: number }> = [];
    for (let n = 0; n < 64; n += 1) {
      const v = Math.floor(rand() * p.count);
      const out = new THREE.Vector3().fromBufferAttribute(g.attributes.normal, v);
      spots.push({ at: new THREE.Vector3().fromBufferAttribute(p, v).add(new THREE.Vector3(x, y, z)), out, shade: 0.8 + out.y * 0.26 });
    }
    parts.push(leaves(spots, 0.056, 1.5, Math.round(r * 1000)));
    g.translate(x, y, z);
    parts.push(g);
  }
  return join(parts);
}

/** A cloud is a heap of soft puffs that always face the eye. Each keeps its middle, its reach and how high it sits. */
function cloudShape(): THREE.BufferGeometry {
  const rand = makeRng(33);
  const at: number[] = [];
  const off: number[] = [];
  const uv: number[] = [];
  const color: number[] = [];
  const index: number[] = [];
  const count = 26;
  for (let i = 0; i < count; i += 1) {
    const x = ((i * 0.618) % 1 - 0.5) * 1.75;
    const crown = 1 - Math.abs(x) * 0.95;
    const high = i < 9 ? 0 : rand() * crown;
    const r = (0.24 + crown * 0.22) * (0.8 + rand() * 0.45) * (1 - high * 0.25);
    const y = 0.16 + high * 0.46;
    const z = (rand() - 0.5) * 0.35;
    const flip = rand() < 0.5 ? 1 : 0;
    const lit = 0.74 + high * 0.24;
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      at.push(x, y, z);
      off.push(sx * r * 1.3, sy * r, high);
      uv.push(flip ? (1 - sx) / 2 : (1 + sx) / 2, (1 + sy) / 2);
      color.push(lit, lit, lit);
    }
    const n = i * 4;
    index.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(at.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute('aOff', new THREE.Float32BufferAttribute(off, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  g.setIndex(index);
  return g;
}

function mountainShape(): THREE.BufferGeometry {
  const g = new THREE.ConeGeometry(1.08, 1, 72, 34, true);
  g.translate(0, 0.5, 0);
  const p = g.attributes.position;
  const color = new Float32Array(p.count * 3);
  for (let n = 0; n < p.count; n += 1) {
    const x = p.getX(n);
    const y = p.getY(n);
    const z = p.getZ(n);
    const a = Math.atan2(z, x);
    const down = 1 - y;
    const ridge = 1 - Math.abs(noise((Math.cos(a) + 2) * 4.2 + y * 1.4, (Math.sin(a) + 2) * 4.2) * 2 - 1);
    const fine = fbm(x * 13 + 40, z * 13 + y * 9 + 40, 3) - 0.5;
    const push = 1 + (ridge - 0.5) * 0.5 * Math.min(1, down * 3) + fine * 0.16;
    p.setXYZ(n, x * push, y + (n > 72 ? fine * 0.09 * Math.min(1, down * 5) : 0), z * push);
    const snowline = 0.52 + (ridge - 0.5) * -0.36 + fine * 0.3;
    const snow = y > snowline ? 1 : 0;
    const rock = 0.5 + ridge * 0.3 + fine * 0.5;
    const s = snow ? 1.5 + ridge * 0.2 : rock;
    color.set([s * (snow ? 1.02 : 0.98), s, s * 1.04], n * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(color, 3));
  g.computeVertexNormals();
  return g;
}

function cabinShapes(): { walls: THREE.BufferGeometry; roof: THREE.BufferGeometry; rest: THREE.BufferGeometry; glass: THREE.BufferGeometry } {
  const walls: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 7; i += 1) {
    const y = 0.05 + i * 0.075;
    for (const z of [-0.33, 0.33]) walls.push(new THREE.CylinderGeometry(0.042, 0.042, 1.06, 7).rotateZ(Math.PI / 2).translate(0, y, z));
    for (const x of [-0.47, 0.47]) walls.push(new THREE.CylinderGeometry(0.042, 0.042, 0.76, 7).rotateX(Math.PI / 2).translate(x, y + 0.036, 0));
  }
  walls.push(new THREE.BoxGeometry(0.92, 0.56, 0.64).translate(0, 0.28, 0));
  for (const x of [-0.46, 0.46]) {
    const gable = new THREE.CylinderGeometry(0.001, 0.42, 0.3, 4, 1).rotateY(Math.PI / 4).scale(0.06, 1, 1.12).translate(x, 0.7, 0);
    walls.push(gable);
  }
  const rest: THREE.BufferGeometry[] = [];
  const roof: THREE.BufferGeometry[] = [];
  for (const side of [-1, 1]) {
    roof.push(tint(new THREE.BoxGeometry(1.2, 0.045, 0.6).rotateX(side * 0.68).translate(0, 0.7, side * 0.22), 0xffffff, 0.2));
    for (let i = 0; i < 3; i += 1) roof.push(tint(new THREE.BoxGeometry(1.22, 0.03, 0.02).rotateX(side * 0.68).translate(0, 0.84 - i * 0.115, side * (0.085 + i * 0.145)), 0xc4c4c4));
  }
  rest.push(tint(new THREE.BoxGeometry(0.15, 0.5, 0.15).translate(0.28, 0.93, 0.05), 0x8d8478, 0.25));
  rest.push(tint(new THREE.BoxGeometry(0.17, 0.36, 0.03).translate(-0.2, 0.19, 0.375), 0x4a2d1c));
  rest.push(tint(new THREE.BoxGeometry(0.42, 0.05, 0.2).translate(-0.2, 0.015, 0.47), 0x7c5a3c));
  for (const x of [0.15, 0.33]) rest.push(tint(new THREE.BoxGeometry(0.03, 0.2, 0.03).translate(x - 0.09, 0.3, 0.382), 0xd9ccb0));
  const glass = [new THREE.BoxGeometry(0.17, 0.17, 0.02).translate(0.16, 0.3, 0.378), new THREE.BoxGeometry(0.02, 0.17, 0.17).translate(0.512, 0.3, 0), new THREE.BoxGeometry(0.02, 0.17, 0.17).translate(-0.512, 0.3, 0)];
  return { walls: join(walls), roof: join(roof), rest: join(rest), glass: join(glass) };
}

function flowerShapes(eye: number): { heads: THREE.BufferGeometry; stems: THREE.BufferGeometry } {
  const heads: THREE.BufferGeometry[] = [];
  const stems: THREE.BufferGeometry[] = [];
  const rand = makeRng(12);
  for (let i = 0; i < 34; i += 1) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand());
    const h = 0.1 + rand() * 0.13;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    stems.push(tint(new THREE.CylinderGeometry(0.003, 0.0055, h, 4, 1, true).translate(x, h / 2, z), 0x6d9247, 0.3, i + 1));
    // Two leaves at the foot, and six petals round an eye.
    for (const s of [0, 2.4]) {
      const out = new THREE.Vector3(Math.cos(a + s), 0.6, Math.sin(a + s)).normalize();
      stems.push(tint(leaves([{ at: new THREE.Vector3(x, h * 0.12, z), out, shade: 1 }], 0.03, 2.6, i * 3 + 1), 0x73994c, 0.3, i + 3));
    }
    const lean = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((rand() - 0.5) * 0.8, rand() * 6, (rand() - 0.5) * 0.8)).setPosition(x, h, z);
    const shade = 0.86 + rand() * 0.3;
    for (let n = 0; n < 6; n += 1) {
      const petal = new THREE.CircleGeometry(0.0165, 5).scale(1.35, 0.85, 1).translate(0.0235, 0, 0).rotateX(-Math.PI / 2).rotateZ(0.32).rotateY(n * 1.0472);
      heads.push(tint(petal.applyMatrix4(lean), new THREE.Color().setScalar(shade * (n % 2 ? 1 : 0.92))));
    }
    heads.push(tint(new THREE.IcosahedronGeometry(0.0095, eye).applyMatrix4(lean).translate(0, 0.004, 0), 0xffd76a));
  }
  const [head, stem] = [join(heads), join(stems)];
  // Small enough to be lit as the meadow is.
  for (const g of [head, stem]) for (let n = 0; n < g.attributes.normal.count; n += 1) { g.attributes.normal.setXYZ(n, 0, 1, 0); g.attributes.uv.setXY(n, 0.31, 0.62); }
  return { heads: head, stems: stem };
}

export class Groves {
  readonly group = new THREE.Group();
  private readonly groves: Record<Kind, Grove>;
  /** Trees that came up from planted acorns. */
  private readonly oaks: Grove;
  private readonly firs: Array<{ mesh: THREE.InstancedMesh; snow: boolean }> = [];
  private snowy = false;
  private readonly glass: THREE.MeshStandardMaterial;
  private readonly roof: THREE.MeshStandardMaterial;
  private readonly cloudMaterial: THREE.MeshStandardMaterial;
  private readonly patches: Laid;
  private readonly mounds: Laid;
  private readonly moundMaterial: THREE.MeshStandardMaterial;
  private readonly wind = { value: 0 };
  private readonly through = { value: new THREE.Color() };
  private readonly foot = { value: new THREE.Color() };

  constructor(kit: Kit, tex: Surfaces) {
    const leafy = (rough: number): THREE.MeshStandardMaterial => {
      const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.7, side: THREE.DoubleSide });
      m.onBeforeCompile = (shader) => {
        shader.uniforms.uWind = this.wind;
        shader.uniforms.uThrough = this.through;
        shader.vertexShader = `uniform float uWind;\n${shader.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n  float sway = sin(uWind * 1.3 + instanceMatrix[3][0] * 0.21 + instanceMatrix[3][2] * 0.17) * 0.022 * position.y * position.y;\n  transformed.x += sway;\n  transformed.z += sway * 0.6 + sin(uWind * 3.1 + position.x * 9.0) * 0.004 * position.y;');
        // Daylight comes through leaves, so the shade under a tree is green and not black.
        shader.fragmentShader = `uniform vec3 uThrough;\n${shader.fragmentShader}`
          .replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0;\nvec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;')
          .replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * uThrough;\n#include <opaque_fragment>');
      };
      return m;
    };
    const bark = new THREE.MeshStandardMaterial({ color: 0x6b4c34, roughness: 0.95, map: tex.bark, bumpMap: tex.bark, bumpScale: 2 });
    const make = (g: THREE.BufferGeometry, m: THREE.Material, cap: number, cast: boolean, tinted: boolean): Part => {
      const mesh = new THREE.InstancedMesh(g, m, cap);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      this.group.add(mesh);
      return { mesh, tinted };
    };
    const even = (t: Thing, k: number, out: THREE.Vector3): void => { out.setScalar(t.size * k); };

    const firMaterial = leafy(0.92);
    const firGreen = firShape(false);
    const firWhite = firShape(true);
    const firTrunk = new THREE.CylinderGeometry(0.018, 0.034, 0.5, 7).translate(0, 0.25, 0);
    const firBatch: MakeBatch = () => {
      const parts = [make(firGreen, firMaterial, 90, true, true), make(firWhite, firMaterial, 90, true, true), make(firTrunk, bark, 90, true, false)];
      parts.slice(0, 2).forEach(({ mesh }, i) => { this.firs.push({ mesh, snow: i === 1 }); mesh.visible = this.snowy === (i === 1); });
      return parts;
    };
    const trunk = join([new THREE.CylinderGeometry(0.022, 0.045, 0.6, 8).translate(0, 0.3, 0), new THREE.CylinderGeometry(0.01, 0.018, 0.3, 6).translate(0, 0.15, 0).rotateZ(0.6).translate(0, 0.36, 0), new THREE.CylinderGeometry(0.01, 0.018, 0.3, 6).translate(0, 0.15, 0).rotateZ(-0.65).translate(0, 0.33, 0)]);
    this.cloudMaterial = new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, map: tex.puff, emissive: 0xffffff, emissiveIntensity: 0.2, transparent: true, depthWrite: false });
    this.cloudMaterial.onBeforeCompile = (shader) => {
      shader.vertexShader = `attribute vec3 aOff; varying float vHigh;\n${shader.vertexShader}`.replace('#include <project_vertex>', `vHigh = aOff.z;
  vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(transformed, 1.0);
  mvPosition.xy += aOff.xy * vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz) * 1.25);
  gl_Position = projectionMatrix * mvPosition;`);
      // Each puff is lit as a ball, and the whole heap from above.
      shader.fragmentShader = `varying float vHigh;\n${shader.fragmentShader}`.replace('#include <normal_fragment_begin>', `float faceDirection = 1.0;
vec2 ball = vMapUv * 2.0 - 1.0;
vec3 sky = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
vec3 normal = normalize(vec3(ball * 0.75, sqrt(max(0.0, 1.0 - dot(ball, ball))) * 0.6 + 0.1) + sky * (0.25 + vHigh * 0.7));
vec3 nonPerturbedNormal = normal;`);
    };
    const rock = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 2 });
    rock.onBeforeCompile = (shader) => {
      // The foot of a mountain is the same green as the hills it stands among, in tongues that run up its hollows.
      shader.uniforms.uFoot = this.foot;
      shader.vertexShader = `varying vec3 vRise;\n${shader.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vRise = position;');
      shader.fragmentShader = `uniform vec3 uFoot; varying vec3 vRise;\n${shader.fragmentShader}`.replace('#include <color_fragment>', `#include <color_fragment>
  float tongue = sin(vRise.x * 21.0 + vRise.z * 13.0) * 0.03 + sin(vRise.z * 37.0 - vRise.x * 17.0) * 0.02;
  diffuseColor.rgb = mix(diffuseColor.rgb, uFoot * (0.75 + 0.4 * fract(sin(dot(floor(vRise.xz * 60.0), vec2(12.9, 78.2))) * 437.5)), smoothstep(0.36, 0.22, vRise.y + tongue));`);
    };
    const c = cabinShapes();
    const log = new THREE.MeshStandardMaterial({ roughness: 0.88, map: tex.wood, bumpMap: tex.wood, bumpScale: 1.5 });
    const plain = new THREE.MeshStandardMaterial({ roughness: 0.85, vertexColors: true, map: tex.wood, bumpMap: tex.wood, bumpScale: 1.5 });
    this.roof = new THREE.MeshStandardMaterial({ color: 0x5d463c, roughness: 0.88, vertexColors: true, map: tex.wood, bumpMap: tex.wood, bumpScale: 1.5 });
    this.glass = new THREE.MeshStandardMaterial({ color: 0x2c2a26, roughness: 0.25, map: tex.fleck, emissive: 0xffb04a, emissiveIntensity: 0.5 });
    const flowers = [flowerShapes(1), flowerShapes(0)];
    const crowns = [crownShape(3), crownShape(2)];
    const cloud = cloudShape();
    const mountain = mountainShape();
    const leaves = leafy(0.85);
    const petal = leafy(0.7);
    this.groves = {
      fir: new Grove(firBatch, 90, (t, k, out) => out.set(t.size * k * 1.05, t.size * k, t.size * k * 1.05)),
      leaf: new Grove((more) => [make(crowns[more ? 1 : 0], leaves, 80, true, true), make(trunk, bark, 80, true, false)], 80, (t, k, out) => out.set(t.size * k * 1.12, t.size * k, t.size * k * 1.12)),
      cloud: new Grove(() => [make(cloud, this.cloudMaterial, 30, false, true)], 30, (t, k, out) => out.set(t.size * k, t.size * k * (t.mist ? 0.4 : 0.72), t.size * k * 0.8)),
      mountain: new Grove(() => [make(mountain, rock, 16, false, true)], 16, (t, k, out) => out.set(t.size * (0.5 + 0.5 * k), t.size * k, t.size * (0.5 + 0.5 * k) * 0.8)),
      cabin: new Grove(() => [make(c.walls, log, 14, true, true), make(c.roof, this.roof, 14, true, false), make(c.rest, plain, 14, true, false), make(c.glass, this.glass, 14, false, false)], 14, even),
      flower: new Grove((more) => [make(flowers[more ? 1 : 0].heads, petal, 70, false, true), make(flowers[more ? 1 : 0].stems, petal, 70, false, false)], 70, (t, k, out) => out.set(t.size * k, t.size * k * 1.15, t.size * k)),
    };

    this.oaks = new Grove(() => [make(crowns[0], leaves, 24, true, true), make(trunk, bark, 24, true, false)], 24, (t, k, out) => out.set(t.size * k * 1.2, t.size * k * 1.25, t.size * k * 1.2), OAK_GROW);

    const patchMaterial = new THREE.MeshBasicMaterial({ map: tex.patch, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const flat = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.patches = new Laid(() => {
      const mesh = new THREE.InstancedMesh(flat, patchMaterial, 220);
      this.group.add(mesh);
      return mesh;
    }, 220);
    this.moundMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, map: tex.ground, bumpMap: tex.ground, bumpScale: 3 });
    const mound = lumpy(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0.4, 2, 5);
    this.mounds = new Laid(() => {
      const mesh = new THREE.InstancedMesh(mound, this.moundMaterial, 40);
      mesh.receiveShadow = true;
      this.group.add(mesh);
      return mesh;
    }, 40);
  }

  clear(season: Season, grass: THREE.Color, far: THREE.Color): void {
    this.foot.value.copy(far);
    this.roof.color.set(season === 'winter' ? 0xf0f5fb : 0x5d463c);
    this.snowy = season === 'winter';
    for (const f of this.firs) f.mesh.visible = f.snow === this.snowy;
    for (const g of [this.groves.fir, this.groves.leaf, this.groves.cloud, this.groves.mountain, this.groves.cabin, this.groves.flower, this.oaks]) g.clear();
    this.patches.clear();
    this.mounds.clear();
    this.moundMaterial.color.copy(grass);
  }

  /** An acorn in the ground. It is a sapling at once and a tree by and by. */
  plant(t: Thing): void { this.oaks.add(t, false); }
  /** Planted trees that have finished growing. */
  get full(): Thing[] { return this.oaks.grown.filter((g) => g.age >= OAK_GROW).map((g) => g.thing); }
  get flowers(): Thing[] { return this.groves.flower.grown.map((g) => g.thing); }
  get shining(): Thing[] { return [this.groves.fir, this.groves.leaf, this.groves.cloud, this.groves.mountain, this.groves.cabin, this.groves.flower, this.oaks].flatMap((g) => g.grown.filter((x) => x.thing.shine).map((x) => x.thing)); }

  add(t: Thing, still: boolean): void {
    this.groves[t.kind].add(t, still);
    this.ground(t);
  }

  /** The dark patch under a thing, and the island under one that stands in the lake. */
  ground(t: Thing): void {
    const m = new THREE.Matrix4();
    if (t.kind === 'fir' || t.kind === 'leaf' || t.kind === 'cabin') {
      // A dark patch at the foot, laid along the slope.
      const e = 0.6;
      const normal = new THREE.Vector3(groundAt(t.pos.x - e, t.pos.z) - groundAt(t.pos.x + e, t.pos.z), 2 * e, groundAt(t.pos.x, t.pos.z - e) - groundAt(t.pos.x, t.pos.z + e)).normalize();
      if (t.island) normal.set(0, 1, 0);
      const w = t.size * (t.kind === 'cabin' ? 1.9 : 1.05);
      m.compose(new THREE.Vector3(t.pos.x, t.pos.y + 0.07 + t.distance * 0.0015, t.pos.z), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal), new THREE.Vector3(w, 1, w));
      this.patches.add(m);
    }
    if (t.island) {
      const w = t.size * 0.85;
      m.compose(new THREE.Vector3(t.pos.x, -6.35, t.pos.z), new THREE.Quaternion(), new THREE.Vector3(w, 0.62, w * 0.8));
      this.mounds.add(m);
    }
  }

  /** Trunks and cabin walls the player walks around. */
  solids(near: THREE.Vector3): Circle[] {
    const out: Circle[] = [];
    for (const g of [this.groves.fir, this.groves.leaf, this.groves.cabin, this.oaks]) for (const { thing, matrix } of g.grown) {
      if (Math.abs(thing.pos.x - near.x) > 9 || Math.abs(thing.pos.z - near.z) > 9) continue;
      const wide = Math.hypot(matrix.elements[0], matrix.elements[2]);
      const tall = matrix.elements[5];
      // Under a tall crown the player walks up to the trunk. Branches at head height keep them outside.
      const r = thing.kind === 'cabin' ? thing.size * 0.56 : thing.kind === 'fir' ? Math.min(wide * 0.25, 2.4) : tall * 0.36 < HEAD ? wide * 0.42 : wide * 0.05;
      out.push({ x: thing.pos.x, z: thing.pos.z, r });
    }
    return out;
  }

  /** Leafy trees, painted and planted. */
  get leafy(): Thing[] { return [...this.groves.leaf.grown, ...this.oaks.grown.filter((g) => g.age >= OAK_GROW)].map((g) => g.thing); }
  get cabins(): Thing[] { return this.groves.cabin.grown.map((g) => g.thing); }

  update(dt: number, clock: number, calm: boolean, dusk: number, sky: THREE.Color, rain: number, damp: number): void {
    this.wind.value = clock * (calm ? 0.4 : 1);
    this.glass.emissiveIntensity = 0.25 + dusk * 2.4;
    this.cloudMaterial.emissive.copy(sky);
    this.through.value.copy(sky).multiplyScalar(0.2 * (1 - dusk * 0.8));
    this.groves.fir.update(dt, clock, calm, 0);
    this.groves.leaf.update(dt, clock, calm, 0);
    this.groves.cloud.update(dt, clock, calm, calm ? 1 : 5);
    this.groves.mountain.update(dt, clock, calm, 0);
    this.groves.cabin.update(dt, clock, calm, 0);
    this.groves.flower.fill(1 + damp * 0.4);
    this.groves.flower.update(dt, clock, calm, 0);
    this.oaks.update(dt * (1 + rain * 4), clock, calm, 0);
    for (const g of [this.groves.fir, this.groves.leaf, this.groves.cloud, this.groves.mountain, this.groves.cabin, this.groves.flower, this.oaks]) g.shine(1.15 + dusk * 2.2);
  }
}
