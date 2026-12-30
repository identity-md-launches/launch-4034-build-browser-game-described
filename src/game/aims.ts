// The small aims of a day. Five are picked from this list by how many days the
// player has painted, so the first day teaches and later days differ. All of
// them are optional: an aim is a suggestion with a tick box, nothing more.

export type AimId = 'kinds' | 'feed' | 'oak' | 'petal' | 'lanterns' | 'mix' | 'friends' | 'shine' | 'visit' | 'rainbow' | 'lake' | 'oaks';
export type AimIcon = 'tree' | 'acorn' | 'sprout' | 'flower' | 'lantern' | 'drop' | 'paw' | 'star' | 'cabin' | 'bow' | 'wave';

/** What the player has done today, as plain counts. */
export interface Tally {
  kinds: number; fed: number; friends: number; planted: number; ground: number;
  lanterns: number; mixes: number; shining: number; visits: number; rainbows: number; onLake: number;
}
/** What the player has and where they are, to say the next step. */
export interface Situation {
  acorns: number; petals: number; petalPaint: boolean; shines: boolean; outside: boolean;
  flowersOut: boolean; cabinsOut: boolean; rainbow: boolean; day: number;
}
/** A place a hint points at; the game puts a soft glint on it. */
export type Place = 'bowl' | 'sill' | 'mortar' | 'jar' | 'palette' | 'flower' | 'cabin' | 'lantern' | 'bow' | '';
export interface Hint { text: string; at: Place }

interface Aim { id: AimId; text: string; short: string; icon: AimIcon; need: number; have: (t: Tally) => number }
const AIMS: Aim[] = [
  { id: 'kinds', text: 'Paint 3 kinds of thing', short: 'Paint 3 kinds', icon: 'tree', need: 3, have: (t) => t.kinds },
  { id: 'feed', text: 'Feed the squirrel', short: 'Feed squirrel', icon: 'acorn', need: 1, have: (t) => t.fed },
  { id: 'oak', text: 'Plant an acorn outside', short: 'Plant acorn', icon: 'sprout', need: 1, have: (t) => t.planted },
  { id: 'petal', text: 'Grind petals into paint', short: 'Grind petals', icon: 'flower', need: 1, have: (t) => t.ground },
  { id: 'lanterns', text: 'Light the 4 path lanterns', short: 'Light lanterns', icon: 'lantern', need: 4, have: (t) => t.lanterns },
  { id: 'mix', text: 'Mix 3 colors', short: 'Mix colors', icon: 'drop', need: 3, have: (t) => t.mixes },
  { id: 'friends', text: 'Bring 3 animals to the valley', short: 'Bring animals', icon: 'paw', need: 3, have: (t) => t.friends },
  { id: 'shine', text: 'Paint 3 things in petal paint', short: 'Use petal paint', icon: 'star', need: 3, have: (t) => t.shining },
  { id: 'visit', text: 'Knock on a cabin you painted', short: 'Knock on cabin', icon: 'cabin', need: 1, have: (t) => t.visits },
  { id: 'rainbow', text: 'See the rainbow after the rain', short: 'See rainbow', icon: 'bow', need: 1, have: (t) => t.rainbows },
  { id: 'lake', text: 'Paint something on the lake', short: 'Paint on lake', icon: 'wave', need: 1, have: (t) => t.onLake },
  { id: 'oaks', text: 'Plant 3 acorns outside', short: 'Plant acorns', icon: 'sprout', need: 3, have: (t) => t.planted },
];
const DAYS: AimId[][] = [
  ['kinds', 'feed', 'oak', 'petal', 'lanterns'],
  ['mix', 'friends', 'shine', 'visit', 'rainbow'],
  ['lake', 'petal', 'oaks', 'rainbow', 'lanterns'],
];

export interface AimState { readonly aim: Aim; have: number; done: boolean; /** 1 when just met, fading to 0. */ glow: number }

export class Aims {
  list: AimState[] = [];

  /** Snow leaves no rainbow behind it, so a winter day asks for something else instead. */
  begin(daysPainted: number, winter: boolean): void {
    const today = DAYS[daysPainted % DAYS.length];
    const instead: AimId = today.includes('mix') ? 'lake' : 'mix';
    this.list = today.map((id) => (winter && id === 'rainbow' ? instead : id)).flatMap((id) => AIMS.filter((a) => a.id === id)).map((aim) => ({ aim, have: 0, done: false, glow: 0 }));
  }
  /** True while this aim is on today's list and not met. */
  wants(id: AimId): boolean { return this.list.some((a) => a.aim.id === id && !a.done); }
  get met(): number { return this.list.filter((a) => a.done).length; }

  /** Counts again. Returns the aim just met, if any. */
  update(dt: number, tally: Tally): AimState | null {
    let fresh: AimState | null = null;
    for (const a of this.list) {
      a.glow = Math.max(0, a.glow - dt / 4);
      a.have = Math.min(a.aim.need, a.aim.have(tally));
      if (!a.done && a.have >= a.aim.need) { a.done = true; a.glow = 1; fresh = a; }
    }
    return fresh;
  }

  /** The next step toward the first aim whose time it is. */
  hint(s: Situation): Hint {
    const open = this.list.filter((a) => !a.done).map((a) => a.aim.id);
    if (s.rainbow && open.includes('rainbow')) return { text: 'Look up at the rainbow', at: 'bow' };
    if (s.day > 0.72 && open.includes('lanterns')) return { text: 'Light the lanterns along the path', at: 'lantern' };
    const now = open.find((id) => id !== 'rainbow' && id !== 'lanterns');
    if (now) return step(now, s);
    if (open.includes('lanterns')) return { text: 'Light the path lanterns when you like', at: 'lantern' };
    if (open.includes('rainbow') && s.day < 0.5) return { text: 'Paint until the rain comes by', at: '' };
    return { text: 'Paint whatever you like', at: '' };
  }
}

function acornFor(s: Situation): Hint {
  return s.outside ? { text: 'Walk over an acorn in the grass', at: '' } : { text: 'Take an acorn from the bowl by the door', at: 'bowl' };
}
function petalStep(s: Situation): Hint {
  if (s.petals > 0) return { text: 'Grind the petals in the mortar by the door', at: 'mortar' };
  if (s.flowersOut) return { text: 'Walk out and pick your wildflowers', at: 'flower' };
  return { text: 'Dab wildflowers low on the canvas', at: '' };
}
function step(id: AimId, s: Situation): Hint {
  if (id === 'kinds') return { text: 'Paint with another brush', at: '' };
  if (id === 'mix') return { text: 'Mix two paints on the palette', at: 'palette' };
  if (id === 'lake') return { text: 'Dab a tree onto the lake', at: '' };
  if (id === 'feed' || id === 'friends') return s.acorns > 0 ? { text: 'Feed the squirrel on the sill', at: 'sill' } : acornFor(s);
  if (id === 'oak' || id === 'oaks') {
    if (s.acorns < 1) return acornFor(s);
    return s.outside ? { text: 'Look down at the grass and plant it', at: '' } : { text: 'Walk outside with your acorn', at: '' };
  }
  if (id === 'petal') return petalStep(s);
  if (id === 'shine') {
    if (!s.petalPaint) return petalStep(s);
    return s.shines ? { text: 'Dab something in petal paint', at: '' } : { text: 'Load petal paint from the jar', at: 'jar' };
  }
  return s.cabinsOut ? { text: 'Walk out and knock on your cabin', at: 'cabin' } : { text: 'Dab a cabin low on the canvas', at: '' };
}

const NAMES: Array<[number, string]> = [[0.18, 'Morning'], [0.38, 'Late morning'], [0.5, 'Midday'], [0.74, 'Afternoon'], [0.9, 'Golden hour'], [2, 'Sunset']];
/** The time of day in words, 0 morning to 1 dusk. */
export function hourName(day: number): string {
  for (const [until, name] of NAMES) if (day < until) return name;
  return 'Sunset';
}
