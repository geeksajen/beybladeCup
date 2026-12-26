// 畫圖用的共用零件：基本形狀、人物、動物、植物和常見小東西。
// 每個零件都回傳 SVG 字串，畫面是 400x300。

export const INK = '#1D2B53';
export const RED = '#FF5D5D';
export const ORG = '#FF8A3D';
export const YEL = '#FFD23F';
export const GRN = '#3DDC97';
export const SKY = '#4CC9F0';
export const BLU = '#3D8BFF';
export const PUR = '#B58CFF';
export const PNK = '#FF8FC7';
export const WHT = '#FFFFFF';
export const BRN = '#B8713F';
export const DRK = '#7B4A2E';

export const fill = (color, body) => `<g stroke="none" fill="${color}">${body}</g>`;
export const circle = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
export const ellipse = (x, y, rx, ry, color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
export const rect = (x, y, w, h, color, rx = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}"/>`;
export const path = (d, color = 'none') => `<path d="${d}" fill="${color}"/>`;
export const line = (d, color = INK, width = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
export const at = (x, y, body, extra = '') => `<g transform="translate(${x} ${y}) ${extra}">${body}</g>`;
export const dot = (x, y, r = 3) => fill(INK, circle(x, y, r, INK));

export function star(x, y, r, color, inner = 0.5) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const k = i % 2 ? r * inner : r;
    pts.push(`${(x + k * Math.cos(a)).toFixed(1)},${(y + k * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${color}"/>`;
}

export const heart = (x, y, color) =>
  at(x, y, path('M0 9C-14 0-9-10 0-3 9-10 14 0 0 9Z', color));

// 兩隻眼睛、微笑、腮紅
export const face = (x, y, gap = 9, mouth = 'M-5 6Q0 12 5 6') =>
  at(
    x,
    y,
    dot(-gap, 0) + dot(gap, 0) + line(mouth) + fill('#FF8FA3', circle(-gap - 5, 7, 3.5, '#FF8FA3') + circle(gap + 5, 7, 3.5, '#FF8FA3')),
  );

export const cloud = (x, y, s = 1) =>
  at(x, y, path('M-30 12a12 12 0 0 1 2-24 18 18 0 0 1 33-6 14 14 0 0 1 20 10 10 10 0 0 1 1 20Z', '#fff'), `scale(${s})`);

/** 有外框的粗線，用來畫手腳、樹枝、管子 */
export const tube = (d, color, width = 8) => line(d, INK, width + 6) + line(d, color, width);

export const text = (x, y, size, color, str) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" stroke="none" text-anchor="middle">${str}</text>`;

/* ---------- 背景 ---------- */

export const bg = (color) => fill(color, rect(-5, -5, 410, 310, color));
export const floor = (y, color) => fill(color, rect(-5, y, 410, 310 - y, color)) + line(`M-5 ${y}H405`);
export const hill = (y, color, bend = 14) =>
  path(`M-6 ${y + bend}Q90 ${y - bend} 200 ${y}T406 ${y - bend / 2}V306H-6Z`, color);
export const stripes = (color, width = 40) =>
  fill(color, Array.from({ length: Math.ceil(200 / width) }, (_, i) => rect(i * width * 2 + width / 2, -5, width, 310, color)).join(''));
export const specks = (points, color = '#fff', r = 2.2) => fill(color, points.map(([x, y]) => circle(x, y, r, color)).join(''));

/* ---------- 帽子：原點在頭頂 ---------- */

export const hat = {
  cap: (c) => path('M-18 9q0-21 18-21t18 21Z', c) + line('M2 9h27', INK, 6),
  cone: (c) => path('M-13 5L0-28 13 5Q0 10-13 5Z', c) + circle(0, -29, 5, '#fff'),
  santa: (c) => path('M-17 6Q-14-24 10-22q14 2 16 20-9-8-12 8Z', c) + rect(-20, 2, 40, 10, '#fff', 5) + circle(26, 0, 6, '#fff'),
  straw: (c) => ellipse(0, 6, 31, 8, c) + path('M-16 5q0-22 16-22t16 22q-16 6-32 0Z', c) + line('M-16 2q16 6 32 0', '#FF5D5D', 5),
  helmet: (c) => path('M-20 10q0-24 20-24t20 24Z', c) + rect(-25, 7, 50, 7, c, 3) + line('M0-13V5'),
  chef: () => path('M-15 8V-5a11 11 0 0 1 3-21 14 14 0 0 1 24 0 11 11 0 0 1 3 21V8Z', '#fff'),
  crown: (c) => path('M-16 7V-14l9 9 7-13 7 13 9-9V7Z', c),
  beanie: (c) => path('M-19 9q0-23 19-23t19 23Z', c) + rect(-21, 4, 42, 9, '#fff', 4) + circle(0, -16, 6, '#fff'),
  wizard: (c) => path('M-16 6L6-36 16 6Z', c) + ellipse(0, 7, 27, 6, c) + star(2, -8, 6, '#FFE27A'),
  pirate: (c) => path('M-29 8Q-22-18 0-16 22-18 29 8 0-2-29 8Z', c) + circle(0, -7, 4, '#fff'),
};

/* ---------- 人物與動物：原點在腳底 ---------- */

const ARMS = { down: [23, -28], up: [27, -66], out: [32, -44], hold: [10, -32] };
const HAIR = {
  short: (c) => ['', path('M-19-70q-2-22 19-22t19 22q-7-10-19-10t-19 10Z', c)],
  long: (c) => [path('M-23-48V-70q0-24 23-24t23 24v22Z', c), path('M-19-70q0-21 19-21t19 21q-14-2-19-11-6 9-19 11Z', c)],
  pig: (c) => [circle(-23, -68, 9, c) + circle(23, -68, 9, c), path('M-19-70q0-21 19-21t19 21q-14-2-19-11-6 9-19 11Z', c)],
  bun: (c) => [circle(0, -95, 9, c), path('M-19-70q-2-22 19-22t19 22q-7-10-19-10t-19 10Z', c)],
};

/** 小朋友，約 95 高。arms 是 [左手, 右手]，hat 傳 hat.xxx(顏色) */
export function kid(x, y, o = {}) {
  const { shirt = '#FF5D5D', pants = '#3D6BD6', hair = '#5B3A26', style = 'short', skin = '#FFD8B5', arms = ['down', 'down'], hat: top = '', scale = 1, badge = '', mouth } = o;
  const [back, front] = HAIR[style](hair);
  const [l, r] = arms.map((a) => ARMS[a]);
  return at(
    x,
    y,
    back +
      tube('M-7-20V-5M7-20V-5', pants, 7) +
      ellipse(-9, -2, 8, 5, '#fff') +
      ellipse(9, -2, 8, 5, '#fff') +
      tube(`M-12-44L${-l[0]} ${l[1]}M12-44L${r[0]} ${r[1]}`, skin, 5) +
      path('M-16-17V-40q0-13 16-13t16 13v23Z', shirt) +
      badge +
      circle(0, -70, 19, skin) +
      front +
      face(0, -68, 7, mouth ?? 'M-4 5Q0 10 4 5') +
      (top && at(0, -86, top)),
    `scale(${scale})`,
  );
}

const EARS = {
  cat: (c) => path('M-23-62l-1-24 18 11ZM23-62l1-24-18 11Z', c),
  bear: (c) => circle(-18, -72, 9, c) + circle(18, -72, 9, c),
  bunny: (c) => path('M-14-70q-14-36-2-38t10 36ZM14-70q14-36 2-38t-10 36Z', c),
  dog: () => '',
  mouse: (c) => circle(-21, -74, 14, c) + circle(21, -74, 14, c),
  none: () => '',
};

/** 坐著的小動物，約 80 高。ears：cat、bear、bunny、dog、mouse、none */
export function critter(x, y, o = {}) {
  const { color = '#FFB25E', belly = '#fff', ears = 'cat', ear = color, nose = INK, hat: top = '', tail = true, extra = '', eyes, scale = 1 } = o;
  return at(
    x,
    y,
    (tail ? tube('M18-10q20 2 18-20', color, 6) : '') +
      EARS[ears](ear) +
      ellipse(0, -21, 22, 23, color) +
      ellipse(0, -17, 12, 15, belly) +
      ellipse(-12, -2, 9, 6, color) +
      ellipse(12, -2, 9, 6, color) +
      ellipse(0, -56, 26, 21, color) +
      (ears === 'dog' ? path('M-20-70q-18 0-15 24 10 6 15-14ZM20-70q18 0 15 24-10 6-15-14Z', ear) : '') +
      (eyes ?? dot(-10, -58) + dot(10, -58)) +
      fill('#FF8FA3', circle(-17, -50, 3.5, '#FF8FA3') + circle(17, -50, 3.5, '#FF8FA3')) +
      fill(nose, ellipse(0, -52, 4, 3, nose)) +
      line('M-6-47q3 4 6 0 3 4 6 0', INK, 2.5) +
      extra +
      (top && at(0, -74, top)),
    `scale(${scale})`,
  );
}

export const bird = (x, y, c, flip = 1, wing = '#fff') =>
  at(
    x,
    y,
    path('M-14 2l-16-7v14Z', c) + ellipse(0, 0, 18, 14, c) + path('M-8 0q8-6 14 2-6 9-14-2Z', wing) + path('M16-4l11 4-11 4Z', '#FF9F1C') + dot(9, -4, 2.6),
    `scale(${flip} 1)`,
  );

export const fish = (x, y, c, flip = 1, stripe = '#fff', scale = 1) =>
  at(x, y, path('M-18 0l-18-13v26Z', c) + ellipse(0, 0, 24, 15, c) + (stripe && line('M-2-13q6 13 0 26', stripe, 6)) + dot(13, -3, 2.8), `scale(${flip * scale} ${scale})`);

export const butterfly = (x, y, c, c2 = '#fff') =>
  at(x, y, path('M0 0C-8-24-28-18-22-4-28 10-10 18 0 4 10 18 28 10 22-4 28-18 8-24 0 0Z', c) + fill(c2, circle(-13, -5, 4, c2) + circle(13, -5, 4, c2)) + line('M0-8V10', INK, 4));

export const penguin = (x, y, top = '', scarf = '', beak = '#FF9F1C') =>
  at(
    x,
    y,
    ellipse(-9, -2, 10, 5, '#FF9F1C') +
      ellipse(9, -2, 10, 5, '#FF9F1C') +
      path('M-24-34q-12 12-10 24l12-8ZM24-34q12 12 10 24l-12-8Z', '#34406E') +
      path('M-24-6V-46q0-28 24-28t24 28v40q-24 8-48 0Z', '#34406E') +
      path('M-15-6V-40q-4-18 9-18 6 0 6 5 0-5 6-5 13 0 9 18v34q-15 5-30 0Z', '#fff') +
      dot(-7, -48) +
      dot(7, -48) +
      path('M-6-42h12l-6 8Z', beak) +
      scarf +
      (top && at(0, -70, top)),
  );

/* ---------- 天空與植物：植物原點在根部 ---------- */

export const rays = (r, c = '#FF9F1C') =>
  line([0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
    const [cx, sy] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
    return `M${(cx * (r + 8)).toFixed(1)} ${(sy * (r + 8)).toFixed(1)}L${(cx * (r + 15)).toFixed(1)} ${(sy * (r + 15)).toFixed(1)}`;
  }).join(''), c, 5);
export const sun = (x, y, r = 22, c = '#FFD23F') => at(x, y, rays(r) + circle(0, 0, r, c) + face(0, -2, r / 3, 'M-4 6Q0 10 4 6'));
export const moon = (x, y, s = 1, c = '#FFE27A') => at(x, y, path('M6-22a22 22 0 1 0 18 32A19 19 0 0 1 6-22Z', c), `scale(${s})`);

export const tree = (x, y, s = 1, c = '#3FA34D') =>
  at(x, y, path('M-9 0l4-46H5L9 0Z', '#9A6236') + path('M-30-38a22 22 0 0 1-6-40 26 26 0 0 1 36-26 26 26 0 0 1 38 22 23 23 0 0 1-6 44Z', c), `scale(${s})`);
export const pine = (x, y, s = 1, c = '#2F9E6E') =>
  at(x, y, rect(-6, -18, 12, 18, '#9A6236') + path('M-34-16L0-58 34-16ZM-28-42L0-80 28-42ZM-20-68L0-100 20-68Z', c), `scale(${s})`);
export const palm = (x, y, s = 1, nuts = 2) =>
  at(
    x,
    y,
    path('M-9 0q-8-50 4-92H5Q-3-50 9 0Z', '#B8713F') +
      path('M0-92Q-28-118-44-94-24-102 0-92ZM0-92Q-10-128-34-130-16-118 0-92ZM0-92Q8-130 36-128 14-116 0-92ZM0-92Q28-116 46-92 24-102 0-92Z', '#2F9E6E') +
      [-7, 9].slice(0, nuts).map((n) => circle(n, -84, 7, '#7B4A2E')).join(''),
    `scale(${s})`,
  );
export const flower = (x, y, c, core = '#FFD23F', petals = 5) =>
  line(`M${x} ${y}v-18`, '#1C8C6B', 4) +
  Array.from({ length: petals }, (_, i) => `<circle cx="${x}" cy="${y - 33}" r="6.5" fill="${c}" transform="rotate(${(360 / petals) * i} ${x} ${y - 24})"/>`).join('') +
  circle(x, y - 24, 5, core);
export const bush = (x, y, c = '#3FA34D', s = 1) => at(x, y, path('M-34 0a14 14 0 0 1 2-26 18 18 0 0 1 32-8 18 18 0 0 1 32 8 14 14 0 0 1 2 26Z', c), `scale(${s})`);
export const mushroom = (x, y, c = '#FF5D5D') =>
  path(`M${x - 7} ${y}v-15h14v15Z`, '#fff') + path(`M${x - 20} ${y - 14}q2-24 20-24t20 24Z`, c) + fill('#fff', circle(x - 8, y - 22, 3.5, '#fff') + circle(x + 6, y - 24, 4, '#fff'));
export const rock = (x, y, c = '#A7B0C8', s = 1) => at(x, y, path('M-24 0q-4-18 12-24 18-6 28 8 10 6 8 16Z', c), `scale(${s})`);
export const cactus = (x, y, c = '#3FA34D', s = 1) => at(x, y, tube('M-8-22h-14v-18M8-32h14v-18', c, 9) + rect(-10, -72, 20, 72, c, 10) + line('M0-60v10M0-38v10', INK, 2), `scale(${s})`);

/* ---------- 小東西 ---------- */

export const wheel = (x, y, r = 14, hub = '#fff') => circle(x, y, r, '#4A5478') + circle(x, y, r * 0.45, hub);
export const balloon = (x, y, c, len = 50) => line(`M${x} ${y + 24}q6 ${len / 2} 0 ${len}`, INK, 2) + ellipse(x, y, 17, 21, c) + path(`M${x} ${y + 21}l-5 7h10Z`, c);
export const gift = (x, y, w, h, c, ribbon) =>
  rect(x, y, w, h, c, 3) + rect(x + w / 2 - 5, y, 10, h, ribbon) + path(`M${x + w / 2} ${y}q-20-3-15-13t15 13q0-20 11-16t-11 16Z`, ribbon);
export const pane = (x, y, w, h, glass, inside = '', frame = '#fff') =>
  rect(x, y, w, h, glass) +
  inside +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke-width="11"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${frame}" stroke-width="5"/>`;
export const books = (x, y, colors, w = 11, h = 36) =>
  colors.map((c, i) => rect(x + i * w, y - h + (i % 3) * 4, w, h - (i % 3) * 4, c, 1)).join('');
export const lantern = (x, y, c, s = 1) =>
  at(x, y, line('M0-26v-12M0 24v16', INK) + ellipse(0, 0, 25, 21, c) + line('M-10-19q-8 19 0 38M10-19q8 19 0 38', INK, 2) + rect(-11, -25, 22, 7, '#FFD23F', 2) + rect(-11, 18, 22, 7, '#FFD23F', 2), `scale(${s})`);
export const bottle = (x, y, c, cap = '#fff') => path(`M${x - 9} ${y}v-24q0-7 5-9v-7h8v7q5 2 5 9v24Z`, c) + rect(x - 6, y - 45, 12, 7, cap, 2);
export const cup = (x, y, c) => path(`M${x - 11} ${y - 24}h22l-3 24h-16Z`, c);
export const ball = (x, y, r, a, b) => circle(x, y, r, a) + path(`M${x - r} ${y}q${r}-${r * 0.7} ${2 * r} 0q-${r} ${r * 0.7}-${2 * r} 0Z`, b);
export const flag = (x, y, c, h = 40) => line(`M${x} ${y}v${-h}`) + path(`M${x} ${y - h}l26 9-26 9Z`, c);
export const bone = (x, y, s = 1) => at(x, y, path('M-18-5a7 7 0 1 0-8 5 7 7 0 1 0 8 5H18a7 7 0 1 0 8-5 7 7 0 1 0-8-5Z', '#fff'), `scale(${s})`);

/** 可以改的地方：點擊範圍的中心 x, y 與半徑 r */
export const D = (id, x, y, r, name) => ({ id, x, y, r, name });
