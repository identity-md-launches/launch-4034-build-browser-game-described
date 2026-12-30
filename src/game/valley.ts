// The valley outside before anything is painted: sky, sun, ground, lake and
// grass, and how all of it changes from morning to sunset.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { LOOKS, type Season } from './colour';
import { groundAt, LAKE, lakeDepth, PORCH_EDGE } from './place';
import type { Surfaces } from './textures';
import { boxMap, clamp, fbm, join, lumpy, makeRng, mix, noise, smooth, tint } from './util';

interface Hour { at: number; top: number; low: number; sun: number; power: number; sky: number; fill: number; fog: number }
// Morning, late morning, afternoon, gold, sunset, dusk.
const HOURS: Hour[] = [
  { at: 0, top: 0x4a94e0, low: 0xffd9ae, sun: 0xffdcaa, power: 2.5, sky: 0xc9dcf0, fill: 1.0, fog: 0xdfd9cf },
  { at: 0.22, top: 0x2f86e6, low: 0xcfe8fa, sun: 0xfff1d6, power: 3.3, sky: 0xd4e6f6, fill: 1.15, fog: 0xcfdfe8 },
  { at: 0.6, top: 0x2f7cd8, low: 0xe0ebe6, sun: 0xffe9c0, power: 3.2, sky: 0xd2e0ee, fill: 1.1, fog: 0xd3dcdc },
  { at: 0.82, top: 0x4476c4, low: 0xf8c98a, sun: 0xffc070, power: 2.9, sky: 0xd8c8c4, fill: 0.95, fog: 0xe6c6a0 },
  { at: 0.95, top: 0x42558f, low: 0xf88d52, sun: 0xffa062, power: 2.3, sky: 0xb09ab4, fill: 0.75, fog: 0xd99a80 },
  { at: 1, top: 0x33416f, low: 0xe8764e, sun: 0xff9264, power: 1.5, sky: 0x8c86a8, fill: 0.62, fog: 0xa8788a },
];

export interface Light {
  sun: THREE.Vector3; dusk: number; low: THREE.Color; cloud: THREE.Color;
  /** The color of the sun, and of the daylight in the shade. */
  beam: THREE.Color; fill: THREE.Color;
  /** 1 under a clear sky, less in a shower. */
  power: number;
}

export class Valley {
  readonly group = new THREE.Group();
  readonly light: Light = { sun: new THREE.Vector3(0, 1, 0), dusk: 0, low: new THREE.Color(), cloud: new THREE.Color(), beam: new THREE.Color(), fill: new THREE.Color(), power: 1 };
  private readonly sun: THREE.DirectionalLight;
  private readonly hemi: THREE.HemisphereLight;
  private readonly fog: THREE.FogExp2;
  private readonly sky = { uTop: { value: new THREE.Color() }, uLow: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3() }, uGlow: { value: new THREE.Color() }, uStars: { value: 0 }, uCover: { value: 0 }, uClock: { value: 0 } };
  private readonly ground: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private readonly water: THREE.MeshStandardMaterial;
  private readonly waterRelief: THREE.CanvasTexture;
  private readonly tufts: THREE.InstancedMesh;
  private readonly wind = { value: 0 };
  private readonly lakeLook = { uLand: { value: new THREE.Color() }, uChop: { value: 1 }, uSunSee: { value: 1 } };
  private readonly landTone = new THREE.Color();
  private frame = 0;
  private readonly a = new THREE.Color();
  private readonly b = new THREE.Color();

  constructor(kit: Kit, scene: THREE.Scene, tex: Surfaces) {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), new THREE.ShaderMaterial({
      uniforms: this.sky,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: 'varying vec3 vDir;\nvoid main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uSun; uniform vec3 uGlow; uniform float uStars; uniform float uCover; uniform float uClock; varying vec3 vDir;
float spot(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float soft(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(spot(i), spot(i + vec2(1.0, 0.0)), f.x), mix(spot(i + vec2(0.0, 1.0)), spot(i + vec2(1.0, 1.0)), f.x), f.y); }
float heap(vec2 p) { return soft(p) * 0.52 + soft(p * 2.1 + 5.0) * 0.28 + soft(p * 4.3 + 9.0) * 0.14 + soft(p * 8.9) * 0.06; }
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uLow, uTop, pow(smoothstep(-0.02, 0.5, h), 0.7));
  float s = max(0.0, dot(d, uSun));
  c += uGlow * (pow(s, 6.0) * 0.22 + pow(s, 60.0) * 0.4 + smoothstep(0.9992, 0.9996, s) * 6.0);
  vec3 g = d * 95.0;
  float n = fract(sin(dot(floor(g), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  c += step(0.991, n) * smoothstep(0.42, 0.05, length(fract(g) - 0.5)) * uStars * (0.5 + 60.0 * (n - 0.991)) * smoothstep(0.08, 0.4, h);
  // Thin high haze on a fair day, and a grey ceiling with some shape to it when a shower comes over.
  vec2 roof = d.xz / (h + 0.16);
  float wisp = smoothstep(0.52, 0.86, heap(roof * vec2(0.7, 1.9) + uClock * 0.006)) * smoothstep(0.05, 0.3, h);
  c = mix(c, uLow * 0.5 + vec3(0.42), wisp * 0.24 * (1.0 - uCover));
  float grey = heap(roof * 1.15 + uClock * vec2(0.03, 0.012));
  c = mix(c, uLow * (0.42 + grey * 0.62), uCover * smoothstep(0.02, 0.22, h) * 0.9);
  gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
    }));
    dome.frustumCulled = false;
    dome.renderOrder = -1;
    this.group.add(dome);

    this.fog = new THREE.FogExp2(0xd0dde4, 0.0024);
    scene.fog = this.fog;
    this.hemi = new THREE.HemisphereLight(0xd0e0f0, 0x8a7a58, 1);
    this.group.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    const size = kit.quality === 'high' ? 2048 : 1024;
    this.sun.shadow.mapSize.set(size, size);
    const cam = this.sun.shadow.camera;
    cam.left = -30; cam.right = 30; cam.top = 30; cam.bottom = -30; cam.near = 5; cam.far = 170;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    this.sun.shadow.autoUpdate = false;
    this.sun.target.position.set(0, 0, -14);
    this.group.add(this.sun, this.sun.target);

    // The ground: a sheet that is fine near the cabin and coarse far away.
    const nx = 150;
    const nz = 170;
    const g = new THREE.PlaneGeometry(1, 1, nx, nz);
    const p = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < p.count; i += 1) {
      const s = p.getX(i) * 2;
      const t = 0.5 + p.getY(i);
      const x = Math.sign(s) * (Math.abs(s) * 60 + Math.pow(Math.abs(s), 3) * 170);
      const z = t < 0.16 ? mix(90, 4, t / 0.16) : 4 - Math.pow((t - 0.16) / 0.84, 1.7) * 285;
      p.setXYZ(i, x, groundAt(x, z) - (Math.abs(x) < 4.6 && z > -5.8 && z < 3.6 ? 0.25 : 0), z);
      uv.setXY(i, x / 7, z / 7);
    }
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3));
    g.computeVertexNormals();
    this.ground = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.97, map: tex.ground, bumpMap: tex.ground, bumpScale: 0.5 }));
    this.ground.receiveShadow = true;
    this.group.add(this.ground);

    this.waterRelief = tex.water;
    this.water = new THREE.MeshStandardMaterial({ color: 0x3d7391, roughness: 0.85, metalness: 0, map: tex.water, bumpMap: tex.water, bumpScale: 0.35, envMapIntensity: 0.3 });
    // The lake holds the sky, the dark of the far bank and a broken path of sun, all from the hour's own colors.
    this.water.onBeforeCompile = (shader) => {
      shader.uniforms.uTop = this.sky.uTop;
      shader.uniforms.uLow = this.sky.uLow;
      shader.uniforms.uSun = this.sky.uSun;
      shader.uniforms.uGlow = this.sky.uGlow;
      shader.uniforms.uWind = this.wind;
      shader.uniforms.uLand = this.lakeLook.uLand;
      shader.uniforms.uChop = this.lakeLook.uChop;
      shader.uniforms.uSunSee = this.lakeLook.uSunSee;
      shader.uniforms.uCover = this.sky.uCover;
      shader.vertexShader = `varying vec3 vLakeAt;\n${shader.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vLakeAt = (modelMatrix * vec4(position, 1.0)).xyz;');
      shader.fragmentShader = `uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uSun; uniform vec3 uGlow; uniform vec3 uLand; uniform float uWind; uniform float uChop; uniform float uSunSee; uniform float uCover; varying vec3 vLakeAt;
vec2 chop(vec2 p) {
  vec2 s = vec2(0.0);
  s += vec2(0.8, 0.6) * cos(dot(p, vec2(0.8, 0.6)) * 1.1 + uWind * 0.9);
  s += vec2(-0.5, 0.86) * cos(dot(p, vec2(-0.5, 0.86)) * 2.3 + uWind * 1.3 + sin(p.x * 0.4));
  s += vec2(0.96, -0.28) * cos(dot(p, vec2(0.96, -0.28)) * 3.9 - uWind * 1.7 + sin(p.y * 0.7) * 1.4);
  s += vec2(0.2, 0.98) * cos(dot(p, vec2(0.2, 0.98)) * 7.1 + uWind * 2.3 + sin(p.x * 1.3) * 1.2);
  return s;
}
${shader.fragmentShader}`.replace('#include <opaque_fragment>', `
  vec3 eyeward = cameraPosition - vLakeAt;
  float far = length(eyeward);
  eyeward /= far;
  vec2 tip = (chop(vLakeAt.xz) + chop(vLakeAt.zx * 0.31 + 7.0) * 0.8) * 0.017 * uChop * (0.35 + 0.65 * smoothstep(95.0, 12.0, far));
  vec3 up = normalize(vec3(tip.x, 1.0, tip.y));
  vec3 back = reflect(-eyeward, up);
  back.y = abs(back.y) + 0.004;
  vec3 held = mix(uLow, uTop, pow(smoothstep(-0.02, 0.5, back.y), 0.7));
  held = mix(held, uLow * 0.78, uCover * 0.85);
  float bank = smoothstep(0.17, 0.05, back.y + sin(back.x * 9.0) * 0.022 + sin(back.x * 23.0) * 0.009);
  held = mix(held, uLand, bank * 0.62);
  float clear = 0.1 + 0.9 * pow(1.0 - clamp(dot(up, eyeward), 0.0, 1.0), 3.0);
  float line = max(0.0, dot(normalize(back), uSun));
  outgoingLight = mix(outgoingLight * 0.85, held * 0.92, clamp(clear, 0.0, 0.82));
  outgoingLight += uGlow * uSunSee * min(1.6, pow(line, 340.0) * 1.5 + pow(line, 30.0) * 0.1);
#include <opaque_fragment>`);
    };
    tex.water.repeat.set(5, 7);
    // Cut to the shore, so no water shows in the hollows beside it.
    const sheet = new THREE.RingGeometry(0.001, 1, 72, 6).rotateX(-Math.PI / 2);
    const sp = sheet.attributes.position;
    for (let i = 0; i < sp.count; i += 1) {
      const a = Math.atan2(sp.getZ(i), sp.getX(i));
      let reach = 1.4;
      while (reach > 0.7 && lakeDepth(LAKE.x + Math.cos(a) * LAKE.rx * reach, LAKE.z + Math.sin(a) * LAKE.rz * reach) < -0.07) reach -= 0.01;
      sp.setXYZ(i, sp.getX(i) * LAKE.rx * reach, 0, sp.getZ(i) * LAKE.rz * reach);
    }
    const lake = new THREE.Mesh(sheet, this.water);
    lake.position.set(LAKE.x, LAKE.level, LAKE.z);
    lake.receiveShadow = true;
    this.group.add(lake);

    // Grass tufts, thickest near the porch, and a few stones.
    const blades: THREE.BufferGeometry[] = [];
    const rand = makeRng(3);
    for (let i = 0; i < 8; i += 1) {
      const h = 0.18 + rand() * 0.26;
      const blade = new THREE.PlaneGeometry(0.044, h, 1, 2).translate(0, h / 2, 0);
      const bp = blade.attributes.position;
      const shades = new Float32Array(bp.count * 3);
      for (let n = 0; n < bp.count; n += 1) {
        const k = bp.getY(n) / h;
        bp.setXYZ(n, bp.getX(n) * (1 - k * 0.8), bp.getY(n), k * k * (0.06 + h * 0.3));
        shades.set([0.66 + k * 0.62, 0.68 + k * 0.52, 0.62 + k * 0.3], n * 3);
      }
      blade.setAttribute('color', new THREE.BufferAttribute(shades, 3));
      blades.push(blade.rotateY(rand() * 6.3).translate((rand() - 0.5) * 0.3, 0, (rand() - 0.5) * 0.3));
    }
    const tuft = join(blades);
    // Lit as the ground under it is lit, so it belongs to the meadow and never turns black against the sun.
    const straight = tuft.attributes.normal;
    for (let n = 0; n < straight.count; n += 1) straight.setXYZ(n, 0, 1, 0);
    const grass = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide, map: tex.fleck });
    grass.onBeforeCompile = (shader) => {
      shader.uniforms.uWind = this.wind;
      shader.vertexShader = `uniform float uWind;\n${shader.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n  transformed.x += sin(uWind * 1.8 + instanceMatrix[3][0] * 0.4 + instanceMatrix[3][2] * 0.3) * 0.12 * position.y;');
      shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0;\nvec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;');
    };
    const count = kit.quality === 'low' ? 1500 : kit.quality === 'medium' ? 3400 : 5400;
    this.tufts = new THREE.InstancedMesh(tuft, grass, count);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    for (let i = 0; i < count; i += 1) {
      let x = 0;
      let z = 0;
      for (let tries = 0; tries < 12; tries += 1) {
        const d = 1 + Math.pow(rand(), 1.6) * 46;
        x = (rand() - 0.5) * (18 + d * 1.5);
        z = PORCH_EDGE - d;
        if (lakeDepth(x, z) < -0.12 && !this.onPath(x, z) && noise(x * 0.4, z * 0.4) > 0.3) break;
      }
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * 6.3);
      m.compose(new THREE.Vector3(x, groundAt(x, z) - 0.02, z), q, new THREE.Vector3().setScalar(0.4 + rand() * 0.5));
      this.tufts.setMatrixAt(i, m);
    }
    this.tufts.receiveShadow = true;
    this.tufts.frustumCulled = false;
    this.group.add(this.tufts);

    const stones: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 46; i += 1) {
      const a = rand() * Math.PI * 2;
      const shore = i < 30;
      const x = shore ? LAKE.x + Math.cos(a) * LAKE.rx * (1.02 + rand() * 0.12) : (rand() - 0.5) * 50;
      const z = shore ? LAKE.z + Math.sin(a) * LAKE.rz * (1.02 + rand() * 0.12) : -12 - rand() * 26;
      const r = 0.18 + rand() * rand() * 0.75;
      stones.push(tint(boxMap(lumpy(new THREE.IcosahedronGeometry(r, r > 0.4 ? 4 : 2), 0.55, 1.6 / r, i + 3).scale(1.25, 0.72, 1).rotateY(rand() * 6), 0.7).translate(x, groundAt(x, z) + r * 0.12, z), new THREE.Color(0x9f9c93).multiplyScalar(0.8 + rand() * 0.4), 0.12, i + 1));
    }
    const stone = new THREE.Mesh(join(stones), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 2.2 }));
    stone.castShadow = true;
    stone.receiveShadow = true;
    this.group.add(stone);
    this.setSeason('summer');
  }

  private onPath(x: number, z: number): boolean {
    const along = -z - 7;
    return along > -1 && along < 36 && Math.abs(x - (3.9 - along * 0.13 + Math.sin(along * 0.22) * 1.4)) < 0.7;
  }

  setSeason(season: Season): void {
    const look = LOOKS[season];
    const p = this.ground.geometry.attributes.position;
    const color = this.ground.geometry.attributes.color;
    const dirt = new THREE.Color(season === 'winter' ? 0xc8c2ba : 0xa58a62);
    const lift = season === 'winter' ? 1.14 : 1.25;
    for (let i = 0; i < p.count; i += 1) {
      const x = p.getX(i);
      const z = p.getZ(i);
      this.a.copy(look.grass).lerp(look.grassDry, smooth(0.35, 0.7, fbm(x * 0.07, z * 0.07, 2)));
      this.a.lerp(look.far, smooth(60, 170, -z));
      const lake = lakeDepth(x, z);
      this.a.lerp(look.shore, smooth(-0.14, -0.03, lake));
      const along = -z - 7;
      if (along > -1 && along < 37) this.a.lerp(dirt, 1 - smooth(0.35, 1.1, Math.abs(x - (3.9 - along * 0.13 + Math.sin(along * 0.22) * 1.4))));
      this.a.multiplyScalar(lift);
      color.setXYZ(i, this.a.r, this.a.g, this.a.b);
    }
    color.needsUpdate = true;
    this.water.color.copy(look.water);
    this.landTone.copy(look.far);
    const c = new THREE.Color();
    const rand = makeRng(8);
    for (let i = 0; i < this.tufts.count; i += 1) this.tufts.setColorAt(i, c.copy(look.grass).lerp(look.grassDry, rand() * 0.8).multiplyScalar(lift));
    if (this.tufts.instanceColor) this.tufts.instanceColor.needsUpdate = true;
  }

  /** Sets the light for a time of day, 0 morning to 1 dusk. */
  setTime(t: number, clock: number, scene: THREE.Scene, rain = 0, damp = 0): void {
    let i = 0;
    while (i < HOURS.length - 2 && t > HOURS[i + 1].at) i += 1;
    const from = HOURS[i];
    const to = HOURS[i + 1];
    const k = clamp((t - from.at) / (to.at - from.at), 0, 1);
    const blend = (out: THREE.Color, a: number, b: number): THREE.Color => out.set(a).lerp(this.b.set(b), k);
    blend(this.sky.uTop.value, from.top, to.top);
    blend(this.sky.uLow.value, from.low, to.low);
    blend(this.sky.uGlow.value, from.sun, to.sun);
    blend(this.fog.color, from.fog, to.fog);
    blend(this.sun.color, from.sun, to.sun);
    blend(this.hemi.color, from.sky, to.sky);
    this.sun.intensity = mix(from.power, to.power, k);
    this.hemi.intensity = mix(from.fill, to.fill, k);
    // A passing shower: the blue goes soft and grey, and the hills step back.
    const grey = rain * 0.86;
    this.sky.uTop.value.lerp(this.a.set(0x8496a6), grey);
    this.sky.uLow.value.lerp(this.a.set(0xc6ced2), grey);
    this.sky.uGlow.value.multiplyScalar(1 - grey * 0.8);
    this.fog.color.lerp(this.a.set(0xb4bfc6), grey);
    this.sun.intensity *= 1 - grey * 0.62;
    this.fog.density = 0.0024 + (1 - smooth(0.02, 0.2, t)) * 0.0042 + rain * 0.0032;
    this.ground.material.roughness = 0.97 - damp * 0.3;
    this.sky.uCover.value = clamp(rain * 1.5, 0, 1);
    this.sky.uClock.value = clock;
    this.sky.uStars.value = smooth(0.86, 1, t) * 1.5;
    scene.environmentIntensity = 0.55 * this.hemi.intensity;
    // From the east, over the cabin roof behind the painter, and down into the valley on the left.
    const az = mix(-0.12, Math.PI + 1.26, t);
    const height = Math.max(0.13, Math.sin(clamp(t * 0.93 + 0.13, 0, 1) * Math.PI) * 0.95);
    const dir = this.light.sun.set(Math.cos(az), height, Math.sin(az)).normalize();
    this.sky.uSun.value.copy(dir);
    this.sun.position.copy(this.sun.target.position).addScaledVector(dir, 80);
    // The shadows are drawn on every other frame: the sun is slow, and the trees only sway.
    this.frame += 1;
    this.sun.shadow.needsUpdate = this.frame % 2 === 0 || this.frame < 4;
    this.light.dusk = smooth(0.76, 1, t);
    this.light.beam.copy(this.sun.color);
    this.light.fill.copy(this.hemi.color);
    this.light.power = 1 - grey * 0.45;
    this.lakeLook.uLand.value.copy(this.landTone).multiply(this.hemi.color).multiplyScalar(0.55 * this.hemi.intensity);
    this.lakeLook.uChop.value = 1 + rain * 2.2;
    this.lakeLook.uSunSee.value = 1 - grey;
    this.light.low.copy(this.sky.uLow.value);
    this.light.cloud.copy(this.sky.uLow.value).lerp(this.a.set(0xffffff), 0.35);
    this.wind.value = clock;
    this.waterRelief.offset.set(clock * 0.004, clock * 0.009);
  }
}
