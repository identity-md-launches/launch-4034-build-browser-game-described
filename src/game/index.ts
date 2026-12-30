// Happy Little Trees. A day in a log cabin studio with Bob Ross: dab trees,
// clouds, mountains and cabins onto your canvas, and each one appears in the
// valley outside the big window. Nothing can go wrong. The day ends at sunset
// with your painting on the wall.
//
// This file is the day itself: walking, looking, what each thing in the room
// does, and the evening. The room is in cabin.ts, the land in valley.ts, what
// is painted in things.ts, painting.ts (on the canvas) and grove.ts (outside).
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { Bob, BOB_AT } from './bob';
import { acornGeometry, buildCabin } from './cabin';
import { Load, LOOKS, PIGMENTS, SEASONS, type Season } from './colour';
import { Friends, FRIENDS, Squirrel } from './critters';
import { createDraw, surroundings } from './draw';
import { Glow } from './glow';
import { Groves } from './grove';
import { Hand } from './hand';
import { clearOverlay, drawOverlay } from './overlay';
import { Painting } from './painting';
import { CANVAS_AT, CANVAS_H, CANVAS_TILT, CANVAS_W, EYE, footAt, keepIn, LAKE, lakeDepth, SPOT, WALL_AT, type Circle } from './place';
import { createSound } from './sound';
import { makeSurfaces } from './textures';
import { BRUSHES, KINDS, makeThing, PAGES, readRecipe, writeRecipe, type Kind } from './things';
import { clamp, mix, smooth } from './util';
import { Valley } from './valley';
import * as words from './words';

type Mode = 'title' | 'play' | 'hang' | 'rest';
interface Spot { at: THREE.Vector3; r: number; reach: number; label: () => string; act: () => void }

const DAYS: Record<string, number> = { full: 300, short: 180, long: 480 };
const POCKET = 5;
const HANG_SECONDS = 9;
const NUT_SIZE = 3.4;
const EXPOSURE = 1.25;
const CANVAS_GLOW = 0.24;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.05, 900);
  camera.rotation.order = 'YXZ';
  scene.add(camera);
  scene.environment = surroundings(kit);

  const tex = makeSurfaces(kit);
  const valley = new Valley(kit, scene, tex);
  const groves = new Groves(kit, tex);
  const cabin = buildCabin(kit, tex);
  const bob = new Bob(kit, tex);
  const squirrel = new Squirrel(tex, cabin.sillAt);
  const friends = new Friends(tex);
  const glow = new Glow(kit.quality === 'low' ? 160 : 420, tex.glow);
  const hand = new Hand(tex);
  scene.add(valley.group, groves.group, cabin.group, bob.root, squirrel.group, friends.group, glow.points, hand.group);
  const sound = createSound(kit);
  const draw = createDraw(kit, scene, camera);

  const painting = new Painting(kit, kit.quality === 'low' ? 720 : 960);
  cabin.face.material.map = painting.texture;
  cabin.face.material.bumpMap = painting.texture;
  cabin.face.material.bumpScale = 0.3;
  // A little light of its own, so the painting reads clearly in the shade of the easel.
  cabin.face.material.emissive.set(0xffffff);
  cabin.face.material.emissiveMap = painting.texture;
  cabin.face.material.emissiveIntensity = CANVAS_GLOW;

  // Acorns lying in the grass, big enough to notice.
  const nutMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, map: tex.fleck, bumpMap: tex.fleck, bumpScale: 0.6 });
  const nuts = new THREE.InstancedMesh(acornGeometry(), nutMaterial, 24);
  nuts.castShadow = true;
  nuts.frustumCulled = false;
  nuts.count = 0;
  scene.add(nuts);
  const lying: Array<{ x: number; z: number; age: number; tree: boolean }> = [];

  // ---- the day ---------------------------------------------------------------
  const player = new THREE.Vector3(1.5, 0, 1.9);
  const velocity = new THREE.Vector3();
  let yaw = 0.34;
  let pitch = -0.05;
  let eyeHeight = EYE;
  let mode: Mode = 'title';
  let season: Season = 'summer';
  let length = 300;
  let elapsed = 0;
  let clock = 0;
  let evening = false;
  let hang = 0;
  let stoke = 0;
  let walked = 0;
  let stepIn = 0.6;

  let brush = 0;
  const load = new Load();
  let seed = 1;
  let sinceDab = 9;
  let lastU = -1;
  let lastV = -1;
  let score = 0;
  let acorns = 0;
  let found = 0;
  let fed = 0;
  let mixes = 0;
  let washes = 0;
  let outside = 0;
  let swapped = false;
  let aimed = false; // over the canvas on the last frame
  const made: Record<Kind, number> = { fir: 0, leaf: 0, cloud: 0, mountain: 0, cabin: 0, flower: 0 };

  let quiet = 0; // seconds since Bob last spoke
  let nextIdle = 24;
  const said = new Set<string>();
  let turnOf = 0;

  // The short walk to the easel: 0 is not walking.
  let glide = 0;
  let blinkOut = false;
  const glideFrom = new THREE.Vector4();

  const fromPosition = new THREE.Vector3();
  const fromTurn = new THREE.Quaternion();
  const forward = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  const other = new THREE.Vector3();
  const hit = new THREE.Vector3();
  const boardUp = new THREE.Vector3(0, Math.cos(CANVAS_TILT), -Math.sin(CANVAS_TILT));
  const boardOut = new THREE.Vector3(0, Math.sin(CANVAS_TILT), Math.cos(CANVAS_TILT));
  const buffer = new THREE.Vector2();
  const looker = new THREE.Object3D();

  const pick = (list: string[]): string => {
    const fresh = list.filter((l) => !said.has(l));
    if (fresh.length === 0) { for (const l of list) said.delete(l); return list[(turnOf += 1) % list.length]; }
    return fresh[Math.floor(Math.random() * fresh.length)];
  };
  const speak = (text: string): void => {
    const seconds = 2.6 + text.length * 0.062;
    said.add(text);
    kit.hud.say(text, seconds);
    bob.say(seconds - 0.8);
    quiet = -seconds;
  };
  /** Says something only if it would not talk over the last thing said. */
  const maybe = (text: string, gap: number): void => { if (quiet > gap) speak(text); };

  const painted = (): number => KINDS.reduce((sum, k) => sum + made[k], 0);

  // ---- the paintings already on the wall ------------------------------------------
  const pictures = cabin.gallery.map(() => ({ text: '', painting: null as Painting | null }));
  const hangGallery = (): void => {
    pictures.forEach((picture, slot) => {
      const pages: string[] = [];
      for (let page = 0; page < PAGES; page += 1) {
        const text = kit.store.get(`painting${slot}${page}`);
        if (typeof text === 'string' && text) pages.push(text);
      }
      const all = pages.join('');
      if (!all || all === picture.text) return;
      picture.text = all;
      picture.painting ??= new Painting(kit, 360);
      const recipe = readRecipe(pages);
      picture.painting.clear(recipe.season);
      picture.painting.fill(recipe.things);
      const frame = cabin.gallery[slot];
      frame.face.material.map = picture.painting.texture;
      frame.face.material.needsUpdate = true;
      frame.group.visible = true;
    });
  };
  const daysPainted = (): number => { const n = kit.store.get('days'); return typeof n === 'number' ? n : 0; };
  const keepPainting = (): void => {
    const slot = daysPainted() % cabin.gallery.length;
    if (painting.things.length > 0) writeRecipe(painting.things, season).forEach((text, page) => kit.store.set(`painting${slot}${page}`, text));
    if (painting.things.length > 0) kit.store.set('days', daysPainted() + 1);
  };

  // ---- what each thing does ---------------------------------------------------------
  const hold = (index: number): void => {
    brush = index;
    hand.hold(index);
    cabin.rack.forEach((b, i) => { b.visible = i !== index; });
  };
  const layNuts = (): void => {
    nuts.count = lying.length;
    lying.forEach((n, i) => {
      const s = NUT_SIZE * clamp((n.age - 2) * 2, 0.001, 1);
      const y = footAt(n.x, n.z) + 0.05 * NUT_SIZE * 0.5;
      nuts.setMatrixAt(i, new THREE.Matrix4().compose(scratch.set(n.x, y, n.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(1.2, n.x * 9, 0)), other.set(s, s, s)));
    });
    nuts.instanceMatrix.needsUpdate = true;
  };
  const dropNut = (x: number, z: number, tree: boolean): void => {
    if (lying.length >= 24 || lakeDepth(x, z) > -0.05 || z < -102 || Math.abs(x) > 41) return;
    lying.push({ x, z, age: tree ? 0 : 9, tree });
  };

  const dab = (u: number, v: number): void => {
    const info = BRUSHES[brush];
    seed += 1;
    const thing = makeThing(info.kind, u, v, seed, load.empty ? null : load.color, season);
    painting.dab(thing);
    groves.add(thing, false);
    made[info.kind] += 1;
    const first = made[info.kind] === 1;
    score += first ? 60 : 10;
    sinceDab = 0;
    lastU = u;
    lastV = v;
    hand.dab();
    sound.play(info.head === 'knife' ? 'knife' : 'dab');
    sound.play('grow', 1 - v);
    // A sparkle where it lands, sized to be seen from the easel.
    const far = Math.max(1, thing.distance / 18);
    const y = thing.kind === 'mountain' ? thing.pos.y * 0.75 : thing.kind === 'cloud' ? thing.pos.y : thing.pos.y + thing.size * 0.5;
    glow.burst(thing.pos.x, y, thing.pos.z, kit.reducedMotion ? 6 : 16, 1.3 * far, 0.26 * far, thing.color);
    if ((thing.kind === 'leaf' || thing.kind === 'fir') && !thing.island && thing.distance < 95 && seed % 2 === 0) {
      dropNut(thing.pos.x + Math.sin(seed * 2.4) * thing.size * 0.36, thing.pos.z + Math.abs(Math.cos(seed * 2.4)) * thing.size * 0.36, true);
    }
    if (first) maybe(words.FIRST[info.kind], -2.5);
    else if (made[info.kind] % 4 === 0) maybe(pick(words.MORE[info.kind]), 5);
  };

  const feed = (): void => {
    if (acorns < 1) { sound.play('feed'); kit.hud.say('The squirrel looks at your pockets. There is a bowl of acorns by the door.', 5); return; }
    acorns -= 1;
    fed += 1;
    score += 25;
    squirrel.feed();
    hand.touch();
    sound.play('feed');
    glow.burst(cabin.sillAt.x, cabin.sillAt.y + 0.3, cabin.sillAt.z, 8, 0.4, 0.06, PIGMENTS[1].color);
    const who = friends.invite();
    if (who >= 0) {
      score += 50;
      sound.play('friend');
      friends.update(0.05, clock, kit.reducedMotion);
      friends.where(who, scratch);
      glow.burst(scratch.x, scratch.y + 1, scratch.z, 14, 2.4, 0.5, PIGMENTS[1].color);
      speak(FRIENDS[who].line);
    } else maybe(pick(words.FED), 1);
  };

  const spots: Spot[] = [];
  BRUSHES.forEach((b, i) => {
    const at = cabin.rack[i].position.clone();
    at.y -= 0.03;
    spots.push({ at, r: 0.045, reach: 2.3, label: () => (i === brush ? '' : `Pick up the ${b.brush.toLowerCase()} for ${b.paints.toLowerCase()}`), act: () => { if (i !== brush) { hold(i); swapped = true; sound.play('pick'); } } });
  });
  PIGMENTS.forEach((p, i) => {
    spots.push({
      at: cabin.pigments[i], r: 0.045, reach: 2.3,
      label: () => (load.empty ? `Load the brush with ${p.name.toLowerCase()}` : `Mix in ${p.name.toLowerCase()}`),
      act: () => {
        const was = load.count;
        load.add(i);
        cabin.smear(load);
        hand.touch();
        sound.play('mix', i / 7);
        if (load.count >= 2 && load.count > was) { mixes += 1; score += 5; if (mixes % 3 === 1) maybe(pick(words.MIXED), 2); }
      },
    });
  });
  spots.push({
    at: cabin.washAt, r: 0.09, reach: 2.3, label: () => (load.empty ? 'Swish the clean brush' : 'Wash the brush'),
    act: () => {
      const color = load.color.clone();
      const dirty = !load.empty;
      load.wash();
      cabin.smear(load);
      hand.shake();
      sound.play('wash');
      sound.play('shake');
      if (!dirty) return;
      washes += 1;
      score += 2;
      for (let i = 0; i < 14; i += 1) glow.emit(cabin.washAt.x, cabin.washAt.y + 0.12, cabin.washAt.z, (Math.random() - 0.5) * 1.3, 0.6 + Math.random(), (Math.random() - 0.5) * 1.3, 0.7, 0.022, color.r, color.g, color.b, -3.4);
      if (washes % 3 === 1) maybe(pick(words.WASHED), 1);
    },
  });
  spots.push({
    at: cabin.bowlAt, r: 0.17, reach: 2.4, label: () => (acorns >= POCKET ? 'Your pockets are full of acorns' : 'Take an acorn'),
    act: () => { if (acorns < POCKET) { acorns += 1; hand.touch(); sound.play('nut'); } },
  });
  spots.push({ at: squirrel.group.position.clone().setY(squirrel.group.position.y + 0.17), r: 0.24, reach: 2.7, label: () => (acorns > 0 ? 'Give the squirrel an acorn' : 'Say hello to the squirrel'), act: feed });
  spots.push({
    at: cabin.fireAt, r: 0.42, reach: 2.6, label: () => (stoke > 0.3 ? '' : 'Put a log on the fire'),
    act: () => {
      if (stoke > 0.3) return;
      stoke = 1;
      sound.play('log');
      for (let i = 0; i < 18; i += 1) glow.emit(cabin.fireAt.x + 0.1, 0.5, cabin.fireAt.z + (Math.random() - 0.5) * 0.5, Math.random() * 0.3, 0.8 + Math.random() * 1.2, (Math.random() - 0.5) * 0.4, 1 + Math.random(), 0.028, 2, 0.9, 0.3, 0.3);
      maybe(words.FIRE, 3);
    },
  });
  spots.push({
    at: cabin.lampAt, r: 0.15, reach: 2.6, label: () => (evening || elapsed / length > 0.93 ? '' : 'Light the lamp and let the evening come'),
    act: () => { if (evening || elapsed / length > 0.93) return; evening = true; sound.play('lamp'); speak(words.LAMP); },
  });
  spots.push({ at: new THREE.Vector3(BOB_AT.x, 1.5, BOB_AT.z), r: 0.34, reach: 2.9, label: () => (bob.speaking ? '' : 'Say hello to Bob'), act: () => { if (!bob.speaking) { bob.smile(); speak(pick(words.CHAT)); } } });

  // ---- looking ------------------------------------------------------------------------
  /** The spot on the canvas under the middle of the view, or null. */
  const aimCanvas = (): { u: number; v: number } | null => {
    const facing = forward.dot(boardOut);
    if (facing > -0.1) return null;
    const d = scratch.copy(CANVAS_AT).sub(camera.position).dot(boardOut) / facing;
    if (d < 0 || d > 2.7) return null;
    hit.copy(camera.position).addScaledVector(forward, d);
    scratch.copy(hit).sub(CANVAS_AT);
    const u = 0.5 + scratch.x / CANVAS_W;
    const v = 0.5 - scratch.dot(boardUp) / CANVAS_H;
    if (u < -0.015 || u > 1.015 || v < -0.015 || v > 1.015) return null;
    return { u: clamp(u, 0.012, 0.988), v: clamp(v, 0.012, 0.988) };
  };
  const aimSpot = (): Spot | null => {
    let best: Spot | null = null;
    let least = 0.05;
    for (const s of spots) {
      scratch.copy(s.at).sub(camera.position);
      const d = scratch.length();
      if (d > s.reach + 0.3 || Math.hypot(scratch.x, scratch.z) > s.reach) continue;
      const off = forward.angleTo(scratch) - Math.atan(s.r / d);
      if (off < least) { least = off; best = s; }
    }
    return best;
  };

  const viewAngle = (): void => {
    const want = camera.aspect >= 1 ? 62 : clamp(THREE.MathUtils.radToDeg(2 * Math.atan(0.424 / camera.aspect)), 62, 82);
    if (Math.abs(camera.fov - want) > 0.05) { camera.fov = want; camera.updateProjectionMatrix(); }
  };

  const toEasel = (): void => {
    if (glide > 0) return;
    glide = 0.001;
    blinkOut = kit.reducedMotion || player.z < -4 || Math.hypot(player.x - SPOT.x, player.z - SPOT.z) > 6.5;
    let y = yaw % (Math.PI * 2);
    if (y > Math.PI) y -= Math.PI * 2;
    if (y < -Math.PI) y += Math.PI * 2;
    yaw = y;
    glideFrom.set(player.x, player.z, yaw, pitch);
  };

  const solids = (): Circle[] => (player.z > -4.2 ? [...cabin.solids, { x: BOB_AT.x, z: BOB_AT.z, r: 0.34 }, { x: -4.2, z: -3.3, r: 0.5 }] : groves.solids(player));

  const walk = (dt: number, input: InputState): void => {
    if (glide > 0) {
      const was = glide;
      glide += dt / (blinkOut ? 0.6 : 0.85);
      if (blinkOut) {
        kit.renderer.toneMappingExposure = EXPOSURE * clamp(Math.abs(glide - 0.5) * 2.2 - 0.1, 0, 1);
        if (was < 0.5 && glide >= 0.5) { player.set(SPOT.x, 0, SPOT.z); yaw = 0; pitch = -0.38; eyeHeight = EYE; }
      } else {
        const k = smooth(0, 1, glide);
        player.x = mix(glideFrom.x, SPOT.x, k);
        player.z = mix(glideFrom.y, SPOT.z, k);
        yaw = mix(glideFrom.z, 0, k);
        pitch = mix(glideFrom.w, -0.38, k);
      }
      velocity.set(0, 0, 0);
      if (glide >= 1) { glide = 0; kit.renderer.toneMappingExposure = EXPOSURE; }
      return;
    }
    const out = player.z < -4;
    const pace = out ? 4.3 : 2.5;
    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    other.set(input.move.x * cos - input.move.y * sin, 0, -input.move.x * sin - input.move.y * cos).multiplyScalar(pace);
    velocity.lerp(other, 1 - Math.exp(-dt * 9));
    const x = player.x;
    const z = player.z;
    player.addScaledVector(velocity, dt);
    keepIn(player, solids());
    const moved = Math.hypot(player.x - x, player.z - z);
    walked += moved;
    stepIn -= moved;
    if (stepIn < 0) { stepIn = out ? 0.95 : 0.72; sound.play(player.z < -6.4 ? 'grass' : 'step'); }
  };

  const objective = (day: number): string => {
    if (evening || day > 0.93) return 'Watch the sun go down';
    if (painted() === 0) return Math.hypot(player.x - SPOT.x, player.z - SPOT.z) > 1.1 ? 'Walk up to your easel' : 'Dab a tree on the canvas';
    if (!swapped) return 'Try another brush';
    if (load.empty && mixes === 0) return 'Load some paint from the palette';
    if (mixes === 0) return 'Mix in a second color';
    if (washes === 0) return 'Wash the brush when you like';
    if (fed === 0) return acorns > 0 ? 'Feed the squirrel on the sill' : 'Find an acorn for the squirrel';
    if (outside < 6) return 'Walk out into your painting';
    return 'Paint whatever you like';
  };

  /** Everything that lives whether or not a day is being played. */
  const live = (dt: number, day: number): void => {
    clock += dt;
    const calm = kit.reducedMotion;
    valley.setTime(day, clock, scene);
    const dusk = valley.light.dusk;
    stoke = Math.max(0, stoke - dt * 0.12);
    cabin.update(dt, clock, dusk, evening ? 1 : 0, stoke, calm);
    groves.update(dt, clock, calm, dusk, valley.light.cloud);
    painting.update(dt);
    bob.update(dt, clock, day, camera.position, calm);
    squirrel.update(dt, clock, camera.position, calm);
    friends.update(dt, clock, calm);
    // Dust in the window light by day, fireflies over the grass at dusk.
    if (!calm && dusk < 0.7 && Math.random() < dt * 7) glow.emit(-2.5 + Math.random() * 5, 0.6 + Math.random() * 2, -3.6 + Math.random() * 4, 0.03, 0.02, 0.03, 6, 0.012, 0.8, 0.7, 0.5);
    if (dusk > 0.3 && Math.random() < dt * 9 * dusk) glow.emit((Math.random() - 0.5) * 22, -0.3 + Math.random() * 1.6, -8 - Math.random() * 16, (Math.random() - 0.5) * 0.5, 0.1, (Math.random() - 0.5) * 0.5, 4, 0.1, 1.3, 1.2, 0.35);
    if (Math.random() < dt * 3) for (const c of groves.cabins) if (Math.random() < 0.4) glow.emit(c.pos.x + c.size * 0.28, c.pos.y + c.size * 1.2, c.pos.z, 0.2, 0.5, 0, 5, c.size * 0.3, 0.22, 0.22, 0.24, 0.06);
    kit.renderer.getDrawingBufferSize(buffer);
    glow.update(dt, buffer.y, camera.fov);
    sound.update(dt, {
      outside: mode === 'play' ? smooth(-3, -7, camera.position.z) : 0,
      fire: 1 - smooth(1.5, 9, camera.position.distanceTo(cabin.fireAt)),
      lake: 1 - smooth(8, 34, Math.hypot(camera.position.x - LAKE.x, camera.position.z - LAKE.z)),
      dusk, talking: bob.speaking, painted: clamp(painted() / 40, 0, 1),
    });
  };

  const easelBoard = (): void => {
    cabin.board.position.copy(CANVAS_AT);
    cabin.board.rotation.set(-CANVAS_TILT, 0, 0);
    cabin.board.scale.setScalar(1);
    cabin.face.material.color.setScalar(1);
    cabin.face.material.emissiveIntensity = CANVAS_GLOW;
  };
  const flat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI, 0));
  const tilted = new THREE.Quaternion().setFromEuler(new THREE.Euler(-CANVAS_TILT, 0, 0));

  /** Looks at the painting on the wall. `k` runs 0 to 1 from wherever the player was. */
  const wallView = (k: number, sway: number): void => {
    const tall = camera.aspect < 1;
    looker.position.set(WALL_AT.x + (tall ? 0 : 1.62) + Math.sin(sway * 0.17) * 0.06, 1.68, WALL_AT.z - (tall ? 3.5 : 2.9));
    // The kit's end panel stands on the left of a wide view and over most of a tall one.
    looker.lookAt(WALL_AT.x + (tall ? 0 : 1.62), tall ? 1.35 : 1.72, WALL_AT.z);
    looker.rotateY(Math.PI);
    if (k >= 1) { camera.position.copy(looker.position); camera.quaternion.copy(looker.quaternion); return; }
    camera.position.lerpVectors(fromPosition, looker.position, k);
    camera.quaternion.slerpQuaternions(fromTurn, looker.quaternion, k);
  };

  const beginHang = (): void => {
    mode = 'hang';
    hang = 0;
    painting.finish();
    hand.group.visible = false;
    kit.hud.crosshair(false);
    kit.hud.objective('');
    clearOverlay(kit);
    fromPosition.copy(camera.position);
    fromTurn.copy(camera.quaternion);
    kit.renderer.toneMappingExposure = EXPOSURE;
    glide = 0;
    speak(painting.things.length > 0 ? words.HANG : words.HANG_EMPTY);
    sound.play('end');
  };
  const finish = (): void => {
    keepPainting();
    mode = 'rest';
    const n = painted();
    let most: Kind = 'fir';
    for (const k of KINDS) if (made[k] > made[most]) most = k;
    const favourite = BRUSHES[KINDS.indexOf(most)].paints;
    const things = n === 1 ? '1 thing' : `${n} things`;
    kit.end({
      won: true,
      title: n > 0 ? 'Your painting is on the wall' : 'A quiet day by the window',
      reason: n > 0 ? 'The sun is down, the lamp is lit, and everything you painted is still standing out there in the valley.' : 'The sun is down and the lamp is lit. The valley will be there whenever you feel like painting it.',
      results: [
        { label: 'Painted', value: n > 0 ? things : 'Open sky' },
        ...(n > 0 ? [{ label: 'Most of all', value: favourite }] : []),
        { label: 'Colors mixed', value: String(mixes) },
        { label: 'Acorns shared', value: String(fed) },
        { label: 'Friends in the valley', value: String(friends.many) },
        { label: 'Paintings so far', value: String(daysPainted()) },
      ],
    });
  };

  // A picture for the title: the empty valley with a few things already in it.
  const dress = (): void => {
    const plan: Array<[Kind, number, number]> = [['mountain', 0.4, 0.2], ['mountain', 0.72, 0.27], ['cloud', 0.2, 0.18], ['cloud', 0.86, 0.12], ['fir', 0.3, 0.56], ['fir', 0.36, 0.57], ['fir', 0.62, 0.54], ['leaf', 0.76, 0.6], ['cabin', 0.68, 0.68], ['fir', 0.9, 0.7], ['leaf', 0.12, 0.66], ['fir', 0.06, 0.78]];
    plan.forEach(([kind, u, v], i) => {
      const t = makeThing(kind, u, v, i + 40, null, season);
      painting.dab(t);
      groves.add(t, true);
    });
    painting.finish();
  };
  const blank = (): void => {
    painting.clear(season);
    groves.clear(season, LOOKS[season].grass);
    valley.setSeason(season);
    friends.clear();
    squirrel.reset();
    bob.begin(season);
    lying.length = 0;
    easelBoard();
  };

  blank();
  dress();
  hangGallery();
  hand.group.visible = false;
  hold(0);
  valley.setTime(0.3, 0, scene);
  kit.renderer.toneMappingExposure = EXPOSURE;

  const game: Game = {
    scene,
    camera,
    render: draw,
    resize: viewAngle,
    start(options: RunOptions) {
      season = SEASONS.find((s) => s === options.season) ?? 'summer';
      length = DAYS[options.day] ?? 300;
      hangGallery();
      blank();
      mode = 'play';
      elapsed = 0;
      evening = false;
      hang = 0;
      stoke = 0;
      walked = 0;
      load.wash();
      cabin.smear(load);
      hold(0);
      seed = Math.floor(Math.random() * 900) + 1;
      sinceDab = 9;
      score = 0;
      acorns = 0;
      found = 0;
      fed = 0;
      mixes = 0;
      washes = 0;
      outside = 0;
      swapped = false;
      for (const k of KINDS) made[k] = 0;
      for (const [x, z] of [[3.1, -9.4], [5.6, -12.5], [1.6, -15]]) dropNut(x, z, false);
      player.set(1.5, 0, 1.9);
      velocity.set(0, 0, 0);
      yaw = 0.3;
      pitch = -0.08;
      eyeHeight = EYE;
      glide = 0;
      kit.renderer.toneMappingExposure = EXPOSURE;
      hand.group.visible = true;
      kit.hud.crosshair(true);
      said.clear();
      nextIdle = 26;
      speak(pick(daysPainted() > 0 ? words.HELLO_AGAIN : words.HELLO));
    },

    update(dt: number, input: InputState) {
      if (mode === 'hang') {
        hang += dt;
        const k = kit.reducedMotion ? 1 : smooth(0, 1, hang / 4);
        const m = kit.reducedMotion ? 1 : smooth(0, 1, (hang - 1) / 4.5);
        cabin.board.position.lerpVectors(CANVAS_AT, other.set(WALL_AT.x, WALL_AT.y, WALL_AT.z - 0.02), m);
        cabin.board.position.y += Math.sin(m * Math.PI) * 0.55;
        cabin.board.quaternion.slerpQuaternions(tilted, flat, m);
        cabin.board.scale.setScalar(mix(1, 1.2, m));
        cabin.face.material.emissiveIntensity = mix(CANVAS_GLOW, 0.04, m); // the low sun lights it now
        cabin.face.material.color.setScalar(mix(1, 0.7, m));
        wallView(k, clock);
        quiet += dt;
        live(dt, 1);
        if (hang > HANG_SECONDS) finish();
        return;
      }

      // Time. Lighting the lamp lets the rest of the day go by in a few breaths.
      elapsed = Math.min(length, elapsed + dt * (evening ? Math.max(1, length / 14) : 1));
      const day = elapsed / length;
      quiet += dt;
      sinceDab += dt;
      for (const n of lying) n.age += dt;

      walk(dt, input);
      const slow = aimed ? 0.62 : 1; // a steadier hand over the canvas
      if (glide === 0) {
        yaw -= input.look.x * slow;
        pitch = clamp(pitch + input.look.y * slow, -1.25, 1.2);
      }
      eyeHeight += (footAt(player.x, player.z) + EYE - eyeHeight) * Math.min(1, dt * 10);
      const speed = Math.hypot(velocity.x, velocity.z);
      const sway = kit.reducedMotion ? 0 : Math.sin(walked * 4.4) * 0.018 * Math.min(1, speed / 2);
      camera.position.set(player.x, eyeHeight + sway, player.z);
      camera.rotation.set(pitch, yaw, 0);
      camera.updateMatrixWorld();
      camera.getWorldDirection(forward);

      // Hands.
      if (input.pressed('jump')) toEasel();
      if (input.pressed('secondary')) { hold((brush + 1) % BRUSHES.length); swapped = true; sound.play('pick'); }
      const canvasSpot = aimCanvas();
      aimed = canvasSpot !== null;
      const spot = canvasSpot ? null : aimSpot();
      let prompt = '';
      if (canvasSpot) {
        prompt = painted() < 3 ? `Dab ${BRUSHES[brush].paints.toLowerCase()} here` : '';
        const fresh = input.pressed('primary') || input.pressed('use'); // E does the same, for those who reach for it
        const drag = (input.held('primary') || input.held('use')) && sinceDab > 0.26 && Math.hypot((canvasSpot.u - lastU) * 1.5, canvasSpot.v - lastV) > 0.06;
        if (fresh || drag) dab(canvasSpot.u, canvasSpot.v);
      } else if (spot) {
        prompt = spot.label();
        if (input.pressed('primary') || input.pressed('use')) spot.act();
      }

      // Acorns are picked up by walking over them.
      if (player.z < -5) {
        for (let i = lying.length - 1; i >= 0; i -= 1) {
          const n = lying[i];
          if (n.age < 2.5 || acorns >= POCKET || Math.hypot(n.x - player.x, n.z - player.z) > 1.15) continue;
          lying.splice(i, 1);
          acorns += 1;
          found += 1;
          score += 10;
          sound.play('nut');
          glow.burst(n.x, footAt(n.x, n.z) + 0.15, n.z, 7, 0.7, 0.06, PIGMENTS[1].color);
          if (found === 1 || found % 4 === 0) maybe(n.tree ? words.NUT[0] : words.NUT[1], 1);
        }
        outside += dt;
        if (outside > 7 && painted() > 0 && !said.has(words.OUTSIDE)) maybe(words.OUTSIDE, 2);
      }
      layNuts();

      // Bob, now and then.
      if (day > 0.66 && !said.has(words.AFTERNOON)) maybe(words.AFTERNOON, 3);
      else if (day > 0.9 && !evening && !said.has(words.DUSK)) maybe(words.DUSK, 1);
      else if (quiet > nextIdle) { speak(pick(words.IDLE)); nextIdle = 24 + Math.random() * 16; }

      hand.update(dt, camera, canvasSpot ? hit.addScaledVector(boardOut, 0.004) : null, load, clock, Math.min(1, speed / 2.5), kit.reducedMotion);
      live(dt, day);

      kit.hud.objective(objective(day));
      kit.hud.meter('day', 'Daylight', 1 - day);
      kit.hud.counter('painted', 'Painted', String(painted()));
      kit.hud.counter('acorns', 'Acorns', String(acorns));
      drawOverlay(kit, { brush, load, prompt, paintPrompt: canvasSpot !== null, device: input.device });

      if (day >= 1) beginHang();
    },

    idle(dt: number) {
      if (mode === 'play' || mode === 'hang') { mode = 'title'; hand.group.visible = false; kit.renderer.toneMappingExposure = EXPOSURE; if (hang > 0) easelBoard(); }
      if (mode === 'rest') {
        wallView(1, clock);
        live(dt, 1);
        return;
      }
      const sway = kit.reducedMotion ? 0 : clock * 0.09;
      camera.position.set(3.1 + Math.sin(sway) * 0.35, 1.72, 2.7);
      looker.position.copy(camera.position);
      looker.lookAt(-7.4 + Math.sin(sway * 0.7) * 0.4, 1.25, -4);
      looker.rotateY(Math.PI);
      camera.quaternion.copy(looker.quaternion);
      live(dt, elapsed > 0 ? elapsed / length : 0.3);
    },

    snapshot() {
      return {
        score,
        progress: clamp(mode === 'hang' || mode === 'rest' ? 1 : elapsed / length, 0, 1),
        health: 1,
        stats: {
          painted: painted(), firs: made.fir, leafyTrees: made.leaf, clouds: made.cloud, mountains: made.mountain, cabins: made.cabin, flowers: made.flower,
          brush, paintsOnBrush: load.count, colorsMixed: mixes, washes, acornsCarried: acorns, acornsFound: found, squirrelFed: fed, friends: friends.many,
          metresWalked: Math.round(walked), secondsOutside: Math.round(outside),
        },
      };
    },
  };
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Happy Little Trees',
  tagline: 'Paint a valley with Bob Ross',
  briefing: 'Dab trees, clouds and mountains on your canvas, and they appear outside the big window. There are no mistakes. At sunset your painting goes up on the wall.',
  theme: { accent: '#f2b84b', ink: '#fbf4e4', surface: '#2a1c12' },
  actions: { primary: 'Paint or use', secondary: 'Brush', jump: 'Easel' },
  options: [
    { id: 'season', label: 'Season', choices: [{ id: 'summer', label: 'Summer' }, { id: 'autumn', label: 'Fall' }, { id: 'winter', label: 'Winter' }] },
    { id: 'day', label: 'Day', choices: [{ id: 'full', label: '5 min' }, { id: 'short', label: '3 min' }, { id: 'long', label: '8 min' }] },
  ],
  setup,
};
