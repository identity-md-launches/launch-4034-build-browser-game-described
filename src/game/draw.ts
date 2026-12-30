// How the scene is drawn: one generated environment that everything reflects,
// and a soft glow on bright things.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import type { Kit } from '../platform/kit/types';

/** Keeps a single dazzling glint from washing out the whole view once it is blurred into a glow. */
const calmGlints = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vAt;\nvoid main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vAt;
void main() {
  vec3 c = texture2D(tDiffuse, vAt).rgb;
  bool bad = any(isnan(c)) || any(isinf(c));
  c = bad ? vec3(0.0) : clamp(c, 0.0, 5.0);
  // The corners fall away a little, as they do to the eye.
  float edge = smoothstep(0.42, 0.95, length((vAt - 0.5) * vec2(1.12, 1.0)));
  gl_FragColor = vec4(c * (1.0 - edge * 0.3), 1.0);
}`,
};

/** A warm room with a bright window, as light for every surface. */
export function surroundings(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const flat = (color: number, power: number): THREE.MeshBasicMaterial => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide });
  const shell = new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), [flat(0x9a8a78, 0.8), flat(0x9a8a78, 0.8), flat(0xd6dee6, 1.2), flat(0x7a6a56, 0.65), flat(0x94826e, 0.8), flat(0xb4c8d8, 1.0)]);
  shell.geometry.scale(-1, 1, 1);
  scene.add(shell);
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(11, 6), flat(0xdcecff, 5));
  pane.position.set(0, 1.5, -9.8);
  scene.add(pane);
  const fire = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2).rotateY(Math.PI / 2), flat(0xffa868, 4));
  fire.position.set(-9.8, -3, 2);
  scene.add(fire);
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const made = maker.fromScene(scene, 0.05).texture;
  maker.dispose();
  return made;
}

export function createDraw(kit: Kit, scene: THREE.Scene, camera: THREE.PerspectiveCamera): (renderer: THREE.WebGLRenderer) => void {
  let composer: EffectComposer | null = null;
  let samples = 0;
  const size = new THREE.Vector2();
  let width = 0;
  let height = 0;
  const drop = (): void => {
    if (!composer) return;
    for (const pass of composer.passes) pass.dispose();
    composer.dispose();
    composer = null;
    width = 0;
  };
  return (renderer) => {
    if (kit.quality === 'low') { drop(); renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(size);
    // The number of samples is fixed when a buffer is made, so another quality needs new buffers.
    const wanted = kit.quality === 'high' ? 4 : 2;
    if (samples !== wanted) drop();
    if (!composer) {
      samples = wanted;
      const target = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new ShaderPass(calmGlints));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.26, 0.6, 1.0));
      composer.addPass(new OutputPass());
    }
    if (width !== size.x || height !== size.y) {
      width = size.x;
      height = size.y;
      // These are drawing-buffer pixels already. The composer's own setSize would multiply them by the pixel ratio again.
      composer.renderTarget1.setSize(width, height);
      composer.renderTarget2.setSize(width, height);
      for (const pass of composer.passes) pass.setSize(width, height);
    }
    composer.render();
  };
}
