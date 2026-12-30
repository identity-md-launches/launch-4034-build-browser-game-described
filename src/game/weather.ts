// The weather of a day: mist on the lake in the morning, one soft shower after
// midday, and a rainbow behind it. The clouds the player has painted by then
// make the shower longer and fuller, and the shower helps what is planted.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Season } from './colour';
import { LAKE } from './place';
import type { Surfaces } from './textures';
import { clamp, makeRng, smooth } from './util';

const RAIN_AT = 0.44;
const BOX = 'vec3(34.0, 17.0, 34.0)';
/** Wraps a falling point around the player, and keeps it out from under the roof. */
const FALL = `uniform float uTime; uniform float uAmount; uniform vec3 uEye; attribute float aPick; varying float vFade;
bool roofed(vec3 p) { return abs(p.x) < 6.0 && p.z > -6.9 && p.z < 5.2 && p.y < 6.2; }
vec3 around(vec3 p) { return mod(p - uEye + ${BOX} * 0.5, ${BOX}) - ${BOX} * 0.5 + uEye; }
`;

export class Weather {
  readonly group = new THREE.Group();
  /** How hard it is raining (or snowing) now, 0 to 1. */
  rain = 0;
  /** How wet the ground is, 0 to 1. It dries slowly. */
  damp = 0;
  /** How clear the rainbow is, 0 to 1. */
  bow = 0;
  /** The middle of the arch, to look at. */
  readonly bowAt = new THREE.Vector3(26, 60, -205);
  private clouds = 0;
  /** When in the day the rainbow starts to fade. */
  private fade = 0;
  private snowy = false;
  private readonly fall = { uTime: { value: 0 }, uAmount: { value: 0 }, uEye: { value: new THREE.Vector3() }, uScale: { value: 500 } };
  private readonly arch = { uBow: { value: 0 } };
  private readonly drops: THREE.LineSegments;
  private readonly flakes: THREE.Points;
  private readonly rainbow: THREE.Mesh;
  private readonly mist: THREE.Sprite[] = [];
  private readonly mistMaterial: THREE.SpriteMaterial;

  constructor(kit: Kit, tex: Surfaces) {
    const rand = makeRng(51);
    const n = kit.quality === 'low' ? 260 : kit.quality === 'medium' ? 520 : 820;
    const at = new Float32Array(n * 6);
    const pick = new Float32Array(n * 2);
    const end = new Float32Array(n * 2);
    for (let i = 0; i < n; i += 1) {
      const p = [rand() * 34, rand() * 17, rand() * 34];
      at.set([...p, ...p], i * 6);
      pick.fill(rand(), i * 2, i * 2 + 2);
      end[i * 2 + 1] = 1;
    }
    const lines = new THREE.BufferGeometry();
    lines.setAttribute('position', new THREE.BufferAttribute(at, 3));
    lines.setAttribute('aPick', new THREE.BufferAttribute(pick, 1));
    lines.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    this.drops = new THREE.LineSegments(lines, new THREE.ShaderMaterial({
      uniforms: this.fall, transparent: true, depthWrite: false,
      vertexShader: `${FALL}attribute float aEnd;
void main() {
  vec3 p = position;
  p.y -= uTime * (13.0 + aPick * 4.0);
  p.x += uTime * 1.1;
  p = around(p);
  bool hide = roofed(p) || aPick > uAmount;
  p += aEnd * vec3(-0.035, 0.5, 0.0);
  vec4 v = viewMatrix * vec4(p, 1.0);
  vFade = (1.0 - smoothstep(9.0, 18.0, -v.z)) * smoothstep(0.6, 2.0, -v.z) * (0.35 + aEnd * 0.65);
  gl_Position = hide ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * v;
}`,
      fragmentShader: 'varying float vFade;\nvoid main() { gl_FragColor = vec4(0.82, 0.88, 0.94, vFade * 0.62);\n#include <colorspace_fragment>\n}',
    }));
    const dots = new THREE.BufferGeometry();
    dots.setAttribute('position', new THREE.BufferAttribute(at.filter((_, i) => i % 6 < 3), 3));
    dots.setAttribute('aPick', new THREE.BufferAttribute(pick.filter((_, i) => i % 2 === 0), 1));
    this.flakes = new THREE.Points(dots, new THREE.ShaderMaterial({
      uniforms: this.fall, transparent: true, depthWrite: false,
      vertexShader: `${FALL}uniform float uScale;
void main() {
  vec3 p = position;
  p.y -= uTime * (0.9 + aPick * 0.7);
  p.x += sin(uTime * 0.7 + aPick * 40.0) * 0.7 + uTime * 0.25;
  p = around(p);
  bool hide = roofed(p) || aPick > uAmount;
  vec4 v = viewMatrix * vec4(p, 1.0);
  vFade = (1.0 - smoothstep(11.0, 18.0, -v.z)) * smoothstep(0.5, 1.5, -v.z);
  gl_PointSize = (0.035 + aPick * 0.05) * uScale / max(0.4, -v.z);
  gl_Position = hide ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * v;
}`,
      fragmentShader: 'varying float vFade;\nvoid main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(1.0, 1.0, 1.0, vFade * 0.9 * (1.0 - smoothstep(0.2, 0.5, d)));\n#include <colorspace_fragment>\n}',
    }));
    for (const o of [this.drops, this.flakes]) { o.frustumCulled = false; o.renderOrder = 6; o.visible = false; this.group.add(o); }

    // The arch stands behind the hills and in front of the painted mountains.
    this.rainbow = new THREE.Mesh(new THREE.RingGeometry(0.87, 1, 90, 6, 0, Math.PI), new THREE.ShaderMaterial({
      uniforms: this.arch, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vAt;\nvoid main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uBow; varying vec2 vAt;
void main() {
  float k = clamp((length(vAt) - 0.87) / 0.13, 0.0, 1.0);
  float hue = (1.0 - k) * 0.76;
  vec3 c = clamp(abs(mod(hue * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  float soft = smoothstep(0.0, 0.28, k) * (1.0 - smoothstep(0.72, 1.0, k));
  gl_FragColor = vec4(c, soft * uBow * 0.5 * smoothstep(0.05, 0.4, vAt.y));
#include <colorspace_fragment>
}`,
    }));
    this.rainbow.scale.setScalar(100);
    this.rainbow.position.set(26, -14, -205);
    this.rainbow.visible = false;
    this.group.add(this.rainbow);

    this.mistMaterial = new THREE.SpriteMaterial({ map: tex.glow, color: 0xf6efe4, transparent: true, opacity: 0, depthWrite: false });
    for (let i = 0; i < 14; i += 1) {
      const s = new THREE.Sprite(this.mistMaterial);
      s.position.set(LAKE.x + (rand() - 0.5) * LAKE.rx * 2.2, LAKE.level + 1 + rand() * 1.4, LAKE.z + (rand() - 0.5) * LAKE.rz * 2.2);
      s.scale.set(17 + rand() * 12, 3.6 + rand() * 2.4, 1);
      this.mist.push(s);
      this.group.add(s);
    }
  }

  begin(season: Season): void {
    this.snowy = season === 'winter';
    this.clouds = 0;
    this.rain = 0;
    this.damp = 0;
    this.bow = 0;
    this.fade = 0;
  }

  /** `linger` keeps the rainbow until the golden hour, for a player who has yet to look up at it. */
  update(dt: number, day: number, clouds: number, linger: boolean, camera: THREE.PerspectiveCamera, scale: number, calm: boolean): void {
    if (day < RAIN_AT) this.clouds = Math.min(8, clouds);
    const until = RAIN_AT + 0.1 + this.clouds * 0.01;
    const peak = 0.5 + this.clouds * 0.0625;
    this.rain = peak * smooth(RAIN_AT, RAIN_AT + 0.03, day) * (1 - smooth(until - 0.03, until, day));
    this.damp = clamp(this.damp + dt * (this.rain > 0.1 ? 0.12 : -0.012), 0, 1);
    this.fade = Math.max(this.fade, until + 0.13, linger ? Math.min(day, 0.84) : 0);
    this.bow = smooth(until - 0.02, until + 0.02, day) * (1 - smooth(this.fade, this.fade + 0.06, day));

    const showing = this.rain > 0.01;
    this.drops.visible = showing && !this.snowy;
    this.flakes.visible = showing && this.snowy;
    if (showing) {
      this.fall.uTime.value += dt * (calm ? 0.5 : 1);
      this.fall.uAmount.value = this.rain;
      this.fall.uScale.value = scale;
      camera.getWorldDirection(this.fall.uEye.value);
      this.fall.uEye.value.multiplyScalar(11).add(camera.position);
    }
    this.rainbow.visible = this.bow > 0.01;
    this.arch.uBow.value = this.bow;
    const mist = 1 - smooth(0.05, 0.24, day);
    this.mistMaterial.opacity = mist * 0.34;
    this.mist.forEach((s, i) => { s.visible = mist > 0.01; s.position.x += dt * 0.12 * (i % 2 ? 1 : -1); });
  }
}
