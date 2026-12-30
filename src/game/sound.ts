// Every sound is made here: a soft generated guitar that never repeats, wind,
// birds by day and crickets at dusk, the fire, the lake, and each touch of the
// brush. All of it goes to the kit's output, so volume and pause just work.
import type { Kit } from '../platform/kit/types';
import { clamp } from './util';

export type SoundName = 'dab' | 'knife' | 'grow' | 'mix' | 'wash' | 'shake' | 'pick' | 'nut' | 'feed' | 'friend' | 'log' | 'lamp' | 'step' | 'grass' | 'end' | 'hum' | 'plant' | 'petal' | 'grind' | 'knock' | 'aim' | 'bow' | 'geese' | 'flick' | 'grown' | 'glide' | 'hung';
export interface SoundState {
  outside: number; fire: number; lake: number; dusk: number; talking: boolean; painted: number; rain: number;
  /** Which side of the listener the fire is on, -1 left to 1 right. */
  fireSide: number;
  /** 1 on the porch, where the chimes hang. */
  porch: number;
}
export interface Sound { play(name: SoundName, at?: number): void; update(dt: number, state: SoundState): void }

// G, Em, C, D with open notes, as steps from G3.
const CHORDS = [[-12, -5, 0, 4, 7, 12, 14], [-15, -8, -3, 4, 7, 12, 16], [-19, -7, 0, 5, 9, 12, 16], [-17, -5, 2, 7, 11, 14, 19], [-12, -1, 2, 7, 11, 14, 19], [-10, -3, 2, 5, 9, 12, 14]];
const ORDER = [0, 1, 2, 3, 0, 4, 2, 5, 3];
const PATTERNS = [[0, 2, 4, 3, 5, 4, 3, 2], [0, 3, 2, 4, 1, 5, 3, 4], [0, 4, 3, 5, 6, 5, 3, 4], [0, 2, 3, 5, 4, 3, 1, 2]];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const rate = ctx.sampleRate;
  const gain = (value: number, to: AudioNode): GainNode => { const g = ctx.createGain(); g.gain.value = value; g.connect(to); return g; };
  // A gentle ceiling, so a busy moment never crackles.
  const ceiling = ctx.createDynamicsCompressor();
  ceiling.threshold.value = -9;
  ceiling.knee.value = 9;
  ceiling.ratio.value = 6;
  ceiling.attack.value = 0.004;
  ceiling.release.value = 0.2;
  ceiling.connect(out);
  const main = gain(1.4, ceiling);
  const aside = (pan: number): AudioNode => {
    if (pan === 0) return main;
    const p = ctx.createStereoPanner();
    p.pan.value = clamp(pan, -1, 1);
    p.connect(main);
    return p;
  };

  // A small wooden room.
  const room = ctx.createConvolver();
  const impulse = ctx.createBuffer(2, Math.floor(rate * 1.9), rate);
  for (let c = 0; c < 2; c += 1) {
    const d = impulse.getChannelData(c);
    let low = 0;
    for (let i = 0; i < d.length; i += 1) {
      const t = i / d.length;
      low += ((Math.random() * 2 - 1) - low) * (0.75 - t * 0.6);
      d[i] = low * Math.pow(1 - t, 3.4);
    }
  }
  room.buffer = impulse;
  room.connect(gain(1.1, main));

  const noise = ctx.createBuffer(1, rate * 3, rate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i += 1) nd[i] = Math.random() * 2 - 1;
  const bed = (type: BiquadFilterType, frequency: number, q: number): { filter: BiquadFilterNode; level: GainNode } => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const level = gain(0, main);
    src.connect(filter).connect(level);
    src.start(0, Math.random() * 2);
    return { filter, level };
  };
  const wind = bed('bandpass', 380, 0.6);
  const fire = bed('lowpass', 260, 0.4);
  const hearth = ctx.createStereoPanner();
  fire.level.disconnect();
  fire.level.connect(hearth).connect(main);
  const lake = bed('bandpass', 620, 0.5);
  const rain = bed('bandpass', 1700, 0.35);
  const roof = bed('lowpass', 420, 0.3);

  // One plucked string, worked out once and played at every pitch.
  const base = 196;
  const string = ctx.createBuffer(1, Math.floor(rate * 3), rate);
  {
    const d = string.getChannelData(0);
    const period = Math.round(rate / base);
    const line = new Float32Array(period);
    let soft = 0;
    for (let i = 0; i < period; i += 1) { soft += ((Math.random() * 2 - 1) - soft) * 0.42; line[i] = soft; }
    let last = 0;
    for (let i = 0; i < d.length; i += 1) {
      const k = i % period;
      const v = line[k];
      d[i] = v * Math.min(1, i / 60);
      line[k] = (v * 0.52 + last * 0.48) * 0.9972;
      last = v;
    }
  }
  const guitarTone = ctx.createBiquadFilter();
  guitarTone.type = 'lowpass';
  guitarTone.frequency.value = 2300;
  const guitar = gain(0.0, main);
  guitarTone.connect(guitar);
  guitar.connect(room);
  const pluck = (step: number, when: number, loud: number): void => {
    const src = ctx.createBufferSource();
    src.buffer = string;
    src.playbackRate.value = Math.pow(2, step / 12) * (1 + (Math.random() - 0.5) * 0.002);
    const g = ctx.createGain();
    g.gain.setValueAtTime(loud, when);
    g.gain.setTargetAtTime(0, when + 1.7, 0.5);
    // The strings sit side by side, low ones to the left.
    const place = ctx.createStereoPanner();
    place.pan.value = clamp(step * 0.022, -0.45, 0.45);
    src.connect(g).connect(place).connect(guitarTone);
    src.start(when);
    src.stop(when + 4);
  };

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, attack = 0.01, wet = 0.4, pan = 0): void => {
    const now = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), now + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(peak, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + length);
    osc.connect(g).connect(aside(pan));
    if (wet > 0) { const s = gain(wet, room); g.connect(s); }
    osc.start(now);
    osc.stop(now + length + 0.05);
  };
  const hush = (type: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, attack = 0.01, q = 0.8, pan = 0): void => {
    const now = ctx.currentTime + start;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, now);
    f.frequency.exponentialRampToValueAtTime(to, now + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(peak, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + length);
    src.connect(f).connect(g).connect(aside(pan));
    src.start(now, Math.random() * 2);
    src.stop(now + length + 0.05);
  };
  const hz = (step: number): number => base * Math.pow(2, step / 12);

  let beat = 0;
  let nextBeat = 0;
  let bird = 2;
  let cricket = 1;
  let crackle = 0.3;
  let hum = 0;
  let owl = 6;
  let chime = 4;
  let frog = 2;
  let drip = 0;
  let clock = 0;

  return {
    play(name, at = 0.5) {
      if (ctx.state !== 'running') return;
      const r = Math.random();
      const scale = [0, 2, 4, 7, 9, 12, 14, 16];
      if (name === 'dab') { hush('bandpass', 1500 + r * 900, 800, 0, 0.13, 0.4, 0.012, 0.7); hush('bandpass', 2300, 1200, 0.05, 0.14, 0.18, 0.02); hush('lowpass', 420, 200, 0, 0.09, 0.22, 0.008); }
      else if (name === 'knife') { hush('bandpass', 2600, 4200, 0, 0.26, 0.26, 0.05, 2.2); tone('triangle', 2100, 1900, 0.02, 0.12, 0.024); }
      else if (name === 'grow') { const n = scale[clamp(Math.floor(at * 8), 0, 7)]; tone('sine', hz(12 + n), hz(12 + n), 0.12, 1.5, 0.05, 0.02, 1.2); tone('sine', hz(24 + n), hz(24 + n), 0.2, 1.0, 0.018, 0.02, 1.2); }
      else if (name === 'mix') { hush('lowpass', 700, 300, 0, 0.24, 0.3, 0.05); tone('sine', 230 + at * 260, 170 + at * 200, 0.02, 0.17, 0.06); }
      else if (name === 'wash') { for (let i = 0; i < 5; i += 1) tone('sine', 420 + Math.random() * 500, 760 + Math.random() * 700, i * 0.075, 0.1, 0.035, 0.012, 0.2); hush('bandpass', 700, 1500, 0, 0.5, 0.16, 0.08); }
      else if (name === 'shake') { for (let i = 0; i < 6; i += 1) hush('bandpass', 420, 240, i * 0.066, 0.055, 0.3, 0.005, 1.2); }
      else if (name === 'pick') { tone('triangle', 640, 520, 0, 0.07, 0.1); tone('triangle', 900, 760, 0.05, 0.06, 0.06); }
      else if (name === 'nut') { tone('triangle', 520, 760, 0, 0.09, 0.09); tone('sine', hz(19), hz(19), 0.08, 0.5, 0.05); }
      else if (name === 'feed') { for (let i = 0; i < 7; i += 1) tone('triangle', 1700 + Math.random() * 700, 1300, i * 0.07 + (i > 3 ? 0.12 : 0), 0.045, 0.028, 0.006, 0.3); for (let i = 0; i < 6; i += 1) hush('highpass', 2500, 2000, 0.8 + i * 0.13, 0.035, 0.05, 0.004); }
      else if (name === 'friend') { [0, 4, 7, 12].forEach((n, i) => pluck(12 + n, ctx.currentTime + i * 0.11, 0.4)); }
      else if (name === 'log') { hush('lowpass', 500, 120, 0, 0.22, 0.6, 0.006); hush('bandpass', 900, 300, 0.1, 1.4, 0.2, 0.3, 0.4); }
      else if (name === 'lamp') { hush('highpass', 1800, 3600, 0, 0.12, 0.1, 0.02); tone('sine', 300, 330, 0.08, 1.4, 0.05, 0.2); }
      else if (name === 'step') hush('lowpass', 300 + r * 90, 110, 0, 0.09, 0.2, 0.006);
      else if (name === 'grass') hush('bandpass', 1300 + r * 500, 800, 0, 0.13, 0.1, 0.03, 0.6);
      else if (name === 'hum') { const f = 96 + r * 26; tone('triangle', f, f * 0.9, 0, 0.2, 0.05, 0.04, 0.4); hush('bandpass', 480 + r * 300, 420, 0, 0.17, 0.028, 0.04, 5); }
      else if (name === 'plant') { hush('lowpass', 420, 160, 0, 0.16, 0.45, 0.02); hush('lowpass', 360, 140, 0.2, 0.14, 0.3, 0.02); [0, 7, 12].forEach((n, i) => tone('sine', hz(n), hz(n), 0.3 + i * 0.12, 0.9, 0.05, 0.02, 1)); }
      else if (name === 'petal') { hush('highpass', 2600, 3800, 0, 0.09, 0.07, 0.02); tone('sine', hz(16 + scale[Math.floor(r * 4)]), hz(16), 0.04, 0.6, 0.04, 0.01, 1); }
      else if (name === 'grind') { for (let i = 0; i < 5; i += 1) hush('bandpass', 900, 1500, i * 0.25, 0.2, 0.17, 0.08, 1.4); [4, 7, 12, 16].forEach((n, i) => tone('sine', hz(12 + n), hz(12 + n), 1.1 + i * 0.09, 0.9, 0.035, 0.02, 1)); }
      else if (name === 'knock') { for (let i = 0; i < 3; i += 1) { hush('lowpass', 420, 200, i * 0.17, 0.07, 0.75, 0.003); tone('sine', 190, 130, i * 0.17, 0.08, 0.16, 0.004, 0.5); } }
      else if (name === 'aim') { [0, 4, 7, 11, 14].forEach((n, i) => { pluck(12 + n, ctx.currentTime + i * 0.085, 0.36); tone('sine', hz(24 + n), hz(24 + n), i * 0.085, 1.3, 0.022, 0.01, 1.4); }); }
      else if (name === 'bow') { [0, 2, 4, 7, 9, 12, 14, 16].forEach((n, i) => tone('sine', hz(12 + n), hz(12 + n), i * 0.13, 2.2, 0.024, 0.1, 1.5)); }
      else if (name === 'geese') { for (let i = 0; i < 6; i += 1) { const f = 430 + Math.random() * 120; tone('sawtooth', f, f * 0.8, i * 0.31 + Math.random() * 0.12, 0.16, 0.036, 0.03, 1.5, -0.7 + i * 0.25); } }
      else if (name === 'flick') hush('bandpass', 1900, 900, 0, 0.1, 0.11, 0.02, 0.8);
      else if (name === 'grown') { [0, 7, 12, 19].forEach((n, i) => pluck(n, ctx.currentTime + i * 0.14, 0.3)); }
      else if (name === 'glide') { hush('bandpass', 500, 900, 0, 0.5, 0.07, 0.2, 0.6); for (let i = 0; i < 3; i += 1) hush('lowpass', 300, 120, 0.08 + i * 0.24, 0.09, 0.16, 0.006); }
      else if (name === 'hung') { hush('lowpass', 520, 180, 0, 0.1, 0.6, 0.003); tone('triangle', 170, 120, 0, 0.12, 0.12, 0.004, 0.6); [0, 4, 7, 12, 16].forEach((n, i) => { pluck(n, ctx.currentTime + 0.25 + i * 0.05, 0.42); tone('sine', hz(24 + n), hz(24 + n), 0.3 + i * 0.09, 2.4, 0.02, 0.05, 1.5); }); }
      else if (name === 'end') { [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => pluck(n, ctx.currentTime + 0.2 + i * 0.16, 0.5)); }
    },
    update(dt, s) {
      clock += dt;
      // Until the browser lets sound start, time stands still in there: anything planned now would all play at once later.
      if (ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const gust = 0.5 + 0.5 * Math.sin(clock * 0.21) * Math.sin(clock * 0.13 + 1);
      wind.level.gain.setTargetAtTime((0.018 + gust * 0.03) * (0.5 + s.outside), now, 0.4);
      wind.filter.frequency.setTargetAtTime(300 + gust * 300, now, 0.6);
      fire.level.gain.setTargetAtTime(s.fire * 0.16, now, 0.3);
      hearth.pan.setTargetAtTime(clamp(s.fireSide * 0.7, -0.7, 0.7), now, 0.15);
      lake.level.gain.setTargetAtTime(s.lake * 0.05 * (0.6 + 0.4 * Math.sin(clock * 1.1)), now, 0.3);
      // Under the roof the rain is low and close overhead; outside it is all around.
      rain.level.gain.setTargetAtTime(s.rain * (0.035 + s.outside * 0.125), now, 0.5);
      roof.level.gain.setTargetAtTime(s.rain * (1 - s.outside) * 0.22, now, 0.5);
      guitar.gain.setTargetAtTime((s.talking ? 0.2 : 0.3) * (1 - s.outside * 0.25), now, 0.8);

      // The guitar plays a little fuller as the painting fills, and thins out at dusk.
      if (nextBeat < now) nextBeat = now + 0.15;
      while (nextBeat < now + 0.25) {
        const bar = Math.floor(beat / 8);
        const n = beat % 8;
        const chord = CHORDS[ORDER[bar % ORDER.length]];
        const pattern = PATTERNS[(bar * 7 + Math.floor(bar / 4)) % PATTERNS.length];
        const rest = bar % 8 === 7 && n > 2;
        const chance = n === 0 ? 1 : (n % 2 === 0 ? 0.78 : 0.4) + s.painted * 0.22 - s.dusk * 0.2;
        if (!rest && Math.random() < chance) pluck(chord[pattern[n]], nextBeat + Math.random() * 0.014, n === 0 ? 0.62 : 0.3 + Math.random() * 0.16);
        // A low round note under every bar, like somebody humming along.
        if (n === 0) tone('sine', hz(chord[0]), hz(chord[0]), nextBeat - now, 2.7, 0.085 * (1 - s.outside * 0.3), 0.35, 0.3);
        if (n === 4 && Math.random() < 0.22) pluck(chord[4] + 12, nextBeat + 0.02, 0.2);
        beat += 1;
        nextBeat += 0.36 + s.dusk * 0.05;
      }

      crackle -= dt;
      if (crackle < 0) { crackle = 0.05 + Math.random() * 0.5; if (s.fire > 0.05) hush('bandpass', 1200 + Math.random() * 2500, 900, 0, 0.02 + Math.random() * 0.03, 0.16 * s.fire * Math.random() + 0.001, 0.002, 1.5, s.fireSide * 0.6 + 0.01); }
      bird -= dt;
      if (bird < 0) {
        bird = 1.6 + Math.random() * 5;
        if (s.dusk < 0.75 && s.rain < 0.3) {
          const f = 2300 + Math.random() * 1700;
          const loud = (0.008 + Math.random() * 0.012) * (0.6 + s.outside * 0.9);
          const side = Math.random() * 1.7 - 0.85;
          const notes = 2 + Math.floor(Math.random() * 4);
          for (let i = 0; i < notes; i += 1) tone('sine', f * (1 + Math.random() * 0.25), f * (0.8 + Math.random() * 0.4), i * 0.13, 0.09, loud, 0.015, 1, side);
        }
      }
      cricket -= dt;
      if (cricket < 0) {
        cricket = 0.55 + Math.random() * 0.7;
        const side = Math.random() * 1.6 - 0.8;
        const pitch = 4100 + Math.random() * 400;
        if (s.dusk > 0.35) for (let i = 0; i < 4; i += 1) tone('sine', pitch, pitch + 50, i * 0.045, 0.03, 0.0075 * s.dusk * (0.7 + s.outside * 0.6), 0.008, 0.2, side);
      }
      frog -= dt;
      if (frog < 0) {
        frog = 0.9 + Math.random() * 2.6;
        const side = Math.random() - 0.5;
        if (s.dusk > 0.3 && s.lake > 0.05) for (let i = 0; i < 3; i += 1) tone('triangle', 190 + Math.random() * 30, 320, i * 0.16, 0.09, 0.03 * s.lake * s.dusk, 0.02, 0.7, side);
      }
      owl -= dt;
      if (owl < 0) {
        owl = 13 + Math.random() * 14;
        if (s.dusk > 0.5) for (const [t, f, l] of [[0, 392, 0.24], [0.42, 380, 0.16], [0.66, 386, 0.62]]) tone('sine', f, f * 0.93, t, l, 0.026 * (0.6 + s.outside * 0.5), 0.05, 1.6, -0.55);
      }
      // The porch chimes answer the wind.
      chime -= dt;
      if (chime < 0) {
        chime = 7 + Math.random() * 13;
        if (gust > 0.45 || s.rain > 0.3) {
          const many = 3 + Math.floor(Math.random() * 4);
          for (let i = 0; i < many; i += 1) {
            const f = hz([24, 26, 28, 31, 33, 36][Math.floor(Math.random() * 6)]);
            const t = i * (0.13 + Math.random() * 0.2);
            const loud = 0.007 + s.porch * 0.013;
            tone('sine', f, f, t, 2.6, loud, 0.004, 1, 0.45);
            tone('sine', f * 2.76, f * 2.76, t, 0.9, loud * 0.35, 0.003, 0.6, 0.45);
          }
        }
      }
      // Single drops off the eaves.
      drip -= dt;
      if (drip < 0) { drip = 0.06 + Math.random() * 0.3; if (s.rain > 0.1) tone('sine', 900 + Math.random() * 1300, 500, 0, 0.05, 0.012 * s.rain, 0.004, 0.5, Math.random() * 1.6 - 0.8); }
      hum -= dt;
      if (s.talking && hum < 0) { hum = 0.17 + Math.random() * 0.16; this.play('hum'); }
    },
  };
}
