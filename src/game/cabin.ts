// The log cabin: walls, window, porch, fireplace, the painter's corner with its
// brushes, palette and wash can, and the wall where finished paintings hang.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { PIGMENTS, type Load } from './colour';
import { CANVAS_AT, CANVAS_H, CANVAS_TILT, CANVAS_W, DOOR, PORCH_EDGE, ROOM, WALL_AT, WINDOW, type Circle } from './place';
import { rugTexture, type Surfaces } from './textures';
import { BRUSHES } from './things';
import { Builder, lumpy, makeRng, mix, smooth } from './util';
import type { Season } from './colour';
import type { Light } from './valley';

export interface Frame { group: THREE.Group; face: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial> }

export interface Cabin {
  group: THREE.Group;
  /** The player's canvas. It leaves the easel at sunset. */
  board: THREE.Group;
  face: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>;
  frame: THREE.Group;
  gallery: Frame[];
  /** The brushes in their rack, by brush number. */
  rack: THREE.Group[];
  pigments: THREE.Vector3[];
  washAt: THREE.Vector3;
  bowlAt: THREE.Vector3;
  mortarAt: THREE.Vector3;
  jarAt: THREE.Vector3;
  lampAt: THREE.Vector3;
  fireAt: THREE.Vector3;
  sillAt: THREE.Vector3;
  nuts: THREE.InstancedMesh;
  solids: Circle[];
  /** Smears the mixture on the palette and colours the wash. */
  smear(load: Load): void;
  /** Shows petals waiting in the mortar, and the petal paint in its jar. Null is empty. */
  petals(waiting: THREE.Color | null, paint: THREE.Color | null): void;
  /** Turns the pestle. */
  grind(): void;
  /** Snow lies on the roof in winter. */
  setSeason(season: Season): void;
  update(dt: number, clock: number, light: Light, lamp: number, stoke: number, calm: boolean): void;
  /** The top of the chimney, outside. */
  chimneyAt: THREE.Vector3;
}

const HEAD_COLOR = 0xc9b48a;

/** A brush standing upright: the tip is at the top, at y = 0, and the handle runs down. */
export function brushModel(kind: number, wood: THREE.Material, metal: THREE.Material, bristle: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const head = BRUSHES[kind].head;
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    g.add(mesh);
  };
  if (head === 'knife') {
    const blade = new THREE.Shape();
    blade.moveTo(0, 0);
    blade.quadraticCurveTo(0.022, -0.03, 0.016, -0.1);
    blade.lineTo(-0.016, -0.1);
    blade.quadraticCurveTo(-0.022, -0.03, 0, 0);
    add(new THREE.ExtrudeGeometry(blade, { depth: 0.0015, bevelEnabled: false }), bristle);
    add(new THREE.CylinderGeometry(0.004, 0.005, 0.05, 8).translate(0, -0.12, 0), metal);
    add(new THREE.CylinderGeometry(0.011, 0.014, 0.12, 12).translate(0, -0.2, 0), wood);
    return g;
  }
  const flat = head === 'fan' ? 0.25 : head === 'flat' ? 0.42 : 1;
  const wide = head === 'fan' ? 0.042 : head === 'flat' ? 0.028 : head === 'fine' ? 0.007 : 0.017;
  const base = head === 'fan' ? 0.011 : head === 'flat' ? 0.024 : head === 'fine' ? 0.005 : 0.013;
  const long = head === 'fine' ? 0.03 : 0.052;
  const tip = head === 'round' || head === 'fine' ? wide * 0.4 : wide;
  add(new THREE.CylinderGeometry(tip, base, long, 18, 3).scale(1, 1, flat).translate(0, -long / 2, 0), bristle);
  add(new THREE.CylinderGeometry(base * 1.08, 0.0075, 0.045, 16).scale(1, 1, Math.max(0.5, flat)).translate(0, -long - 0.022, 0), metal);
  add(new THREE.CylinderGeometry(0.0075, 0.0042, 0.24, 12).translate(0, -long - 0.165, 0), wood);
  return g;
}

export function buildCabin(kit: Kit, tex: Surfaces): Cabin {
  const group = new THREE.Group();
  const std = (o: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial(o);
  const wood = std({ vertexColors: true, map: tex.wood, bumpMap: tex.wood, bumpScale: 0.8, roughness: 0.78 });
  const log = std({ color: 0xe6b982, vertexColors: true, map: tex.timber, bumpMap: tex.timber, bumpScale: 2.2, roughness: 0.8 });
  const chink = std({ color: 0xe2d6bf, map: tex.ground, bumpMap: tex.ground, bumpScale: 1, roughness: 0.97 });
  const plank = std({ color: 0xc99a68, map: tex.planks, bumpMap: tex.planks, bumpScale: 1.2, roughness: 0.55 });
  const lining = std({ color: 0xe0b98a, map: tex.planks, bumpMap: tex.planks, bumpScale: 1, roughness: 0.82 });
  const shingle = std({ color: 0x8a7a6a, map: tex.planks, bumpMap: tex.planks, bumpScale: 3, roughness: 0.92 });
  const burnt = std({ color: 0x6b5444, map: tex.bark, bumpMap: tex.bark, bumpScale: 2, roughness: 0.95 });
  const stone = std({ vertexColors: true, map: tex.stone, bumpMap: tex.stone, bumpScale: 3, roughness: 0.94 });
  const metal = std({ color: 0xb9b4a8, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.3, roughness: 0.34, metalness: 0.85 });
  const iron = std({ color: 0x2c2a2a, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 1, roughness: 0.6, metalness: 0.6 });
  const cloth = std({ vertexColors: true, map: tex.cloth, bumpMap: tex.cloth, bumpScale: 1.5, roughness: 0.95 });
  const b = new Builder();
  const rand = makeRng(4);

  const trim = 0xc49a6c;

  // ---- shell: stacked logs with gaps for the window and the door ------------
  const r = 0.155;
  const courses = Math.ceil(ROOM.wall / (r * 1.86));
  const top = courses * r * 1.86;
  const logGeo = (length: number, along: 'x' | 'z'): THREE.BufferGeometry => {
    const g = new THREE.CylinderGeometry(r * (0.95 + rand() * 0.1), r * (0.95 + rand() * 0.1), length, 12, 1);
    const uv = g.attributes.uv;
    // Every log starts at a different place in the grain.
    const [from, round] = [rand(), rand()];
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getY(i) * length * 0.55 + from, uv.getX(i) + round);
    return along === 'x' ? g.rotateZ(Math.PI / 2) : g.rotateX(Math.PI / 2);
  };
  const lay = (from: number, to: number, y: number, fixed: number, along: 'x' | 'z') => {
    if (to - from < 0.05) return;
    const mid = (from + to) / 2;
    const shade = 0.84 + rand() * 0.22;
    const color = new THREE.Color(shade, shade * (0.965 + rand() * 0.035), shade * (0.92 + rand() * 0.06));
    if (along === 'x') b.add(log, logGeo(to - from, 'x'), mid, y, fixed, 0, 0, 0, color); else b.add(log, logGeo(to - from, 'z'), fixed, y, mid, 0, 0, 0, color);
    // Pale daub packed into the seam above it.
    const long = to - from - 0.5;
    if (long < 0.1 || y > top - r) return;
    if (along === 'x') b.box(chink, long, 0.085, 0.17, mid, y + r * 0.93, fixed); else b.box(chink, 0.17, 0.085, long, fixed, y + r * 0.93, mid);
  };
  for (let i = 0; i < courses; i += 1) {
    const y = r + i * r * 1.86;
    const wx = ROOM.x + 0.12;
    const wz = ROOM.z + 0.12;
    // The window wall, in up to four pieces.
    let x = -wx - 0.3;
    if (y > WINDOW.bottom - 0.08 && y < WINDOW.top + 0.08) { lay(x, WINDOW.left, y, -wz, 'x'); x = WINDOW.right; }
    if (y < DOOR.top + 0.08) { lay(x, DOOR.left, y, -wz, 'x'); x = DOOR.right; }
    lay(x, wx + 0.3, y, -wz, 'x');
    lay(-wx - 0.3, wx + 0.3, y, wz, 'x');
    lay(-wz - 0.3, wz + 0.3, y + r * 0.93, -wx, 'z');
    lay(-wz - 0.3, wz + 0.3, y + r * 0.93, wx, 'z');
  }
  // Gables, and a roof of boards on heavy beams.
  const slope = Math.atan2(ROOM.ridge - top, ROOM.z + 0.2);
  for (let i = 0; i < 7; i += 1) {
    const y = top + r * 0.9 + i * r * 1.86;
    const half = (ROOM.z + 0.2) * (1 - (y - top) / (ROOM.ridge - top)) + 0.1;
    if (half > 0.2) for (const side of [-1, 1]) lay(-half, half, y, side * (ROOM.x + 0.12), 'z');
  }
  const long = Math.hypot(ROOM.z + 0.9, (ROOM.ridge - top) * ((ROOM.z + 0.9) / (ROOM.z + 0.2)));
  for (const side of [-1, 1]) {
    const g = new THREE.BoxGeometry(ROOM.x * 2 + 1.4, 0.12, long);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * 7, uv.getY(i) * 4);
    b.add(lining, g, 0, ROOM.ridge + 0.12 - Math.sin(slope) * long * 0.5, side * Math.cos(slope) * long * 0.5, side * slope, 0, 0);
    const cover = new THREE.BoxGeometry(ROOM.x * 2 + 1.56, 0.05, long + 0.06);
    const cuv = cover.attributes.uv;
    for (let i = 0; i < cuv.count; i += 1) cuv.setXY(i, cuv.getX(i) * 26, cuv.getY(i) * 4);
    b.add(shingle, cover, 0, ROOM.ridge + 0.21 - Math.sin(slope) * long * 0.5, side * Math.cos(slope) * long * 0.5, side * slope, 0, 0);
  }
  for (const x of [-3.4, 0, 3.4]) {
    b.box(wood, 0.2, 0.24, ROOM.z * 2, x, top - 0.02, 0, 0x9a6c44);
    b.box(wood, 0.16, ROOM.ridge - top - 0.1, 0.16, x, (ROOM.ridge + top) / 2, 0, 0x9a6c44);
    for (const side of [-1, 1]) b.box(wood, 0.16, 0.18, long * 0.93, x, ROOM.ridge - 0.08 - Math.sin(slope) * long * 0.47, side * Math.cos(slope) * long * 0.47, 0x9a6c44, side * slope);
  }
  b.box(wood, ROOM.x * 2, 0.2, 0.2, 0, ROOM.ridge - 0.14, 0, 0x8a603c);

  // Floor and porch, and a board along the foot of each wall.
  for (const side of [-1, 1]) b.box(wood, 0.16, 0.34, ROOM.z * 2 + 0.3, side * (ROOM.x + 0.03), 0.15, 0, trim);
  b.box(wood, ROOM.x * 2, 0.2, 0.12, 0, 0.1, ROOM.z - 0.02, trim);
  b.box(wood, DOOR.left + ROOM.x, 0.2, 0.12, (DOOR.left - ROOM.x) / 2, 0.1, -ROOM.z + 0.02, trim);
  const floor = new THREE.BoxGeometry(ROOM.x * 2 + 0.4, 0.2, ROOM.z * 2 + 0.4);
  const fuv = floor.attributes.uv;
  for (let i = 0; i < fuv.count; i += 1) fuv.setXY(i, fuv.getX(i) * 4.4, fuv.getY(i) * 5);
  b.add(plank, floor, 0, -0.1, 0);
  const porch = new THREE.BoxGeometry(10.4, 0.16, 2.3);
  const puv = porch.attributes.uv;
  for (let i = 0; i < puv.count; i += 1) puv.setXY(i, puv.getX(i) * 4, puv.getY(i) * 1.3);
  b.add(plank, porch, 0, -0.08, PORCH_EDGE + 1.15);
  for (const x of [-5, -2.5, 0, 2.5, 5]) b.add(log, new THREE.CylinderGeometry(0.1, 0.12, 1, 10), x, -0.6, PORCH_EDGE + 0.2);
  for (let i = 0; i < 3; i += 1) b.box(wood, 1.5, 0.08, 0.36, 3.9, -0.13 - i * 0.15, PORCH_EDGE - 0.2 - i * 0.34, 0x8d6540);

  // Window and door trim.
  const ww = WINDOW.right - WINDOW.left;
  const wm = (WINDOW.right + WINDOW.left) / 2;
  const wh = WINDOW.top - WINDOW.bottom;
  const wy = (WINDOW.top + WINDOW.bottom) / 2;
  b.box(wood, ww + 0.36, 0.09, 0.5, wm, WINDOW.bottom - 0.02, -3.98, trim);
  b.box(wood, ww + 0.36, 0.16, 0.36, wm, WINDOW.top + 0.06, -4.04, trim);
  for (const x of [WINDOW.left - 0.05, WINDOW.right + 0.05]) b.box(wood, 0.16, wh + 0.1, 0.38, x, wy, -4.04, trim);
  // Two slim posts, clear of the view the canvas shows.
  for (const x of [WINDOW.left + 1.18, WINDOW.right - 0.42]) b.box(wood, 0.05, wh, 0.08, x, wy, -4.1, trim);
  b.box(wood, ww, 0.04, 0.07, wm, WINDOW.top - 0.36, -4.1, trim);
  for (const x of [DOOR.left - 0.04, DOOR.right + 0.04]) b.box(wood, 0.13, DOOR.top + 0.1, 0.4, x, DOOR.top / 2, -4.04, trim);
  b.box(wood, DOOR.right - DOOR.left + 0.3, 0.14, 0.4, (DOOR.left + DOOR.right) / 2, DOOR.top + 0.07, -4.04, trim);
  // The door stands open against the porch wall.
  for (let i = 0; i < 5; i += 1) b.box(wood, 0.05, 2.12, 0.21, DOOR.right + 0.02, 1.08, -4.4 - i * 0.215, i % 2 ? 0x9a6b45 : 0xaa7a4e);
  for (const y of [0.5, 1.7]) b.box(wood, 0.04, 0.12, 1.05, DOOR.right - 0.03, y, -4.83, 0x6b4529);
  b.add(metal, new THREE.SphereGeometry(0.035, 12, 8), DOOR.right - 0.05, 1.05, -5.25);

  // ---- fireplace on the west wall ---------------------------------------------
  const fx = -ROOM.x + 0.35;
  const fz = 1.2;
  for (const z of [fz - 0.8, fz + 0.8]) b.box(stone, 0.8, 1.25, 0.42, fx, 0.62, z, 0xb7ada0);
  b.box(stone, 0.8, 0.4, 2.02, fx, 1.42, fz, 0xb7ada0);
  b.box(stone, 0.6, 3.6, 1.3, fx - 0.08, 3.2, fz, 0xada396);
  b.box(stone, 0.2, 1.3, 1.3, fx - 0.36, 0.6, fz, 0x3a332f);
  b.box(stone, 1.25, 0.1, 2.2, fx + 0.22, 0.05, fz, 0xa79d90);
  b.box(wood, 0.62, 0.11, 2.3, fx + 0.2, 1.68, fz, 0x6b4529);
  for (let i = 0; i < 3; i += 1) b.add(burnt, new THREE.CylinderGeometry(0.07, 0.075, 0.8, 9).rotateX(Math.PI / 2), fx + 0.02 + (i - 1) * 0.13, 0.2 + (i === 1 ? 0.12 : 0), fz + (i - 1) * 0.03, 0, (i - 1) * 0.2);
  for (let i = 0; i < 9; i += 1) b.add(burnt, new THREE.CylinderGeometry(0.075, 0.08, 0.5, 9).rotateZ(Math.PI / 2), fx + 0.05, 0.085 + Math.floor(i / 4) * 0.14, fz + 1.32 + (i % 4) * 0.155 + Math.floor(i / 4) * 0.07);
  // The chimney outside, against the west wall.
  b.box(stone, 0.95, 5.9, 1.4, -ROOM.x - 0.72, 2.45, fz, 0xada396);
  b.box(stone, 1.12, 0.16, 1.56, -ROOM.x - 0.72, 5.42, fz, 0x8f877c);
  // On the mantel: jars, a row of books, and the evening lamp.
  const lampAt = new THREE.Vector3(fx + 0.24, 1.9, fz + 0.75);
  const books = [0x7d3b34, 0x3f5a63, 0xa78443, 0x54663f, 0x7a5a78, 0x8a4a2c];
  books.forEach((c, i) => b.box(cloth, 0.17, 0.2 + (i % 3) * 0.025, 0.036, fx + 0.22, 1.84 + (i % 3) * 0.012, fz - 0.85 + i * 0.041, c, 0));
  b.add(iron, new THREE.CylinderGeometry(0.075, 0.09, 0.05, 16), lampAt.x, 1.76, lampAt.z);
  b.add(iron, new THREE.CylinderGeometry(0.05, 0.065, 0.02, 16), lampAt.x, 2.03, lampAt.z);
  b.add(iron, new THREE.TorusGeometry(0.085, 0.006, 6, 18, Math.PI), lampAt.x, 2.03, lampAt.z, 0, Math.PI / 2);

  // ---- the painter's place ------------------------------------------------------
  const easelWood = 0xa8794a;
  const ex = CANVAS_AT.x;
  for (const side of [-1, 1]) b.box(wood, 0.05, 1.3, 0.04, ex + side * 0.36, 0.6, CANVAS_AT.z - 0.13, easelWood, -0.3, 0, side * 0.12);
  b.box(wood, 0.05, 1.3, 0.04, ex, 0.6, CANVAS_AT.z - 0.56, easelWood, 0.35);
  b.box(wood, 1.0, 0.05, 0.12, ex, CANVAS_AT.y - 0.4, CANVAS_AT.z + 0.17, easelWood, -CANVAS_TILT);
  b.box(wood, 0.72, 0.04, 0.03, ex, 0.3, CANVAS_AT.z + 0.06, easelWood);

  const table = (x: number, z: number, w: number, d: number, h: number) => {
    b.box(wood, w, 0.045, d, x, h - 0.02, z, 0xb58552);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(wood, 0.045, h - 0.04, 0.045, x + sx * (w / 2 - 0.05), (h - 0.04) / 2, z + sz * (d / 2 - 0.05), 0x9a6e44);
    b.box(wood, w - 0.1, 0.03, d - 0.1, x, h * 0.35, z, 0xa0764a);
  };
  table(-0.62, -1.86, 0.66, 0.62, 0.74);
  table(1.5, -1.86, 0.74, 0.66, 0.74);
  // Brush rack, wash can and a rag.
  const rackZ = -2.02;
  b.box(wood, 0.6, 0.07, 0.1, -0.62, 0.78, rackZ, 0x8a603c);
  const washAt = new THREE.Vector3(-0.5, 0.86, -1.7);
  b.add(metal, new THREE.CylinderGeometry(0.085, 0.08, 0.17, 24, 1, true), washAt.x, 0.825, washAt.z);
  b.add(metal, new THREE.TorusGeometry(0.086, 0.005, 6, 24).rotateX(Math.PI / 2), washAt.x, 0.91, washAt.z);
  b.add(cloth, lumpy(new THREE.SphereGeometry(0.11, 16, 10).scale(1.2, 0.18, 0.8), 0.5, 14, 3), -0.8, 0.755, -1.7, 0, 0.6, 0, 0xc9c0ae);
  const washMaterial = std({ color: 0x9fb0ae, roughness: 0.12, map: tex.fleck, bumpMap: tex.water, bumpScale: 0.3 });
  const wash = new THREE.Mesh(new THREE.CircleGeometry(0.082, 24).rotateX(-Math.PI / 2), washMaterial);
  wash.position.set(washAt.x, 0.885, washAt.z);
  group.add(wash);

  // The palette: a rounded board with eight heaps of paint and a place to mix.
  const palette = new THREE.Shape();
  palette.absellipse(0, 0, 0.33, 0.25, 0, Math.PI * 2, false, 0);
  const hole = new THREE.Path();
  hole.absellipse(0.2, -0.14, 0.035, 0.028, 0, Math.PI * 2, true, 0);
  palette.holes.push(hole);
  const board = new THREE.ExtrudeGeometry(palette, { depth: 0.012, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2, curveSegments: 40 });
  const paletteAt = new THREE.Vector3(1.46, 0.79, -1.86);
  b.add(wood, board, paletteAt.x, paletteAt.y - 0.02, paletteAt.z, -Math.PI / 2 + 0.12, 0, 0, 0xb98a55);
  const pigments = PIGMENTS.map((_, i) => {
    const a = mix(Math.PI * 1.06, -Math.PI * 0.06, i / 7);
    return new THREE.Vector3(paletteAt.x + Math.cos(a) * 0.265, paletteAt.y + 0.012 + Math.sin(a) * 0.022, paletteAt.z - Math.sin(a) * 0.18 + 0.01);
  });
  PIGMENTS.forEach((p, i) => {
    const heap = new THREE.Mesh(lumpy(new THREE.SphereGeometry(0.034, 18, 12), 0.9, 40, i + 2).scale(1.05, 0.6, 0.95), std({ color: p.color, roughness: 0.32, map: tex.cloth, bumpMap: tex.fleck, bumpScale: 1 }));
    heap.position.copy(pigments[i]);
    heap.castShadow = true;
    group.add(heap);
  });
  const smearMaterial = std({ color: 0xe9dfc8, roughness: 0.34, map: tex.cloth, bumpMap: tex.fleck, bumpScale: 1.5 });
  const smears = [[0, 0.02, 0.085], [-0.06, 0.05, 0.05], [0.07, 0.055, 0.045]].map(([x, z, s], i) => {
    const m = new THREE.Mesh(lumpy(new THREE.SphereGeometry(1, 18, 10), 0.5, 3, i + 5), smearMaterial);
    m.scale.set(s, 0.006, s * 0.7);
    m.position.set(paletteAt.x + x, paletteAt.y + 0.004 - z * 0.1, paletteAt.z + z);
    m.visible = false;
    group.add(m);
    return m;
  });

  // ---- a table by the door with a bowl of acorns -----------------------------------
  table(4.35, -1.5, 0.75, 1.15, 0.76);
  const bowlAt = new THREE.Vector3(4.3, 0.86, -1.45);
  b.add(wood, new THREE.LatheGeometry([new THREE.Vector2(0.001, 0.01), new THREE.Vector2(0.09, 0.012), new THREE.Vector2(0.15, 0.06), new THREE.Vector2(0.17, 0.11), new THREE.Vector2(0.158, 0.11), new THREE.Vector2(0.135, 0.06), new THREE.Vector2(0.001, 0.03)], 28), bowlAt.x, 0.765, bowlAt.z, 0, 0, 0, 0x8a5a34);
  b.add(cloth, new THREE.CylinderGeometry(0.045, 0.038, 0.1, 18), 4.42, 0.81, -1.88, 0, 0, 0, 0x5d7f86);
  // A stone mortar to grind petals in, and a jar by the palette for the paint they make.
  const mortarAt = new THREE.Vector3(4.28, 0.83, -1.12);
  b.add(stone, new THREE.LatheGeometry([[0.001, 0], [0.06, 0], [0.065, 0.015], [0.055, 0.03], [0.085, 0.07], [0.095, 0.115], [0.08, 0.115], [0.065, 0.07], [0.001, 0.045]].map(([x, y]) => new THREE.Vector2(x, y)), 26), mortarAt.x, 0.76, mortarAt.z, 0, 0, 0, 0xc9c2b6);
  const pestle = new THREE.Group();
  const stick = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.15, 6, 12), std({ color: 0xd8d0c2, roughness: 0.8, map: tex.stone, bumpMap: tex.stone, bumpScale: 1 }));
  stick.position.y = 0.09;
  stick.castShadow = true;
  pestle.add(stick);
  pestle.position.set(mortarAt.x, 0.815, mortarAt.z);
  const petalMaterial = std({ color: 0xffffff, roughness: 0.7, side: THREE.DoubleSide, map: tex.cloth });
  const petalHeap = new THREE.InstancedMesh(new THREE.CircleGeometry(0.02, 8).scale(1, 0.7, 1), petalMaterial, 16);
  for (let i = 0; i < 16; i += 1) petalHeap.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(mortarAt.x + Math.cos(i * 2.4) * 0.011 * (i % 6), 0.832 + (i % 4) * 0.005, mortarAt.z + Math.sin(i * 2.4) * 0.011 * (i % 6)), new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.2 + (i % 3) * 0.3, i, i * 2)), new THREE.Vector3(1, 1, 1)));
  petalHeap.visible = false;
  const jarAt = new THREE.Vector3(1.79, 0.79, -2.09);
  const jar = new THREE.Mesh(new THREE.LatheGeometry([[0.001, 0], [0.036, 0], [0.04, 0.01], [0.04, 0.065], [0.032, 0.078], [0.034, 0.088]].map(([x, y]) => new THREE.Vector2(x, y)), 22), std({ color: 0xdfeae6, roughness: 0.1, map: tex.fleck, transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false }));
  jar.position.set(jarAt.x, 0.745, jarAt.z);
  const jarMaterial = std({ color: 0xffffff, roughness: 0.3, map: tex.cloth, emissive: 0xffffff, emissiveIntensity: 0.25 });
  const jarPaint = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.034, 0.05, 20), jarMaterial);
  jarPaint.position.set(jarAt.x, 0.775, jarAt.z);
  jarPaint.visible = false;
  group.add(pestle, petalHeap, jar, jarPaint);
  let grinding = 0;
  const nutMaterial = std({ vertexColors: true, roughness: 0.5, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.6 });
  const nuts = new THREE.InstancedMesh(acornGeometry(), nutMaterial, 7);
  for (let i = 0; i < 7; i += 1) {
    const a = i * 0.9;
    nuts.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(bowlAt.x + (i ? Math.cos(a) * 0.07 : 0), bowlAt.y - (i ? 0.02 : -0.012), bowlAt.z + (i ? Math.sin(a) * 0.07 : 0)), new THREE.Quaternion().setFromEuler(new THREE.Euler(1.2, a * 2, 0.4)), new THREE.Vector3(1, 1, 1)));
  }
  nuts.castShadow = true;
  group.add(nuts);

  // ---- a rocking chair, a rug, a plant, curtains and a coil of rope ------------------
  const cx = -3.1;
  const cz = 2.6;
  const chair = 0x8a5c38;
  for (const s of [-1, 1]) {
    b.add(wood, new THREE.TorusGeometry(0.95, 0.025, 6, 20, 0.95).rotateZ(-Math.PI / 2 - 0.475).rotateY(Math.PI / 2 + 0.7), cx + Math.cos(0.7) * s * 0.26, 0.975, cz - Math.sin(0.7) * s * 0.26, 0, 0, 0, chair);
  }
  const seat = (w: number, h: number, d: number, x: number, y: number, z: number, rx = 0) => {
    const g = new THREE.BoxGeometry(w, h, d).rotateX(rx).translate(x, y, z).rotateY(0.7);
    b.add(wood, g, cx, 0, cz, 0, 0, 0, chair);
  };
  seat(0.56, 0.05, 0.5, 0, 0.46, 0);
  for (const s of [-1, 1]) { seat(0.045, 0.44, 0.045, s * 0.25, 0.25, 0.2); seat(0.045, 1.02, 0.045, s * 0.25, 0.6, -0.26, -0.14); seat(0.06, 0.035, 0.5, s * 0.28, 0.7, 0.02); seat(0.04, 0.26, 0.04, s * 0.27, 0.58, 0.2); }
  for (let i = 0; i < 5; i += 1) seat(0.045, 0.58, 0.018, -0.17 + i * 0.085, 0.78, -0.29, -0.14);
  seat(0.54, 0.09, 0.03, 0, 1.08, -0.335, -0.14);
  b.add(cloth, new THREE.BoxGeometry(0.5, 0.07, 0.44).rotateY(0.7), cx, 0.51, cz, 0, 0, 0, 0x8a3b34);

  const rug = new THREE.Mesh(new THREE.CircleGeometry(1.55, 56).rotateX(-Math.PI / 2), std({ map: rugTexture(kit), bumpMap: tex.cloth, bumpScale: 3, roughness: 0.98 }));
  rug.scale.set(1.15, 1, 0.9);
  rug.position.set(-0.6, 0.012, 1.5);
  rug.receiveShadow = true;
  group.add(rug);

  b.add(stone, new THREE.CylinderGeometry(0.2, 0.15, 0.32, 20), 4.45, 0.16, 3.3, 0, 0, 0, 0xb5694a);
  const leaf = std({ color: 0x5d8a48, side: THREE.DoubleSide, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 1, roughness: 0.6 });
  for (let i = 0; i < 15; i += 1) {
    const h = 0.5 + rand() * 0.5;
    const g = new THREE.PlaneGeometry(0.13, h, 2, 7).translate(0, h / 2, 0);
    const p = g.attributes.position;
    for (let n = 0; n < p.count; n += 1) {
      const k = p.getY(n) / h;
      p.setX(n, p.getX(n) * Math.sin(Math.min(1, k * 1.05 + 0.1) * Math.PI) * 1.2);
      p.setZ(n, k * k * h * 0.7 + Math.abs(p.getX(n)) * 0.5);
      p.setY(n, p.getY(n) * (1 - k * 0.22));
    }
    g.computeVertexNormals();
    b.add(leaf, g, 4.45, 0.28, 3.3, 0, i * 2.4, 0);
  }
  const curtain = (x: number, w: number) => {
    const g = new THREE.PlaneGeometry(w, 2.5, 26, 4);
    const p = g.attributes.position;
    for (let n = 0; n < p.count; n += 1) p.setZ(n, Math.sin((p.getX(n) / w) * 26) * 0.045);
    g.computeVertexNormals();
    b.add(curtainMaterial, g, x, 1.85, -3.72);
  };
  const curtainMaterial = std({ color: 0xa8483a, side: THREE.DoubleSide, map: tex.cloth, bumpMap: tex.cloth, bumpScale: 2, roughness: 0.96 });
  curtain(-3.28, 0.5);
  curtain(2.86, 0.42);
  b.add(wood, new THREE.CylinderGeometry(0.022, 0.022, 6.9, 10).rotateZ(Math.PI / 2), -0.2, 3.1, -3.72, 0, 0, 0, 0x8a5c38);
  for (const x of [-3.68, 3.28]) b.add(wood, new THREE.SphereGeometry(0.045, 14, 10), x, 3.1, -3.72, 0, 0, 0, 0x8a5c38);

  // ---- the wall where paintings hang -------------------------------------------------
  const frameOf = (w: number, h: number, color: number): THREE.Group => {
    const f = new THREE.Group();
    const fb = new Builder();
    const t = w * 0.055;
    fb.box(wood, w + t * 2, t, 0.05, 0, h / 2 + t / 2, 0, color);
    fb.box(wood, w + t * 2, t, 0.05, 0, -h / 2 - t / 2, 0, color);
    for (const s of [-1, 1]) fb.box(wood, t, h, 0.05, s * (w / 2 + t / 2), 0, 0, color);
    fb.build(f);
    return f;
  };
  const gallery: Frame[] = [[-1.35, 1.95], [2.55, 1.95], [-3.0, 2.0], [4.0, 2.0]].map(([x, y]) => {
    const f = frameOf(1.02, 0.68, 0x9a6c44);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.68), std({ roughness: 0.6 }));
    f.add(face);
    f.position.set(x, y, WALL_AT.z);
    f.rotation.y = Math.PI;
    f.visible = false;
    group.add(f);
    return { group: f, face };
  });
  const frame = frameOf(CANVAS_W * 1.2, CANVAS_H * 1.2, 0xb08a4a);
  frame.position.copy(WALL_AT);
  frame.rotation.y = Math.PI;
  const backing = new THREE.Mesh(new THREE.PlaneGeometry(CANVAS_W * 1.2, CANVAS_H * 1.2), std({ color: 0x8c7a5e, map: tex.cloth, bumpMap: tex.cloth, bumpScale: 1, roughness: 1 }));
  backing.position.z = -0.02;
  frame.add(backing);
  group.add(frame);
  // A small brass lamp over it.
  const brass = std({ color: 0xe0bb72, map: tex.cloth, bumpMap: tex.cloth, bumpScale: 0.1, roughness: 0.32, metalness: 0.6 });
  const lampY = WALL_AT.y + CANVAS_H * 0.6 + 0.24;
  b.add(brass, new THREE.CylinderGeometry(0.036, 0.036, 0.56, 20, 1, false, Math.PI * 0.5, Math.PI * 1.25).rotateZ(Math.PI / 2), WALL_AT.x, lampY, WALL_AT.z - 0.27);
  b.add(brass, new THREE.CylinderGeometry(0.009, 0.009, 0.34, 10).rotateX(Math.PI / 2 - 0.16), WALL_AT.x, lampY - 0.02, WALL_AT.z - 0.11);
  b.add(brass, new THREE.CylinderGeometry(0.05, 0.05, 0.02, 20).rotateX(Math.PI / 2), WALL_AT.x, lampY - 0.05, WALL_AT.z + 0.045);
  const tube = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.44, 4, 12).rotateZ(Math.PI / 2), std({ color: 0xffeccc, map: tex.cloth, emissive: 0xffc070, emissiveIntensity: 0, roughness: 0.3 }));
  tube.position.set(WALL_AT.x, lampY - 0.02, WALL_AT.z - 0.27);
  group.add(tube);

  const built = b.build(group);
  for (const mesh of built) if (mesh.material === curtainMaterial || mesh.material === leaf) mesh.castShadow = true;

  // The canvas: a stretched cloth on a frame.
  const canvasBoard = new THREE.Group();
  const edge = new THREE.Mesh(new THREE.BoxGeometry(CANVAS_W, CANVAS_H, 0.03), std({ color: 0xe8e0cf, map: tex.cloth, bumpMap: tex.cloth, bumpScale: 1, roughness: 0.95 }));
  edge.castShadow = true;
  edge.receiveShadow = true;
  edge.position.z = -0.017;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(CANVAS_W, CANVAS_H), std({ roughness: 0.62 }));
  face.receiveShadow = true;
  canvasBoard.add(edge, face);
  canvasBoard.position.copy(CANVAS_AT);
  canvasBoard.rotation.x = -CANVAS_TILT;
  group.add(canvasBoard);

  const bristle = std({ color: HEAD_COLOR, roughness: 0.9, map: tex.cloth, bumpMap: tex.cloth, bumpScale: 2 });
  const handle = std({ color: 0xb5793f, map: tex.wood, bumpMap: tex.wood, bumpScale: 0.6, roughness: 0.42 });
  const rack = BRUSHES.map((_, i) => {
    const m = brushModel(i, handle, metal, bristle);
    m.position.set(-0.62 - 0.235 + i * 0.094, 1.06, rackZ);
    m.rotation.x = -0.06;
    group.add(m);
    return m;
  });

  // ---- light that burns: the fire and the lamp ------------------------------------------
  const fireAt = new THREE.Vector3(fx + 0.1, 0.45, fz);
  // Tongues of flame: noise that climbs, cut to a shape that narrows as it goes.
  const heat = { uClock: { value: 0 } };
  const flameMaterial = new THREE.ShaderMaterial({
    uniforms: heat, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vAt; varying float vPick;\nvoid main() { vAt = uv; vPick = modelMatrix[3][2] * 7.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uClock; varying vec2 vAt; varying float vPick;
float spot(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float cloudy(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(spot(i), spot(i + vec2(1.0, 0.0)), f.x), mix(spot(i + vec2(0.0, 1.0)), spot(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  float up = vAt.y;
  float n = cloudy(vec2(vAt.x * 4.0 + vPick, up * 3.2 - uClock * 2.6)) * 0.62 + cloudy(vec2(vAt.x * 9.0 - vPick, up * 7.0 - uClock * 4.4)) * 0.38;
  float x = (vAt.x - 0.5) * 2.0 + (n - 0.5) * up * 1.3;
  float body = 1.0 - abs(x) / max(0.02, 0.78 * pow(1.0 - up, 0.75) * smoothstep(-0.12, 0.14, up));
  float a = smoothstep(0.0, 0.42, body + (n - 0.55) * 0.9 * up) * smoothstep(1.0, 0.55, up);
  vec3 c = mix(vec3(1.0, 0.16, 0.02), vec3(1.0, 0.62, 0.16), smoothstep(0.1, 0.75, body)) * 1.7;
  c = mix(c, vec3(2.0, 1.5, 0.75), smoothstep(0.55, 1.0, body) * (1.0 - up));
  gl_FragColor = vec4(c, a * 0.62);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
  });
  const flames = [0, 1, 2, 3, 4, 5].map((i) => {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateY(Math.PI / 2), flameMaterial);
    s.position.set(fireAt.x + 0.05 + (i % 2) * 0.05, 0.4, fz + (i - 2.5) * 0.11);
    group.add(s);
    return s;
  });
  const fireLight = new THREE.PointLight(0xff9650, 8, 8, 1.6);
  fireLight.position.set(fx + 0.75, 0.8, fz);
  const lampLight = new THREE.PointLight(0xffd09a, 0, 11, 1.4);
  lampLight.position.set(0.4, 2.7, 0.9);
  // Daylight that has come in at the window and bounced off the floor and the ceiling.
  const dayLight = new THREE.PointLight(0xffffff, 0, 12, 1.1);
  dayLight.position.set(-0.2, 2.15, -2.6);
  group.add(fireLight, lampLight, dayLight);

  // Low sun through the window, as a few faint sheets of light that follow it down.
  const beam = { uDir: { value: new THREE.Vector3(0, -1, 0) }, uColor: { value: new THREE.Color() }, uPower: { value: 0 }, uClock: { value: 0 } };
  const at: number[] = [];
  const along: number[] = [];
  const sheet = (x0: number, y0: number, x1: number, y1: number): void => {
    for (const [x, y, k, e] of [[x0, y0, 0, 0], [x1, y1, 0, 1], [x1, y1, 1, 1], [x0, y0, 0, 0], [x1, y1, 1, 1], [x0, y0, 1, 0]]) { at.push(x, y, -3.95); along.push(k, e); }
  };
  for (let i = 0; i < 13; i += 1) { const x = mix(WINDOW.left + 0.06, WINDOW.right - 0.06, i / 12); sheet(x, WINDOW.bottom, x, WINDOW.top); }
  for (let i = 0; i < 6; i += 1) { const y = mix(WINDOW.bottom + 0.1, WINDOW.top - 0.1, i / 5); sheet(WINDOW.left, y, WINDOW.right, y); }
  const beamShape = new THREE.BufferGeometry();
  beamShape.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  beamShape.setAttribute('aAlong', new THREE.Float32BufferAttribute(along, 2));
  const beams = new THREE.Mesh(beamShape, new THREE.ShaderMaterial({
    uniforms: beam, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'uniform vec3 uDir; attribute vec2 aAlong; varying vec2 vAlong; varying vec3 vAt;\nvoid main() { vAlong = aAlong; vAt = position + uDir * aAlong.x * 7.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(vAt, 1.0); }',
    fragmentShader: `uniform vec3 uColor; uniform float uPower; uniform float uClock; varying vec2 vAlong; varying vec3 vAt;
void main() {
  float soft = smoothstep(0.0, 0.22, vAlong.y) * smoothstep(1.0, 0.78, vAlong.y) * smoothstep(0.0, 0.05, vAlong.x) * pow(1.0 - vAlong.x, 1.4);
  float drift = 0.75 + 0.25 * sin(vAt.x * 3.0 + vAt.y * 4.0 + uClock * 0.25) * sin(vAt.z * 2.2 - uClock * 0.17);
  gl_FragColor = vec4(uColor, soft * drift * uPower);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
  }));
  beams.frustumCulled = false;
  beams.renderOrder = 4;
  group.add(beams);

  // A soft dark patch under everything that stands on the floor, and along the foot of the walls.
  const feet: Array<[number, number, number, number]> = [
    [-0.62, -1.86, 1.2, 1.15], [1.5, -1.86, 1.3, 1.2], [4.35, -1.5, 1.3, 1.8], [ex, CANVAS_AT.z - 0.25, 1.5, 1.4], [cx, cz, 1.35, 1.35], [4.45, 3.3, 0.85, 0.85],
    [fx + 0.3, fz, 2.1, 3.1], [fx + 0.1, fz + 1.55, 1.1, 1.1], [-4.2, -3.3, 1.2, 1.0],
    [0, ROOM.z, ROOM.x * 2.2, 1.5], [-0.8, -ROOM.z, ROOM.x * 1.75, 1.5], [-ROOM.x, 0, 1.5, ROOM.z * 2.2], [ROOM.x, 0, 1.5, ROOM.z * 2.2],
  ];
  const patches = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex.patch, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), feet.length);
  feet.forEach(([x, z, w, d], i) => patches.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, 0.006, z), new THREE.Quaternion(), new THREE.Vector3(w, 1, d))));
  patches.renderOrder = 1;
  group.add(patches);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.052, 18, 12).scale(1, 2.1, 1), std({ color: 0xffe2b0, map: tex.cloth, emissive: 0xffa540, emissiveIntensity: 0.05, roughness: 0.2, transparent: true, opacity: 0.85 }));
  bulb.position.copy(lampAt);
  const hanging = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 14), std({ color: 0xffe8c4, map: tex.cloth, emissive: 0xffb050, emissiveIntensity: 0.05, roughness: 0.3 }));
  hanging.position.set(0.4, 2.72, 0.5);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.9, 6), iron);
  cord.position.set(0.4, 3.75, 0.5);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.16, 28, 1, true), std({ color: 0x55695a, side: THREE.DoubleSide, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.5, roughness: 0.4, metalness: 0.3 }));
  shade.position.set(0.4, 2.86, 0.5);
  shade.castShadow = true;
  group.add(bulb, hanging, cord, shade);

  const washClean = new THREE.Color(0x9fb0ae);
  const washNow = washClean.clone();
  const washTone = new THREE.Color();

  return {
    chimneyAt: new THREE.Vector3(-ROOM.x - 0.72, 5.6, fz),
    setSeason(season) { shingle.color.set(season === 'winter' ? 0xf2f6fb : 0x8a7a6a); },
    group, board: canvasBoard, face, frame, gallery, rack, pigments, washAt, bowlAt, mortarAt, jarAt, lampAt, fireAt, nuts,
    sillAt: new THREE.Vector3(2.02, WINDOW.bottom + 0.025, -3.93),
    solids: [
      { x: ex, z: CANVAS_AT.z - 0.15, r: 0.62 }, { x: -0.62, z: -1.9, r: 0.38 }, { x: 1.5, z: -1.9, r: 0.42 },
      { x: 4.35, z: -1.5, r: 0.55 }, { x: fx + 0.1, z: fz - 0.5, r: 0.7 }, { x: fx + 0.1, z: fz + 0.5, r: 0.7 }, { x: fx, z: fz + 1.6, r: 0.5 },
      { x: cx, z: cz, r: 0.5 }, { x: 4.45, z: 3.3, r: 0.35 },
    ],
    smear(load) {
      for (const s of smears) s.visible = !load.empty;
      smearMaterial.color.copy(load.color);
      if (!load.empty) washNow.lerp(load.color, 0.12);
    },
    petals(waiting, paint) {
      petalHeap.visible = waiting !== null;
      if (waiting) petalMaterial.color.copy(waiting);
      jarPaint.visible = paint !== null;
      if (paint) { jarMaterial.color.copy(paint); jarMaterial.emissive.copy(paint); }
    },
    grind() { grinding = 1.4; },
    update(dt, clock, light, lamp, stoke, calm) {
      const dusk = light.dusk;
      grinding = Math.max(0, grinding - dt);
      const swing = Math.min(1, grinding * 3);
      pestle.rotation.set(0.42 * mix(1, Math.cos(clock * 13), swing), 0, -0.42 * mix(1, Math.sin(clock * 13), swing));

      const speed = calm ? 0.35 : 1;
      heat.uClock.value = clock * speed;
      flames.forEach((f, i) => {
        const n = Math.sin(clock * 7 * speed + i * 2.1) * 0.5 + Math.sin(clock * 11.3 * speed + i) * 0.5;
        const h = (0.5 + n * 0.1 - Math.abs(i - 2.5) * 0.07) * (1 + stoke * 0.7);
        f.scale.set(1, h * 1.35, 0.4 + n * 0.03);
        f.position.y = 0.14 + h * 0.675;
      });
      fireLight.intensity = (4.6 + Math.sin(clock * 9 * speed) * 0.7 + Math.sin(clock * 14.7 * speed) * 0.5) * (1 + dusk * 1.1 + stoke);
      const on = Math.max(lamp, dusk * 0.7);
      lampLight.intensity = on * 9;
      hanging.material.emissiveIntensity = 0.05 + on * 2.2;
      bulb.material.emissiveIntensity = 0.05 + on * 2.4;
      tube.material.emissiveIntensity = on * 2.6;
      dayLight.color.copy(light.fill).lerp(washTone.set(0xffe2b8), 0.35);
      dayLight.intensity = 9 * (1 - dusk * 0.82) * light.power;
      // Beams only while the sun stands on the valley side and low enough to look in.
      beam.uDir.value.copy(light.sun).negate();
      beam.uColor.value.copy(light.beam);
      beam.uPower.value = 0.03 * smooth(0.12, 0.6, -light.sun.z) * smooth(0.72, 0.3, light.sun.y) * light.power;
      beam.uClock.value = calm ? 0 : clock;
      beams.visible = beam.uPower.value > 0.001;
      washNow.lerp(washClean, dt * 0.01);
      washMaterial.color.copy(washNow);
    },
  };
}

/** An acorn about four centimetres tall. */
export function acornGeometry(): THREE.BufferGeometry {
  const g = new THREE.LatheGeometry([[0.001, -0.024], [0.004, -0.019], [0.011, -0.012], [0.0135, 0], [0.013, 0.006], [0.0165, 0.006], [0.0165, 0.012], [0.01, 0.019], [0.003, 0.021], [0.0025, 0.029], [0.001, 0.029]].map(([x, y]) => new THREE.Vector2(x, y)), 14);
  const p = g.attributes.position;
  const color = new Float32Array(p.count * 3);
  const nut = new THREE.Color(0xb87a3a);
  const cap = new THREE.Color(0x6b4a2c);
  for (let i = 0; i < p.count; i += 1) {
    const c = p.getY(i) > 0.0055 ? cap : nut;
    color.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(color, 3));
  return g.scale(1.3, 1.3, 1.3);
}
