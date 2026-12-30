// Points of soft light: sparkles where paint lands, dust in the sun, fireflies.
// The same points without the light make smoke, falling leaves and rain splashes.
import * as THREE from 'three';

export class Glow {
  readonly points: THREE.Points;
  private readonly at: Float32Array;
  private readonly look: Float32Array;
  private readonly size: Float32Array;
  private readonly speed: Float32Array;
  private readonly life: Float32Array;
  private readonly full: Float32Array;
  private readonly base: Float32Array;
  private readonly lift: Float32Array;
  private readonly thick: Float32Array;
  private readonly uniforms: { uMap: { value: THREE.Texture }; uScale: { value: number } };
  private next = 0;

  /** `solid` points cover what is behind them instead of adding light to it. `swell` is how much larger one gets by its end. */
  constructor(private readonly count: number, map: THREE.Texture, solid = false, private readonly swell = 0) {
    this.at = new Float32Array(count * 3);
    this.look = new Float32Array(count * 4);
    this.size = new Float32Array(count);
    this.speed = new Float32Array(count * 3);
    this.life = new Float32Array(count);
    this.full = new Float32Array(count);
    this.base = new Float32Array(count);
    this.lift = new Float32Array(count);
    this.thick = new Float32Array(count);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.at, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aLook', new THREE.BufferAttribute(this.look, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    this.uniforms = { uMap: { value: map }, uScale: { value: 500 } };
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: solid ? THREE.NormalBlending : THREE.AdditiveBlending,
      vertexShader: 'attribute vec4 aLook; attribute float aSize; uniform float uScale; varying vec4 vLook;\nvoid main() { vLook = aLook; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = aSize * uScale / max(0.2, -p.z); }',
      fragmentShader: 'uniform sampler2D uMap; varying vec4 vLook;\nvoid main() { gl_FragColor = vec4(vLook.rgb, vLook.a * texture2D(uMap, gl_PointCoord).a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    });
    this.points = new THREE.Points(g, material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, r: number, g: number, b: number, lift = 0, thick = 1): void {
    const i = this.next;
    this.next = (i + 1) % this.count;
    this.at.set([x, y, z], i * 3);
    this.speed.set([vx, vy, vz], i * 3);
    this.look.set([r, g, b, 0], i * 4);
    this.life[i] = life;
    this.full[i] = life;
    this.base[i] = size;
    this.lift[i] = lift;
    this.thick[i] = thick;
  }

  burst(x: number, y: number, z: number, n: number, spread: number, size: number, color: THREE.Color): void {
    for (let i = 0; i < n; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const s = (0.3 + Math.random() * 0.7) * spread;
      this.emit(x, y, z, Math.cos(a) * s, Math.random() * spread, Math.sin(a) * s, 0.8 + Math.random() * 0.9, size * (0.6 + Math.random() * 0.8), 0.5 + color.r, 0.45 + color.g, 0.3 + color.b, spread * 0.1);
    }
  }

  update(dt: number, bufferHeight: number, fov: number): void {
    this.uniforms.uScale.value = bufferHeight / (2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)));
    for (let i = 0; i < this.count; i += 1) {
      if (this.life[i] <= 0) { this.size[i] = 0; continue; }
      this.life[i] -= dt;
      const k = Math.max(0, this.life[i] / this.full[i]);
      const drag = Math.max(0, 1 - dt * 1.1);
      for (let a = 0; a < 3; a += 1) {
        this.speed[i * 3 + a] *= drag;
        this.at[i * 3 + a] += this.speed[i * 3 + a] * dt;
      }
      this.speed[i * 3 + 1] += this.lift[i] * dt;
      this.look[i * 4 + 3] = Math.min(1, (1 - k) * 6) * Math.min(1, k * 2) * this.thick[i];
      this.size[i] = this.base[i] * (1 + (1 - k) * this.swell);
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.aLook.needsUpdate = true;
    this.points.geometry.attributes.aSize.needsUpdate = true;
  }
}
