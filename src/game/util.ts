// Small helpers every other file uses: repeatable random numbers, noise, and
// a builder that bakes many simple shapes into one mesh per material.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/** A small repeatable random number generator, so a painting looks the same every time it is drawn. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (lo: number, hi: number, v: number): number => {
  const t = clamp((v - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
};

function hash(x: number, y: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth value noise, 0 to 1. */
export function noise(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  return mix(mix(hash(xi, yi), hash(xi + 1, yi), u), mix(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v);
}

export function fbm(x: number, y: number, octaves: number): number {
  let sum = 0;
  let amp = 0.5;
  let total = 0;
  for (let i = 0; i < octaves; i += 1) {
    sum += noise(x, y) * amp;
    total += amp;
    amp *= 0.5;
    x = x * 2.03 + 17.1;
    y = y * 2.03 + 9.7;
  }
  return sum / total;
}

/** A colour as canvas text, optionally lighter or darker. */
export function css(color: THREE.Color, shade = 1, alpha = 1): string {
  const c = color.getRGB({ r: 0, g: 0, b: 0 }, THREE.SRGBColorSpace);
  const part = (v: number) => Math.round(clamp(v * shade, 0, 1) * 255);
  return `rgba(${part(c.r)},${part(c.g)},${part(c.b)},${alpha.toFixed(3)})`;
}

/** Paint a whole geometry one colour, with a little variation from vertex to vertex. */
export function tint(geometry: THREE.BufferGeometry, color: THREE.ColorRepresentation, wobble = 0, seed = 1): THREE.BufferGeometry {
  const c = new THREE.Color(color);
  const rand = makeRng(seed);
  const count = geometry.attributes.position.count;
  const data = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const w = 1 + (rand() - 0.5) * wobble;
    data[i * 3] = c.r * w;
    data[i * 3 + 1] = c.g * w;
    data[i * 3 + 2] = c.b * w;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(data, 3));
  return geometry;
}

/** Joins geometries of any mix of indexed and plain, with position, normal, uv and colour. */
export function join(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const plain = parts.map((part) => {
    const g = part.index ? part.toNonIndexed() : part;
    if (!g.attributes.color) tint(g, 0xffffff);
    return g;
  });
  return mergeGeometries(plain, false);
}

/** One point where faces meet, so light rolls over the shape instead of stopping at every facet. */
export function soften(geometry: THREE.BufferGeometry): THREE.BufferGeometry {
  geometry.deleteAttribute('normal');
  const joined = mergeVertices(geometry, 0.0001);
  joined.computeVertexNormals();
  return joined;
}

/** Texture coordinates by which way each face looks, so relief on a rock is never stretched. `scale` is repeats per metre. */
export function boxMap(source: THREE.BufferGeometry, scale: number): THREE.BufferGeometry {
  const g = source.index ? source.toNonIndexed() : source;
  const p = g.attributes.position;
  const uv = new Float32Array(p.count * 2);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i + 1).sub(a);
    c.fromBufferAttribute(p, i + 2).sub(a);
    b.cross(c);
    const [nx, ny, nz] = [Math.abs(b.x), Math.abs(b.y), Math.abs(b.z)];
    for (let k = i; k < i + 3; k += 1) {
      const [x, y, z] = [p.getX(k) * scale, p.getY(k) * scale, p.getZ(k) * scale];
      if (ny >= nx && ny >= nz) uv.set([x, z], k * 2); else if (nx >= nz) uv.set([z, y], k * 2); else uv.set([x, y], k * 2);
    }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

/** Pushes the points of a rounded shape in and out so it stops looking like a ball. */
export function lumpy(source: THREE.BufferGeometry, amount: number, scale: number, seed: number): THREE.BufferGeometry {
  const geometry = soften(source);
  const p = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 1) {
    v.set(p.getX(i), p.getY(i), p.getZ(i));
    const n = noise(v.x * scale + seed * 3.1 + v.y * scale * 0.7, v.z * scale + seed * 1.7 - v.y * scale * 0.6) - 0.5;
    v.multiplyScalar(1 + n * amount);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** Collects shapes by material and turns each pile into a single mesh. */
export class Builder {
  private piles = new Map<THREE.Material, THREE.BufferGeometry[]>();

  add(material: THREE.Material, geometry: THREE.BufferGeometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, color: THREE.ColorRepresentation = 0xffffff, wobble = 0): void {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    if (!g.attributes.color) tint(g, color, wobble, Math.round(Math.abs(x * 31 + y * 57 + z * 91) * 10) + 1);
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z));
    const pile = this.piles.get(material);
    if (pile) pile.push(g); else this.piles.set(material, [g]);
  }

  box(material: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, color: THREE.ColorRepresentation = 0xffffff, rx = 0, ry = 0, rz = 0): void {
    const g = new THREE.BoxGeometry(w, h, d);
    boxUv(g, w, h, d);
    this.add(material, g, x, y, z, rx, ry, rz, color);
  }

  build(parent: THREE.Object3D, cast = true): THREE.Mesh[] {
    const made: THREE.Mesh[] = [];
    for (const [material, pile] of this.piles) {
      const mesh = new THREE.Mesh(mergeGeometries(pile, false), material);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      parent.add(mesh);
      made.push(mesh);
    }
    return made;
  }
}

/** Texture coordinates in metres, so planks keep their size on every box. The grain runs along the longest side. */
function boxUv(g: THREE.BoxGeometry, w: number, h: number, d: number): void {
  const uv = g.attributes.uv;
  const sizes: Array<[number, number]> = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let face = 0; face < 6; face += 1) {
    const [a, b] = sizes[face];
    for (let i = 0; i < 4; i += 1) {
      const k = face * 4 + i;
      const u = uv.getX(k) * a + face * 0.37;
      const v = uv.getY(k) * b + face * 0.21;
      if (a >= b) uv.setXY(k, u, v); else uv.setXY(k, v, u);
    }
  }
}
