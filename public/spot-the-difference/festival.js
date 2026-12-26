// 節慶與美食
import { INK, RED, ORG, YEL, GRN, SKY, BLU, PUR, PNK, BRN, DRK, fill, circle, ellipse, rect, path, line, at, dot, star, heart, face, cloud, text, bg, floor, hill, stripes, specks, hat, kid, critter, bird, fish, butterfly, sun, moon, tree, flower, wheel, gift, pane, lantern, cup, D } from './art.js';

const christmas = (d) => [
  bg('#C9553F'),
  stripes('#BD4B36', 24),
  pane(24, 34, 74, 78, '#2B3A78', d('window', moon(60, 72, 0.7), star(61, 72, 14, '#FFE27A')) + specks([[38, 50], [82, 92], [84, 48]])),
  floor(226, '#9A6236'),
  // 壁爐
  rect(270, 112, 116, 128, '#E0977A') + rect(260, 100, 136, 15, '#fff', 3) + path('M296 240v-60q32-28 64 0v60Z', INK),
  path('M328 186q24 26 14 46-14 10-28 0-8-22 14-46Z', ORG) + d('fire', path('M328 208q12 14 6 24h-12q-6-10 6-24Z', YEL)),
  [284, 328].map((x, i) => path(`M${x} 116h20v24l12 8q2 10-10 10h-14q-8-2-8-10Z`, i ? RED : d('sock', GRN, YEL))).join('') + d('candle', rect(290, 74, 11, 26, '#fff', 2) + path('M295 54q9 10 0 18-9-8 0-18Z', ORG)) + d('clock', circle(364, 80, 18, YEL) + line('M364 80V68M364 80h8')),
  // 聖誕樹
  rect(150, 220, 20, 28, DRK) + path('M96 222L160 144l64 78ZM106 172L160 102l54 70ZM118 126L160 66l42 60Z', '#2F9E6E'),
  d('star', star(160, 56, 19, YEL), heart(160, 56, PNK)),
  circle(148, 108, 6, RED) + circle(176, 112, 6, SKY) + circle(136, 152, 7, YEL) + d('ornament', circle(180, 156, 9, PUR)) + circle(158, 164, 7, RED) + circle(124, 206, 7, SKY) + d('cane', line('M162 208V190q0-8 8-8t8 8', '#fff', 6)) + circle(200, 208, 7, RED),
  // 禮物
  gift(104, 244, 44, 38, SKY, d('ribbon', YEL, RED)) + d('gift', gift(162, 256, 36, 28, PNK, '#fff')),
  // 聖誕老公公和麋鹿
  kid(56, 284, { shirt: RED, pants: RED, hair: '#fff', hat: hat.santa(RED), arms: ['down', 'up'] }) + d('beard', path('M38 218q18 6 36 0 2 26-18 30-20-4-18-30Z', '#fff'), ''),
  line('M224 216l-12-26M218 202l-14-4M252 216l12-26M258 202l14-4', '#F2C478', 5) + critter(238, 286, { color: '#C98552', ears: 'none', nose: INK }) + d('nose', circle(238, 234, 8, RED)),
  d('milk', cup(302, 284, '#fff') + ellipse(330, 281, 13, 5, '#C98552')),
  critter(366, 286, { color: '#C3CAD9', scale: 0.7, hat: d('cathat', hat.santa(GRN), '') }),
].join('');

const newyear = (d) => [
  bg('#E8483F'),
  fill('#D93C34', [[60, 60], [200, 30], [340, 70], [130, 150], [280, 150]].map(([x, y]) => circle(x, y, 34, '#D93C34')).join('')),
  lantern(48, 62, RED, 1.05) + lantern(352, 62, d('lantern', RED, ORG), 1.05),
  rect(150, 22, 100, 38, YEL, 4) + text(200, 50, 28, INK, '新年'),
  at(110, 84, `<g transform="rotate(45)">${rect(-24, -24, 48, 48, '#FF6B5E', 2)}</g>` + text(0, 11, 30, YEL, '春')) + d('knot', at(292, 96, `<g transform="rotate(45)">${rect(-15, -15, 30, 30, YEL, 3)}</g>` + line('M0 22v24M-7 22v18M7 22v18', YEL, 4))),
  // 舞獅
  path('M150 246q-6-74 10-104 40-40 84 0 14 34 8 104-24 12-50 12t-52-12Z', ORG),
  circle(168, 136, 13, YEL) + circle(236, 136, 13, YEL) + d('horn', path('M202 86l-13 32h26Z', GRN)) + ellipse(180, 164, 19, 21, '#fff') + ellipse(224, 164, 19, 21, '#fff') + dot(182, 166, 9) + d('lioneye', dot(222, 166, 9), line('M212 166q10 8 22 0', INK, 5)),
  circle(202, 190, 11, RED) + path('M160 206q42 16 84 0v24q-42 26-84 0Z', d('mouth', INK, RED)) + rect(176, 211, 14, 11, '#fff', 2) + rect(214, 211, 14, 11, '#fff', 2) + line('M156 236q46 30 92 0', '#fff', 8),
  floor(262, '#FFC46B'),
  kid(70, 286, { shirt: YEL, pants: RED, arms: ['down', 'out'], style: 'bun' }) + d('envelope', rect(96, 224, 24, 34, '#FF2E4D', 3) + circle(108, 241, 5, YEL)),
  kid(322, 286, { shirt: SKY, pants: RED, arms: ['out', 'down'], hat: d('hat', '', hat.cap(GRN)) }),
  // 鞭炮
  line('M380 116V226', INK, 3) + [0, 1, 2, 3].map((i) => rect(364, 128 + i * 24, 14, 18, '#FF2E4D', 2) + rect(382, 134 + i * 24, 14, 18, '#FF2E4D', 2)).join('') + d('spark', star(380, 240, 16, YEL)),
  // 橘子、元寶、年糕
  circle(138, 284, 13, ORG) + circle(162, 284, 13, ORG) + d('orange', circle(150, 266, 13, ORG) + path('M150 254q8-8 14-4-4 8-14 4Z', GRN)),
  d('gold', path('M218 272q8 6 14-2 10-8 18 0 6 8 14 2-2 22-22 22t-24-22Z', YEL)),
  d('drum', rect(18, 262, 30, 28, RED, 4) + ellipse(33, 262, 16, 6, '#fff')),
  d('coin', circle(366, 280, 13, YEL) + rect(361, 275, 10, 10, RED)),
].join('');

const moonfest = (d) => [
  bg('#22336E'),
  specks([[30, 30], [90, 80], [340, 30], [380, 90], [320, 110], [60, 130]]),
  circle(200, 96, 78, '#FFE9A0') + d('rabbit', at(200, 118, path('M-9-30q-12-32-2-32t10 30ZM9-30q12-32 2-32t-10 30Z', '#E0BE62') + ellipse(0, -20, 18, 15, '#E0BE62') + ellipse(0, 6, 19, 18, '#E0BE62'))) + d('cloud', cloud(256, 132, 0.8)),
  d('lantern', lantern(48, 70, ORG)) + d('lantern2', lantern(352, 78, PNK), lantern(352, 78, GRN)),
  hill(196, '#3B6E55', 6),
  // 烤肉架
  path('M96 232h100l-14 34h-72Z', '#4A5478') + line('M116 266l-8 26M176 266l8 26', INK, 6) + line('M88 232h116', INK, 6),
  d('smoke', line('M126 188q-8-8 0-16M146 184q-8-8 0-16', '#C3CAD9', 5)),
  line('M100 220H140', BRN, 4) + rect(106, 212, 11, 14, '#C96A4A', 3) + rect(119, 212, 11, 14, d('skewer', GRN, YEL), 3) + d('corn', rect(150, 212, 42, 15, YEL, 7) + line('M160 212v15M170 212v15M180 212v15', INK, 2)),
  // 人
  kid(56, 282, { shirt: RED, arms: ['down', 'out'], hat: d('hat', '', path('M-21 9Q-27-24 0-22 27-24 21 9 0-12-21 9Z', GRN)) }),
  kid(330, 286, { shirt: YEL, style: 'long', arms: ['down', 'down'] }) + d('pomelo', at(330, 206, path('M-19 6Q-20-20 0-20T19 6L10-4 0 6-10-4Z', '#A6DE6A') + line('M0-20v-6', INK, 4))),
  // 桌子
  rect(214, 246, 82, 10, BRN, 3) + line('M224 256v34M286 256v34', INK, 6),
  circle(236, 238, 10, '#E8A860') + circle(258, 238, 10, '#E8A860') + d('cake', circle(247, 222, 10, '#E8A860')) + d('teapot', path('M272 246q-6-20 10-20t10 20Z', SKY) + circle(282, 222, 3, SKY)),
  critter(370, 292, { color: '#fff', ears: 'bunny', ear: d('ear', PNK, SKY), scale: 0.62 }),
  d('firefly', specks([[300, 166], [316, 154], [290, 182]], YEL, 5)),
  d('grass', line('M214 294v-20M206 294l-6-14M222 294l6-14', '#7CC74F', 5)),
].join('');

const dragonboat = (d) => [
  bg('#BFF0F2'),
  d('sun', sun(48, 46, 20)) + cloud(180, 36, 0.8),
  hill(104, '#8FCF8F', 14),
  d('temple', rect(296, 72, 60, 34, RED) + path('M284 76q20-6 24-24h36q4 18 24 24Z', YEL) + rect(316, 84, 20, 22, INK)),
  fill('#4CB8E8', rect(-5, 116, 410, 190, '#4CB8E8')) + line('M-5 116H405'),
  line('M50 148q8-6 16 0M330 146q8-6 16 0M190 138q8-6 16 0', '#fff', 4),
  d('duck', at(248, 146, path('M-20-10q14 6 20-6h6a11 11 0 1 1 12 12q-2 14-20 14t-18-20Z', '#fff') + path('M20-10l9 3-9 4Z', ORG) + dot(12, -9, 2.4))),
  // 選手
  [96, 154, 212].map((x, i) => kid(x, 240, { shirt: YEL, arms: ['down', 'out'], hat: i === 0 ? d('hat', path('M-20 7q20-10 40 0v6q-20-10-40 0Z', RED), '') : i === 1 ? '' : path('M-20 7q20-10 40 0v6q-20-10-40 0Z', RED), scale: 0.95, style: i === 1 ? d('hair', 'bun', 'pig') : 'short' })).join(''),
  d('drum', rect(258, 178, 36, 36, RED, 5) + ellipse(276, 178, 19, 7, '#fff')),
  // 龍舟
  path('M44 206q8 14 30 14h222q26 0 34-34h22q-4 74-64 74H88q-44 0-44-54Z', RED) + line('M80 238H290', YEL, 5) + [100, 140, 180, 220, 260].map((x, i) => (i === 4 ? d('scale', star(x, 238, 10, '#fff'), circle(x, 238, 5, '#fff')) : circle(x, 238, 5, '#fff'))).join(''),
  path('M44 208q-26-6-26-34 14 4 18 16 0-18 10-22 10 16 6 40Z', d('tail', GRN, PUR)),
  path('M322 190q-10-44 26-46 40 0 42 26-6 10-26 10l-8 14Z', GRN) + path('M330 150l-10-22 20 16ZM346 144l0-22 14 22Z', YEL) + circle(350, 160, 7, '#fff') + dot(352, 160) + d('tongue', path('M378 178q14 6 18 20-16 2-24-16Z', '#FF2E4D')),
  // 槳
  line('M122 206L108 276M180 206L166 276M238 206L224 276', INK, 9) + line('M122 206L108 276M180 206L166 276M238 206L224 276', BRN, 4) + ellipse(107, 278, 8, 15, YEL) + ellipse(165, 278, 8, 15, d('paddle', YEL, PNK)) + ellipse(223, 278, 8, 15, YEL),
  // 粽子和魚
  d('zongzi', at(38, 278, path('M0-26L24 12H-24Z', '#4C9A62') + line('M-14-4h28M-6-14l12 24', '#fff', 3))),
  d('fish', fish(320, 280, ORG)),
  d('lotus', path('M366 256q-18-8-14-22 10 2 14 10 4-8 14-10 4 14-14 22Z', PNK)),
].join('');

const halloween = (d) => [
  bg('#4A2C7A'),
  circle(318, 62, 40, '#FFE27A') + d('witch', path('M284 72l60-20M300 66l6-22 14 12Z', INK) + circle(308, 42, 7, '#A6DE6A') + path('M299 38l10-22 8 18Z', INK)),
  specks([[30, 50], [150, 30], [220, 60], [380, 130], [120, 110]]),
  d('bat', path('M70 60q-14-16-30-4 10 2 10 12 8-6 14 2h12q6-8 14-2 0-10 10-12-16-12-30 4Z', '#1D1440')),
  // 鬼屋
  path('M70 214V122h36V84h58v38h40v92Z', '#6E5AA8') + path('M96 88l39-46 39 46ZM60 126l28-28 22 28ZM164 126l22-28 28 28Z', INK),
  rect(122, 98, 26, 24, YEL, 3) + d('cross', line('M135 98v24M122 110h26')) + rect(80, 142, 22, 26, d('win', YEL, GRN), 3) + rect(170, 142, 22, 26, YEL, 3) + path('M116 214v-42q20-22 40 0v42Z', DRK),
  d('ghost', path('M224 196v-40q0-24 22-24t22 24v40l-11-8-11 8-11-8Z', '#fff') + dot(239, 156, 4) + dot(254, 156, 4) + circle(246, 168, 4, INK)),
  hill(210, '#5D8A4A', 6),
  path('M350 222l4-60-22-28 24 14 6-32 8 36 24-12-22 26 4 56Z', '#2B1B4D') + d('spider', line('M344 134v18', '#fff', 2) + circle(344, 162, 10, INK) + line('M334 158l-9-6M334 165l-9 5M354 158l9-6M354 165l9 5', INK) + dot(344, 162) + fill('#fff', circle(341, 160, 2.5, '#fff') + circle(347, 160, 2.5, '#fff'))),
  // 南瓜
  at(202, 268, ellipse(0, 0, 40, 28, ORG) + ellipse(0, 0, 18, 28, ORG) + line('M0-28v-10', GRN, 8) + d('pumpkin', path('M-22-6l8-12 8 12ZM6-6l8-12 8 12ZM-24 6q24 12 48 0-6 18-24 18T-24 6Z', INK), path('M-24 6q24 12 48 0-6 18-24 18T-24 6Z', INK) + line('M-22-8h16M6-8h16', INK, 6))),
  // 小孩
  kid(56, 286, { shirt: '#4A5478', pants: INK, hat: d('hat', hat.wizard(PUR), hat.crown(YEL)), arms: ['down', 'out'], style: 'long' }) + d('bucket', path('M84 246h28l-4 24H88Z', ORG) + line('M84 246q14-16 28 0')),
  kid(286, 288, { shirt: '#fff', pants: '#fff', skin: '#D9F7B8', hair: INK, arms: ['out', 'out'], badge: line('M-14-44h28M-14-34h28M-14-24h28', '#A7B0C8', 2) }) + d('scar', line('M276 210l16-4M280 204l2 8M288 202l2 8', RED)),
  critter(356, 288, { color: '#2B2250', belly: '#4A3B78', nose: PNK, scale: 0.8, eyes: specks([[-10, -58], [10, -58]], YEL, 6) + dot(-10, -58) + dot(10, -58) }) + d('bow', path('M356 258l-13-8v16ZM356 258l13-8v16Z', ORG)),
  d('candy', circle(130, 284, 9, PNK) + path('M121 284l-12-7v14ZM139 284l12-7v14Z', PNK)),
].join('');

const skylantern = (x, y, c, s = 1, mark = '') => at(x, y, path('M-20 18L-26-18q26-18 52 0L20 18Z', c) + ellipse(0, 18, 20, 5, '#FFE27A') + mark, `scale(${s})`);

const lanterns = (d) => [
  bg('#1F2A66'),
  specks([[20, 20], [150, 20], [250, 40], [390, 40], [20, 140], [200, 130], [300, 24]]),
  d('moon', moon(362, 44, 0.8)),
  skylantern(66, 62, ORG, 1.1, d('mark', heart(0, -4, '#fff'), star(0, -4, 9, '#fff'))) + d('small', skylantern(150, 92, YEL, 0.6)) + skylantern(222, 66, d('color', RED, PUR), 1) + skylantern(300, 98, ORG, 0.7) + d('far', skylantern(112, 24, RED, 0.45)),
  path('M-6 196Q50 116 120 170T260 150 406 190V306H-6Z', '#2F4F7F') + hill(206, '#3B6E55', 8),
  // 房子
  rect(300, 150, 76, 62, '#8A5230') + path('M288 154q26-6 32-24h36q6 18 32 24Z', RED) + rect(326, 176, 24, 36, YEL, 2) + d('red', lantern(306, 184, RED, 0.45) + lantern(370, 184, RED, 0.45), lantern(306, 184, RED, 0.45)),
  // 大天燈
  at(196, 228, path('M-46 34L-56-46Q0-84 56-46L46 34Z', PNK) + ellipse(0, 34, 46, 9, '#FFE27A') + face(0, -14, 16, 'M-9 10Q0 20 9 10') + d('bigstar', star(0, -44, 10, YEL))),
  kid(118, 288, { shirt: GRN, arms: ['down', 'out'], hat: d('hat', '', hat.beanie(BLU)) }),
  kid(276, 288, { shirt: YEL, style: 'pig', arms: ['out', 'down'] }),
  d('brush', line('M40 292L62 256', INK, 9) + line('M40 292L62 256', YEL, 4) + path('M62 260l-6-10 14-10 2 14Z', INK)),
  d('cat', critter(30, 234, { color: '#fff', scale: 0.6, nose: PNK })),
  d('dog', critter(330, 290, { color: ORG, ears: 'dog', ear: DRK, scale: 0.75 })),
  d('sparkler', line('M384 280v-30', '#C3CAD9', 3) + star(384, 242, 13, YEL, 0.35)),
].join('');

const nightmarket = (d) => [
  bg('#2B2560'),
  specks([[20, 20], [120, 14], [280, 20], [390, 16]]),
  line('M0 40Q100 62 200 40T400 40') + [[30, 58], [90, 66], [150, 62], [250, 48], [310, 46], [370, 56]].map(([x, y], i) => lantern(x, y + 4, i === 1 ? d('lantern', RED, GRN) : RED, 0.5)).join('') + d('bulb', circle(200, 56, 9, YEL)),
  // 攤位一：珍珠奶茶
  rect(18, 118, 112, 112, '#F2C478') + path('M10 92h128v24q-10 12-21 0-11 12-21 0-11 12-22 0-11 12-21 0-11 12-22 0-10 12-21 0Z', PNK) + rect(12, 180, 124, 54, BRN, 3),
  kid(74, 214, { shirt: GRN, style: 'pig', scale: 0.85, hat: d('hat', hat.cap(YEL), '') }) + rect(12, 180, 124, 54, BRN, 3),
  d('tea', cup(34, 178, '#E8B98A') + line('M36 154l4-16', RED, 4)) + cup(114, 178, '#E8B98A') + line('M116 154l4-16', RED, 4) + rect(48, 192, 52, 32, '#fff', 3) + cup(74, 220, '#E8B98A') + specks([[70, 214], [78, 214], [74, 207]], INK, 2.8),
  // 攤位二：烤香腸
  rect(150, 118, 106, 112, '#D9DDF2') + path('M142 92h122v24q-10 12-20 0-10 12-20 0-10 12-21 0-10 12-20 0-10 12-20 0-10 12-21 0Z', YEL),
  kid(203, 214, { shirt: '#fff', scale: 0.85, hat: path('M-20 7q20-10 40 0v6q-20-10-40 0Z', RED) }) + rect(144, 180, 118, 54, ORG, 3) + d('sausage', rect(156, 164, 32, 13, '#C9402E', 7) + line('M188 170h10', BRN, 4)) + rect(218, 164, 32, 13, '#C9402E', 7) + d('sign', star(203, 208, 14, YEL), heart(203, 208, RED)),
  // 攤位三：撈金魚
  kid(352, 190, { shirt: PUR, arms: ['out', 'down'], scale: 0.8 }),
  rect(284, 196, 106, 42, BLU, 5) + ellipse(337, 196, 53, 13, SKY) + d('goldfish', fish(322, 196, ORG, 1, '', 0.6)) + fish(358, 198, RED, -1, '', 0.6),
  d('net', circle(306, 158, 12, '#fff') + line('M318 156l10-2', INK, 5)),
  floor(238, '#5A5490'),
  // 逛街的人
  kid(58, 292, { shirt: RED, arms: ['down', 'up'], scale: 0.95, pants: INK }) + d('candy', line('M84 230V206', BRN, 4) + circle(84, 212, 7, RED) + circle(84, 198, 7, RED)),
  critter(148, 292, { color: '#E8B06A', ears: 'dog', ear: DRK, scale: 0.75, extra: d('scarf', line('M-16-36q16 10 32 0', GRN, 7)) }),
  kid(240, 294, { shirt: SKY, style: 'bun', arms: ['down', 'hold'], scale: 0.95 }),
  d('ball', circle(306, 280, 12, YEL) + line('M298 274q8 6 16 0', RED)),
  d('stool', rect(346, 262, 38, 9, RED, 3) + line('M352 271v20M378 271v20', RED, 6)),
].join('');

const icecream = (d) => [
  bg('#C9F2EE'),
  d('sun', sun(350, 44, 20)) + cloud(70, 44, 0.8),
  tree(30, 200, 1, '#7DD49A') + tree(376, 200, 0.9, '#7DD49A'),
  hill(186, '#A6E3B5', 5),
  floor(246, '#D9C9EE'),
  // 冰淇淋車
  rect(74, 108, 216, 134, PNK, 16) + rect(290, 156, 60, 86, PNK, 12) + rect(300, 166, 40, 32, '#D8F6FF', 4),
  path('M74 186h276v28H74Z', '#fff') + rect(98, 126, 132, 56, '#FFF3D6', 4),
  kid(160, 212, { shirt: '#fff', scale: 0.75, arms: ['down', 'up'], hat: d('hat', hat.cap(SKY), hat.chef()) }) + rect(90, 180, 148, 10, YEL, 3) + path('M74 191h216v23H74Z', '#fff'),
  path('M86 118h156v14q-13 12-26 0-13 12-26 0-13 12-26 0-13 12-26 0-13 12-26 0-13 12-26 0Z', '#fff') + path('M112 118h26v14q-13 12-26 0ZM164 118h26v14q-13 12-26 0Z', RED) + path('M216 118h26v14q-13 12-26 0Z', d('awning', RED, BLU)),
  // 車頂大冰淇淋
  path('M156 106l22-62h-44Z', '#E8A860') + circle(156, 36, 26, d('scoop', '#FFF3A8', '#C9A0E8')) + circle(156, 8, 8, RED),
  d('note', line('M232 92V68l18-5v24', INK, 4) + dot(227, 93, 5) + dot(245, 88, 5)),
  d('menu', rect(248, 126, 32, 48, INK, 3) + line('M255 138h18M255 148h18M255 158h10', '#fff')),
  wheel(122, 246, 19) + wheel(306, 246, 19, d('hub', '#fff', YEL)) + d('headlight', circle(346, 222, 8, YEL)),
  d('emblem', heart(216, 228, RED), star(216, 226, 10, YEL)),
  // 客人
  kid(46, 290, { shirt: ORG, style: 'pig', arms: ['down', 'out'] }) + d('cone', path('M72 240l8 26 8-26Z', '#E8A860') + circle(80, 232, 12, SKY)),
  critter(196, 294, { color: '#fff', ears: 'bear', belly: '#E3F1FC', scale: 0.72, tail: false }) + d('popsicle', rect(222, 246, 17, 28, GRN, 7) + line('M230 274v10', BRN, 5)),
  d('puddle', path('M128 290q4-10 18-8 14-4 16 8Z', PNK)),
  d('bird', bird(368, 284, YEL)),
  d('butterfly', butterfly(278, 60, PUR)),
].join('');

const bakery = (d) => [
  bg('#FFE9D0'),
  stripes('#FFDFBC', 20),
  rect(112, 12, 176, 38, DRK, 8) + text(200, 40, 27, '#FFE27A', '麵包店') + d('signheart', heart(136, 30, RED) + heart(264, 30, RED), heart(136, 30, RED)),
  // 層架
  rect(18, 66, 164, 10, BRN) + rect(18, 128, 164, 10, BRN) + line('M24 66V138M176 66V138', INK, 5),
  path('M30 126q0-24 22-24t22 24Z', '#E8A860') + d('scores', line('M40 113l6 9M51 110l6 9M62 113l5 8', INK)) + circle(104, 114, 13, '#E8A860') + d('donut', circle(104, 114, 6, PNK)) + d('croissant', path('M130 126q2-22 22-22t22 22q-8 0-10-6-12-8-24 0-2 6-10 6Z', '#D98E4A')),
  d('jam', rect(36, 46, 18, 20, RED, 3) + rect(34, 40, 22, 8, '#fff', 2)) + rect(66, 46, 18, 20, YEL, 3) + rect(64, 40, 22, 8, '#fff', 2),
  // 烤箱
  rect(224, 66, 152, 96, '#C3CAD9', 6) + rect(238, 90, 92, 56, INK, 4) + rect(244, 96, 80, 44, ORG, 2) + d('baking', path('M252 138q0-18 14-18t14 18ZM290 138q0-18 14-18t14 18Z', '#FFD9A0'), path('M252 138q0-18 14-18t14 18Z', '#FFD9A0')) + circle(354, 92, 9, d('dial', RED, GRN)) + circle(354, 118, 9, '#fff'),
  kid(210, 242, { shirt: '#fff', arms: ['down', 'up'], hat: hat.chef() }) + d('mustache', path('M210 180q-14-4-14 4 8 4 14-2 6 6 14 2 0-8-14-4Z', INK)),
  d('pin', at(136, 187, rect(-7, -20, 14, 40, BRN, 5) + line('M0-20v-8M0 20v8', INK, 6), 'rotate(90)')),
  // 玻璃櫃
  rect(20, 196, 360, 14, '#fff', 3) + rect(28, 210, 344, 66, '#D8F6FF') + line('M28 244H372'),
  d('macaron', rect(40, 232, 24, 10, PUR, 5) + rect(40, 220, 24, 10, PUR, 5)) + rect(76, 232, 24, 10, GRN, 5) + rect(76, 220, 24, 10, GRN, 5) + d('tart', path('M116 230h30l-6 13h-18Z', '#E8A860') + ellipse(131, 229, 15, 5, YEL)) + path('M160 230h30l-6 13h-18Z', '#E8A860') + ellipse(175, 229, 15, 5, YEL),
  path('M212 243v-18l34-6v24Z', '#FFF3D6') + line('M212 234h34', RED, 4) + d('berry', circle(230, 215, 6, RED)) + rect(268, 222, 38, 21, DRK, 3) + d('choco', star(287, 232, 8, YEL), heart(287, 232, PNK)) + rect(322, 222, 38, 21, PNK, 3),
  floor(276, '#C98552'),
  // 櫃檯上
  d('basket', path('M288 196l-6-22h60l-6 22Z', BRN) + path('M292 174l4-22 12-2 2 24ZM314 174l2-26 12 2-2 24Z', '#E8A860')),
  d('flowers', at(56, 196, flower(0, -20, PNK) + path('M-9-26H9L7 0H-7Z', SKY))),
  d('mouse', at(120, 298, path('M-22 0q2-18 20-18 12 0 18 18Z', '#C3CAD9') + circle(-6, -18, 6, PNK) + dot(8, -7, 2))),
  d('coin', circle(260, 288, 9, YEL)),
].join('');

export const FESTIVAL = [
  { id: 'christmas', name: '聖誕節', bg: '#E59A86', draw: christmas, diffs: [D('window', 62, 72, 21, '窗外的月亮'), D('fire', 328, 220, 20, '爐火'), D('sock', 300, 137, 25, '聖誕襪的顏色'), D('candle', 295, 77, 30, '蠟燭'), D('clock', 364, 79, 25, '時鐘'), D('star', 160, 54, 25, '樹頂的星星'), D('ornament', 180, 155, 20, '紫色的吊飾'), D('cane', 170, 195, 21, '拐杖糖'), D('ribbon', 125, 255, 31, '緞帶的顏色'), D('gift', 180, 262, 29, '小禮物'), D('beard', 56, 233, 25, '聖誕老公公的鬍子'), D('nose', 238, 234, 20, '麋鹿的紅鼻子'), D('milk', 317, 273, 33, '牛奶和餅乾'), D('cathat', 370, 230, 24, '貓咪的帽子')] },
  { id: 'newyear', name: '過新年', bg: '#FFA08F', draw: newyear, diffs: [D('lantern', 352, 62, 29, '燈籠的顏色'), D('knot', 292, 109, 40, '吊飾'), D('horn', 202, 102, 23, '舞獅的角'), D('lioneye', 223, 166, 20, '舞獅的眼睛'), D('mouth', 202, 225, 46, '舞獅的嘴巴'), D('envelope', 108, 241, 24, '紅包'), D('hat', 328, 199, 30, '帽子'), D('spark', 380, 239, 22, '鞭炮的火花'), D('orange', 150, 264, 22, '橘子'), D('gold', 241, 280, 30, '元寶'), D('drum', 33, 273, 24, '鼓'), D('coin', 366, 280, 20, '金幣')] },
  { id: 'moonfest', name: '中秋節', bg: '#8496D6', draw: moonfest, diffs: [D('rabbit', 200, 99, 50, '月亮上的兔子'), D('cloud', 252, 126, 35, '雲'), D('lantern', 48, 70, 29, '燈籠'), D('lantern2', 352, 78, 29, '燈籠的顏色'), D('smoke', 134, 178, 20, '烤肉的煙'), D('skewer', 124, 219, 20, '烤肉串的青椒'), D('corn', 171, 219, 27, '玉米'), D('hat', 56, 190, 28, '柚子帽'), D('pomelo', 330, 200, 25, '女生的柚子帽'), D('cake', 247, 222, 20, '月餅'), D('teapot', 282, 233, 20, '茶壺'), D('ear', 370, 235, 20, '兔子耳朵的顏色'), D('firefly', 303, 168, 24, '螢火蟲'), D('grass', 214, 284, 22, '草')] },
  { id: 'dragonboat', name: '划龍舟', bg: '#9EDDEB', draw: dragonboat, diffs: [D('sun', 48, 46, 43, '太陽'), D('temple', 326, 79, 49, '廟'), D('duck', 252, 138, 31, '鴨子'), D('hat', 96, 165, 26, '頭巾'), D('hair', 154, 163, 37, '髮型'), D('drum', 276, 192, 28, '鼓'), D('scale', 260, 237, 20, '船身的星星'), D('tail', 35, 188, 23, '龍尾巴的顏色'), D('tongue', 384, 188, 20, '龍的舌頭'), D('paddle', 165, 278, 20, '船槳的顏色'), D('zongzi', 38, 271, 31, '粽子'), D('fish', 314, 280, 37, '魚'), D('lotus', 366, 245, 21, '荷花')] },
  { id: 'halloween', name: '萬聖節', bg: '#A58BDB', draw: halloween, diffs: [D('witch', 314, 44, 37, '月亮前的巫婆'), D('bat', 70, 60, 36, '蝙蝠'), D('cross', 135, 110, 20, '窗戶的窗格'), D('win', 91, 155, 20, '窗戶的顏色'), D('ghost', 246, 164, 38, '幽靈'), D('spider', 338, 153, 25, '蜘蛛'), D('pumpkin', 202, 256, 30, '南瓜的眼睛'), D('hat', 56, 189, 33, '帽子'), D('bucket', 98, 254, 23, '南瓜桶'), D('scar', 284, 207, 20, '頭上的縫線'), D('bow', 356, 255, 20, '黑貓的蝴蝶結'), D('candy', 130, 284, 28, '糖果')] },
  { id: 'lanterns', name: '放天燈', bg: '#8090D6', draw: lanterns, diffs: [D('moon', 364, 44, 22, '月亮'), D('mark', 66, 57, 20, '天燈的圖案'), D('small', 150, 90, 20, '小天燈'), D('color', 222, 60, 30, '天燈的顏色'), D('far', 112, 23, 20, '遠方的天燈'), D('red', 370, 184, 23, '房子的燈籠'), D('hat', 118, 198, 27, '帽子'), D('brush', 54, 267, 33, '毛筆'), D('cat', 34, 209, 32, '白貓'), D('dog', 332, 262, 36, '小狗'), D('sparkler', 384, 255, 32, '仙女棒'), D('bigstar', 196, 183, 20, '大天燈的星星')] },
  { id: 'nightmarket', name: '逛夜市', bg: '#8F88D6', draw: nightmarket, diffs: [D('lantern', 90, 70, 20, '燈籠的顏色'), D('bulb', 200, 56, 20, '燈泡'), D('hat', 79, 140, 27, '老闆的帽子'), D('tea', 33, 157, 26, '珍珠奶茶'), D('sausage', 177, 170, 28, '烤香腸'), D('sign', 203, 206, 20, '攤位的圖案'), D('goldfish', 318, 196, 24, '金魚'), D('net', 313, 158, 23, '撈魚網'), D('candy', 84, 210, 26, '糖葫蘆'), D('scarf', 148, 267, 20, '小狗的圍巾'), D('ball', 306, 280, 20, '球'), D('stool', 365, 277, 26, '椅子')] },
  { id: 'icecream', name: '冰淇淋車', bg: '#A5E3DC', draw: icecream, diffs: [D('sun', 350, 44, 43, '太陽'), D('hat', 163, 147, 26, '老闆的帽子'), D('awning', 229, 128, 20, '遮雨棚的顏色'), D('scoop', 156, 37, 30, '大冰淇淋的口味'), D('note', 237, 79, 23, '音符'), D('menu', 264, 150, 31, '菜單'), D('hub', 306, 246, 20, '輪子的顏色'), D('headlight', 346, 222, 20, '車燈'), D('emblem', 216, 227, 20, '車身的圖案'), D('cone', 80, 243, 30, '冰淇淋'), D('popsicle', 230, 265, 26, '冰棒'), D('puddle', 145, 285, 24, '融化的冰淇淋'), D('bird', 366, 284, 35, '小鳥'), D('butterfly', 278, 57, 30, '蝴蝶')] },
  { id: 'bakery', name: '香香麵包店', bg: '#FFCF9F', draw: bakery, diffs: [D('signheart', 264, 32, 20, '招牌的愛心'), D('scores', 53, 116, 20, '麵包的紋路'), D('donut', 104, 114, 20, '甜甜圈的洞'), D('croissant', 151, 114, 28, '可頌'), D('jam', 45, 53, 20, '果醬'), D('baking', 304, 128, 21, '烤箱裡的麵包'), D('dial', 354, 92, 20, '烤箱按鈕的顏色'), D('mustache', 210, 182, 20, '師傅的鬍子'), D('pin', 136, 186, 36, '擀麵棍'), D('macaron', 52, 230, 20, '馬卡龍'), D('tart', 131, 232, 22, '蛋塔'), D('berry', 230, 214, 20, '蛋糕的草莓'), D('choco', 287, 232, 20, '巧克力蛋糕的圖案'), D('basket', 312, 172, 37, '麵包籃'), D('flowers', 56, 166, 36, '花瓶'), D('mouse', 117, 286, 26, '老鼠'), D('coin', 260, 288, 20, '硬幣')] },
];
