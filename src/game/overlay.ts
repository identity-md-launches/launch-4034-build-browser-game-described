// The game's own drawing over the view: the six brushes with the one in hand
// marked, the paint on it, and what the button does to the thing you look at.
// All of it is placed from the layout the kit reports, every frame.
import type { HudLayout, InputState, Kit } from '../platform/kit/types';
import type { Load } from './colour';
import { BRUSHES, type Kind } from './things';
import { css } from './util';

const FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const INK = '#fbf4e4';
const PANEL = 'rgba(38, 26, 18, 0.72)';
const ACCENT = '#f2b84b';

export interface OverlayState { brush: number; load: Load; prompt: string; paintPrompt: boolean; device: InputState['device'] }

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
}

export function drawOverlay(kit: Kit, state: OverlayState): void {
  const canvas = kit.hud.canvas;
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const layout: HudLayout = kit.hud.layout();
  const free = layout.free;
  const margin = layout.shape === 'wide' ? 20 : 12;
  const left = free.left + margin;
  const right = free.right - margin;
  const top = free.top + 10;
  const bottom = free.bottom - 10;
  if (right - left < 150 || bottom - top < 40) return;

  // The brushes: a row under the top line. It sits right on a wide view and left on a phone.
  const step = Math.min(layout.shape === 'wide' ? 38 : 32, (right - left - 12) / 6);
  const rowW = step * 6 + 12;
  const rowH = step + 6;
  const x0 = layout.shape === 'wide' ? right - rowW : left;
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
  if (bottom - low > 70) {
    ctx.font = `600 14px ${FONT}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const name = BRUSHES[state.brush].paints;
    const paint = state.load.names();
    const w = Math.min(right - left, Math.max(rowW, ctx.measureText(paint).width + 42, ctx.measureText(name).width + 42));
    const x = layout.shape === 'wide' ? right - w : left;
    panel(ctx, x, low + 6, w, 46, 12);
    ctx.fillStyle = css(state.load.color);
    ctx.beginPath();
    ctx.arc(x + 19, low + 29, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(251, 244, 228, 0.8)';
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.fillText(name, x + 36, low + 20);
    ctx.font = `400 14px ${FONT}`;
    ctx.fillText(paint, x + 36, low + 38);
    low += 52;
  }

  // What the button does here.
  if (!state.prompt) return;
  const key = state.device === 'touch' ? 'Paint or use' : state.device === 'gamepad' ? 'RT' : 'Click';
  ctx.font = `600 16px ${FONT}`;
  const keyW = ctx.measureText(key).width + 18;
  const lines = fit(ctx, state.prompt, Math.min(380, right - left - keyW - 34));
  const textW = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const w = keyW + textW + 34;
  const h = 20 + lines.length * 21;
  const middle = layout.shape === 'wide' ? layout.width / 2 : (free.left + free.right) / 2;
  const x = Math.max(left, Math.min(right - w, middle - w / 2));
  // Below the middle of the view, so it never covers what is being aimed at.
  // Over the canvas it goes to the top instead.
  const wide = layout.shape === 'wide' || (layout.shape === 'short' && x > x0 + rowW + 8);
  const y = state.paintPrompt ? (wide ? top : low + 8) : Math.min(bottom - h, Math.max(wide ? top : low + 8, layout.height / 2 + (layout.shape === 'short' ? 24 : 84)));
  if (y < top || (!wide && y < low)) return;
  panel(ctx, x, y, w, h, 14);
  ctx.fillStyle = ACCENT;
  ctx.beginPath();
  ctx.roundRect(x + 8, y + h / 2 - 13, keyW, 26, 7);
  ctx.fill();
  ctx.fillStyle = '#2a1c12';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(key, x + 8 + keyW / 2, y + h / 2 + 1);
  ctx.textAlign = 'left';
  ctx.fillStyle = INK;
  lines.forEach((l, i) => ctx.fillText(l, x + keyW + 20, y + 10 + 21 * (i + 0.5) + 1));
}
