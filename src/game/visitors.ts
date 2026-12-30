// Who else is about, by the hour: butterflies over the painted flowers while
// the sun is up, and a flock of geese going home in the golden light.
import * as THREE from 'three';
import { groundAt } from './place';
import type { Surfaces } from './textures';
import type { Thing } from './things';
import { smooth } from './util';

const FLOCK = 9;
const MOST = 12;
const WINGS = [0xf2a33a, 0xf6e27a, 0x7db4e8, 0xf4f0e6, 0xe07a8a];

export class Visitors {
  readonly group = new THREE.Group();
  private readonly butterflies: THREE.InstancedMesh;
  private readonly geese: THREE.InstancedMesh;
  private readonly gooseWings: THREE.InstancedMesh;
  private readonly m = new THREE.Matrix4();
  private readonly turn = new THREE.Matrix4();
  private readonly at = new THREE.Vector3();
  private readonly size = new THREE.Vector3();
  private readonly spin = new THREE.Quaternion();
  private readonly angle = new THREE.Euler();
  private shown = 0;

  constructor(tex: Surfaces) {
    const wing = new THREE.Shape();
    wing.moveTo(0, -0.02);
    wing.bezierCurveTo(0.03, 0.09, 0.13, 0.13, 0.13, 0.05);
    wing.bezierCurveTo(0.13, 0.0, 0.09, -0.01, 0.06, -0.015);
    wing.bezierCurveTo(0.1, -0.04, 0.09, -0.11, 0.05, -0.1);
    wing.bezierCurveTo(0.02, -0.09, 0.01, -0.05, 0, -0.02);
    const paper = new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.4 });
    this.butterflies = new THREE.InstancedMesh(new THREE.ShapeGeometry(wing, 6).rotateX(-Math.PI / 2), paper, MOST * 2);
    const c = new THREE.Color();
    for (let i = 0; i < MOST * 2; i += 1) this.butterflies.setColorAt(i, c.set(WINGS[Math.floor(i / 2) % WINGS.length]));

    const down = new THREE.MeshStandardMaterial({ color: 0x6a5f54, roughness: 0.95, side: THREE.DoubleSide, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.5 });
    const body = new THREE.CapsuleGeometry(0.3, 1.5, 4, 10).rotateZ(Math.PI / 2).scale(1.2, 0.8, 0.8);
    this.geese = new THREE.InstancedMesh(body, down, FLOCK);
    const span = new THREE.PlaneGeometry(0.9, 2.3, 2, 3).rotateX(-Math.PI / 2).translate(0, 0, 1.2);
    this.gooseWings = new THREE.InstancedMesh(span, down, FLOCK * 2);
    for (const mesh of [this.butterflies, this.geese, this.gooseWings]) { mesh.frustumCulled = false; mesh.visible = false; this.group.add(mesh); }
  }

  /** `flowers` are the patches the player painted; more of them bring more butterflies. */
  update(dt: number, clock: number, day: number, rain: number, winter: boolean, flowers: Thing[], calm: boolean): void {
    const about = winter || rain > 0.12 ? 0 : smooth(0.08, 0.16, day) * (1 - smooth(0.76, 0.84, day));
    this.shown += (about - this.shown) * Math.min(1, dt * 1.2);
    const near = flowers.filter((f) => f.distance < 60 && !f.island);
    const many = Math.min(MOST, 2 + near.length * 2);
    this.butterflies.visible = this.shown > 0.02;
    if (this.butterflies.visible) {
      for (let i = 0; i < MOST; i += 1) {
        const home = near.length > 0 ? near[near.length - 1 - (i % near.length)] : null;
        const t = clock * (0.5 + (i % 4) * 0.09) + i * 1.9;
        const wide = home ? home.size * 0.9 + 0.5 : 1.8;
        const x = (home ? home.pos.x : 2 + (i % 2) * 3) + Math.sin(t) * wide + Math.sin(t * 2.7) * 0.3;
        const z = (home ? home.pos.z : -9.5) + Math.cos(t * 0.8) * wide;
        const y = groundAt(x, z) + 0.75 + Math.sin(t * 1.7) * 0.35 + (home ? home.size * 0.18 : 0);
        const big = i < many ? this.shown * (home ? 0.75 + home.distance * 0.025 : 0.8) : 0.0001;
        const heading = Math.atan2(Math.cos(t) * wide, -Math.sin(t * 0.8) * wide * 0.8);
        const flap = calm ? 0.4 : 0.35 + Math.sin(clock * 15 + i * 2) * 0.75;
        for (let s = 0; s < 2; s += 1) {
          this.m.makeRotationY(heading);
          this.m.multiply(this.turn.makeRotationZ(s ? Math.PI - flap : flap));
          this.m.scale(this.size.setScalar(big));
          this.m.setPosition(x, y, z);
          this.butterflies.setMatrixAt(i * 2 + s, this.m);
        }
      }
      this.butterflies.instanceMatrix.needsUpdate = true;
    }

    const go = (day - 0.77) / 0.12;
    this.geese.visible = go > 0 && go < 1;
    this.gooseWings.visible = this.geese.visible;
    if (!this.geese.visible) return;
    for (let i = 0; i < FLOCK; i += 1) {
      const side = i === 0 ? 0 : i % 2 ? 1 : -1;
      const rank = Math.ceil(i / 2);
      this.at.set(-130 + go * 260 - rank * 4.2, 33 + go * 9 + Math.sin(clock * 0.7 + i) * 0.5, -98 + side * rank * 3.4);
      this.m.compose(this.at, this.spin.identity(), this.size.setScalar(1.25));
      this.geese.setMatrixAt(i, this.m);
      const flap = calm ? 0.15 : Math.sin(clock * 5 + i * 0.8) * 0.5;
      for (let s = 0; s < 2; s += 1) {
        this.spin.setFromEuler(this.angle.set(s ? -flap : flap, s ? Math.PI : 0, 0, 'YXZ'));
        if (s) this.spin.setFromEuler(this.angle.set(flap, Math.PI, 0, 'YXZ'));
        this.m.compose(this.at, this.spin, this.size);
        this.gooseWings.setMatrixAt(i * 2 + s, this.m);
      }
    }
    this.geese.instanceMatrix.needsUpdate = true;
    this.gooseWings.instanceMatrix.needsUpdate = true;
  }
}
