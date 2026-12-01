import type { Turn } from "../data/types";

/** Everything the share image needs to know. */
export interface ShareCard {
  question: string;
  category?: string;
  turn: Turn;
  turnText: string;
  title: string;
  host?: string;
}

export interface ShareImages {
  sky: HTMLImageElement;
  headlands: HTMLImageElement;
  ship: HTMLImageElement;
  wavesMid: HTMLImageElement;
  wavesFront: HTMLImageElement;
  shoreline: HTMLImageElement;
  bottle: HTMLImageElement;
  seal: HTMLImageElement;
}

export const SHARE_SIZE = { width: 1080, height: 1350 } as const;

const W = SHARE_SIZE.width;
const H = SHARE_SIZE.height;
const SCENE_H = 640;
const CARD = { x: 70, top: 610, width: 940, bottom: 1236, radius: 12 };

const INK = "#263456";
const SEA = "#3a7084";
const ANTIQUE = "#b89a4e";
const MUTED = "#6a7890";
const DISPLAY = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
const SANS = '"DM Sans", system-ui, sans-serif';

type Ctx = CanvasRenderingContext2D;

/** Draw `img` the way CSS object-fit: cover does, anchored to the bottom of the box. */
function coverBottom(ctx: Ctx, img: HTMLImageElement, x: number, y: number, w: number, h: number, anchorX = 0.5) {
  const scale = Math.max(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.drawImage(img, x - (dw - w) * anchorX, y + h - dh, dw, dh);
  ctx.restore();
}

/** Draw at a fixed width with natural height, its bottom edge `bottomFrac` up from the scene floor. */
function drawAtWidth(ctx: Ctx, img: HTMLImageElement, x: number, width: number, bottomFrac: number) {
  const height = (img.height * width) / img.width;
  ctx.drawImage(img, x, SCENE_H * (1 - bottomFrac) - height, width, height);
}

function drawScene(ctx: Ctx, img: ShareImages) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, SCENE_H);
  ctx.clip();

  const sky = ctx.createLinearGradient(0, 0, 0, SCENE_H * 0.55);
  sky.addColorStop(0, "#bcd8e2");
  sky.addColorStop(1, "#f3efe3");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, SCENE_H);

  const baseH = SCENE_H * 0.38;
  const base = ctx.createLinearGradient(0, SCENE_H - baseH, 0, SCENE_H);
  base.addColorStop(0, "rgb(86,133,139)");
  base.addColorStop(1, "rgb(67,119,120)");
  ctx.fillStyle = base;
  ctx.fillRect(0, SCENE_H - baseH, W, baseH);

  coverBottom(ctx, img.sky, 0, 0, W, SCENE_H, 0.62);
  drawAtWidth(ctx, img.headlands, W * 1.04 - W * 0.92, W * 0.92, 0.4);
  const shipH = SCENE_H * 0.2;
  ctx.drawImage(img.ship, W * 0.5, SCENE_H * (1 - 0.41) - shipH, (img.ship.width * shipH) / img.ship.height, shipH);
  coverBottom(ctx, img.wavesMid, -0.2 * W, SCENE_H * (1 - 0.14) - SCENE_H * 0.36, 1.4 * W, SCENE_H * 0.36);

  // The bottle, uncorked, tilted as it floats.
  const bw = W * 0.14;
  const bh = (img.bottle.height * bw) / img.bottle.width;
  ctx.save();
  ctx.translate(W * 0.5, SCENE_H * 0.64);
  ctx.rotate((64 * Math.PI) / 180);
  ctx.shadowColor = "rgba(38,52,86,0.28)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ctx.drawImage(img.bottle, -bw / 2, -bh / 2, bw, bh);
  ctx.restore();

  coverBottom(ctx, img.wavesFront, -0.2 * W, SCENE_H * (1 + 0.04) - SCENE_H * 0.4, 1.4 * W, SCENE_H * 0.4);
  coverBottom(ctx, img.shoreline, -0.1 * W, SCENE_H * (1 + 0.02) - SCENE_H * 0.2, 1.2 * W, SCENE_H * 0.2);
  ctx.restore();
}

function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawNeedle(ctx: Ctx, cx: number, cy: number, radius: number, turn: Turn) {
  const k = radius / 20;
  const angle = turn === "both" ? 90 : turn === 0 ? 25 : -25;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = ANTIQUE;
  ctx.fillStyle = ANTIQUE;
  ctx.lineWidth = 1.6 * k;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.rotate((angle * Math.PI) / 180);
  ctx.beginPath();
  ctx.moveTo(0, -17 * k);
  ctx.lineTo(4 * k, 0);
  ctx.lineTo(-4 * k, 0);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 17 * k);
  ctx.lineTo(-4 * k, 0);
  ctx.lineTo(4 * k, 0);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  ctx.beginPath();
  ctx.fillStyle = "#faf7ee";
  ctx.strokeStyle = ANTIQUE;
  ctx.arc(cx, cy, 2.4 * k, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function wrapLines(ctx: Ctx, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Wrap, then narrow the measure as far as the line count allows so lines come out even. */
function balancedLines(ctx: Ctx, text: string, maxWidth: number): string[] {
  const count = wrapLines(ctx, text, maxWidth).length;
  let lo = maxWidth * 0.5;
  let hi = maxWidth;
  for (let i = 0; i < 12; i += 1) {
    const mid = (lo + hi) / 2;
    if (wrapLines(ctx, text, mid).length <= count) hi = mid;
    else lo = mid;
  }
  return wrapLines(ctx, text, hi);
}

function drawQuestion(ctx: Ctx, text: string, top: number, bottom: number) {
  const maxWidth = 800;
  const available = bottom - top;
  let size = 72;
  let lines: string[] = [];
  for (; size >= 36; size -= 2) {
    ctx.font = `500 ${size}px ${DISPLAY}`;
    lines = balancedLines(ctx, text, maxWidth);
    if (lines.length * size * 1.18 <= available) break;
  }
  const lineHeight = size * 1.18;
  const startY = top + (available - lines.length * lineHeight) / 2 + lineHeight * 0.78;
  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  lines.forEach((line, i) => ctx.fillText(line, W / 2, startY + i * lineHeight));
}

/** Paint the whole share image onto a 1080×1350 canvas context. */
export function drawShareCard(ctx: Ctx, images: ShareImages, card: ShareCard): void {
  ctx.fillStyle = "#faf7ee";
  ctx.fillRect(0, 0, W, H);
  drawScene(ctx, images);

  // The parchment note.
  ctx.save();
  ctx.shadowColor = "rgba(38,52,86,0.18)";
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  const paper = ctx.createLinearGradient(CARD.x, CARD.top, CARD.x + CARD.width, CARD.bottom);
  paper.addColorStop(0, "#fffdf8");
  paper.addColorStop(0.7, "#f6efe0");
  paper.addColorStop(1, "#f0e3c8");
  ctx.fillStyle = paper;
  roundRect(ctx, CARD.x, CARD.top, CARD.width, CARD.bottom - CARD.top, CARD.radius);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "rgba(184,154,78,0.45)";
  ctx.lineWidth = 2;
  roundRect(ctx, CARD.x, CARD.top, CARD.width, CARD.bottom - CARD.top, CARD.radius);
  ctx.stroke();

  // Seal.
  const sealW = 160;
  const sealH = (images.seal.height * sealW) / images.seal.width;
  ctx.save();
  ctx.shadowColor = "rgba(38,52,86,0.3)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 6;
  ctx.drawImage(images.seal, W / 2 - sealW / 2, CARD.top - sealH * 0.46, sealW, sealH);
  ctx.restore();

  // Whose turn.
  ctx.font = `600 34px ${SANS}`;
  const label = card.turnText;
  const labelW = ctx.measureText(label).width;
  const needle = 64;
  const rowW = needle + 20 + labelW;
  const rowX = (W - rowW) / 2;
  const rowY = CARD.top + 135;
  drawNeedle(ctx, rowX + needle / 2, rowY, needle / 2 - 4, card.turn);
  ctx.fillStyle = SEA;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(label, rowX + needle + 20, rowY + 12);

  // Category.
  if (card.category) {
    ctx.font = `italic 500 36px ${DISPLAY}`;
    ctx.fillStyle = SEA;
    ctx.textAlign = "center";
    ctx.fillText(card.category, W / 2, CARD.top + 222);
  }

  drawQuestion(ctx, card.question, CARD.top + 262, CARD.bottom - 56);

  // Footer.
  ctx.textAlign = "center";
  ctx.font = `600 40px ${DISPLAY}`;
  ctx.fillStyle = INK;
  ctx.fillText(card.title, W / 2, 1292);
  if (card.host) {
    ctx.font = `400 24px ${SANS}`;
    ctx.fillStyle = MUTED;
    ctx.fillText(card.host, W / 2, 1327);
  }
}
