// 每個關卡是一個 draw(d) 函式，回傳 400x300 的 SVG 內容。
// d(id, 原圖, 改過的) 會依照這張圖要不要改這個地方，回傳其中一個。
// diffs 列出可以改的地方：點擊範圍的中心 x, y 與半徑 r。每局從中隨機挑幾個。
// 新增關卡時跑 npm test，會檢查每個 diff 都真的有改到圖、點擊範圍也不會重疊。

const INK = '#1D2B53';

const fill = (color, body) => `<g stroke="none" fill="${color}">${body}</g>`;
const circle = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const ellipse = (x, y, rx, ry, color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
const rect = (x, y, w, h, color, rx = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}"/>`;
const path = (d, color = 'none') => `<path d="${d}" fill="${color}"/>`;
const line = (d, color = INK, width = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
const at = (x, y, body, extra = '') => `<g transform="translate(${x} ${y}) ${extra}">${body}</g>`;
const dot = (x, y, r = 3) => fill(INK, circle(x, y, r, INK));

function star(x, y, r, color, inner = 0.5) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const k = i % 2 ? r * inner : r;
    pts.push(`${(x + k * Math.cos(a)).toFixed(1)},${(y + k * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${color}"/>`;
}

const heart = (x, y, color) =>
  at(x, y, path('M0 9C-14 0-9-10 0-3 9-10 14 0 0 9Z', color));

// 兩隻眼睛、微笑、腮紅
const face = (x, y, gap = 9, mouth = 'M-5 6Q0 12 5 6') =>
  at(
    x,
    y,
    dot(-gap, 0) + dot(gap, 0) + line(mouth) + fill('#FF8FA3', circle(-gap - 5, 7, 3.5, '#FF8FA3') + circle(gap + 5, 7, 3.5, '#FF8FA3')),
  );

const cloud = (x, y, s = 1) =>
  at(x, y, path('M-30 12a12 12 0 0 1 2-24 18 18 0 0 1 33-6 14 14 0 0 1 20 10 10 10 0 0 1 1 20Z', '#fff'), `scale(${s})`);

/* ---------- 1. 陀螺競技場 ---------- */

function spinner(x, y, color, light, blades, core) {
  let b = '';
  for (let i = 0; i < blades; i++) {
    b += `<path d="M-9-16C-10-32 4-38 20-33 12-28 10-22 11-14Z" fill="${light}" transform="rotate(${(360 / blades) * i})"/>`;
  }
  return at(x, y, fill('#6CC6DE', ellipse(0, 14, 34, 30, '#6CC6DE')) + b + circle(0, 0, 21, color) + circle(0, 0, 12, '#fff') + core, 'scale(1 .78)');
}

function arena(d) {
  const flagColors = ['#FF5D5D', '#FFD23F', '#3DDC97', '#FF8A3D', '#4CC9F0', '#FF5D5D', d('flag', '#FFD23F', '#FFFFFF'), '#3DDC97'];
  const flags = flagColors.map((c, i) => path(`M${i * 50 + 8} 4h34l-17 28Z`, c)).join('');
  return (
    fill('#7A5AF0', rect(0, 0, 400, 300, '#7A5AF0')) +
    fill('#8E72F5', path('M120 0H60L10 190H150Z', '#8E72F5') + path('M280 0H340L390 190H250Z', '#8E72F5')) +
    fill('#4B35A8', rect(0, 190, 400, 110, '#4B35A8')) +
    line('M0 190H400') +
    line('M0 4H400') +
    flags +
    // 計分板
    rect(138, 48, 124, 56, INK, 10) +
    fill('#fff', rect(148, 57, 46, 38, '#FF5D5D', 5) + rect(206, 57, 46, 38, '#3D8BFF', 5)) +
    line('M164 66h14v20h-14M178 76h-11', '#fff', 5) +
    line(d('score', 'M222 66h14v10h-14v10h14', 'M222 66v10h14M236 66v20'), '#fff', 5) +
    // 牆上的星星
    d('star', star(108, 92, 17, '#FFD23F'), '') +
    star(292, 92, 17, '#FFD23F') +
    // 左邊的小朋友
    path('M14 236V196q0-26 34-26t34 26v40Z', '#3DDC97') +
    circle(48, 142, 27, '#FFD8B5') +
    face(48, 145) +
    path('M20 134q2-28 28-28t28 28Z', d('cap', '#FF5D5D', '#3D8BFF')) +
    line('M48 134h42', INK, 7) +
    // 右邊的小朋友
    circle(320, 146, 12, '#7B4A2E') +
    circle(384, 146, 12, '#7B4A2E') +
    path('M318 236V196q0-26 34-26t34 26v40Z', '#FFD23F') +
    circle(352, 142, 27, '#FFD8B5') +
    path('M325 138q2-24 27-24t27 24q-14-4-20-12-10 11-34 12Z', '#7B4A2E') +
    face(352, 147) +
    d('bow', path('M352 112l-17-10v20ZM352 112l17-10v20Z', '#FF5D8F') + circle(352, 112, 5, '#FF5D8F'), '') +
    // 競技盤
    ellipse(200, 226, 140, 68, '#2A6F86') +
    ellipse(200, 216, 140, 68, '#4CC9F0') +
    ellipse(200, 218, 112, 52, '#A8ECFF') +
    spinner(146, 212, '#3D8BFF', '#BFD9FF', d('blades', 3, 5), circle(0, 0, 5, '#3D8BFF')) +
    spinner(254, 222, '#FF5D5D', '#FFC2C2', 4, d('core', star(0, 0, 10, '#FFD23F'), circle(0, 0, 6, INK))) +
    d('spark', star(200, 176, 15, '#FFD23F', 0.4), '') +
    // 獎盃
    d('cup', line('M24 246q-14 0-10 12t14 8M56 246q14 0 10 12t-14 8'), line('M24 246q-14 0-10 12t14 8')) +
    path('M22 240h36q0 32-18 34-18-2-18-34Z', '#FFD23F') +
    rect(36, 273, 8, 9, '#FFD23F') +
    rect(24, 281, 32, 10, '#FF8A3D', 2) +
    // 發射器
    rect(318, 258, 46, 26, '#FF8A3D', 8) +
    circle(334, 271, 7, '#fff') +
    line('M364 271h14') +
    circle(384, 271, 8, d('ring', '#3DDC97', '#FF5D8F'))
  );
}

/* ---------- 2. 海底世界 ---------- */

function sea(d) {
  return (
    fill('#2FA8E0', rect(0, 0, 400, 300, '#2FA8E0')) +
    fill('#54BDEB', path('M60 0H110L50 260H-30ZM190 0H250L230 260H130ZM330 0H370L400 200V260H330Z', '#54BDEB')) +
    path('M-5 254Q60 234 140 250T290 246T405 250V305H-5Z', '#FFE0A3') +
    // 海草
    line('M20 262q-10-20 0-40t0-40 0-36', '#1C8C6B', 9) +
    line('M388 256q-9-16 0-32t0-34', '#1C8C6B', 9) +
    // 潛水艇
    d('scope', path('M286 46V22h22v11h-11v13Z', '#FF8A3D'), path('M286 46V33h-11V22h22v24Z', '#FF8A3D')) +
    path('M356 84l24-18v40Z', '#FF8A3D') +
    path('M264 60V46h48v14Z', '#FFD23F') +
    rect(226, 58, 136, 54, '#FFD23F', 27) +
    circle(254, 85, 12, '#D8F6FF') +
    circle(290, 85, 12, '#D8F6FF') +
    d('window', circle(326, 85, 12, '#D8F6FF'), '') +
    // 小丑魚
    path('M118 76l26-20v42Z', '#FF8A3D') +
    ellipse(84, 77, 42, 27, '#FF8A3D') +
    line('M78 54q8 23 0 46', '#fff', 8) +
    d('stripe', line('M102 58q6 19 0 38', '#fff', 7), '') +
    dot(58, 70, 4) +
    line('M46 84q8 5 14 0') +
    // 泡泡
    circle(168, 60, 10, '#D8F6FF') +
    d('bubble', circle(186, 32, 14, '#D8F6FF'), '') +
    circle(160, 22, 6, '#D8F6FF') +
    // 海龜
    ellipse(156, 142, 17, 13, '#8EDB6B') +
    dot(150, 139) +
    path('M176 158l-12 22 24-8ZM222 158l16 20-26-6Z', '#8EDB6B') +
    path('M168 158q2-44 36-44t40 44Z', '#2F9E6E') +
    d(
      'shell',
      path('M190 128h28l8 16-10 14h-22l-10-14Z', '#8EDB6B'),
      circle(192, 142, 8, '#8EDB6B') + circle(218, 142, 8, '#8EDB6B'),
    ) +
    // 水母
    line('M338 176q-6 12 0 22t0 16M352 176q-6 12 0 22t0 18M366 176q-6 12 0 22t0 16', '#fff', 4) +
    path('M326 178q0-36 26-36t26 36q-9-7-13 0-7-7-13 0-7-7-13 0-5-7-13 0Z', d('jelly', '#FF8FC7', '#B58CFF')) +
    // 章魚
    line('M62 226q-18 4-20 26M76 234q-8 12-4 28M100 234q10 12 6 28M116 226q18 4 20 24', INK, 15) +
    line('M62 226q-18 4-20 26M76 234q-8 12-4 28M100 234q10 12 6 28M116 226q18 4 20 24', '#FF6B8B', 9) +
    path('M54 230V204q0-34 35-34t35 34v26q-35 14-70 0Z', '#FF6B8B') +
    circle(76, 200, 8, '#fff') +
    circle(102, 200, 8, '#fff') +
    dot(77, 201) +
    dot(101, 201) +
    d('mouth', line('M78 216q11 10 22 0'), circle(89, 219, 6, INK)) +
    // 寶箱
    path('M226 224q2-26 38-26t38 26Z', '#8A5230') +
    fill('#FFD23F', circle(244, 224, 9, '#FFD23F') + circle(264, 220, 10, '#FFD23F') + circle(286, 224, 9, '#FFD23F')) +
    path('M264 206l12 11-12 13-12-13Z', d('gem', '#FF4D6D', '#3DDC97')) +
    rect(224, 228, 80, 36, '#B8713F', 4) +
    rect(256, 234, 16, 15, '#FFD23F', 3) +
    // 海星與貝殼
    d('starfish', star(176, 274, 18, '#FF8A3D', 0.55), '') +
    path('M52 284q-14-4-12-14 16-16 32 0 2 10-12 14Z', '#FFC2D6') +
    line('M56 284V264M56 284l-9-17M56 284l9-17', INK, 2) +
    // 珊瑚
    line('M350 276V240M350 262l-16-14M350 256l18-16', INK, 15) +
    d('coral', line('M334 248V232', INK, 15), '') +
    line('M350 276V240M350 262l-16-14M350 256l18-16', '#FF5D5D', 9) +
    d('coral', line('M334 248V232', '#FF5D5D', 9), '')
  );
}

/* ---------- 3. 太空冒險 ---------- */

function space(d) {
  const tiny = [[24, 28], [118, 92], [156, 66], [244, 24], [288, 22], [384, 118], [140, 150], [252, 170], [384, 24], [20, 118], [282, 150], [110, 208]];
  return (
    fill('#231B5E', rect(0, 0, 400, 300, '#231B5E')) +
    fill('#33288A', ellipse(300, 130, 150, 50, '#33288A') + ellipse(80, 140, 110, 34, '#33288A')) +
    fill('#fff', tiny.map(([x, y]) => circle(x, y, 2.2, '#fff')).join('')) +
    // 有環的行星
    circle(68, 66, 30, '#FF9F5A') +
    line('M43 52q25 10 50 0', '#FFCF9E', 6) +
    d('planet', line('M40 73q28 12 56 0', '#FFCF9E', 6), '') +
    line('M42 58C8 66 8 88 44 86 78 84 126 62 122 46 119 38 104 40 93 48', INK, 10) +
    line('M42 58C8 66 8 88 44 86 78 84 126 62 122 46 119 38 104 40 93 48', '#FFE27A', 5) +
    // 彗星
    path('M158 26L212 10 204 24 222 28 202 36 208 46Z', d('comet', '#4CC9F0', '#FF8FC7')) +
    star(156, 32, 15, '#FFE27A', 0.6) +
    // 地球
    circle(54, 168, 31, '#3D9BFF') +
    fill('#3DDC97', path('M30 160q4-16 20-18l6 10-12 6 2 12-10 4Z', '#3DDC97') + d('earth', path('M58 172q14-10 22-2-2 14-14 22-10-6-8-20Z', '#3DDC97'), '')) +
    // 火箭
    path(d('flame', 'M184 184q-8 24 16 46 24-22 16-46Z', 'M188 184q-4 10 12 20 16-10 12-20Z'), '#FFB62E') +
    path('M176 138l-24 26v22l28-12Z', '#FF5D5D') +
    path('M224 138l24 26v22l-28-12Z', d('fin', '#FF5D5D', '#3DDC97')) +
    path('M200 56q32 34 32 82 0 24-10 46h-44q-10-22-10-46 0-48 32-82Z', '#fff') +
    path('M200 56q15 16 23 36h-46q8-20 23-36Z', '#FF5D5D') +
    d('porthole', circle(200, 122, 14, '#4CC9F0'), rect(187, 109, 26, 26, '#4CC9F0', 3)) +
    line('M184 160h32', '#C9D2F0', 4) +
    // 飛碟
    path('M306 66q0-34 28-34t28 34Z', '#D8F6FF') +
    circle(334, 54, 13, '#8EDB6B') +
    d('alien', dot(328, 52) + dot(340, 52), circle(334, 52, 6, '#fff') + dot(334, 52, 2.5)) +
    line('M330 60q4 3 8 0', INK, 2) +
    ellipse(334, 74, 50, 15, '#B58CFF') +
    circle(306, 74, 4, '#FFE27A') +
    circle(334, 78, 4, '#FFE27A') +
    circle(362, 74, 4, '#FFE27A') +
    d('star', star(280, 112, 16, '#FFE27A'), '') +
    // 月球地面
    path('M-5 262Q100 222 200 236T405 238V305H-5Z', '#C9D2F0') +
    ellipse(56, 272, 24, 10, '#A6B2DC') +
    d('crater', ellipse(136, 268, 22, 9, '#A6B2DC'), '') +
    ellipse(218, 284, 18, 7, '#A6B2DC') +
    // 旗子
    line('M262 262V196') +
    path('M262 196h40v28h-40Z', '#FF5D5D') +
    d('flag', star(282, 211, 10, '#FFE27A'), line('M270 205h24M270 215h24', '#fff', 5)) +
    // 太空人
    rect(320, 204, 60, 44, '#8C99CC', 8) +
    path('M330 262v-40q0-16 20-16t20 16v40h-14v-12h-12v12Z', '#fff') +
    line('M330 222l-14 14M370 222l14-14', INK, 13) +
    line('M330 222l-14 14M370 222l14-14', '#fff', 7) +
    circle(350, 184, 27, '#fff') +
    rect(331, 170, 38, 28, d('visor', '#FFB62E', '#4CC9F0'), 13) +
    dot(343, 184) +
    dot(357, 184) +
    d('badge', heart(350, 226, '#FF5D5D'), '')
  );
}

/* ---------- 4. 快樂農場 ---------- */

function farm(d) {
  const flower = (x, y, c) =>
    line(`M${x} ${y}v26`, '#1C8C6B', 4) +
    [0, 72, 144, 216, 288].map((a) => `<circle cx="${x}" cy="${y - 9}" r="6.5" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('') +
    circle(x, y, 5, '#FFD23F');
  return (
    fill('#9FE3FF', rect(0, 0, 400, 300, '#9FE3FF')) +
    // 太陽
    line('M46 8V2M80 22l6-5M88 50h9M78 76l7 6M46 90v8M14 76l-6 6M12 22L6 17', '#FF9F1C', 5) +
    circle(46, 49, 29, '#FFD23F') +
    d('sun', dot(37, 46) + dot(55, 46), line('M32 47q5 5 10 0M50 47q5 5 10 0')) +
    line('M38 57q8 7 16 0') +
    cloud(168, 48) +
    d('bird', line('M222 34q8-10 14 0 6-10 14 0', INK, 4), '') +
    path('M-5 160Q90 110 200 150T405 130V305H-5Z', '#A6DE6A') +
    path('M-5 222Q120 196 230 214T405 206V305H-5Z', '#7CC74F') +
    // 穀倉
    path('M270 200V108l50-42 50 42v92Z', '#E8483F') +
    line('M262 112l58-50 58 50', INK, 12) +
    line('M262 112l58-50 58 50', '#fff', 6) +
    d('loft', circle(320, 106, 12, '#FFE9B8'), rect(309, 95, 22, 22, '#FFE9B8')) +
    rect(296, 142, 48, 58, '#fff') +
    d('door', line('M296 142l48 58M344 142l-48 58', '#E8483F', 6), line('M320 142v58M296 171h48', '#E8483F', 6)) +
    `<rect x="296" y="142" width="48" height="58" fill="none"/>` +
    // 蘋果樹
    path('M78 214l6-54h20l6 54Z', '#9A6236') +
    d('hole', ellipse(94, 192, 6, 9, INK), '') +
    path('M52 170a26 26 0 0 1-8-48 30 30 0 0 1 44-28 32 32 0 0 1 54 24 28 28 0 0 1-6 52Z', '#3FA34D') +
    circle(72, 126, 8, '#FF4D4D') +
    circle(92, 152, 8, '#FF4D4D') +
    d('apple', circle(120, 120, 8, '#FF4D4D'), '') +
    // 乳牛
    line('M168 184q-12 4-12 22', INK, 4) +
    rect(178, 206, 11, 28, '#fff') +
    rect(222, 206, 11, 28, '#fff') +
    rect(166, 166, 76, 48, '#fff', 20) +
    fill('#3A3A55', path('M180 168q16-4 18 10t-16 10q-12-6-2-20Z', '#3A3A55') + d('spot', ellipse(208, 200, 12, 9, '#3A3A55'), '')) +
    path('M230 152l-10-9 2 16ZM264 152l10-9-2 16Z', '#FFC2D6') +
    rect(228, 144, 38, 42, '#fff', 16) +
    ellipse(247, 178, 19, 11, '#FFC2D6') +
    dot(239, 160) +
    dot(255, 160) +
    dot(241, 177, 2) +
    dot(253, 177, 2) +
    d('bell', circle(247, 199, 8, '#FFD23F'), '') +
    // 池塘與鴨子
    ellipse(330, 262, 62, 25, '#4CC9F0') +
    path('M298 250q26 10 34-8h8a16 16 0 1 1 18 16q-2 14-28 14t-32-22Z', '#fff') +
    path('M364 240l16 5-15 6Z', '#FF9F1C') +
    dot(352, 240) +
    d('duckhat', path('M336 230q14-10 24 0l-10-18Z', '#FF5D8F'), '') +
    // 小雞
    d(
      'chick',
      line('M30 276v10M42 276v10', '#FF9F1C', 4) + circle(36, 262, 16, '#FFE45C') + dot(41, 258) + path('M51 260l9 4-9 4Z', '#FF9F1C'),
      '',
    ) +
    flower(98, 258, d('flower', '#FF8FC7', '#B58CFF')) +
    flower(156, 254, '#fff') +
    // 蘑菇
    path('M205 288v-16h16v16Z', '#fff') +
    path('M192 272q2-24 21-24t21 24Z', '#FF5D5D') +
    fill('#fff', circle(206, 262, 3.5, '#fff') + circle(220, 264, 3.5, '#fff') + d('mushroom', '', circle(213, 254, 3.5, '#fff') + circle(199, 268, 3, '#fff') + circle(228, 269, 3, '#fff')))
  );
}

/* ---------- 5. 生日派對 ---------- */

function party(d) {
  const colors = ['#FFD23F', '#3DDC97', '#4CC9F0', '#FF8A3D', d('bunting', '#FFD23F', '#B58CFF'), '#3DDC97', '#4CC9F0', '#FF8A3D'];
  const candle = (x, c) =>
    rect(x - 4, 108, 8, 24, c, 2) + path(`M${x} 90q9 10 0 16-9-6 0-16Z`, '#FFB62E');
  return (
    fill('#FF9DB5', rect(0, 0, 400, 300, '#FF9DB5')) +
    fill('#FFB1C5', [0, 1, 2, 3, 4].map((i) => rect(i * 80 + 20, 0, 40, 300, '#FFB1C5')).join('')) +
    line('M0 6Q200 26 400 6') +
    colors.map((c, i) => path(`M${i * 50 + 8} ${[9, 13, 15, 16, 16, 15, 13, 9][i]}h34l-17 28Z`, c)).join('') +
    // 窗戶
    rect(24, 62, 82, 84, '#2E3A87') +
    d('moon', path('M70 76a20 20 0 1 0 18 28 16 16 0 0 1-18-28Z', '#FFE27A'), star(68, 94, 17, '#FFE27A')) +
    fill('#fff', circle(38, 76, 2.2, '#fff') + circle(94, 78, 2.2, '#fff') + circle(40, 130, 2.2, '#fff')) +
    `<rect x="24" y="62" width="82" height="84" fill="none" stroke-width="13"/><rect x="24" y="62" width="82" height="84" fill="none" stroke="#fff" stroke-width="7"/>` +
    // 氣球
    line('M286 104q8 40-4 100M372 122q-10 40 0 90', INK, 2) +
    ellipse(286, 78, 22, 27, '#4CC9F0') +
    path('M286 105l-6 8h12Z', '#4CC9F0') +
    d('balloon', heart(286, 78, '#fff'), '') +
    ellipse(372, 92, 22, 27, d('balloon2', '#3DDC97', '#FF8A3D')) +
    path('M372 119l-6 8h12Z', d('balloon2', '#3DDC97', '#FF8A3D')) +
    // 貓咪
    path('M288 240q0-44 38-44t38 44Z', '#FFB25E') +
    path('M298 168l-4-32 24 14ZM354 168l4-32-24 14Z', '#FFB25E') +
    ellipse(326, 174, 35, 30, '#FFB25E') +
    path('M308 147l18-40 18 40q-18 7-36 0Z', d('hat', '#B58CFF', '#FFE27A')) +
    circle(326, 107, 6, '#fff') +
    dot(313, 170, 4) +
    dot(339, 170, 4) +
    path('M322 178h8l-4 5Z', '#FF5D8F') +
    line('M317 188q5 5 9-2 4 7 9 2') +
    d('whisker', line('M300 178l-18-4M300 185l-18 3M352 178l18-4M352 185l18 3', INK, 2.5), line('M300 178l-18-4M300 185l-18 3', INK, 2.5)) +
    // 桌子
    path('M-5 218H405V305H-5Z', '#fff') +
    path('M-5 218H405V240q-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-36 0Z', '#4CC9F0') +
    fill('#FFD23F', star(48, 280, 11, '#FFD23F') + d('cloth', star(122, 280, 11, '#FFD23F'), '') + star(196, 280, 11, '#FFD23F') + star(270, 280, 11, '#FFD23F') + star(344, 280, 11, '#FFD23F')) +
    // 蛋糕
    ellipse(196, 218, 72, 9, '#E3E8FF') +
    candle(176, '#4CC9F0') +
    d('candle', candle(196, '#FF5D5D'), '') +
    candle(216, '#3DDC97') +
    rect(160, 130, 72, 42, '#FFF3D6', 8) +
    path('M160 142q0-12 10-12h52q10 0 10 12-6 14-12 0-6 14-12 0-6 14-12 0-6 14-12 0-6 14-12 0-6 14-12 0Z', '#FF6B8B') +
    rect(138, 168, 116, 48, '#C98552', 8) +
    fill(
      '#fff',
      d(
        'cake',
        [156, 183, 209, 236].map((x) => circle(x, 194, 6, '#fff')).join(''),
        [156, 183, 209, 236].map((x) => star(x, 194, 10, '#FFE27A')).join(''),
      ),
    ) +
    // 禮物
    rect(34, 178, 72, 44, '#7A5AF0', 3) +
    rect(62, 178, 16, 44, d('ribbon', '#FFD23F', '#FF5D5D')) +
    rect(28, 164, 84, 17, '#7A5AF0', 3) +
    path('M70 164q-26-6-20-17t20 17q-2-26 10-22t-10 22Z', '#FFD23F') +
    // 果汁
    line(d('straw', 'M270 204l12-46 10-4', 'M268 204l-12-46-10-4'), '#FF5D5D', 5) +
    path('M257 180h26l-4 40h-18Z', '#FFB62E')
  );
}

/* ---------- 6. 恐龍樂園 ---------- */

function dino(d) {
  return (
    fill('#FFE3A8', rect(0, 0, 400, 300, '#FFE3A8')) +
    // 太陽
    d('sun', line('M206 12V4M232 22l6-6M242 46h9M232 70l6 6M206 80v8M180 70l-6 6M170 46h-9M180 22l-6-6', '#FF8A3D', 5), '') +
    circle(206, 46, 24, '#FFB62E') +
    // 火山
    d('smoke', circle(346, 26, 14, '#fff'), '') +
    circle(322, 36, 11, '#fff') +
    path('M226 200L290 76h52l66 124Z', '#A8674A') +
    path('M290 76h52l12 22-10 14-10-16-12 34-10-32-14 20-16-12Z', d('lava', '#FF4D3D', '#FFD23F')) +
    ellipse(316, 76, 26, 7, '#6B3A2A') +
    path('M-5 196Q100 172 210 190T405 180V305H-5Z', '#9BD770') +
    path('M-5 246Q120 232 220 242T405 236V305H-5Z', '#6FBF55') +
    // 翼龍
    path('M96 48Q60 14 18 34q20 4 22 18 14-6 22 6 12-6 34 6Z', '#B58CFF') +
    path('M110 48q30-36 66-18-16 6-16 20-14-6-20 8-14-6-30 6Z', '#B58CFF') +
    ellipse(103, 58, 13, 17, '#CDB0FF') +
    path('M92 42q0-14 12-14l34 10-26 10q-14 6-20-6Z', '#CDB0FF') +
    d('crest', path('M94 34L72 14l28 8Z', '#FF5D5D'), '') +
    dot(105, 37) +
    // 棕櫚樹
    path('M30 250q-8-60 2-112h14q-10 56 2 112Z', '#B8713F') +
    path('M38 138Q10 112-6 134 14 128 38 138ZM38 138Q28 100 4 98q22 12 34 40ZM38 138Q46 100 74 100 50 114 38 138ZM38 138Q66 112 84 136 62 128 38 138Z', '#2F9E6E') +
    d('coconut', circle(32, 146, 8, '#7B4A2E') + circle(48, 147, 8, '#7B4A2E'), circle(32, 146, 8, '#7B4A2E')) +
    // 長頸龍
    path('M66 236q-6-46 42-50 34-4 44-30l4-30q-2-24 22-24 22 0 24 14 0 12-22 12-6 60-22 84v40h-18v-22h-32v22H90v-20q-16 6-34 24 0-12 10-20Z', '#4CC9F0') +
    dot(182, 112) +
    line('M184 122q8 2 14-3', INK, 2.5) +
    fill('#2A8FC4', circle(100, 206, 7, '#2A8FC4') + d('spots', circle(120, 214, 6, '#2A8FC4') + circle(132, 198, 6, '#2A8FC4'), '')) +
    d('leaf', path('M200 120q18-14 30 0-14 12-30 0Z', '#2F9E6E') + line('M202 120h18', INK, 2), '') +
    // 暴龍
    path('M352 178l18-2-6 18 18 4-12 14 14 10-16 8Z', d('spikes', '#FFD23F', '#FF5D5D')) +
    path('M262 176q0-24 28-24h30q36 0 40 40 2 40 32 58-24 8-42-8v18h-22v-14h-14v14h-22v-24q-14-14-6-34h-14q-14-6-10-26Z', '#FF8A3D') +
    line('M264 190h36') +
    d('teeth', path('M270 190l5 9 5-9ZM282 190l5 9 5-9Z', '#fff'), '') +
    circle(300, 170, 7, '#fff') +
    dot(299, 170) +
    path('M298 240q-6-18 6-30 18 8 16 32Z', '#FFD0A0') +
    line('M290 216l-14 4', INK, 9) +
    line('M290 216l-13 4', '#FF8A3D', 4) +
    // 恐龍蛋
    path('M178 276q0-34 20-34t20 34Z', '#fff') +
    d('egg', fill('#3DDC97', circle(190, 262, 5, '#3DDC97') + circle(205, 256, 5, '#3DDC97')), line('M179 264l9-7 8 8 8-9 7 8 6-5')) +
    path('M160 274q38 10 76 0l-8 18h-60Z', '#C98552') +
    // 腳印、骨頭
    fill('#4C9440', at(40, 276, ellipse(0, 3, 9, 8, '#4C9440') + circle(-10, -8, 4, '#4C9440') + circle(0, -11, 4, '#4C9440') + circle(10, -8, 4, '#4C9440'))) +
    d('foot', fill('#4C9440', at(104, 278, ellipse(0, 3, 9, 8, '#4C9440') + circle(-10, -8, 4, '#4C9440') + circle(0, -11, 4, '#4C9440') + circle(10, -8, 4, '#4C9440'))), '') +
    d(
      'bone',
      at(330, 280, path('M-18-5a7 7 0 1 0-8 5 7 7 0 1 0 8 5H18a7 7 0 1 0 8-5 7 7 0 1 0-8-5Z', '#fff')),
      at(330, 280, ellipse(0, 2, 20, 10, '#C3CAD9')),
    )
  );
}

const D = (id, x, y, r, name) => ({ id, x, y, r, name });

export const SCENES = [
  {
    id: 'arena',
    name: '陀螺競技場',
    draw: arena,
    diffs: [
      D('flag', 325, 14, 24, '旗子的顏色'),
      D('score', 229, 76, 26, '比分'),
      D('star', 108, 92, 24, '牆上的星星'),
      D('cap', 52, 122, 28, '帽子的顏色'),
      D('bow', 352, 112, 24, '蝴蝶結'),
      D('blades', 146, 212, 34, '藍陀螺的葉片'),
      D('core', 254, 222, 26, '紅陀螺的中心'),
      D('spark', 200, 176, 22, '火花'),
      D('cup', 62, 256, 24, '獎盃的把手'),
      D('ring', 384, 271, 24, '發射器的拉環'),
    ],
  },
  {
    id: 'sea',
    name: '海底世界',
    draw: sea,
    diffs: [
      D('scope', 292, 34, 24, '潛望鏡的方向'),
      D('window', 326, 85, 24, '潛水艇的窗戶'),
      D('stripe', 104, 77, 26, '小丑魚的條紋'),
      D('bubble', 186, 32, 24, '泡泡'),
      D('shell', 205, 142, 28, '龜殼的花紋'),
      D('jelly', 352, 160, 28, '水母的顏色'),
      D('mouth', 89, 218, 24, '章魚的嘴巴'),
      D('gem', 264, 217, 24, '寶石的顏色'),
      D('starfish', 176, 274, 24, '海星'),
      D('coral', 334, 238, 24, '珊瑚的樹枝'),
    ],
  },
  {
    id: 'space',
    name: '太空冒險',
    draw: space,
    diffs: [
      D('planet', 60, 74, 28, '行星的條紋'),
      D('comet', 190, 28, 28, '彗星尾巴的顏色'),
      D('earth', 68, 180, 26, '地球的陸地'),
      D('porthole', 200, 122, 24, '火箭的窗戶'),
      D('fin', 236, 162, 25, '火箭翅膀的顏色'),
      D('flame', 200, 208, 28, '火箭的火焰'),
      D('alien', 334, 52, 26, '外星人的眼睛'),
      D('star', 280, 112, 24, '大星星'),
      D('crater', 136, 268, 26, '月球的坑洞'),
      D('flag', 282, 210, 26, '旗子的圖案'),
      D('visor', 350, 184, 25, '頭盔的顏色'),
      D('badge', 350, 228, 20, '太空衣的愛心'),
    ],
  },
  {
    id: 'farm',
    name: '快樂農場',
    draw: farm,
    diffs: [
      D('sun', 46, 47, 28, '太陽的眼睛'),
      D('bird', 236, 32, 24, '小鳥'),
      D('loft', 320, 106, 24, '穀倉的窗戶'),
      D('door', 320, 171, 32, '穀倉的門'),
      D('apple', 120, 120, 24, '蘋果'),
      D('hole', 94, 192, 24, '樹洞'),
      D('spot', 206, 198, 20, '乳牛的斑點'),
      D('bell', 248, 199, 20, '乳牛的鈴鐺'),
      D('duckhat', 348, 224, 20, '鴨子的帽子'),
      D('chick', 40, 268, 28, '小雞'),
      D('flower', 98, 258, 24, '花的顏色'),
      D('mushroom', 213, 262, 26, '蘑菇的點點'),
    ],
  },
  {
    id: 'party',
    name: '生日派對',
    draw: party,
    diffs: [
      D('bunting', 225, 27, 26, '三角旗的顏色'),
      D('moon', 68, 94, 28, '窗外的月亮'),
      D('balloon', 286, 78, 26, '氣球上的愛心'),
      D('balloon2', 372, 96, 30, '氣球的顏色'),
      D('hat', 326, 132, 25, '貓咪的帽子'),
      D('whisker', 362, 181, 22, '貓咪的鬍鬚'),
      D('cloth', 122, 280, 24, '桌巾的星星'),
      D('candle', 196, 110, 24, '蠟燭'),
      D('cake', 196, 194, 46, '蛋糕的裝飾'),
      D('ribbon', 70, 200, 26, '緞帶的顏色'),
      D('straw', 268, 172, 26, '吸管的方向'),
    ],
  },
  {
    id: 'dino',
    name: '恐龍樂園',
    draw: dino,
    diffs: [
      D('sun', 206, 46, 48, '太陽的光芒'),
      D('smoke', 346, 26, 24, '火山的煙'),
      D('lava', 318, 98, 30, '岩漿的顏色'),
      D('crest', 86, 24, 24, '翼龍的頭冠'),
      D('coconut', 48, 147, 24, '椰子'),
      D('spots', 126, 206, 24, '長頸龍的斑點'),
      D('leaf', 216, 120, 24, '葉子'),
      D('spikes', 368, 202, 28, '暴龍背刺的顏色'),
      D('teeth', 281, 194, 24, '暴龍的牙齒'),
      D('egg', 198, 260, 26, '恐龍蛋'),
      D('foot', 104, 276, 24, '腳印'),
      D('bone', 330, 280, 32, '地上的骨頭'),
    ],
  },
];

/** 畫出一張圖；changed 是這張圖裡要改掉的 diff id。 */
export function drawScene(scene, changed = new Set()) {
  const d = (id, original, altered) => (changed.has(id) ? altered : original);
  return `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${scene.draw(d)}</g>`;
}
