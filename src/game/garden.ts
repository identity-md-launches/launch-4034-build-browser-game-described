// The work outside: a ring that shows where an acorn would go, and the four
// lanterns along the path, lit by hand as the light goes.
import * as THREE from 'three';
import { groundAt, lakeDepth, PORCH_EDGE, type Circle } from './place';
import type { Surfaces } from './textures';
import { Builder } from './util';

export interface Lantern { at: THREE.Vector3; lit: boolean; glow: number; glass: THREE.MeshStandardMaterial }

export class Garden {
  readonly group = new THREE.Group();
  readonly lanterns: Lantern[] = [];
  readonly solids: Circle[] = [];
  private readonly ring: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private readonly light = new THREE.PointLight(0xffb45a, 0, 13, 1.5);
  private readonly tilt = new THREE.Vector3();
  private readonly up = new THREE.Vector3(0, 1, 0);

  constructor(tex: Surfaces) {
    const b = new Builder();
    const wood = new THREE.MeshStandardMaterial({ color: 0x8a6240, roughness: 0.88, map: tex.wood, bumpMap: tex.wood, bumpScale: 1.4 });
    const iron = new THREE.MeshStandardMaterial({ color: 0x33302e, roughness: 0.55, metalness: 0.6, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.8 });
    const pane = new THREE.BoxGeometry(0.17, 0.24, 0.17);
    for (let i = 0; i < 4; i += 1) {
      const along = 2.5 + i * 6.5;
      const x = 3.9 - along * 0.13 + Math.sin(along * 0.22) * 1.4 + (i % 2 ? -1.35 : 1.35);
      const z = -7 - along;
      const y = groundAt(x, z);
      b.add(wood, new THREE.CylinderGeometry(0.05, 0.065, 1.5, 9), x, y + 0.7, z);
      b.add(iron, new THREE.BoxGeometry(0.22, 0.03, 0.22), x, y + 1.46, z);
      b.add(iron, new THREE.ConeGeometry(0.18, 0.13, 4).rotateY(Math.PI / 4), x, y + 1.79, z);
      b.add(iron, new THREE.TorusGeometry(0.045, 0.01, 6, 14), x, y + 1.88, z);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(iron, new THREE.CylinderGeometry(0.01, 0.01, 0.27, 5), x + sx * 0.09, y + 1.6, z + sz * 0.09);
      const glass = new THREE.MeshStandardMaterial({ color: 0xcfc4a8, roughness: 0.25, map: tex.cloth, emissive: 0xffa040, emissiveIntensity: 0 });
      const mesh = new THREE.Mesh(pane, glass);
      mesh.position.set(x, y + 1.6, z);
      this.group.add(mesh);
      this.lanterns.push({ at: mesh.position, lit: false, glow: 0, glass });
      this.solids.push({ x, z, r: 0.1 });
    }
    b.build(this.group);
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.27, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    this.ring.visible = false;
    this.ring.renderOrder = 4;
    this.group.add(this.ring, this.light);
  }

  begin(): void { for (const l of this.lanterns) { l.lit = false; l.glow = 0; } this.ring.visible = false; }
  get lit(): number { return this.lanterns.filter((l) => l.lit).length; }

  /** The grass the player is looking at, close enough to kneel to and with room to grow, or null. */
  soil(eye: THREE.Vector3, forward: THREE.Vector3, out: THREE.Vector3, planted: THREE.Vector3[]): THREE.Vector3 | null {
    if (forward.y > -0.2) return null;
    let d = 0;
    for (let i = 0; i < 4; i += 1) {
      d = (eye.y - groundAt(eye.x + forward.x * d, eye.z + forward.z * d)) / -forward.y;
      if (d < 0.5 || d > 7) return null;
    }
    out.copy(eye).addScaledVector(forward, d);
    out.y = groundAt(out.x, out.z);
    if (planted.some((p) => Math.hypot(p.x - out.x, p.z - out.z) < 1.3)) return null;
    return lakeDepth(out.x, out.z) > -0.08 || out.z > PORCH_EDGE - 0.9 || out.z < -103 ? null : out;
  }

  mark(at: THREE.Vector3 | null, clock: number, calm: boolean): void {
    this.ring.visible = at !== null;
    if (!at) return;
    const e = 0.3;
    this.tilt.set(groundAt(at.x - e, at.z) - groundAt(at.x + e, at.z), 2 * e, groundAt(at.x, at.z - e) - groundAt(at.x, at.z + e)).normalize();
    this.ring.position.copy(at).addScaledVector(this.tilt, 0.05);
    this.ring.quaternion.setFromUnitVectors(this.up, this.tilt);
    this.ring.scale.setScalar(calm ? 1 : 1 + Math.sin(clock * 4) * 0.08);
  }

  update(dt: number, clock: number, dusk: number, player: THREE.Vector3, calm: boolean): void {
    let want: THREE.Vector3 | null = null;
    let least = 30;
    for (let i = 0; i < this.lanterns.length; i += 1) {
      const l = this.lanterns[i];
      l.glow += ((l.lit ? 1 : 0) - l.glow) * Math.min(1, dt * 3);
      const flicker = calm ? 1 : 1 + Math.sin(clock * 6 + i * 2) * 0.06;
      l.glass.emissiveIntensity = l.glow * (0.9 + dusk * 1.5) * flicker;
      const d = l.at.distanceTo(player);
      if (l.lit && d < least) { least = d; want = l.at; }
    }
    // One light for all four: it stands at the nearest lit one, and dims out before it moves to another.
    const here = want !== null && this.light.position.distanceTo(want) < 0.4;
    const power = here ? 2 + dusk * 7 : 0;
    this.light.intensity += (power - this.light.intensity) * Math.min(1, dt * 6);
    if (want && !here && this.light.intensity < 0.15) this.light.position.set(want.x, want.y - 0.02, want.z);
  }
}
