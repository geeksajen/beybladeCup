import { ACHIEVEMENT_BY_KEY, ACHIEVEMENTS, type AchievementKey } from '../../engine/achievements';
import { deckPublic } from '../../engine/deck';
import type { PlayerSummary } from '../../engine/player';
import { playerHonors, resultsCardData } from '../../engine/resultCard';
import { FINISH_LABELS, FINISH_TYPES } from '../../lib/defaults';
import { displayName, formatDate } from '../../lib/format';
import { comboLabel } from '../../lib/parts';
import type { Award, BracketDoc, EntryDoc, EventDoc } from '../../types';
import { awardIcon, plainLabel } from '../AwardTitle';
import type { IconName } from '../icons';
import { color, colorOf, renderCard, WIDTH, type Painter, type Pill } from './painter';

function awardPill(a: Award): Pill {
  const { icon, color: c } = awardIcon(a.key);
  return { text: plainLabel(a.label), icon, tone: colorOf(c) };
}

export function playerCardImage(o: {
  event: EventDoc;
  bracket: BracketDoc;
  entry: EntryDoc;
  summary: PlayerSummary;
  achievements: AchievementKey[];
}): Promise<HTMLCanvasElement> {
  const { event: ev, bracket, entry, summary: s, achievements } = o;
  return renderCard(ev.title, formatDate(ev.startAt), async (p) => {
    const mid = WIDTH / 2;
    await p.avatar(entry.emoji, mid, p.y + 140, 270);
    p.y += 340;
    p.text(entry.nickname, mid, p.y + 20, { size: 100, minSize: 52, align: 'center', weight: 900, max: p.inner });
    p.y += 104;
    if (entry.beyName) {
      p.text(entry.beyName, mid, p.y + 10, { size: 42, align: 'center', color: color('accent'), max: p.inner });
      p.y += 60;
    }

    if (ev.status === 'finished') {
      const h = playerHonors(bracket, entry.id);
      const pills = [...(h.rank ? [{ text: `第 ${h.rank} 名`, tone: 'primary' }] : []), ...h.awards.map(awardPill)];
      if (pills.length) {
        await p.pills(pills, 42);
        p.y += 12;
      }
    }
    p.y += 32;

    const stats: [string, number, string][] = [
      ['勝', s.wins, 'primary'],
      ['敗', s.losses, 'accent'],
      ['得分', s.pointsFor, 'gold'],
    ];
    row(p, stats.length, 190, (i, x, w) => {
      const [label, value, tone] = stats[i];
      p.box(x, p.y, w, 190, 28, color('raised'));
      p.text(String(value), x + w / 2, p.y + 76, { size: 96, display: true, align: 'center', color: color(tone) });
      p.text(label, x + w / 2, p.y + 154, { size: 32, align: 'center', color: color('ink-muted') });
    });
    p.y += 18;

    for (const [i, f] of FINISH_TYPES.entries()) {
      const { x, w } = column(p, FINISH_TYPES.length, i);
      p.box(x, p.y, w, 150, 24, color(colorOf(FINISH_LABELS[f].text)));
      p.text(String(s.finishes[f]), x + w / 2, p.y + 58, { size: 68, display: true, align: 'center', color: color('on') });
      const name = FINISH_LABELS[f].name;
      const nameW = p.text(name, x + w / 2 + 18, p.y + 118, { size: 28, align: 'center', color: color('on') });
      await p.icon(f, x + w / 2 - nameW / 2 - 4, p.y + 118, 30, 'on');
    }
    p.y += 150;

    if (achievements.length) {
      p.y += 44;
      p.heading(`成就徽章（${achievements.length} / ${ACHIEVEMENTS.length}）`);
      await p.pills(
        achievements.map((k) => {
          const a = ACHIEVEMENT_BY_KEY.get(k)!;
          return { text: a.name, icon: a.icon, tone: 'gold' };
        }),
        36,
      );
    }

    // 圖片會傳到群組，所以 Deck 只在已經對所有人公開時才放（自己先看得到的不算）
    if (deckPublic(ev) && entry.deck?.length) {
      p.y += 44;
      p.heading('DECK');
      entry.deck.forEach((c, i) => {
        p.box(p.left, p.y, p.inner, 68, 18, color('raised'));
        p.text(String(i + 1), p.left + 40, p.y + 34, { size: 30, align: 'center', color: color('ink-muted') });
        p.text(comboLabel(c), p.left + 80, p.y + 34, { size: 36, max: p.inner - 110, minSize: 28 });
        p.y += 78;
      });
      p.y -= 10;
    }
  });
}

export function resultsCardImage(o: { event: EventDoc; bracket: BracketDoc; entryById: Map<string, EntryDoc> }): Promise<HTMLCanvasElement> {
  const { event: ev, bracket, entryById } = o;
  const d = resultsCardData(bracket);
  const playerPill = (id: string): Pill => ({ text: displayName(entryById.get(id)), avatar: entryById.get(id)?.emoji || 'bey', tone: 'raised', ink: 'ink' });

  return renderCard(formatDate(ev.startAt), '謝謝每一位勇敢上場的選手！', async (p) => {
    const mid = WIDTH / 2;
    p.text(ev.title, mid, p.y + 44, { size: 76, minSize: 44, align: 'center', weight: 900, max: p.inner });
    p.text('最終成績', mid, p.y + 124, { size: 38, align: 'center', color: color('ink-muted') });
    p.y += 180;

    const podium: { ids: string[]; label: string; icon: IconName; h: number; tone: string }[] = [
      { ids: d.runnerUp, label: '亞軍', icon: 'medal', h: 200, tone: 'silver' },
      { ids: d.champion, label: '冠軍', icon: 'trophy', h: 270, tone: 'gold' },
      { ids: d.third, label: '季軍', icon: 'medal', h: 150, tone: 'bronze' },
    ];
    // 每位選手（頭像＋名字）的高度；並列季軍會疊兩位
    const unit = (ids: string[]) => (ids.length > 1 ? 160 : 210);
    const top = Math.max(...podium.map((x) => x.h + x.ids.length * unit(x.ids)));
    for (const [i, x] of podium.entries()) {
      const col = column(p, 3, i);
      const cx = col.x + col.w / 2;
      const stepY = p.y + top - x.h;
      const g = p.ctx.createLinearGradient(0, stepY, 0, stepY + x.h);
      g.addColorStop(0, color(x.tone));
      g.addColorStop(1, color(x.tone, 0.4));
      p.box(col.x, stepY, col.w, x.h, 24, g);
      await p.icon(x.icon, cx, stepY + 56, 76, 'on');
      p.text(x.label, cx, stepY + 116, { size: 36, align: 'center', color: color('on') });
      const u = unit(x.ids);
      for (const [k, id] of x.ids.entries()) {
        const uy = stepY - u * (x.ids.length - k);
        const size = u - 80;
        await p.avatar(entryById.get(id)?.emoji, cx, uy + size / 2, size);
        p.text(displayName(entryById.get(id)), cx, uy + size + 34, { size: 42, minSize: 28, align: 'center', weight: 900, max: col.w });
      }
    }
    p.y += top;

    if (d.others.length) {
      p.y += 48;
      for (const a of d.others) {
        const { icon, color: c } = awardIcon(a.key);
        p.box(p.left, p.y, p.inner, 84, 22, color('raised'));
        await p.icon(icon, p.left + 50, p.y + 42, 46, colorOf(c));
        const w = p.text(plainLabel(a.label), p.left + 92, p.y + 42, { size: 36, max: p.inner * 0.5 });
        p.text(a.entryIds.map((id) => displayName(entryById.get(id))).join('、'), p.right - 30, p.y + 42, {
          size: 36,
          minSize: 26,
          align: 'right',
          weight: 900,
          color: color('gold'),
          max: p.inner - w - 160,
        });
        p.y += 96;
      }
      p.y -= 12;
    }

    if (d.rest.length) {
      p.y += 48;
      p.heading('其他名次');
      await p.pills(d.rest.map((r) => ({ ...playerPill(r.id), text: `${r.rank}. ${displayName(entryById.get(r.id))}` })), 34);
    }
    if (d.participants.length) {
      p.y += 48;
      p.heading('全員參加獎');
      await p.pills(d.participants.map(playerPill), 34);
    }
  });
}

const GAP = 18;
function column(p: Painter, n: number, i: number) {
  const w = (p.inner - GAP * (n - 1)) / n;
  return { x: p.left + i * (w + GAP), w };
}
function row(p: Painter, n: number, h: number, draw: (i: number, x: number, w: number) => void) {
  for (let i = 0; i < n; i++) {
    const { x, w } = column(p, n, i);
    draw(i, x, w);
  }
  p.y += h;
}
