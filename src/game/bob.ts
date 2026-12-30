// Bob Ross at his easel in the corner: he paints his own picture through the
// day, turns to you when he has something to say, and never minds a thing.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { brushModel } from './cabin';
import type { Season } from './colour';
import { Painting } from './painting';
import type { Surfaces } from './textures';
import { makeThing, type Kind } from './things';
import { Builder, lumpy, makeRng } from './util';

export const BOB_AT = new THREE.Vector3(-3.35, 0, -2.75);
const EASEL_AT = new THREE.Vector3(-4.2, 1.22, -3.32);

/** His own picture, a stroke at a time: what, where across and where down. */
const PLAN: Array<[Kind, number, number]> = [
  ['cloud', 0.24, 0.2], ['mountain', 0.62, 0.17], ['cloud', 0.8, 0.13], ['mountain', 0.36, 0.28], ['fir', 0.42, 0.56], ['fir', 0.47, 0.57],
  ['leaf', 0.6, 0.6], ['fir', 0.52, 0.55], ['leaf', 0.3, 0.6], ['cabin', 0.7, 0.78], ['fir', 0.86, 0.84], ['flower', 0.55, 0.9],
  ['fir', 0.94, 0.88], ['leaf', 0.13, 0.82], ['flower', 0.4, 0.93], ['fir', 0.06, 0.92], ['cloud', 0.5, 0.08], ['leaf', 0.21, 0.88],
];

export class Bob {
  readonly group = new THREE.Group();
  private readonly painting: Painting;
  private readonly upper = new THREE.Group();
  private readonly head = new THREE.Group();
  private readonly lids: THREE.Mesh[] = [];
  private readonly mouth: THREE.Mesh;
  private readonly armR = new THREE.Group();
  private readonly foreR = new THREE.Group();
  private readonly aim = new THREE.Vector3();
  private next = 0;
  private strokeIn = 0;
  private working = 0;
  private talking = 0;
  private look = 0;
  private nod = 0;
  private blink = 2;
  private season: Season = 'summer';
  private readonly facing: number;

  constructor(kit: Kit, tex: Surfaces) {
    const std = (color: number, roughness: number, map: THREE.Texture, bump = 1): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color, roughness, map, bumpMap: map, bumpScale: bump });
    const weave = tex.cloth.clone();
    weave.repeat.set(5, 5);
    weave.needsUpdate = true;
    const skin = std(0xe8ad88, 0.6, tex.ground, 0.15);
    const flush = std(0xe59a7c, 0.62, tex.ground, 0.15);
    const shirt = std(0xbdd4e6, 0.9, weave, 0.5);
    const jeans = std(0x45628a, 0.93, weave, 0.8);
    const hair = std(0x7a4f2c, 0.96, tex.ground, 1.4);
    const leather = std(0x5a3a26, 0.6, tex.fleck, 0.6);
    const wood = std(0xa8794a, 0.7, tex.wood, 1.5);
    const metal = new THREE.MeshStandardMaterial({ color: 0xc8c2b4, roughness: 0.35, metalness: 0.8, map: tex.fleck });
    const dark = std(0x2a1c16, 0.3, tex.cloth, 0);
    const white = std(0xf4efe6, 0.4, tex.cloth, 0);

    this.facing = Math.atan2(EASEL_AT.x - BOB_AT.x, EASEL_AT.z - BOB_AT.z);
    this.group.position.copy(BOB_AT);
    this.group.rotation.y = this.facing;

    const add = (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };
    const limb = (r: number, length: number): THREE.BufferGeometry => new THREE.CapsuleGeometry(1, 1, 6, 16).scale(r, length / 3, r);

    // Legs and shoes.
    for (const s of [-1, 1]) {
      add(this.group, limb(0.088, 0.86), jeans, s * 0.105, 0.5, 0);
      add(this.group, new THREE.SphereGeometry(0.075, 16, 10).scale(0.85, 0.62, 1.7), leather, s * 0.115, 0.045, 0.045);
    }
    add(this.group, new THREE.SphereGeometry(0.185, 20, 14).scale(1, 0.75, 0.72), jeans, 0, 0.92, 0);

    // Chest, belt, open collar.
    this.upper.position.y = 0.95;
    this.group.add(this.upper);
    const torso = new THREE.LatheGeometry([[0.001, 0], [0.165, 0], [0.18, 0.08], [0.185, 0.2], [0.205, 0.34], [0.2, 0.43], [0.14, 0.51], [0.075, 0.545], [0.001, 0.55]].map(([x, y]) => new THREE.Vector2(x, y)), 26).scale(1.08, 1, 0.72);
    add(this.upper, torso, shirt, 0, 0, 0);
    add(this.upper, new THREE.CylinderGeometry(0.182, 0.182, 0.045, 26).scale(1.06, 1, 0.74), leather, 0, 0.0, 0);
    add(this.upper, new THREE.BoxGeometry(0.05, 0.036, 0.012), metal, 0, 0, 0.14);
    add(this.upper, new THREE.CylinderGeometry(0.055, 0.062, 0.12, 16), skin, 0, 0.58, 0.005);
    add(this.upper, new THREE.SphereGeometry(0.062, 14, 10).scale(0.8, 1.15, 0.4), skin, 0, 0.485, 0.115);
    for (const s of [-1, 1]) {
      const collar = add(this.upper, new THREE.BoxGeometry(0.085, 0.12, 0.012), shirt, s * 0.062, 0.515, 0.115);
      collar.rotation.set(-0.35, s * 0.35, s * 0.5);
    }

    // Head: the hair is most of it.
    this.head.position.set(0, 0.66, 0.01);
    this.upper.add(this.head);
    add(this.head, new THREE.SphereGeometry(0.1, 24, 18).scale(0.94, 1.2, 1), skin, 0, 0.09, 0.02);
    const curls = new Builder();
    const rand = makeRng(17);
    for (let i = 0; i < 150; i += 1) {
      const a = i * 2.39996;
      const y = 1 - (i / 149) * 1.5;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (z > 0.42 && y < 0.62) continue;
      curls.add(hair, lumpy(new THREE.IcosahedronGeometry(0.034 + rand() * 0.02, 2), 0.7, 34, i), x * (0.142 + rand() * 0.022), 0.15 + y * (0.138 + rand() * 0.02), z * 0.142 - 0.016, 0, 0, 0, new THREE.Color().setScalar(0.74 + rand() * 0.5));
    }
    curls.add(hair, new THREE.SphereGeometry(0.143, 18, 14), 0, 0.15, -0.03);
    // Beard, moustache and brows.
    for (let i = 0; i < 26; i += 1) {
      const k = i / 25;
      const a = (k - 0.5) * 2.5;
      curls.add(hair, lumpy(new THREE.IcosahedronGeometry(0.029 + 0.008 * Math.sin(k * Math.PI), 1), 0.6, 40, i + 200), Math.sin(a) * 0.087, 0.012 + (1 - Math.cos(a)) * 0.06 - (i % 2) * 0.02, 0.022 + Math.cos(a) * 0.086);
    }
    for (const s of [-1, 1]) {
      curls.add(hair, new THREE.CapsuleGeometry(0.0125, 0.034, 4, 8).rotateZ(Math.PI / 2 + s * 0.24), s * 0.024, 0.054, 0.119);
      curls.add(hair, new THREE.CapsuleGeometry(0.0065, 0.027, 4, 8).rotateZ(Math.PI / 2 + s * 0.16), s * 0.037, 0.147, 0.117);
    }
    curls.build(this.head);
    add(this.head, new THREE.SphereGeometry(0.018, 14, 10).scale(0.9, 1.35, 1.1), skin, 0, 0.085, 0.127);
    const smile = add(this.head, new THREE.TorusGeometry(0.023, 0.0038, 8, 18, Math.PI * 0.8).rotateZ(Math.PI * 1.1).scale(1.1, 0.72, 1), std(0xb8604e, 0.5, tex.ground, 0.1), 0, 0.046, 0.12);
    smile.castShadow = false;
    for (const s of [-1, 1]) add(this.head, new THREE.SphereGeometry(0.023, 16, 12).scale(1, 0.82, 0.6), flush, s * 0.052, 0.084, 0.092);
    for (let i = 0; i < 4; i += 1) add(this.upper, new THREE.CylinderGeometry(0.0085, 0.0085, 0.006, 14).rotateX(Math.PI / 2), white, 0, 0.09 + i * 0.09, [0.133, 0.136, 0.144, 0.149][i]);
    this.mouth = add(this.head, new THREE.SphereGeometry(0.016, 12, 8).scale(1.2, 0.35, 0.5), dark, 0, 0.034, 0.119);
    for (const s of [-1, 1]) {
      add(this.head, new THREE.SphereGeometry(0.0185, 18, 12).scale(1.08, 0.86, 0.6), white, s * 0.037, 0.115, 0.107);
      add(this.head, new THREE.SphereGeometry(0.0096, 14, 10).scale(1, 1, 0.45), std(0x3c2a20, 0.12, tex.ground, 0), s * 0.036, 0.1145, 0.1162);
      add(this.head, new THREE.SphereGeometry(0.0024, 8, 6), white, s * 0.036 + 0.003, 0.1185, 0.12);
      const lid = add(this.head, new THREE.SphereGeometry(0.0196, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.08, 0.88, 0.72), skin, s * 0.037, 0.115, 0.107);
      this.lids.push(lid);
      add(this.head, new THREE.SphereGeometry(0.02, 12, 8).scale(0.45, 0.95, 0.75), skin, s * 0.096, 0.085, 0.005);
    }

    // Left arm holds the palette, right arm paints.
    const arm = (s: number, top: THREE.Group, fore: THREE.Group): void => {
      top.position.set(s * 0.205, 0.41, 0);
      this.upper.add(top);
      add(top, limb(0.06, 0.32), shirt, 0, -0.14, 0);
      fore.position.set(0, -0.28, 0);
      top.add(fore);
      add(fore, limb(0.052, 0.16), shirt, 0, -0.045, 0);
      add(fore, limb(0.038, 0.2), skin, 0, -0.16, 0);
      add(fore, lumpy(new THREE.SphereGeometry(0.043, 14, 10).scale(0.8, 1.15, 0.7), 0.3, 30, 4), skin, 0, -0.27, 0);
    };
    const armL = new THREE.Group();
    const foreL = new THREE.Group();
    arm(1, armL, foreL);
    armL.rotation.set(-0.25, 0, 0.2);
    foreL.rotation.set(-1.35, 0, -0.35);
    arm(-1, this.armR, this.foreR);
    const palette = new THREE.Group();
    palette.position.set(0.17, 0.2, 0.36);
    palette.rotation.set(0.22, 0.4, -0.1);
    this.upper.add(palette);
    add(palette, new THREE.CylinderGeometry(0.2, 0.2, 0.012, 32).scale(1.15, 1, 0.8), wood, 0, 0, 0);
    [0xf7f4ea, 0xffd21f, 0xe23a22, 0x1f63b8, 0x4c7a2a, 0x5b3a22, 0xa3204a].forEach((c, i) => add(palette, new THREE.SphereGeometry(0.02, 12, 8).scale(1.1, 0.5, 1), std(c, 0.35, tex.cloth, 0.5), Math.cos(i * 0.6 + 2.2) * 0.17, 0.01, -Math.sin(i * 0.6 + 2.2) * 0.115));
    const brush = brushModel(0, wood, metal, std(0x6a8a5a, 0.8, tex.cloth, 1));
    brush.scale.setScalar(1.25);
    brush.position.set(0, -0.44, 0.02);
    brush.rotation.x = Math.PI;
    this.foreR.add(brush);

    // His easel and canvas.
    const easel = new Builder();
    for (const s of [-1, 1]) easel.box(wood, 0.045, 1.75, 0.04, s * 0.3, -0.36, -0.06, 0xffffff, 0.06, 0, s * 0.1);
    easel.box(wood, 0.045, 1.5, 0.04, 0, -0.5, -0.32, 0xffffff, 0.36);
    easel.box(wood, 0.8, 0.045, 0.1, 0, -0.33, 0.02, 0xffffff);
    const stand = new THREE.Group();
    stand.position.copy(EASEL_AT);
    stand.rotation.y = this.facing + Math.PI;
    easel.build(stand);
    this.painting = new Painting(kit, 384);
    const board = add(stand, new THREE.BoxGeometry(0.93, 0.62, 0.025), std(0xe8e0cf, 0.95, tex.cloth, 1), 0, 0, 0.005);
    board.rotation.x = -0.09;
    const face = add(board, new THREE.PlaneGeometry(0.93, 0.62), new THREE.MeshStandardMaterial({ map: this.painting.texture, bumpMap: this.painting.texture, bumpScale: 1, roughness: 0.6 }), 0, 0, 0.014);
    face.castShadow = false;
    this.root.add(this.group, stand);
  }

  readonly root = new THREE.Group();

  begin(season: Season): void {
    this.season = season;
    this.painting.clear(season);
    this.next = 0;
    this.strokeIn = 6;
    this.talking = 0;
  }

  /** Turn to the player and talk for a while. */
  say(seconds: number): void { this.talking = seconds; }
  smile(): void { this.nod = 1; }
  get speaking(): boolean { return this.talking > 0; }

  update(dt: number, clock: number, day: number, player: THREE.Vector3, calm: boolean): void {
    this.painting.update(dt);
    this.talking = Math.max(0, this.talking - dt);
    this.nod = Math.max(0, this.nod - dt * 0.8);
    // He keeps pace with the day, so his picture is done at sunset too.
    this.strokeIn -= dt;
    if (this.next < PLAN.length && this.strokeIn < 0 && day * (PLAN.length + 1.5) > this.next + 0.5) {
      const [kind, u, v] = PLAN[this.next];
      this.painting.dab(makeThing(kind, u, v, this.next + 3, null, this.season));
      this.next += 1;
      this.strokeIn = 2.5;
      this.working = 3.2;
    }
    this.working = Math.max(0, this.working - dt);

    // Where to look: at the player while talking, else at his canvas.
    this.aim.copy(player).sub(BOB_AT);
    let turn = Math.atan2(this.aim.x, this.aim.z) - this.facing;
    // The room is behind him as he paints, so he always turns out of his corner the same way round.
    turn = ((turn % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const want = this.talking > 0 ? turn : Math.sin(clock * 0.35) * 0.12;
    this.look += (want - this.look) * Math.min(1, dt * 2.6);
    this.group.rotation.y = this.facing + this.look * 0.86;
    this.head.rotation.y = this.look * 0.14;
    this.head.rotation.x = 0.06 + Math.sin(this.nod * 9) * this.nod * 0.16 + Math.sin(clock * 1.7) * 0.012;
    this.head.rotation.z = Math.sin(clock * 0.6) * 0.03;
    this.upper.rotation.z = Math.sin(clock * 0.5) * 0.018;
    this.upper.position.y = 0.95 + Math.sin(clock * 1.5) * 0.004;
    const speaks = this.talking > 0.4 ? 0.35 + Math.abs(Math.sin(clock * 8.5) * Math.sin(clock * 3.1)) * 1.4 : 0.5;
    this.mouth.scale.y = calm ? 0.7 : speaks;
    this.blink -= dt;
    if (this.blink < -0.13) this.blink = 2 + Math.random() * 4;
    for (const lid of this.lids) lid.rotation.x = this.blink < 0 ? 1.35 : -0.32;
    // Painting arm: quick little touches while he works, at rest otherwise.
    const busy = this.talking > 0 ? 0 : Math.min(1, this.working);
    const dabs = Math.sin(clock * 11) * 0.055 * busy;
    this.armR.rotation.set(-0.35 - busy * 0.62 + Math.sin(clock * 1.9) * 0.05 * busy, 0, -0.14 + Math.sin(clock * 1.3) * 0.12 * busy);
    this.foreR.rotation.set(-1.25 + busy * 0.36 + dabs, 0, 0.18);
  }
}
