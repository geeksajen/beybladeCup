import type { ReactElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Avatar, avatarTone } from '../avatars';
import { Icon, type IconName } from '../icons';

/*
 * 成績圖卡用 canvas 直接畫（不是把網頁截圖），各手機瀏覽器結果一致，也不需要另外的套件。
 * 圖示沿用網站的 SVG 元件，轉成圖片後貼上。
 */

export type Color = 'canvas' | 'surface' | 'raised' | 'line' | 'ink' | 'ink-muted' | 'ink-subtle' | 'on' | 'primary' | 'accent' | 'gold' | 'xtreme' | 'success' | 'danger' | 'silver' | 'bronze';

/** 顏色跟網站共用 src/index.css 的變數。 */
export function color(name: string, alpha = 1): string {
  const rgb = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim().split(/\s+/).join(',');
  return `rgba(${rgb},${alpha})`;
}

/** 「text-gold」→「gold」。 */
export const colorOf = (textClass: string) => textClass.replace(/^text-/, '');

const SANS = `system-ui, -apple-system, 'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', sans-serif`;
const DISPLAY = `'Black Ops One', ${SANS}`;

const svgCache = new Map<string, Promise<HTMLImageElement>>();

function svgImage(key: string, node: ReactElement, tone: string): Promise<HTMLImageElement> {
  const cacheKey = `${key}:${tone}`;
  let img = svgCache.get(cacheKey);
  if (!img) {
    img = renderSvg(node, tone);
    svgCache.set(cacheKey, img);
    img.catch(() => svgCache.delete(cacheKey));
  }
  return img;
}

async function renderSvg(node: ReactElement, tone: string): Promise<HTMLImageElement> {
  const host = document.createElement('div');
  const root = createRoot(host);
  flushSync(() => root.render(node));
  const svg = host.querySelector('svg')!.cloneNode(true) as SVGSVGElement;
  root.unmount();
  svg.setAttribute('width', '480');
  svg.setAttribute('height', '480');
  svg.style.color = color(tone);
  // 圖片裡沒有網站的 CSS，圖示內部的顏色 class（例如彩虹）改成直接指定
  svg.querySelectorAll('[class*="text-"]').forEach((el) => {
    (el as SVGElement).style.color = color(colorOf(el.getAttribute('class')!));
  });
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = () => reject(new Error('圖示載入失敗'));
  });
  return img;
}

export interface Pill {
  text: string;
  icon?: IconName;
  iconColor?: string;
  avatar?: string;
  tone: string;
  /** 文字顏色，預設同 tone。 */
  ink?: string;
}

interface TextOptions {
  size: number;
  color?: string;
  align?: CanvasTextAlign;
  weight?: number;
  display?: boolean;
  /** 超過就先縮小字級到 minSize，再不夠就用「…」截斷。 */
  max?: number;
  minSize?: number;
}

export const WIDTH = 1080;
const PAD = 76;

export class Painter {
  y = 0;
  readonly left = PAD;
  readonly right = WIDTH - PAD;
  readonly inner = WIDTH - PAD * 2;

  constructor(readonly ctx: CanvasRenderingContext2D) {}

  box(x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient) {
    const { ctx } = this;
    ctx.fillStyle = fill;
    ctx.beginPath();
    // 不用 roundRect：iOS 15 以前沒有
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fill();
  }

  /** cy 是文字的垂直中心；回傳畫出來的寬度。 */
  text(value: string, x: number, cy: number, o: TextOptions): number {
    const { ctx } = this;
    let size = o.size;
    const font = () => (ctx.font = `${o.weight ?? (o.display ? 400 : 800)} ${size}px ${o.display ? DISPLAY : SANS}`);
    font();
    let out = value;
    if (o.max) {
      const w = ctx.measureText(out).width;
      if (w > o.max) {
        size = Math.max(o.minSize ?? size, Math.floor((size * o.max) / w));
        font();
      }
      // 用 Array.from 切，避免把 emoji 切成一半
      const chars = Array.from(value);
      while (ctx.measureText(out).width > o.max && chars.length > 1) {
        chars.pop();
        out = `${chars.join('')}…`;
      }
    }
    ctx.fillStyle = o.color ?? color('ink');
    ctx.textAlign = o.align ?? 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(out, x, cy + size * 0.36);
    return ctx.measureText(out).width;
  }

  async icon(name: IconName, cx: number, cy: number, size: number, tone: string) {
    const img = await svgImage(name, <Icon name={name} />, tone);
    this.ctx.drawImage(img, cx - size / 2, cy - size / 2, size, size);
  }

  async avatar(value: string | undefined, cx: number, cy: number, size: number) {
    const tone = avatarTone(value);
    const { ctx } = this;
    ctx.beginPath();
    ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
    ctx.fillStyle = color(tone, 0.15);
    ctx.fill();
    ctx.lineWidth = size * 0.05;
    ctx.strokeStyle = color(tone, 0.6);
    ctx.beginPath();
    ctx.arc(cx, cy, size / 2 - ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.stroke();
    const img = await svgImage(`avatar-${value}`, <Avatar value={value} />, tone);
    const s = size * 0.65;
    ctx.drawImage(img, cx - s / 2, cy - s / 2, s, s);
  }

  heading(text: string) {
    this.text(text, this.left, this.y + 20, { size: 32, color: color('ink-muted') });
    this.y += 58;
  }

  /** 置中、自動換行的標籤，從目前的 y 往下排。 */
  async pills(items: Pill[], size: number) {
    const h = size * 1.8;
    const gap = size * 0.4;
    const padX = size * 0.6;
    const mark = size * 1.15;
    const rows: { item: Pill; w: number }[][] = [[]];
    let rowW = 0;
    for (const item of items) {
      this.ctx.font = `800 ${size}px ${SANS}`;
      const lead = item.icon || item.avatar ? mark + size * 0.3 : 0;
      const w = Math.min(this.inner, Math.ceil(this.ctx.measureText(item.text).width) + 1 + lead + padX * 2);
      if (rowW > 0 && rowW + gap + w > this.inner) {
        rows.push([]);
        rowW = 0;
      }
      rows[rows.length - 1].push({ item, w });
      rowW += (rowW > 0 ? gap : 0) + w;
    }
    for (const row of rows) {
      let x = (WIDTH - row.reduce((s, r) => s + r.w, gap * (row.length - 1))) / 2;
      const cy = this.y + h / 2;
      for (const { item, w } of row) {
        this.box(x, this.y, w, h, h / 2, item.tone === 'raised' ? color('raised') : color(item.tone, 0.14));
        let tx = x + padX;
        if (item.avatar) await this.avatar(item.avatar, tx + mark / 2, cy, mark);
        else if (item.icon) await this.icon(item.icon, tx + mark / 2, cy, mark, item.iconColor ?? item.tone);
        if (item.icon || item.avatar) tx += mark + size * 0.3;
        this.text(item.text, tx, cy, { size, color: color(item.ink ?? item.tone), max: x + w - padX - tx + 1 });
        x += w + gap;
      }
      this.y += h + gap;
    }
    this.y -= gap;
  }
}

/** 外框、頁首、頁尾由這裡畫；body 從 p.y 開始往下畫，高度依內容決定。 */
export async function renderCard(header: string, footer: string, body: (p: Painter) => Promise<void>): Promise<HTMLCanvasElement> {
  // 數字用的字型；離線或太慢時用系統字型，不要卡住
  await Promise.race([document.fonts?.load(`60px 'Black Ops One'`).catch(() => undefined), new Promise((r) => setTimeout(r, 2000))]);

  const draw = async (height: number) => {
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('這個瀏覽器無法產生圖片，請改用截圖');
    const p = new Painter(ctx);
    const frame = ctx.createLinearGradient(0, 0, WIDTH, height);
    frame.addColorStop(0, color('accent'));
    frame.addColorStop(0.5, color('xtreme'));
    frame.addColorStop(1, color('primary'));
    ctx.fillStyle = frame;
    ctx.fillRect(0, 0, WIDTH, height);
    p.box(20, 20, WIDTH - 40, height - 40, 52, color('surface'));
    const brand = p.text('BEYBLADE CUP', p.left, 88, { size: 32, display: true, color: color('ink-subtle') });
    p.text(header, p.right, 88, { size: 32, align: 'right', color: color('ink-muted'), max: p.inner - brand - 40 });
    p.y = 150;
    await body(p);
    p.y += 60;
    p.text(footer, WIDTH / 2, p.y, { size: 28, align: 'center', weight: 600, color: color('ink-subtle') });
    return { canvas, height: Math.ceil(p.y + 64) };
  };
  // 第一次只是量高度
  const { height } = await draw(1);
  return (await draw(height)).canvas;
}
