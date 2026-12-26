import { describe, expect, it } from 'vitest';

interface Diff {
  id: string;
  x: number;
  y: number;
  r: number;
  name: string;
}
interface Scene {
  id: string;
  name: string;
  diffs: Diff[];
}

// 小遊戲是 public/ 下的純 JS，不經過打包也沒有型別，所以用變數路徑載入
const file = '../public/spot-the-difference/scenes.js';
const { SCENES, drawScene } = (await import(/* @vite-ignore */ file)) as {
  SCENES: Scene[];
  drawScene: (scene: Scene, changed?: Set<string>) => string;
};

it('關卡 id 不重複（星星紀錄用 id 存）', () => {
  expect(new Set(SCENES.map((s) => s.id)).size).toBe(SCENES.length);
});

describe.each(SCENES)('找不同：$name', (scene) => {
  it('不同處夠多，挑戰模式也有得換', () => {
    expect(scene.diffs.length).toBeGreaterThanOrEqual(10);
    expect(new Set(scene.diffs.map((d) => d.id)).size).toBe(scene.diffs.length);
  });

  it('每個不同處都真的會改到圖', () => {
    const original = drawScene(scene);
    expect(original).not.toMatch(/undefined|NaN/);
    for (const d of scene.diffs) {
      expect(drawScene(scene, new Set([d.id])), d.id).not.toBe(original);
    }
  });

  it('點擊範圍在圖內，而且不會蓋住別的不同處', () => {
    for (const a of scene.diffs) {
      expect(a.x > 0 && a.x < 400 && a.y > 0 && a.y < 300, a.id).toBe(true);
      for (const b of scene.diffs) {
        if (a === b) continue;
        expect(Math.hypot(a.x - b.x, a.y - b.y), `${a.id} / ${b.id}`).toBeGreaterThan(Math.max(a.r, b.r));
      }
    }
  });
});
