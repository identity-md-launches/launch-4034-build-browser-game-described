// Happy Little Trees. A day in a log cabin studio with Bob Ross: dab trees,
// clouds, mountains and cabins onto your canvas, and each one appears in the
// valley outside the big window. Nothing can go wrong. The day ends at sunset
// with your painting on the wall.
//
// This file is the day itself: walking, looking, what each thing does, and the
// evening. The room is in cabin.ts, the land in valley.ts, what is painted in
// things.ts, painting.ts (on the canvas) and grove.ts (outside).
//
// How the day fits together: painted trees drop acorns, and an acorn can go to
// the squirrel (who brings animals) or into the ground (where it becomes a
// tree, outside and on the canvas). Painted flowers can be picked and ground
// into petal paint, which glows at dusk. Painted clouds make the afternoon
// shower fuller, and the shower makes the planted trees quicker and the flowers
// bigger. A painted cabin has neighbors, who leave acorns. See aims.ts, garden.ts,
// weather.ts and visitors.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { PAGES, readKept, writeKept } from './album';
import { Aims, hourName, type Hint, type Place, type Tally } from './aims';
import { Bob, BOB_AT } from './bob';
import { acornGeometry, buildCabin } from './cabin';
import { Load, LOOKS, PETAL, PIGMENTS, SEASONS, type Season } from './colour';
import { Friends, FRIENDS, Squirrel } from './critters';
import { createDraw, surroundings } from './draw';
import { Garden } from './garden';
import { Glow } from './glow';
import { Groves } from './grove';
import { Hand } from './hand';
import { clearOverlay, drawOverlay } from './overlay';
import { Painting } from './painting';
import { CANVAS_AT, CANVAS_H, CANVAS_TILT, CANVAS_W, EYE, footAt, keepIn, LAKE, lakeDepth, SPOT, toCanvas, WALL_AT, type Circle } from './place';
import { createSound } from './sound';
import { makeSurfaces } from './textures';
import { BRUSHES, KINDS, makeThing, naturalColor, sownSize, YOUNG, type Kind, type Thing } from './things';
import { clamp, mix, smooth } from './util';
import { Valley } from './valley';
import { Visitors } from './visitors';
import { Weather } from './weather';
import * as words from './words';

type Mode = 'title' | 'play' | 'hang' | 'rest';
interface Spot { at: THREE.Vector3; r: number; reach: number; label: () => string; act: () => void; thing?: Thing }

/** Seconds of daylight. Hanging the painting adds nine more, so every day is between five and eight minutes. */
const DAYS: Record<string, number> = { full: 351, long: 465 };
const POCKET = 5;
const PETALS = 6;
const REGROW = 45;
const HANG_SECONDS = 9;
const NUT_SIZE = 3.4;
const EXPOSURE = 1.25;
const CANVAS_GLOW = 0.24;
const EASEL_PITCH = -0.38;
/** The upright title and evening views, in heights of the strip above the panel: pixels for a slope of one, and where eye level falls. */
const TITLE = { unit: 1.68, level: 0.25 };
const EVENING = { unit: 2.2, level: 0.67 };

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
  const smoke = new Glow(kit.quality === 'low' ? 90 : 220, tex.glow, true, 2.6);
  const bits = new Glow(kit.quality === 'low' ? 60 : 160, tex.dot, true);
  const hand = new Hand(tex);
  const garden = new Garden(tex);
  const weather = new Weather(kit, tex);
  const visitors = new Visitors(tex);
  const aims = new Aims();
  scene.add(valley.group, groves.group, cabin.group, bob.root, squirrel.group, friends.group, glow.points, smoke.points, bits.points, hand.group, garden.group, weather.group, visitors.group);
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
  let length = DAYS.full;
  let elapsed = 0;
  let clock = 0;
  let lamp = false;
  let hang = 0;
  let hungUp = false;
  let farOff = false; // out in the valley when the sun went down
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
  let petals = 0;
  let ground = 0;
  let planted = 0;
  let shining = 0;
  let visits = 0;
  let onLake = 0;
  let rainbows = 0;
  let bowSeen = 0;
  let rained = false;
  let geese = false;
  let flick = 0;
  let glint = 0;
  let shownHour = '';
  const petalSum = new THREE.Color(0, 0, 0);
  /** Planted trees still growing: the sapling on the canvas, and the tree it will be. */
  const saplings: Array<{ tree: Thing; drawn: Thing | null; nut: number; grown: boolean }> = [];
  /** Flowers, cabins and lanterns outside. */
  const wild: Spot[] = [];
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
  const dig = new THREE.Vector3();
  const toward = new THREE.Vector3();
  const boardUp = new THREE.Vector3(0, Math.cos(CANVAS_TILT), -Math.sin(CANVAS_TILT));
  const boardOut = new THREE.Vector3(0, Math.sin(CANVAS_TILT), Math.cos(CANVAS_TILT));
  const buffer = new THREE.Vector2();
  const looker = new THREE.Object3D();
  const other2 = new THREE.Color();
  const tone = new THREE.Color();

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
      const kept = readKept(pages);
      if (kept.small) picture.painting.show(kept.small);
      else { picture.painting.clear(kept.season); picture.painting.fill(kept.things); }
      const frame = cabin.gallery[slot];
      frame.face.material.map = picture.painting.texture;
      frame.face.material.needsUpdate = true;
      frame.group.visible = true;
    });
  };
  const daysPainted = (): number => { const n = kit.store.get('days'); return typeof n === 'number' ? n : 0; };
  const keepPainting = (): void => {
    const slot = daysPainted() % cabin.gallery.length;
    if (painting.things.length > 0) writeKept(painting.things, season, () => painting.small()).forEach((text, page) => kit.store.set(`painting${slot}${page}`, text));
    if (painting.things.length > 0) kit.store.set('days', daysPainted() + 1);
  };

  // ---- what each thing does ---------------------------------------------------------
  const hold = (index: number): void => {
    brush = index;
    hand.hold(index);
    cabin.rack.forEach((b, i) => { b.visible = i !== index; });
  };
  /** Set when the list of acorns changes. Otherwise they are laid again only while one is still growing. */
  let nutsMoved = true;
  const nutTurn = new THREE.Euler();
  const nutSpin = new THREE.Quaternion();
  const nutMatrix = new THREE.Matrix4();
  const layNuts = (): void => {
    if (!nutsMoved && !lying.some((n) => n.age < 2.6)) return;
    nutsMoved = false;
    nuts.count = lying.length;
    lying.forEach((n, i) => {
      const s = NUT_SIZE * clamp((n.age - 2) * 2, 0.001, 1);
      const y = footAt(n.x, n.z) + 0.05 * NUT_SIZE * 0.5;
      nuts.setMatrixAt(i, nutMatrix.compose(scratch.set(n.x, y, n.z), nutSpin.setFromEuler(nutTurn.set(1.2, n.x * 9, 0)), other.set(s, s, s)));
    });
    nuts.instanceMatrix.needsUpdate = true;
  };
  const dropNut = (x: number, z: number, tree: boolean): void => {
    if (lying.length >= 24 || lakeDepth(x, z) > -0.05 || z < -102 || Math.abs(x) > 41) return;
    lying.push({ x, z, age: tree ? 0 : 9, tree });
    nutsMoved = true;
  };

  /** Can the player walk up to it? */
  const nearby = (t: Thing): boolean => !t.island && t.pos.z > -102 && Math.abs(t.pos.x) < 41;
  const flowerSpot = (t: Thing): Spot => {
    let ready = 0;
    return {
      at: t.pos.clone().setY(t.pos.y + 0.15), r: t.size * 0.9 + 0.2, reach: t.size + 1.9, thing: t,
      label: () => (elapsed < ready ? '' : petals >= PETALS ? 'Your pockets are full of petals' : 'Pick some petals'),
      act: () => {
        if (elapsed < ready || petals >= PETALS) return;
        ready = elapsed + REGROW;
        petals += 1;
        score += 10;
        petalSum.add(t.color);
        hand.touch();
        sound.play('petal');
        glow.burst(t.pos.x, t.pos.y + 0.4, t.pos.z, kit.reducedMotion ? 6 : 14, 0.9, 0.09, t.color);
        maybe(words.PICKED, said.has(words.PICKED) ? 30 : -1);
      },
    };
  };
  const cabinSpot = (t: Thing): Spot => {
    let ready = 0;
    let known = false;
    return {
      at: t.pos.clone().setY(t.pos.y + t.size * 0.4), r: t.size * 0.42, reach: t.size * 0.56 + 2.8, thing: t,
      label: () => (elapsed < ready ? '' : 'Knock on the door'),
      act: () => {
        if (elapsed < ready) return;
        ready = elapsed + REGROW;
        hand.touch();
        sound.play('knock');
        // The window flares and the chimney puffs: somebody is home.
        glow.burst(t.pos.x + t.size * 0.16, t.pos.y + t.size * 0.32, t.pos.z + t.size * 0.42, kit.reducedMotion ? 5 : 12, 0.5, 0.2, PIGMENTS[1].color);
        for (let i = 0; i < 6; i += 1) smoke.emit(t.pos.x + t.size * 0.28, t.pos.y + t.size * 1.2, t.pos.z, 0.2, 0.6 + i * 0.14, 0, 5, t.size * 0.2, 0.7, 0.68, 0.66, 0.9, 0.36);
        const dx = player.x - t.pos.x;
        const dz = player.z - t.pos.z;
        const d = Math.max(0.1, Math.hypot(dx, dz));
        // Two acorns on the step, between the door and the player.
        const step = t.size * 0.62 + 0.4;
        for (const s of [-1, 1]) lying.push({ x: t.pos.x + (dx / d) * step + (dz / d) * s * 0.4, z: t.pos.z + (dz / d) * step - (dx / d) * s * 0.4, age: 1.4, tree: false });
        if (lying.length > 24) lying.splice(0, lying.length - 24);
        nutsMoved = true;
        if (!known) { known = true; visits += 1; score += 30; }
        speak(pick(words.KNOCKED));
      },
    };
  };
  garden.lanterns.forEach((l) => {
    wild.push({
      at: l.at, r: 0.3, reach: 2.9, label: () => (l.lit ? '' : 'Light the lantern'),
      act: () => {
        if (l.lit) return;
        l.lit = true;
        score += 10;
        hand.touch();
        sound.play('lamp');
        glow.burst(l.at.x, l.at.y, l.at.z, kit.reducedMotion ? 6 : 16, 0.8, 0.09, PIGMENTS[1].color);
        if (garden.lit === 4) speak(words.LANTERNS); else maybe(words.LANTERN, said.has(words.LANTERN) ? 40 : 1);
      },
    });
  });

  /** An acorn goes in the ground, and a tree starts, in the color on the brush. */
  const plant = (at: THREE.Vector3): void => {
    acorns -= 1;
    planted += 1;
    score += 30;
    seed += 1;
    const color = load.empty ? naturalColor('leaf', season, (seed * 0.37) % 1) : load.color.clone();
    const on = toCanvas(at);
    const tree: Thing = { kind: 'leaf', u: on.u, v: on.v, seed, color, mixed: !load.empty, pos: at.clone(), size: sownSize(seed), distance: Math.hypot(at.x - SPOT.x, at.z - SPOT.z), island: false, mist: false, shine: load.shines, sown: 'grown' };
    groves.plant(tree);
    // If it stands in view of the window, it is on the canvas too.
    const seen = on.u > 0.01 && on.u < 0.99 && on.v > 0.05 && on.v < 1.04;
    const drawn: Thing | null = seen ? { ...tree, pos: tree.pos, color: tree.color, size: tree.size * YOUNG, sown: 'young' } : null;
    if (drawn) painting.dab(drawn);
    saplings.push({ tree, drawn, nut: 20, grown: false });
    hand.dab();
    hand.touch();
    sound.play('plant');
    glow.burst(at.x, at.y + 0.3, at.z, kit.reducedMotion ? 6 : 18, 1.1, 0.1, color);
    maybe(planted === 1 ? words.PLANTED[0] : pick(words.PLANTED), planted === 1 ? -4 : 5);
  };

  const dab = (u: number, v: number): void => {
    const info = BRUSHES[brush];
    seed += 1;
    const thing = makeThing(info.kind, u, v, seed, load.empty ? null : load.color, season);
    thing.shine = load.shines;
    painting.dab(thing);
    groves.add(thing, false);
    if (thing.kind === 'flower' && nearby(thing)) wild.push(flowerSpot(thing));
    if (thing.kind === 'cabin' && nearby(thing)) wild.push(cabinSpot(thing));
    if (thing.island) onLake += 1;
    if (thing.shine) { shining += 1; if (shining === 1) maybe(words.SHONE, -4); }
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
    if (acorns < 1) { sound.play('feed'); kit.hud.say('The squirrel looks at your pockets. There is a bowl of acorns by the door.', 5); hand.touch(); quiet = -5; return; }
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
        // A few flecks jump off the palette.
        const c = PIGMENTS[i].color;
        for (let n = 0; n < 6; n += 1) bits.emit(cabin.pigments[i].x, cabin.pigments[i].y + 0.03, cabin.pigments[i].z, (Math.random() - 0.5) * 0.5, 0.35 + Math.random() * 0.3, (Math.random() - 0.5) * 0.5, 0.45, 0.009, c.r, c.g, c.b, -2.6);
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
      // Drops fly either way: the color of the paint, or a few of clear water.
      if (!dirty) color.setRGB(0.62, 0.78, 0.9);
      for (let i = 0; i < (dirty ? 14 : 7); i += 1) glow.emit(cabin.washAt.x, cabin.washAt.y + 0.12, cabin.washAt.z, (Math.random() - 0.5) * 1.3, 0.6 + Math.random(), (Math.random() - 0.5) * 1.3, 0.7, 0.022, color.r, color.g, color.b, -3.4);
      if (!dirty) return;
      washes += 1;
      score += 2;
      if (washes % 3 === 1) maybe(pick(words.WASHED), 1);
    },
  });
  spots.push({
    at: cabin.bowlAt, r: 0.17, reach: 2.4, label: () => (acorns >= POCKET ? 'Your pockets are full of acorns' : 'Take an acorn'),
    act: () => {
      if (acorns >= POCKET) return;
      acorns += 1;
      hand.touch();
      sound.play('nut');
      const { x, y, z } = cabin.bowlAt;
      glow.burst(x, y + 0.135, z, kit.reducedMotion ? 3 : 6, 0.28, 0.036, PIGMENTS[1].color);
    },
  });
  spots.push({ at: squirrel.group.position.clone().setY(squirrel.group.position.y + 0.17), r: 0.24, reach: 2.7, label: () => (acorns > 0 ? 'Give the squirrel an acorn' : 'Say hello to the squirrel'), act: feed });
  spots.push({
    at: cabin.mortarAt, r: 0.12, reach: 2.4, label: () => (petals > 0 ? 'Grind the petals into paint' : 'Look in the mortar'),
    act: () => {
      hand.touch();
      if (petals < 1) { sound.play('flick'); speak(words.NO_PETALS); return; }
      load.petal.copy(petalSum).multiplyScalar(1 / petals).lerp(new THREE.Color(0xffffff), 0.08);
      petals = 0;
      petalSum.setRGB(0, 0, 0);
      ground += 1;
      score += 40;
      cabin.grind();
      cabin.petals(null, load.petal);
      sound.play('grind');
      glow.burst(cabin.mortarAt.x, cabin.mortarAt.y + 0.08, cabin.mortarAt.z, kit.reducedMotion ? 6 : 18, 0.45, 0.03, load.petal);
      speak(ground === 1 ? words.GROUND[0] : pick(words.GROUND));
    },
  });
  spots.push({
    at: cabin.jarAt, r: 0.045, reach: 2.3, label: () => (ground > 0 ? (load.empty ? 'Load the petal paint' : 'Mix in petal paint') : 'Look in the empty jar'),
    act: () => {
      hand.touch();
      if (ground < 1) { sound.play('flick'); speak(words.NO_PAINT); return; }
      const was = load.count;
      load.add(PETAL);
      cabin.smear(load);
      sound.play('mix', 0.9);
      glow.burst(cabin.jarAt.x, cabin.jarAt.y + 0.05, cabin.jarAt.z, 8, 0.25, 0.02, load.petal);
      if (load.count >= 2 && load.count > was) { mixes += 1; score += 5; }
    },
  });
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
    at: cabin.lampAt, r: 0.15, reach: 2.6, label: () => (lamp ? 'Turn the lamp down' : 'Light the lamp'),
    act: () => { lamp = !lamp; hand.touch(); sound.play('lamp'); if (lamp) maybe(words.LAMP, 1); },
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
    for (const s of player.z < -6.6 ? wild : spots) {
      scratch.copy(s.at).sub(camera.position);
      const d = scratch.length();
      if (d > s.reach + 0.3 || Math.hypot(scratch.x, scratch.z) > s.reach) continue;
      const off = forward.angleTo(scratch) - Math.atan(s.r / d);
      if (off < least) { least = off; best = s; }
    }
    return best;
  };

  const viewSize = new THREE.Vector2();
  /** 1 while one of the kit's panels covers the middle of the view. It comes on gently as the painting is hung. */
  const panelled = (): number => (mode === 'title' || mode === 'rest' ? 1 : mode === 'play' ? 0 : kit.reducedMotion ? 1 : smooth(HANG_SECONDS - 3, HANG_SECONDS - 0.2, hang));
  /** How far up the view is moved, in heights of the view. 0 is not moved. */
  let raised = 0;
  const viewAngle = (): void => {
    let want = camera.aspect >= 1 ? 62 : clamp(THREE.MathUtils.radToDeg(2 * Math.atan(0.424 / camera.aspect)), 62, 82);
    let lift = 0;
    // Upright, the kit's panels stand in the middle and leave a strip above them. The easel and the valley, and
    // in the evening the painting, go into that strip: the lens is moved up, not tilted, so the walls stay straight.
    const k = camera.aspect < 1 ? panelled() : 0;
    if (k > 0) {
      const { x: w, y: h } = kit.renderer.getSize(viewSize);
      const strip = clamp((h - 563) / 2, 110, h * 0.3);
      const frame = mode === 'title' ? TITLE : EVENING;
      const unit = Math.min(strip * frame.unit, w * 0.95); // pixels for a slope of one
      want = mix(want, THREE.MathUtils.radToDeg(2 * Math.atan(h / 2 / unit)), k);
      lift = k * (0.5 - (strip * frame.level) / h);
    }
    if (Math.abs(camera.fov - want) < 0.05 && Math.abs(raised - lift) < 0.001) return;
    camera.fov = want;
    raised = lift;
    // Both of these work the projection out again.
    if (lift > 0) camera.setViewOffset(camera.aspect, 1, 0, lift, camera.aspect, 1); else camera.clearViewOffset();
  };
  /** Where the easel shortcut ends. An upright view is narrow, so it stops a step back, where the whole canvas shows. */
  const easelZ = (): number => SPOT.z + (camera.aspect < 1 ? 0.35 : 0);
  let portrait = camera.aspect < 1;
  const resize = (): void => {
    const wasPortrait = portrait;
    portrait = camera.aspect < 1;
    viewAngle();
    if (mode !== 'play' || wasPortrait || !portrait || glide > 0) return;
    // Adjust the settled shortcut pose once, without taking over if the player moved or looked away.
    if (Math.hypot(player.x - SPOT.x, player.z - SPOT.z) < 0.001 && Math.abs(yaw) < 0.001 && Math.abs(pitch - EASEL_PITCH) < 0.001) {
      player.z = easelZ();
      camera.position.z = player.z;
    }
  };

  const toEasel = (): void => {
    if (glide > 0) return;
    if (Math.hypot(player.x - SPOT.x, player.z - SPOT.z) > 0.5) sound.play('glide');
    glide = 0.001;
    blinkOut = kit.reducedMotion || player.z < -4 || Math.hypot(player.x - SPOT.x, player.z - SPOT.z) > 6.5;
    let y = yaw % (Math.PI * 2);
    if (y > Math.PI) y -= Math.PI * 2;
    if (y < -Math.PI) y += Math.PI * 2;
    yaw = y;
    glideFrom.set(player.x, player.z, yaw, pitch);
  };

  const solids = (): Circle[] => (player.z > -4.2 ? [...cabin.solids, { x: BOB_AT.x, z: BOB_AT.z, r: 0.34 }, { x: -4.2, z: -3.3, r: 0.5 }] : [...garden.solids, ...groves.solids(player)]);

  const walk = (dt: number, input: InputState): void => {
    if (glide > 0) {
      const was = glide;
      glide += dt / (blinkOut ? 0.6 : 0.85);
      if (blinkOut) {
        kit.renderer.toneMappingExposure = EXPOSURE * clamp(Math.abs(glide - 0.5) * 2.2 - 0.1, 0, 1);
        if (was < 0.5 && glide >= 0.5) { player.set(SPOT.x, 0, easelZ()); yaw = 0; pitch = EASEL_PITCH; eyeHeight = EYE; }
      } else {
        const k = smooth(0, 1, glide);
        player.x = mix(glideFrom.x, SPOT.x, k);
        player.z = mix(glideFrom.y, easelZ(), k);
        yaw = mix(glideFrom.z, 0, k);
        pitch = mix(glideFrom.w, EASEL_PITCH, k);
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

  const tally = (): Tally => ({
    kinds: KINDS.reduce((n, k) => n + (made[k] > 0 ? 1 : 0), 0), fed, friends: friends.many, planted, ground,
    lanterns: garden.lit, mixes, shining, visits, rainbows, onLake,
  });
  /** One suggestion: the first steps of the morning, then the next step toward an open aim. */
  const objective = (day: number): Hint => {
    if (day > 0.95) return { text: 'Watch the sun go down', at: '' };
    const out = player.z < -4;
    if (painted() === 0 && !out && day < 0.5) return { text: Math.hypot(player.x - SPOT.x, player.z - SPOT.z) > 1.1 ? 'Walk up to your easel' : 'Dab a tree on the canvas', at: '' };
    if (!out && day < 0.3 && painted() > 0) {
      if (!swapped) return { text: 'Try another brush', at: '' };
      if (load.empty && mixes === 0) return ground > 0 ? { text: 'Try the petal paint in the jar', at: 'jar' } : { text: 'Load some paint from the palette', at: 'palette' };
      if (mixes === 0 && painted() < 12 && !load.shines) return { text: 'Mix in a second color', at: 'palette' };
    }
    return aims.hint({
      acorns, petals, petalPaint: ground > 0, shines: load.shines, outside: player.z < -6, day, rainbow: weather.bow > 0.35 && rainbows === 0,
      flowersOut: groves.flowers.some(nearby), cabinsOut: groves.cabins.some(nearby),
    });
  };

  /** Where a hint points, or null. Flowers, cabins and lanterns are the nearest one that is ready. */
  const placeOf = (at: Place): THREE.Vector3 | null => {
    if (at === 'bowl') return cabin.bowlAt;
    if (at === 'sill') return cabin.sillAt;
    if (at === 'mortar') return cabin.mortarAt;
    if (at === 'jar') return cabin.jarAt;
    if (at === 'palette') return cabin.pigments[(Math.floor(clock) * 3) % cabin.pigments.length];
    if (at === '') return null;
    // Far too distant to glint itself: a few sparks between the player and it show the way to look.
    if (at === 'bow') return toward.copy(weather.bowAt).sub(camera.position).setLength(2.4).add(camera.position);
    let best: THREE.Vector3 | null = null;
    let least = 120;
    for (const s of wild) {
      if ((s.thing ? s.thing.kind : 'lantern') !== at || !s.label()) continue;
      const d = Math.hypot(s.at.x - player.x, s.at.z - player.z);
      if (d < least) { least = d; best = s.at; }
    }
    return best;
  };
  const showPetals = (): void => cabin.petals(petals > 0 ? other2.copy(petalSum).multiplyScalar(1 / petals) : null, ground > 0 ? load.petal : null);

  /** -1 when the fire is to the left of the view, 1 when it is to the right. */
  const fireSide = (): number => {
    scratch.copy(cabin.fireAt).sub(camera.position);
    const d = Math.max(0.6, Math.hypot(scratch.x, scratch.z));
    other.set(1, 0, 0).applyQuaternion(camera.quaternion);
    return (scratch.x * other.x + scratch.z * other.z) / d;
  };

  /** Everything that lives whether or not a day is being played. */
  const live = (dt: number, day: number): void => {
    clock += dt;
    const calm = kit.reducedMotion;
    kit.renderer.getDrawingBufferSize(buffer);
    weather.update(dt, day, made.cloud, mode === 'play' && aims.wants('rainbow'), camera, buffer.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))), calm);
    valley.setTime(day, clock, scene, weather.rain, weather.damp);
    const dusk = valley.light.dusk;
    stoke = Math.max(0, stoke - dt * 0.12);
    cabin.update(dt, clock, valley.light, lamp ? 1 : 0, stoke, calm);
    groves.update(dt, clock, calm, dusk, valley.light.cloud, weather.rain, weather.damp);
    garden.update(dt, clock, dusk, camera.position, calm);
    visitors.update(dt, clock, day, weather.rain, season === 'winter', groves.flowers, calm);
    painting.update(dt);
    bob.update(dt, clock, day, camera.position, calm);
    squirrel.update(dt, clock, camera.position, calm);
    friends.update(dt, clock, calm);
    // Dust in the window light by day, fireflies over the grass at dusk.
    if (!calm && dusk < 0.7 && Math.random() < dt * 7) glow.emit(-2.5 + Math.random() * 5, 0.6 + Math.random() * 2, -3.6 + Math.random() * 4, 0.03, 0.02, 0.03, 6, 0.012, 0.8, 0.7, 0.5);
    if (dusk > 0.3 && Math.random() < dt * 9 * dusk) glow.emit((Math.random() - 0.5) * 22, -0.3 + Math.random() * 1.6, -8 - Math.random() * 16, (Math.random() - 0.5) * 0.5, 0.1, (Math.random() - 0.5) * 0.5, 4, 0.1, 1.3, 1.2, 0.35);
    // They gather where a lantern is lit, and petal paint gives off a light of its own.
    if (dusk > 0.2) for (const l of garden.lanterns) if (l.lit && Math.random() < dt * 2.5) glow.emit(l.at.x + (Math.random() - 0.5) * 2.4, l.at.y - 0.6 + Math.random(), l.at.z + (Math.random() - 0.5) * 2.4, (Math.random() - 0.5) * 0.3, 0.05, (Math.random() - 0.5) * 0.3, 4, 0.08, 1.4, 1.1, 0.35);
    if (shining > 0) for (const t of groves.shining) if (Math.random() < dt * (0.25 + dusk * 1.6)) {
      const wide = t.size * (t.kind === 'mountain' ? 0.25 : 0.4);
      glow.emit(t.pos.x + (Math.random() - 0.5) * 2 * wide, (t.kind === 'mountain' ? t.pos.y * 0.7 : t.pos.y) + Math.random() * t.size * (t.kind === 'mountain' ? 0.25 : 0.9), t.pos.z + wide * 0.6, 0, 0.15, 0, 3, 0.07 + t.distance * 0.005, 0.5 + t.color.r, 0.45 + t.color.g, 0.35 + t.color.b);
    }
    // Chimney smoke, taking its light from the sky behind it.
    if (Math.random() < dt * 5) {
      tone.copy(valley.light.fill).multiplyScalar(0.8 - dusk * 0.42);
      for (const c of groves.cabins) if (Math.random() < 0.5) smoke.emit(c.pos.x + c.size * 0.28, c.pos.y + c.size * 1.2, c.pos.z, 0.5, 0.7, 0, 7, c.size * 0.14, tone.r, tone.g, tone.b, 0.85, 0.3);
      smoke.emit(cabin.chimneyAt.x, cabin.chimneyAt.y, cabin.chimneyAt.z, 0.7, 0.9 + stoke, -0.2, 7, 0.42, tone.r, tone.g, tone.b, 0.8, 0.26 + stoke * 0.2);
      if (!calm && Math.random() < 0.5) glow.emit(cabin.fireAt.x + 0.06, 0.4, cabin.fireAt.z + (Math.random() - 0.5) * 0.4, Math.random() * 0.1, 0.5 + Math.random() * 0.4, (Math.random() - 0.5) * 0.2, 0.9, 0.014, 2.2, 0.9, 0.25, 0.4);
    }
    // Fall lets go of a leaf now and then, and rain jumps where it lands.
    if (season === 'autumn' && Math.random() < dt * 5) {
      const trees = groves.leafy;
      const t = trees.length > 0 ? trees[Math.floor(Math.random() * trees.length)] : null;
      if (t) { tone.copy(t.color).multiplyScalar(1.1 - dusk * 0.6); bits.emit(t.pos.x + (Math.random() - 0.5) * t.size * 0.7, t.pos.y + t.size * (0.5 + Math.random() * 0.3), t.pos.z + (Math.random() - 0.5) * t.size * 0.7, calm ? 0 : 0.6, -0.4, 0.2, 5, 0.12 + t.distance * 0.003, tone.r, tone.g, tone.b, -0.12); }
    }
    if (weather.rain > 0.15 && season !== 'winter') for (let i = 0; i < 3; i += 1) if (Math.random() < dt * 46 * weather.rain) {
      const a = Math.random() * Math.PI * 2;
      const d = 1.5 + Math.random() * 9;
      const [x, z] = [camera.position.x + Math.cos(a) * d, camera.position.z + Math.sin(a) * d];
      if (z > -6.9) continue;
      const y = lakeDepth(x, z) > 0 ? LAKE.level : footAt(x, z);
      for (const s of [-1, 1]) bits.emit(x, y + 0.02, z, s * 0.5, 0.9, (Math.random() - 0.5) * 0.6, 0.28, 0.022, 0.75, 0.8, 0.86, -7, 0.7);
    }
    smoke.update(dt, buffer.y, camera.fov);
    bits.update(dt, buffer.y, camera.fov);
    glow.update(dt, buffer.y, camera.fov);
    sound.update(dt, {
      outside: mode === 'play' ? smooth(-3, -7, camera.position.z) : 0,
      fire: 1 - smooth(1.5, 9, camera.position.distanceTo(cabin.fireAt)),
      lake: 1 - smooth(8, 34, Math.hypot(camera.position.x - LAKE.x, camera.position.z - LAKE.z)),
      dusk, talking: bob.speaking, painted: clamp(painted() / 40, 0, 1), rain: weather.rain,
      fireSide: fireSide(), porch: 1 - smooth(1, 9, Math.hypot(camera.position.x - 2.8, camera.position.z + 5.6)),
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
    viewAngle();
    looker.position.set(WALL_AT.x + (tall ? 0 : 1.62) + (kit.reducedMotion ? 0 : Math.sin(sway * 0.17) * 0.06), 1.68, WALL_AT.z - (tall ? 3.5 : 2.9));
    // The kit's end panel stands on the left of a wide view and over most of a tall one.
    looker.lookAt(WALL_AT.x + (tall ? 0 : 1.62), tall ? mix(1.35, 1.68, panelled()) : 1.72, WALL_AT.z);
    looker.rotateY(Math.PI);
    if (k >= 1) { camera.position.copy(looker.position); camera.quaternion.copy(looker.quaternion); return; }
    camera.position.lerpVectors(fromPosition, looker.position, k);
    camera.quaternion.slerpQuaternions(fromTurn, looker.quaternion, k);
  };

  const beginHang = (): void => {
    mode = 'hang';
    hang = 0;
    lamp = true;
    garden.mark(null, 0, true);
    painting.finish();
    hand.group.visible = false;
    kit.hud.crosshair(false);
    kit.hud.objective('');
    clearOverlay(kit);
    fromPosition.copy(camera.position);
    fromTurn.copy(camera.quaternion);
    farOff = player.z < -4;
    hungUp = false;
    kit.renderer.toneMappingExposure = EXPOSURE;
    glide = 0;
    speak(painting.things.length > 0 ? words.HANG : words.HANG_EMPTY);
    sound.play('end');
  };
  const finish = (): void => {
    keepPainting();
    mode = 'rest';
    // What is on the canvas, whether a brush or an acorn put it there.
    const n = painting.things.length;
    const subjects = n === 1 ? '1 subject' : `${n} subjects`;
    const met = aims.met;
    kit.end({
      won: true,
      title: n > 0 ? 'Your painting is on the wall' : 'A quiet day by the window',
      reason: n > 0 ? 'The sun is down, the lamp is lit, and everything in your painting is still standing out there in the valley.' : 'The sun is down and the lamp is lit. The valley will be there whenever you feel like painting it.',
      results: [
        { label: 'Painted', value: n > 0 ? subjects : 'Open sky' },
        { label: 'Small aims', value: `${met} of ${aims.list.length}` },
        { label: 'Trees planted', value: String(planted) },
        { label: 'Animals that came', value: String(friends.many) },
        { label: 'Glowing at dusk', value: String(shining) },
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
    groves.clear(season, LOOKS[season].grass, LOOKS[season].far);
    valley.setSeason(season);
    cabin.setSeason(season);
    friends.clear();
    squirrel.reset();
    bob.begin(season);
    lying.length = 0;
    nutsMoved = true;
    saplings.length = 0;
    wild.length = garden.lanterns.length;
    garden.begin();
    weather.begin(season);
    cabin.petals(null, null);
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
    resize,
    start(options: RunOptions) {
      season = SEASONS.find((s) => s === options.season) ?? 'summer';
      length = DAYS[options.day] ?? DAYS.full;
      hangGallery();
      blank();
      mode = 'play';
      viewAngle();
      elapsed = 0;
      lamp = false;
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
      petals = 0;
      petalSum.setRGB(0, 0, 0);
      ground = 0;
      planted = 0;
      shining = 0;
      visits = 0;
      onLake = 0;
      rainbows = 0;
      bowSeen = 0;
      rained = false;
      geese = false;
      shownHour = '';
      aims.begin(daysPainted(), season === 'winter');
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
        const was = hang;
        hang += dt;
        clearOverlay(kit);
        if (farOff) {
          // From the valley, the eye closes and opens again in front of the easel.
          kit.renderer.toneMappingExposure = EXPOSURE * clamp(Math.abs(hang - 0.6) * 2.4 - 0.2, 0, 1);
          if (was < 0.6 && hang >= 0.6) { looker.position.set(1.7, 1.66, 0.6); looker.lookAt(CANVAS_AT.x, 1.25, CANVAS_AT.z); looker.rotateY(Math.PI); fromPosition.copy(looker.position); fromTurn.copy(looker.quaternion); }
          if (hang < 0.6) { live(dt, 1); return; }
          if (hang > 1.2) { farOff = false; kit.renderer.toneMappingExposure = EXPOSURE; }
        }
        const k = kit.reducedMotion ? 1 : smooth(0, 1, (hang - 0.6) / 3.6);
        const m = kit.reducedMotion ? 1 : smooth(0, 1, (hang - 1) / 4.5);
        if (!hungUp && m >= 0.97) {
          hungUp = true;
          sound.play('hung');
          for (let i = 0; i < (kit.reducedMotion ? 10 : 34); i += 1) {
            const a = (i / 34) * Math.PI * 2;
            glow.emit(WALL_AT.x + Math.cos(a) * CANVAS_W * 0.72, WALL_AT.y + Math.sin(a) * CANVAS_H * 0.76, WALL_AT.z - 0.08, Math.cos(a) * 0.35, Math.sin(a) * 0.3 + 0.1, -0.25, 1.6 + Math.random(), 0.035, 1.5, 1.05, 0.45, 0.08);
          }
        }
        cabin.board.position.lerpVectors(CANVAS_AT, other.set(WALL_AT.x, WALL_AT.y, WALL_AT.z - 0.02), m);
        cabin.board.position.y += Math.sin(m * Math.PI) * 0.55;
        cabin.board.quaternion.slerpQuaternions(tilted, flat, m);
        cabin.board.scale.setScalar(mix(1, 1.2, m));
        cabin.face.material.emissiveIntensity = mix(CANVAS_GLOW, 0.2, m); // the low sun lights it now
        cabin.face.material.color.setScalar(mix(1, 0.8, m));
        wallView(k, clock);
        quiet += dt;
        live(dt, 1);
        if (hang > HANG_SECONDS) finish();
        return;
      }

      elapsed = Math.min(length, elapsed + dt);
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
      const wants = input.pressed('primary') || input.pressed('use');
      flick = Math.max(0, flick - dt);
      const soil = canvasSpot || spot?.label() || acorns < 1 || player.z > -6.9 ? null : garden.soil(camera.position, forward, dig, saplings.map((s) => s.tree.pos));
      garden.mark(soil, clock, kit.reducedMotion);
      if (canvasSpot) {
        prompt = painted() < 3 ? `Dab ${BRUSHES[brush].paints.toLowerCase()} here` : '';
        const fresh = input.pressed('primary') || input.pressed('use'); // E does the same, for those who reach for it
        const drag = (input.held('primary') || input.held('use')) && sinceDab > 0.26 && Math.hypot((canvasSpot.u - lastU) * 1.5, canvasSpot.v - lastV) > 0.06;
        if (fresh || drag) dab(canvasSpot.u, canvasSpot.v);
      } else if (soil) {
        prompt = 'Plant an acorn here';
        if (wants) plant(soil);
      } else if (spot?.label()) {
        prompt = spot.label();
        if (wants) { spot.act(); showPetals(); }
      } else if (wants && flick === 0) {
        // Nothing in reach: a flick of the brush, and a few specks of what is on it.
        flick = 0.25;
        hand.touch();
        sound.play('flick');
        const at = scratch.copy(camera.position).addScaledVector(forward, 0.8);
        for (let i = 0; i < 7; i += 1) {
          const [a, b, c] = [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5];
          glow.emit(at.x + a * 0.1, at.y - 0.06, at.z + b * 0.1, forward.x * 1.2 + a * 0.7, 0.55 + c * 0.5, forward.z * 1.2 + b * 0.7, 0.8, 0.022, load.color.r, load.color.g, load.color.b, -1.4);
        }
      }

      // Planted trees come up as the hours pass, on the canvas as well, and in time drop acorns of their own.
      if (saplings.length > 0) {
        const full = groves.full;
        for (const s of saplings) {
          if (!s.grown && full.includes(s.tree)) {
            s.grown = true;
            groves.ground(s.tree);
            if (s.drawn) painting.dab(s.tree, s.drawn);
            sound.play('grown');
            glow.burst(s.tree.pos.x, s.tree.pos.y + s.tree.size * 0.6, s.tree.pos.z, kit.reducedMotion ? 6 : 20, 1.8, 0.2, s.tree.color);
            maybe(words.GROWN, said.has(words.GROWN) ? 40 : 1);
          }
          if (!s.grown) continue;
          s.nut -= dt;
          if (s.nut < 0) { s.nut = 35; if (lying.length < 14) dropNut(s.tree.pos.x + Math.sin(elapsed) * 1.5, s.tree.pos.z + 1 + Math.cos(elapsed) * 0.8, true); }
        }
      }

      // The rainbow counts once it has been looked at.
      if (weather.bow > 0.35 && player.z < 1) {
        scratch.copy(weather.bowAt).sub(camera.position).normalize();
        bowSeen = forward.dot(scratch) > 0.86 && !canvasSpot ? bowSeen + dt : 0;
        if (rainbows === 0 && bowSeen > 0.7) { rainbows = 1; score += 40; sound.play('bow'); speak(words.BOW); }
      }

      const met = aims.update(dt, tally());
      if (met) {
        score += 100;
        sound.play('aim');
        const at = scratch.copy(camera.position).addScaledVector(forward, 1.1);
        for (let i = 0; i < (kit.reducedMotion ? 6 : 18); i += 1) {
          const x = Math.cos(i * 0.35);
          const z = Math.sin(i * 0.35);
          glow.emit(at.x + x * 0.25, at.y - 0.3, at.z + z * 0.25, x * 0.35, 0.5 + Math.random() * 0.4, z * 0.35, 1.3, 0.025, 1.4, 1, 0.4);
        }
      }

      // Acorns are picked up by walking over them.
      if (player.z < -5) {
        for (let i = lying.length - 1; i >= 0; i -= 1) {
          const n = lying[i];
          if (n.age < 2.5 || acorns >= POCKET || Math.hypot(n.x - player.x, n.z - player.z) > 1.15) continue;
          lying.splice(i, 1);
          nutsMoved = true;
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
      if (!rained && weather.rain > 0.2) { rained = true; maybe(season === 'winter' ? words.SNOW : words.RAIN, -2); }
      if (!geese && day > 0.79) { geese = true; sound.play('geese'); }
      if (day > 0.72 && day < 0.9 && !said.has(words.AFTERNOON)) maybe(words.AFTERNOON, 3);
      else if (day > 0.92 && !said.has(words.DUSK)) maybe(words.DUSK, 1);
      else if (day > 0.05 && day < 0.14 && !said.has(words.MIST)) maybe(words.MIST, 6);
      else if (day > 0.4 && day < 0.44 && season !== 'winter' && !said.has(words.MIDDAY)) maybe(words.MIDDAY, 2);
      else if (day > 0.75 && day < 0.88 && garden.lit < 4 && !said.has(words.LANTERN_TIME)) maybe(words.LANTERN_TIME, 3);
      else if (day > 0.8 && day < 0.88 && !said.has(words.GEESE)) maybe(words.GEESE, 4);
      else if (quiet > nextIdle) { speak(pick(words.IDLE)); nextIdle = 24 + Math.random() * 16; }

      hand.update(dt, camera, canvasSpot ? hit.addScaledVector(boardOut, 0.004) : null, load, clock, Math.min(1, speed / 2.5), kit.reducedMotion);
      live(dt, day);

      const hint = objective(day);
      // A soft glint on the thing the suggestion is about.
      glint -= dt;
      if (glint < 0) {
        glint = 0.4;
        const at = placeOf(hint.at);
        if (at) {
          const far = Math.min(20, at.distanceTo(camera.position));
          const size = 0.012 + far * 0.012;
          glow.emit(at.x + (Math.random() - 0.5) * 0.09 * far * 0.5, at.y + 0.03 + Math.random() * 0.04 * far, at.z + (Math.random() - 0.5) * 0.09 * far * 0.5, 0, 0.05 + far * 0.02, 0, 1.6, size, 1.5, 1.15, 0.5);
        }
      }
      // The meter carries the hour's name and fills as the sun goes over.
      const hour = hourName(day);
      if (hour !== shownHour) { kit.hud.meter('day', hour, null); shownHour = hour; }
      kit.hud.meter('day', hour, day);
      kit.hud.counter('aims', 'Aims', `${aims.met}/${aims.list.length}`);
      kit.hud.counter('painted', 'Painted', String(painting.things.length));
      kit.hud.counter('acorns', 'Acorns', String(acorns));
      kit.hud.counter('petals', 'Petals', String(petals));
      const promptInObjective = drawOverlay(kit, { brush, load, prompt, paintPrompt: canvasSpot !== null, device: input.device, aims: aims.list, calm: kit.reducedMotion, begun: painted() > 0, atEasel: glide === 0 && Math.hypot(player.x - SPOT.x, player.z - SPOT.z) < 0.7 && Math.cos(yaw) > 0.5 && pitch < 0 });
      kit.hud.objective(promptInObjective ? prompt : hint.text);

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
      viewAngle();
      if (camera.aspect < 1) {
        camera.position.set(SPOT.x - 0.35 + Math.sin(sway) * 0.12, 1.72, CANVAS_AT.z + 3);
        camera.rotation.set(0, 0, 0);
        live(dt, elapsed > 0 ? elapsed / length : 0.3);
        return;
      }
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
          petals, petalPaintMade: ground, thingsGlowing: shining, acornsPlanted: planted, treesGrown: saplings.filter((s) => s.grown).length, cabinsVisited: visits, lanternsLit: garden.lit, rainbowsSeen: rainbows,
          aimsMet: aims.met, aims: aims.list.length, hour: Math.round(6 + (elapsed / length) * 14), rain: Math.round(weather.rain * 100),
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
  briefing: 'Spend a quiet day in a log cabin studio. Every tree, cloud and mountain you dab on the canvas appears in the valley outside the big window, and there are no mistakes. At sunset your painting goes up on the wall.',
  theme: { accent: '#f2b84b', ink: '#fbf4e4', surface: '#2a1c12' },
  actions: { primary: 'Paint or use', secondary: 'Brush', jump: 'Easel' },
  options: [
    { id: 'season', label: 'Season', choices: [{ id: 'summer', label: 'Summer' }, { id: 'autumn', label: 'Fall' }, { id: 'winter', label: 'Winter' }] },
    { id: 'day', label: 'Day', choices: [{ id: 'full', label: '6 minutes' }, { id: 'long', label: '8 minutes' }] },
  ],
  setup,
};
