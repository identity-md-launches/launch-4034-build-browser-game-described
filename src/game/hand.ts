// The brush in the painter's hand. It rests low on the right, reaches for the
// canvas when you aim at it, and answers every dab.
import * as THREE from 'three';
import { brushModel } from './cabin';
import type { Load } from './colour';
import type { Surfaces } from './textures';
import { BRUSHES } from './things';
import { mix } from './util';

export class Hand {
  readonly group = new THREE.Group();
  private readonly brushes: THREE.Group[];
  private readonly tip: THREE.MeshStandardMaterial;
  private readonly at = new THREE.Vector3(0.24, -0.2, -0.5);
  private readonly lean = new THREE.Vector3(0.3, -0.75, 0.5);
  private readonly goal = new THREE.Vector3();
  private readonly goalLean = new THREE.Vector3();
  private readonly down = new THREE.Vector3(0, -1, 0);
  private press = 0;
  private shaking = 0;
  private dip = 0;
  private readonly clean = new THREE.Color(0xc9b48a);

  constructor(tex: Surfaces) {
    this.tip = new THREE.MeshStandardMaterial({ color: 0xc9b48a, roughness: 0.6, map: tex.cloth, bumpMap: tex.cloth, bumpScale: 2 });
    const wood = new THREE.MeshStandardMaterial({ color: 0xb5793f, roughness: 0.4, map: tex.wood, bumpMap: tex.wood, bumpScale: 0.6 });
    const metal = new THREE.MeshStandardMaterial({ color: 0xc4bfb2, roughness: 0.3, metalness: 0.85, map: tex.fleck });
    this.brushes = BRUSHES.map((_, i) => {
      const b = brushModel(i, wood, metal, this.tip);
      b.visible = i === 0;
      this.group.add(b);
      return b;
    });
    this.group.traverse((o) => { o.castShadow = false; });
  }

  hold(index: number): void { this.brushes.forEach((b, i) => { b.visible = i === index; }); this.dip = 1; }
  dab(): void { this.press = 1; }
  shake(): void { this.shaking = 1; }
  touch(): void { this.dip = 1; }

  /** `target` is where the tip should go, in the world, or null to rest. */
  update(dt: number, camera: THREE.PerspectiveCamera, target: THREE.Vector3 | null, load: Load, clock: number, walk: number, calm: boolean): void {
    this.press = Math.max(0, this.press - dt * 5);
    this.shaking = Math.max(0, this.shaking - dt * 1.7);
    this.dip = Math.max(0, this.dip - dt * 3.4);
    this.tip.color.lerp(load.empty ? this.clean : load.color, Math.min(1, dt * 9));
    const narrow = Math.min(1, camera.aspect / 1.2);
    if (target) {
      this.goal.copy(target);
      camera.worldToLocal(this.goal);
      this.goal.multiplyScalar(1 - 0.045 * (1 - Math.sin(Math.min(1, this.press) * Math.PI)));
      this.goalLean.set(0.42 * mix(0.6, 1, narrow), -0.72, 0.62);
    } else {
      this.goal.set(mix(0.1, 0.25, narrow), -0.2 + Math.sin(clock * 1.4) * 0.004, -0.66);
      if (!calm) { this.goal.x += Math.sin(clock * 7) * 0.007 * walk; this.goal.y -= Math.abs(Math.cos(clock * 7)) * 0.009 * walk; }
      this.goal.y -= Math.sin(this.dip * Math.PI) * 0.09;
      this.goal.z -= Math.sin(this.dip * Math.PI) * 0.16;
      this.goalLean.set(0.3, -0.85, 0.35);
    }
    if (this.shaking > 0) this.goal.x += Math.sin(clock * 46) * 0.045 * this.shaking * (calm ? 0.25 : 1);
    const k = 1 - Math.exp(-dt * (target ? 22 : 11));
    this.at.lerp(this.goal, k);
    this.lean.lerp(this.goalLean, k).normalize();
    camera.updateMatrixWorld();
    this.group.position.copy(this.at);
    camera.localToWorld(this.group.position);
    this.group.quaternion.setFromUnitVectors(this.down, this.lean).premultiply(camera.quaternion);
  }
}
