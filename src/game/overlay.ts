// The game's own drawing over the view: the six brushes with the one in hand
// marked, the paint on it, the day's aims, and what the button does to the thing
// you look at.
// All of it is placed from the layout the kit reports, every frame.
import type { HudLayout, InputState, Kit } from '../platform/kit/types';
import type { AimIcon, AimState } from './aims';
import type { Load } from './colour';
import { BRUSHES, type Kind } from './things';
import { css } from './util';

const FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const INK = '#fbf4e4';
const PANEL = 'rgba(38, 26, 18, 0.72)';
const ACCENT = '#f2b84b';

export interface OverlayState { brush: number; load: Load; prompt: string; paintPrompt: boolean; device: InputState['device']; aims: AimState[]; /** Standing at the easel, where words would cover the canvas. */ atEasel: boolean; /** Something has been painted today. */ begun: boolean; calm: boolean }

function icon(ctx: CanvasRenderingContext2D, kind: Kind, x: number, y: number, s: number): void {
  ctx.beginPath();
  if (kind === 'fir') {
    for (let i = 0; i < 3; i += 1) {
      const top = y - s + i * s * 0.5;
      const w = s * (0.45 + i * 0.2);
      ctx.moveTo(x, top); ctx.lineTo(x + w, top + s * 0.72); ctx.lineTo(x - w, top + s * 0.72); ctx.closePath();
    }
    ctx.rect(x - s * 0.1, y + s * 0.7, s * 0.2, s * 0.3);
  } else if (kind === 'leaf') {
    ctx.arc(x, y - s * 0.4, s * 0.52, 0, 7); ctx.closePath();
    ctx.moveTo(x, y); ctx.arc(x - s * 0.4, y - s * 0.05, s * 0.42, 0, 7); ctx.closePath();
    ctx.moveTo(x, y); ctx.arc(x + s * 0.4, y - s * 0.05, s * 0.42, 0, 7); ctx.closePath();
    ctx.rect(x - s * 0.1, y, s * 0.2, s);
  } else if (kind === 'cloud') {
    ctx.arc(x - s * 0.45, y + s * 0.15, s * 0.38, 0, 7); ctx.closePath();
    ctx.arc(x + s * 0.05, y - s * 0.12, s * 0.52, 0, 7); ctx.closePath();
    ctx.arc(x + s * 0.56, y + s * 0.18, s * 0.34, 0, 7); ctx.closePath();
    ctx.rect(x - s * 0.45, y + s * 0.1, s, s * 0.42);
  } else if (kind === 'mountain') {
    ctx.moveTo(x - s, y + s * 0.75); ctx.lineTo(x - s * 0.15, y - s * 0.8); ctx.lineTo(x + s * 0.28, y); ctx.lineTo(x + s * 0.48, y - s * 0.28); ctx.lineTo(x + s, y + s * 0.75); ctx.closePath();
  } else if (kind === 'cabin') {
    ctx.moveTo(x - s * 0.95, y); ctx.lineTo(x, y - s * 0.85); ctx.lineTo(x + s * 0.95, y); ctx.closePath();
    ctx.rect(x - s * 0.68, y, s * 1.36, s * 0.75);
  } else {
    for (let i = 0; i < 5; i += 1) { const a = i * 1.2566 - 1.57; ctx.moveTo(x, y); ctx.arc(x + Math.cos(a) * s * 0.52, y + Math.sin(a) * s * 0.52, s * 0.36, 0, 7); ctx.closePath(); }
  }
  ctx.fill('nonzero');
}

/** A small picture for each aim. */
function aimIcon(ctx: CanvasRenderingContext2D, name: AimIcon, x: number, y: number, s: number): void {
  if (name === 'tree') { icon(ctx, 'fir', x, y, s); return; }
  if (name === 'flower') { icon(ctx, 'flower', x, y, s); return; }
  if (name === 'cabin') { icon(ctx, 'cabin', x, y, s); return; }
  ctx.beginPath();
  if (name === 'acorn') {
    ctx.ellipse(x, y + s * 0.3, s * 0.5, s * 0.66, 0, 0, Math.PI); ctx.closePath();
    ctx.roundRect(x - s * 0.68, y - s * 0.38, s * 1.36, s * 0.5, s * 0.24);
    ctx.rect(x - s * 0.09, y - s * 0.8, s * 0.18, s * 0.45);
  } else if (name === 'sprout') {
    ctx.rect(x - s * 0.09, y - s * 0.1, s * 0.18, s);
    ctx.ellipse(x - s * 0.42, y - s * 0.3, s * 0.52, s * 0.27, 0.6, 0, 7); ctx.closePath();
    ctx.ellipse(x + s * 0.42, y - s * 0.42, s * 0.52, s * 0.27, -0.6, 0, 7);
  } else if (name === 'lantern') {
    ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.62, y - s * 0.45); ctx.lineTo(x - s * 0.62, y - s * 0.45); ctx.closePath();
    ctx.rect(x - s * 0.42, y - s * 0.3, s * 0.84, s * 0.85);
    ctx.rect(x - s * 0.62, y + s * 0.68, s * 1.24, s * 0.22);
  } else if (name === 'drop') {
    ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x + s * 0.75, y, x + s * 0.55, y + s * 0.45); ctx.arc(x, y + s * 0.35, s * 0.56, 0.2, Math.PI - 0.2); ctx.quadraticCurveTo(x - s * 0.75, y, x, y - s);
  } else if (name === 'paw') {
    ctx.ellipse(x, y + s * 0.35, s * 0.52, s * 0.42, 0, 0, 7); ctx.closePath();
    for (const [dx, dy] of [[-0.66, -0.12], [-0.25, -0.55], [0.25, -0.55], [0.66, -0.12]]) { ctx.moveTo(x + dx * s, y + dy * s); ctx.arc(x + dx * s, y + dy * s, s * 0.21, 0, 7); ctx.closePath(); }
  } else if (name === 'star') {
    for (let i = 0; i < 8; i += 1) { const a = i * 0.7854 - 1.5708; const r = i % 2 ? s * 0.34 : s; if (i === 0) ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    ctx.closePath();
  } else if (name === 'bow') {
    for (const [out, inn] of [[1, 0.78], [0.6, 0.38]]) { ctx.moveTo(x - out * s, y + s * 0.5); ctx.arc(x, y + s * 0.5, out * s, Math.PI, 0); ctx.arc(x, y + s * 0.5, inn * s, 0, Math.PI, true); ctx.closePath(); }
  } else {
    for (const wy of [y - s * 0.35, y + s * 0.35]) {
      ctx.moveTo(x - s, wy);
      ctx.quadraticCurveTo(x - s * 0.5, wy - s * 0.6, x, wy);
      ctx.quadraticCurveTo(x + s * 0.5, wy + s * 0.6, x + s, wy);
      ctx.lineTo(x + s, wy + s * 0.28);
      ctx.quadraticCurveTo(x + s * 0.5, wy + s * 0.88, x, wy + s * 0.28);
      ctx.quadraticCurveTo(x - s * 0.5, wy - s * 0.32, x - s, wy + s * 0.28);
      ctx.closePath();
    }
  }
  ctx.fill('nonzero');
}

/** The tick for an aim that is met, in a filled round. */
function tick(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.fillStyle = ACCENT;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2a1c12';
  ctx.lineWidth = Math.max(2, r * 0.24);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x - r * 0.45, y + r * 0.02);
  ctx.lineTo(x - r * 0.1, y + r * 0.38);
  ctx.lineTo(x + r * 0.48, y - r * 0.36);
  ctx.stroke();
}

interface Box { x: number; y: number; w: number; h: number }
const CARD_ROW = 25;
/** On a phone the rows are closer and each has its picture. */
const PHONE_ROW = 21;
const COMPACT_ROW = 18;
const TILE = 28;

/** How much room the aims take in words. */
function cardSize(ctx: CanvasRenderingContext2D, aims: AimState[], phone: boolean, short = false): { w: number; h: number } {
  ctx.font = `600 14px ${FONT}`;
  return { w: Math.ceil(Math.max(...aims.map((a) => ctx.measureText(short ? aimWords(a, true) : `${a.aim.text}: 0`).width))) + (phone ? 42 : 52), h: phone ? 33 + aims.length * PHONE_ROW : 40 + aims.length * CARD_ROW };
}

function aimWords(a: AimState, short: boolean): string {
  if (short) return a.aim.need > 1 ? `${a.aim.short} ${a.have}/${a.aim.need}` : a.aim.short;
  return a.aim.need > 1 && !a.done ? `${a.aim.text}: ${a.have}` : a.aim.text;
}

/** The aims in words, on a card. */
function aimCard(ctx: CanvasRenderingContext2D, aims: AimState[], box: Box, phone: boolean, calm: boolean, short = false, compact = false): void {
  const { x, y, w, h } = box;
  const [pad, row, head] = compact ? [10, COMPACT_ROW, 21] : phone ? [10, PHONE_ROW, 28] : [14, CARD_ROW, 34];
  const words = aims.map((a) => aimWords(a, short));
  const rows = compact ? Math.ceil(aims.length / 2) : aims.length;
  let firstWidth = w;
  if (compact && rows < aims.length) {
    ctx.font = `400 14px ${FONT}`;
    const widths = words.map((label) => ctx.measureText(label).width + 27);
    firstWidth = Math.max(Math.max(...widths.slice(0, rows)), Math.min(w / 2, w - Math.max(...widths.slice(rows))));
  }
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  panel(ctx, x, y, w, h, 12);
  ctx.fillStyle = INK;
  ctx.font = `600 14px ${FONT}`;
  ctx.fillText('Today, if you like', x + pad, y + (compact ? 12 : phone ? 17 : 20));
  aims.forEach((a, i) => {
    const second = i >= rows;
    const cx = second ? x + firstWidth : x;
    const columnWidth = second ? w - firstWidth : firstWidth;
    const cy = y + head + row * ((i % rows) + 0.5);
    const mark = cx + (compact ? 12 : phone ? 19 : 23);
    if (a.glow > 0) { ctx.globalAlpha = Math.min(1, a.glow * 2) * 0.16; ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.roundRect(cx + 4, cy - row / 2 + 0.5, columnWidth - 8, row - 1, 8); ctx.fill(); ctx.globalAlpha = 1; }
    if (a.done) tick(ctx, mark, cy, compact ? 6.5 : 8 + (calm ? 0 : Math.max(0, a.glow - 0.8) * 22));
    else if (phone && !compact) { ctx.fillStyle = INK; aimIcon(ctx, a.aim.icon, mark, cy, 7.5); } else { ctx.strokeStyle = 'rgba(251, 244, 228, 0.75)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(mark, cy, compact ? 5.5 : 7.5, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = INK;
    ctx.font = `400 14px ${FONT}`;
    ctx.fillText(words[i], cx + (compact ? 23 : phone ? 34 : 40), cy + 1);
  });
}

/** The aims as a row of pictures. One just met says so in words, at `noteY`. Returns the boxes it stands in. */
function aimTiles(ctx: CanvasRenderingContext2D, aims: AimState[], x: number, y: number, right: number, noteY: number, calm: boolean): Box[] {
  const w = aims.length * TILE + 10;
  panel(ctx, x, y, w, 38, 12);
  aims.forEach((a, i) => {
    const cx = x + 5 + TILE * (i + 0.5);
    if (a.done) { tick(ctx, cx, y + 19, 9.5 + (calm ? 0 : Math.max(0, a.glow - 0.8) * 22)); return; }
    ctx.fillStyle = INK;
    aimIcon(ctx, a.aim.icon, cx, y + 18, 7.5);
    if (a.aim.need > 1) { ctx.fillStyle = ACCENT; ctx.fillRect(cx - 9, y + 31, (18 * a.have) / a.aim.need, 2.5); }
  });
  const met = aims.find((a) => a.glow > 0);
  if (!met) return [{ x, y, w, h: 38 }];
  ctx.font = `600 14px ${FONT}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  const text = `Done: ${met.aim.text.toLowerCase()}`;
  const tw = ctx.measureText(text).width + 24;
  const tx = Math.min(x, right - tw);
  ctx.globalAlpha = Math.min(1, met.glow * 4);
  panel(ctx, tx, noteY, tw, 30, 12);
  ctx.fillStyle = INK;
  ctx.fillText(text, tx + 12, noteY + 16);
  ctx.globalAlpha = 1;
  return [{ x, y, w, h: 38 }, { x: tx, y: noteY, w: tw, h: 30 }];
}

function panel(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.fillStyle = PANEL;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

/** Shortens text to a width, a word at a time. */
function fit(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > width && line) { lines.push(line); line = word; } else line = next;
  }
  lines.push(line);
  return lines;
}

export function clearOverlay(kit: Kit): void {
  const ctx = kit.hud.canvas.getContext('2d') as CanvasRenderingContext2D;
  ctx.clearRect(0, 0, kit.hud.canvas.width, kit.hud.canvas.height);
  // A frame that only clears can leave the last picture showing in some browsers, so this one also draws a dot nobody can see.
  ctx.fillStyle = 'rgba(38, 26, 18, 0.01)';
  ctx.fillRect(0, 0, 1, 1);
}

/** Returns true when the dab prompt needs the kit's objective slot. */
export function drawOverlay(kit: Kit, state: OverlayState): boolean {
  const canvas = kit.hud.canvas;
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const layout: HudLayout = kit.hud.layout();
  const free = layout.free;
  const upright = layout.shape === 'upright';
  const short = layout.shape === 'short';
  const phone = upright || short;
  const margin = phone ? 12 : 20;
  const left = free.left + margin;
  const right = free.right - margin;
  const top = free.top + 10;
  const bottom = free.bottom - 10;
  if (right - left < 150 || bottom - top < 40) return state.paintPrompt && state.prompt !== '';

  // The brushes: a row under the top line. It sits right on a wide view and left on a phone.
  const card = cardSize(ctx, state.aims, phone);
  const compact = upright && (top + 96 + card.h > layout.height * 0.39 || card.w > right - left);
  const step = Math.min(compact ? 28 : phone ? 32 : 38, (right - left - 12) / 6);
  const rowW = step * 6 + 12;
  const rowH = step + 6;
  const x0 = phone ? left : right - rowW;
  panel(ctx, x0, top, rowW, rowH, 12);
  BRUSHES.forEach((b, i) => {
    const x = x0 + 6 + step * (i + 0.5);
    const y = top + rowH / 2;
    const on = i === state.brush;
    if (on) { ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.roundRect(x - step / 2 + 1, y - step / 2 + 1, step - 2, step - 2, 8); ctx.fill(); }
    ctx.fillStyle = on ? '#2a1c12' : INK;
    ctx.globalAlpha = on ? 1 : 0.82;
    icon(ctx, b.kind, x, y, step * 0.27);
    ctx.globalAlpha = 1;
  });
  // What is in hand, in words, with its paint beside it.
  let low = top + rowH;
  let brushRight = x0 + rowW;
  const taken: Box[] = [{ x: x0, y: top, w: rowW, h: rowH }];
  if (bottom - low > 70) {
    ctx.font = `600 14px ${FONT}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const name = BRUSHES[state.brush].paints;
    const paint = state.load.names();
    const w = Math.min(right - left, Math.max(rowW, ctx.measureText(paint).width + 42, ctx.measureText(name).width + 42));
    const x = phone ? left : right - w;
    const paintBox = { x, y: low + 6, w, h: compact ? 36 : 46 };
    panel(ctx, x, paintBox.y, w, paintBox.h, 12);
    ctx.fillStyle = css(state.load.color);
    ctx.beginPath();
    ctx.arc(x + 19, paintBox.y + paintBox.h / 2, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(251, 244, 228, 0.8)';
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.fillText(name, x + 36, paintBox.y + (compact ? 11 : 14));
    ctx.font = `400 14px ${FONT}`;
    ctx.fillText(paint, x + 36, paintBox.y + (compact ? 26 : 32));
    low = paintBox.y + paintBox.h;
    brushRight = Math.max(brushRight, x + w);
    taken.push(paintBox);
  }

  // Keep the wording on phones. Turn the card into two columns when the upright strip is shallow,
  // and use shorter labels on its side if the full card would reach the right edge of the painting.
  const shortWords = short && right - card.w < layout.width / 2 + layout.height * 0.37;
  const sideCard = shortWords ? cardSize(ctx, state.aims, true, true) : card;
  const twoColumns = compact || (short && right - sideCard.w < brushRight + 8);
  const aimBox: Box = twoColumns
    ? { x: left, y: low + 6, w: Math.min(320, right - left), h: 25 + Math.ceil(state.aims.length / 2) * COMPACT_ROW }
    : { x: short ? right - sideCard.w : left, y: upright ? low + 6 : top, w: sideCard.w, h: sideCard.h };
  if (aimBox.y + aimBox.h <= bottom && (phone || (aimBox.x + aimBox.w + 8 < x0 && !(state.atEasel && state.begun)))) {
    aimCard(ctx, state.aims, aimBox, phone, state.calm, twoColumns || shortWords, twoColumns);
    taken.push(aimBox);
    if (upright || twoColumns) low = aimBox.y + aimBox.h;
  } else if (!phone) {
    taken.push(...aimTiles(ctx, state.aims, left, top, right, top + 44, state.calm));
  }

  // What the button does here.
  if (!state.prompt) return false;
  const key = state.device === 'touch' ? 'Paint or use' : state.device === 'gamepad' ? 'RT' : 'Click';
  ctx.font = `600 16px ${FONT}`;
  const sidePrompt = state.paintPrompt && short && !twoColumns;
  const promptLeft = sidePrompt ? brushRight + 6 : left;
  const promptRight = sidePrompt ? aimBox.x - 6 : right;
  const room = promptRight - promptLeft;
  // The touch button already carries its own name when repeating it would wrap the dab prompt.
  const chip = !(state.device === 'touch' && (room < 330 || (state.paintPrompt && ctx.measureText(state.prompt).width + ctx.measureText(key).width + 52 > room)));
  const keyW = chip ? ctx.measureText(key).width + 18 : -6;
  const lines = fit(ctx, state.prompt, Math.min(380, room - keyW - 34));
  const textW = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const w = keyW + textW + 34;
  const h = 20 + lines.length * 21;
  const middle = sidePrompt ? (promptLeft + promptRight) / 2 : phone ? (free.left + free.right) / 2 : layout.width / 2;
  const x = Math.max(promptLeft, Math.min(promptRight - w, middle - w / 2));
  // Below the middle of the view, so it never covers what is being aimed at.
  // Over the canvas it goes to the top instead.
  const wide = !phone || (short && x > brushRight + 6);
  let y = state.paintPrompt ? (sidePrompt || !phone ? top : low + 6) : Math.min(bottom - h, Math.max(wide ? top : low + 8, layout.height / 2 + (short ? 24 : 84)));
  for (const b of taken) if (x < b.x + b.w + 6 && x + w > b.x - 6 && y < b.y + b.h + 6 && y + h > b.y - 6) y = b.y + b.h + 8;
  // Never over the thing being looked at: with too little room below, it goes just above.
  const mid = layout.height / 2;
  if (!state.paintPrompt && y < mid + 14 && y + h > mid - 14 && mid - 18 - h >= low + 6) y = mid - 18 - h;
  if (state.paintPrompt && phone && (w > room || y + h > Math.min(bottom, layout.height * 0.405))) return true;
  if (y < top || y + h > bottom + 6 || (!wide && !sidePrompt && y < low)) return false;
  panel(ctx, x, y, w, h, 14);
  ctx.textBaseline = 'middle';
  if (chip) {
    ctx.fillStyle = ACCENT;
    ctx.beginPath();
    ctx.roundRect(x + 8, y + h / 2 - 13, keyW, 26, 7);
    ctx.fill();
    ctx.fillStyle = '#2a1c12';
    ctx.textAlign = 'center';
    ctx.fillText(key, x + 8 + keyW / 2, y + h / 2 + 1);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = INK;
  lines.forEach((l, i) => ctx.fillText(l, x + keyW + 20, y + 10 + 21 * (i + 0.5) + 1));
  return false;
}
