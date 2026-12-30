// The painted things as solid things: firs, leafy trees, clouds, mountains,
// cabins and wildflowers. Each kind is a few instanced meshes; a new one grows
// out of the ground over a moment.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Season } from './colour';
import { groundAt, type Circle } from './place';
import type { Surfaces } from './textures';
import { MOUNTAIN_FOOT, type Kind, type Thing } from './things';
import { clamp, fbm, join, lumpy, makeRng, noise, tint } from './util';

interface Part { mesh: THREE.InstancedMesh; tinted: boolean }
interface Grown { thing: Thing; age: number; turn: number; matrix: THREE.Matrix4 }

const GROW = 1.5;
/** Seconds a planted acorn takes to become a tree in dry weather. Rain makes it quicker. */
export const OAK_GROW = 120;
const white = new THREE.Color(0xffffff);
const tone = new THREE.Color();

class Grove {
  readonly grown: Grown[] = [];
  private next = 0;
  private moving = false;
  /** Everything in the grove a little larger, for flowers after rain. */
  private swell = 1;
  private lift = 1;

  constructor(readonly parts: Part[], private readonly cap: number, private readonly shape: (t: Thing, k: number, out: THREE.Vector3) => void, private readonly seconds = GROW) {
    for (const p of parts) { p.mesh.count = 0; p.mesh.frustumCulled = false; }
  }

  clear(): void {
    this.grown.length = 0;
    this.next = 0;
    this.lift = 1;
    for (const p of this.parts) p.mesh.count = 0;
  }

  fill(swell: number): void { if (Math.abs(swell - this.swell) > 0.004) { this.swell = swell; this.moving = true; for (const g of this.grown) if (g.age > this.seconds) g.age = this.seconds; } }

  /** Things in petal paint hold on to the light as the day goes. */
  shine(lift: number): void {
    if (Math.abs(lift - this.lift) < 0.03) return;
    this.lift = lift;
    this.grown.forEach((g, slot) => {
      if (!g.thing.shine) return;
      for (const p of this.parts) if (p.tinted) { p.mesh.setColorAt(slot, tone.copy(g.thing.color).addScalar(0.06).multiplyScalar(lift)); if (p.mesh.instanceColor) p.mesh.instanceColor.needsUpdate = true; }
    });
  }

  /** Returns the thing that gave up its place, once the grove is full. */
  add(thing: Thing, still: boolean): Thing | null {
    const slot = this.grown.length < this.cap ? this.grown.length : this.next;
    this.next = (slot + 1) % this.cap;
    const gone = this.grown.length > slot ? this.grown[slot].thing : null;
    this.grown[slot] = { thing, age: still ? this.seconds : 0, turn: thing.kind === 'cabin' ? ((thing.seed % 7) - 3) * 0.16 : thing.kind === 'cloud' ? ((thing.seed % 7) - 3) * 0.12 : thing.kind === 'mountain' ? (thing.seed % 13) * 0.48 : (thing.seed * 2.399) % 6.28, matrix: new THREE.Matrix4() };
    for (const p of this.parts) {
      p.mesh.count = this.grown.length;
      p.mesh.setColorAt(slot, p.tinted ? thing.color : white);
      if (p.mesh.instanceColor) p.mesh.instanceColor.needsUpdate = true;
    }
    if (thing.shine) this.lift = 0;
    this.moving = true;
    return gone;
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
      for (const p of this.parts) p.mesh.setMatrixAt(i, g.matrix);
    });
    for (const p of this.parts) p.mesh.instanceMatrix.needsUpdate = true;
  }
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
  }
  return join(parts);
}

function crownShape(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const rand = makeRng(21);
  const blobs: Array<[number, number, number, number]> = [[0, 0.72, 0, 0.26], [0.2, 0.62, 0.05, 0.19], [-0.19, 0.6, 0.08, 0.2], [0.04, 0.58, -0.2, 0.19], [-0.05, 0.6, 0.21, 0.18], [0.1, 0.86, -0.04, 0.16], [-0.12, 0.8, -0.08, 0.17]];
  for (const [x, y, z, r] of blobs) {
    const g = lumpy(new THREE.IcosahedronGeometry(r, 3), 0.75, 11, Math.floor(rand() * 90));
    const p = g.attributes.position;
    const color = new Float32Array(p.count * 3);
    for (let n = 0; n < p.count; n += 1) {
      const s = 0.72 + (p.getY(n) / r) * 0.24 + (noise(p.getX(n) * 40, p.getZ(n) * 40 + p.getY(n) * 30) - 0.5) * 0.4;
      color.set([s, s, s * 0.94], n * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(color, 3));
    g.translate(x, y, z);
    parts.push(g);
  }
  return join(parts);
}

function cloudShape(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const rand = makeRng(33);
  for (let i = 0; i < 11; i += 1) {
    const x = (i / 10 - 0.5) * 1.7;
    const r = (0.2 + (1 - Math.abs(x)) * 0.26) * (0.8 + rand() * 0.4);
    const g = lumpy(new THREE.IcosahedronGeometry(r, 3), 0.5, 5, i * 7);
    g.scale(1.15, 0.85, 1);
    g.translate(x, r * 0.55 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.4);
    const p = g.attributes.position;
    for (let n = 0; n < p.count; n += 1) if (p.getY(n) < 0) p.setY(n, p.getY(n) * 0.25);
    g.computeVertexNormals();
    parts.push(tint(g, 0xffffff));
  }
  return join(parts);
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

function cabinShapes(): { walls: THREE.BufferGeometry; rest: THREE.BufferGeometry; glass: THREE.BufferGeometry } {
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
  for (const side of [-1, 1]) {
    rest.push(tint(new THREE.BoxGeometry(1.2, 0.045, 0.6).rotateX(side * 0.68).translate(0, 0.7, side * 0.22), 0x5d463c, 0.2));
    for (let i = 0; i < 3; i += 1) rest.push(tint(new THREE.BoxGeometry(1.22, 0.03, 0.02).rotateX(side * 0.68).translate(0, 0.84 - i * 0.115, side * (0.085 + i * 0.145)), 0x43322b));
  }
  rest.push(tint(new THREE.BoxGeometry(0.15, 0.5, 0.15).translate(0.28, 0.93, 0.05), 0x8d8478, 0.25));
  rest.push(tint(new THREE.BoxGeometry(0.17, 0.36, 0.03).translate(-0.2, 0.19, 0.375), 0x4a2d1c));
  rest.push(tint(new THREE.BoxGeometry(0.42, 0.05, 0.2).translate(-0.2, 0.015, 0.47), 0x7c5a3c));
  for (const x of [0.15, 0.33]) rest.push(tint(new THREE.BoxGeometry(0.03, 0.2, 0.03).translate(x - 0.09, 0.3, 0.382), 0xd9ccb0));
  const glass = [new THREE.BoxGeometry(0.17, 0.17, 0.02).translate(0.16, 0.3, 0.378), new THREE.BoxGeometry(0.02, 0.17, 0.17).translate(0.512, 0.3, 0), new THREE.BoxGeometry(0.02, 0.17, 0.17).translate(-0.512, 0.3, 0)];
  return { walls: join(walls), rest: join(rest), glass: join(glass) };
}

function flowerShapes(): { heads: THREE.BufferGeometry; stems: THREE.BufferGeometry } {
  const heads: THREE.BufferGeometry[] = [];
  const stems: THREE.BufferGeometry[] = [];
  const rand = makeRng(12);
  for (let i = 0; i < 34; i += 1) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand());
    const h = 0.1 + rand() * 0.13;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    stems.push(tint(new THREE.CylinderGeometry(0.004, 0.007, h, 4, 1, true).translate(x, h / 2, z), 0x5f8440, 0.4, i + 1));
    stems.push(tint(new THREE.ConeGeometry(0.018, h * 0.7, 3, 1, true).rotateZ(0.5).translate(x + 0.02, h * 0.3, z), 0x6c9448, 0.4, i + 3));
    const petals = new THREE.ConeGeometry(0.036, 0.026, 7, 1).rotateX(Math.PI).rotateZ((rand() - 0.5) * 0.7).translate(x, h, z);
    heads.push(tint(petals, new THREE.Color().setScalar(0.8 + rand() * 0.4)));
    heads.push(tint(new THREE.IcosahedronGeometry(0.012, 0).translate(x, h + 0.013, z), 0xffe9a0));
  }
  return { heads: join(heads), stems: join(stems) };
}

export class Groves {
  readonly group = new THREE.Group();
  private readonly groves: Record<Kind, Grove>;
  /** Trees that came up from planted acorns. */
  private readonly oaks: Grove;
  private readonly fir: { summer: THREE.InstancedMesh; winter: THREE.InstancedMesh };
  private readonly glass: THREE.MeshStandardMaterial;
  private readonly cloudMaterial: THREE.MeshStandardMaterial;
  private readonly patches: THREE.InstancedMesh;
  private readonly mounds: THREE.InstancedMesh;
  private readonly moundMaterial: THREE.MeshStandardMaterial;
  private patchCount = 0;
  private moundCount = 0;
  private readonly wind = { value: 0 };

  constructor(kit: Kit, tex: Surfaces) {
    const leafy = (rough: number): THREE.MeshStandardMaterial => {
      const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.7, side: THREE.DoubleSide });
      m.onBeforeCompile = (shader) => {
        shader.uniforms.uWind = this.wind;
        shader.vertexShader = `uniform float uWind;\n${shader.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n  float sway = sin(uWind * 1.3 + instanceMatrix[3][0] * 0.21 + instanceMatrix[3][2] * 0.17) * 0.022 * position.y * position.y;\n  transformed.x += sway;\n  transformed.z += sway * 0.6 + sin(uWind * 3.1 + position.x * 9.0) * 0.004 * position.y;');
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
    const summer = make(firShape(false), firMaterial, 90, true, true);
    const winter = make(firShape(true), firMaterial, 90, true, true);
    this.fir = { summer: summer.mesh, winter: winter.mesh };
    const firTrunk = make(new THREE.CylinderGeometry(0.018, 0.034, 0.5, 7).translate(0, 0.25, 0), bark, 90, true, false);
    const trunk = join([new THREE.CylinderGeometry(0.022, 0.045, 0.6, 8).translate(0, 0.3, 0), new THREE.CylinderGeometry(0.01, 0.018, 0.3, 6).translate(0, 0.15, 0).rotateZ(0.6).translate(0, 0.36, 0), new THREE.CylinderGeometry(0.01, 0.018, 0.3, 6).translate(0, 0.15, 0).rotateZ(-0.65).translate(0, 0.33, 0)]);
    this.cloudMaterial = new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.6, emissive: 0xffffff, emissiveIntensity: 0.3, transparent: true, opacity: 0.94 });
    const rock = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 2 });
    const c = cabinShapes();
    const log = new THREE.MeshStandardMaterial({ roughness: 0.88, map: tex.wood, bumpMap: tex.wood, bumpScale: 1.5 });
    const plain = new THREE.MeshStandardMaterial({ roughness: 0.85, vertexColors: true, map: tex.wood, bumpMap: tex.wood, bumpScale: 1.5 });
    this.glass = new THREE.MeshStandardMaterial({ color: 0x2c2a26, roughness: 0.25, map: tex.fleck, emissive: 0xffb04a, emissiveIntensity: 0.5 });
    const f = flowerShapes();
    const crown = crownShape();
    const leaves = leafy(0.85);
    const petal = leafy(0.7);
    this.groves = {
      fir: new Grove([summer, winter, firTrunk], 90, (t, k, out) => out.set(t.size * k * 1.05, t.size * k, t.size * k * 1.05)),
      leaf: new Grove([make(crown, leaves, 80, true, true), make(trunk, bark, 80, true, false)], 80, (t, k, out) => out.set(t.size * k * 1.12, t.size * k, t.size * k * 1.12)),
      cloud: new Grove([make(cloudShape(), this.cloudMaterial, 30, false, true)], 30, (t, k, out) => out.set(t.size * k, t.size * k * (t.mist ? 0.4 : 0.72), t.size * k * 0.8)),
      mountain: new Grove([make(mountainShape(), rock, 16, false, true)], 16, (t, k, out) => out.set(t.size * (0.5 + 0.5 * k), t.size * k, t.size * (0.5 + 0.5 * k) * 0.8)),
      cabin: new Grove([make(c.walls, log, 14, true, true), make(c.rest, plain, 14, true, false), make(c.glass, this.glass, 14, false, false)], 14, even),
      flower: new Grove([make(f.heads, petal, 70, false, true), make(f.stems, petal, 70, false, false)], 70, (t, k, out) => out.set(t.size * k, t.size * k * 1.15, t.size * k)),
    };

    this.oaks = new Grove([make(crown, leaves, 24, true, true), make(trunk, bark, 24, true, false)], 24, (t, k, out) => out.set(t.size * k * 1.2, t.size * k, t.size * k * 1.2), OAK_GROW);

    const patchMaterial = new THREE.MeshBasicMaterial({ map: tex.patch, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    this.patches = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), patchMaterial, 220);
    this.patches.count = 0;
    this.patches.frustumCulled = false;
    this.group.add(this.patches);
    this.moundMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, map: tex.ground, bumpMap: tex.ground, bumpScale: 3 });
    this.mounds = new THREE.InstancedMesh(lumpy(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0.4, 2, 5), this.moundMaterial, 40);
    this.mounds.count = 0;
    this.mounds.receiveShadow = true;
    this.mounds.frustumCulled = false;
    this.group.add(this.mounds);
  }

  clear(season: Season, grass: THREE.Color): void {
    this.fir.summer.visible = season !== 'winter';
    this.fir.winter.visible = season === 'winter';
    for (const g of [this.groves.fir, this.groves.leaf, this.groves.cloud, this.groves.mountain, this.groves.cabin, this.groves.flower, this.oaks]) g.clear();
    this.patchCount = 0;
    this.moundCount = 0;
    this.patches.count = 0;
    this.mounds.count = 0;
    this.moundMaterial.color.copy(grass);
  }

  /** An acorn in the ground. It is a sapling at once and a tree by and by. */
  plant(t: Thing): void { this.oaks.add(t, false); }
  /** Planted trees that have finished growing. */
  get full(): Thing[] { return this.oaks.grown.filter((g) => g.age >= OAK_GROW).map((g) => g.thing); }
  get flowers(): Thing[] { return this.groves.flower.grown.map((g) => g.thing); }
  get shining(): Thing[] { return [this.groves.fir, this.groves.leaf, this.groves.cloud, this.groves.mountain, this.groves.cabin, this.groves.flower, this.oaks].flatMap((g) => g.grown.filter((x) => x.thing.shine).map((x) => x.thing)); }

  add(t: Thing, still: boolean): Thing | null {
    const gone = this.groves[t.kind].add(t, still);
    this.ground(t);
    return gone;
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
      const slot = this.patchCount % 220;
      this.patchCount += 1;
      this.patches.setMatrixAt(slot, m);
      this.patches.count = Math.min(220, this.patchCount);
      this.patches.instanceMatrix.needsUpdate = true;
    }
    if (t.island) {
      const w = t.size * 0.85;
      m.compose(new THREE.Vector3(t.pos.x, -6.35, t.pos.z), new THREE.Quaternion(), new THREE.Vector3(w, 0.62, w * 0.8));
      const slot = this.moundCount % 40;
      this.moundCount += 1;
      this.mounds.setMatrixAt(slot, m);
      this.mounds.count = Math.min(40, this.moundCount);
      this.mounds.instanceMatrix.needsUpdate = true;
    }
  }

  /** Trunks and cabin walls the player walks around. */
  solids(near: THREE.Vector3): Circle[] {
    const out: Circle[] = [];
    for (const g of [this.groves.fir, this.groves.leaf, this.groves.cabin, this.oaks]) for (const { thing } of g.grown) {
      if (Math.abs(thing.pos.x - near.x) < 9 && Math.abs(thing.pos.z - near.z) < 9) out.push({ x: thing.pos.x, z: thing.pos.z, r: thing.size * (thing.kind === 'cabin' ? 0.56 : 0.05) });
    }
    return out;
  }

  get cabins(): Thing[] { return this.groves.cabin.grown.map((g) => g.thing); }

  update(dt: number, clock: number, calm: boolean, dusk: number, sky: THREE.Color, rain: number, damp: number): void {
    this.wind.value = clock * (calm ? 0.4 : 1);
    this.glass.emissiveIntensity = 0.25 + dusk * 2.4;
    this.cloudMaterial.emissive.copy(sky);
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
