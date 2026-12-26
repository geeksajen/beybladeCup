// 生活日常
import { INK, RED, ORG, YEL, GRN, SKY, BLU, PUR, PNK, BRN, DRK, fill, circle, ellipse, rect, path, line, at, dot, star, heart, face, cloud, bg, floor, stripes, specks, hat, kid, critter, fish, butterfly, sun, moon, tree, pine, wheel, gift, pane, books, bottle, cup, ball, D } from './art.js';

const classroom = (d) => [
  bg('#FFF0C9'),
  rect(66, 26, 206, 104, '#2F7D5B', 4),
  line('M80 48v16M92 56h14M99 49v14M126 48q16-2 12 8t-14 12h18M158 52h16M158 62h16', '#fff', 4),
  d('sum', line('M192 48h16q-2 10-10 10 10 0 10 8t-16 6', '#fff', 4)),
  d('drawing', line('M96 112V96l16-14 16 14v16Z', YEL, 4), line('M112 82a14 14 0 1 0 1 0M106 94v2M118 94v2M106 102q6 5 12 0', YEL, 4)),
  line('M160 110q14-20 28 0t28 0 28 0', '#fff', 3),
  rect(60, 130, 218, 8, BRN, 2) + d('chalk', rect(206, 122, 24, 9, RED, 2)),
  circle(330, 52, 27, '#fff') + line('M330 52V34', INK, 4) + d('clock', line('M330 52h14', INK, 4), line('M330 52l-10 10', INK, 4)),
  rect(16, 40, 34, 44, d('poster', SKY, PNK), 2) + star(33, 62, 11, YEL),
  floor(212, '#E8B884'),
  kid(330, 222, { shirt: PUR, style: 'bun', arms: ['up', 'down'], pants: INK }) + d('glasses', circle(323, 154, 7, 'none') + circle(338, 154, 7, 'none')),
  // 課桌
  kid(84, 262, { shirt: RED, arms: ['down', 'up'] }),
  kid(196, 262, { shirt: GRN, style: d('hair', 'pig', 'long'), hair: '#E8A33D' }),
  rect(36, 232, 96, 12, BRN, 3) + line('M46 244v44M122 244v44', INK, 7) + rect(148, 232, 96, 12, BRN, 3) + line('M158 244v44M234 244v44', INK, 7),
  d('book', path('M56 232v-14q12-6 22 0 10-6 22 0v14q-12-6-22 0-10-6-22 0Z', '#fff')),
  d('apple', circle(234, 222, 9, RED) + line('M234 213q0-6 5-8', '#1C8C6B')),
  rect(282, 240, 40, 44, d('bag', BLU, ORG), 10) + rect(289, 260, 26, 16, YEL, 4),
  rect(352, 236, 30, 30, SKY, 2) + d('plant', path('M367 236q-24-10-18-32 16 6 18 22 0-20 14-26 8 20-14 36Z', GRN)),
].join('');

const bedroom = (d) => [
  bg('#CFC4FF'),
  specks([[40, 150], [120, 130], [200, 36], [380, 140], [250, 120], [16, 60]], '#E6DFFF', 5),
  pane(32, 28, 84, 78, '#2E3A87', moon(74, 66, 0.8) + d('stars', star(98, 46, 7, YEL) + star(48, 90, 7, YEL))),
  d('bunting', path('M150 24h22l-11 18ZM180 24h22l-11 18ZM210 24h22l-11 18Z', PNK)) + line('M140 24H244'),
  rect(272, 60, 112, 8, BRN) + books(280, 60, [RED, YEL, GRN]) + d('rocket', path('M334 60V34q8-18 16 0v26Z', '#fff') + path('M334 50l-8 10h8ZM350 50l8 10h-8Z', RED)),
  floor(222, '#A98FE0'),
  // 床
  rect(30, 124, 16, 138, BRN, 6) + rect(226, 170, 14, 92, BRN, 6),
  rect(44, 200, 184, 48, '#fff', 6),
  rect(50, 176, 64, 28, YEL, 12),
  circle(98, 172, 20, '#FFD8B5') + path('M79 172q-2-22 19-22t19 22q-7-10-19-10t-19 10Z', '#5B3A26') + d('eyes', line('M88 173q4 4 8 0M102 173q4 4 8 0'), dot(91, 173) + dot(106, 173)) + line('M95 181q4 4 8 0'),
  path('M112 196q60-24 116 0v52H112Z', BLU) + d('blanket', star(142, 222, 10, YEL) + star(172, 214, 10, YEL) + star(202, 224, 10, YEL), heart(142, 222, YEL) + heart(172, 214, YEL) + heart(202, 224, YEL)),
  critter(268, 282, { color: '#C98552', ears: 'bear', belly: '#F2D3AE', tail: false, extra: d('bow', path('M0-36l-13-8v16ZM0-36l13-8v16Z', RED)) }),
  // 床頭櫃和檯燈
  rect(312, 190, 66, 78, BRN, 4) + line('M312 228h66') + circle(345, 210, 4, YEL) + circle(345, 248, 4, YEL),
  line('M345 190v-34', INK, 6) + path('M322 158l10-34h26l10 34Z', d('lamp', YEL, PNK)),
  d('alarm', circle(362, 178, 12, '#fff') + line('M362 178v-7M362 178h5', INK, 2)),
  ellipse(130, 280, 74, 14, PNK),
  d('slipper', ellipse(114, 278, 15, 7, GRN) + ellipse(146, 280, 15, 7, GRN)),
  ball(32, 282, 13, d('ball', RED, GRN), '#fff'),
].join('');

const kitchen = (d) => [
  bg('#C8F0E8'),
  fill('#B4E6DC', [0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((j) => rect(i * 80 + (j % 2) * 40, j * 56, 40, 56, '#B4E6DC')).join('')).join('')),
  // 冰箱
  rect(18, 66, 88, 196, '#fff', 8) + line('M18 128h88') + line('M94 90v24M94 142v34', INK, 6),
  d('magnet', heart(44, 96, RED), star(44, 96, 11, YEL)) + d('note', rect(36, 146, 32, 30, YEL, 1) + line('M42 156h20M42 166h14', INK, 2)),
  // 吊架
  line('M128 36H262', INK, 6),
  line('M146 36v20', INK) + circle(146, 70, 15, '#8C99CC') + line('M190 36v26', INK) + d('spatula', rect(181, 60, 18, 28, '#C3CAD9', 4), ellipse(190, 72, 10, 13, '#C3CAD9')) + d('ladle', line('M234 36v32', INK) + path('M220 68h28q0 18-14 18t-14-18Z', ORG)),
  pane(294, 30, 82, 74, '#BFE9FF', sun(335, 67, 12)),
  floor(262, '#F2C478'),
  // 流理台和爐子
  rect(116, 176, 284, 14, '#fff', 3) + rect(122, 190, 278, 84, SKY),
  rect(140, 198, 74, 68, '#34406E', 6) + rect(150, 216, 54, 40, ORG, 4) + d('oven', path('M160 250q-4-22 17-22t17 22Z', YEL), circle(177, 236, 11, RED)),
  [152, 202].map((x) => circle(x, 206, 4, '#fff')).join('') + circle(177, 206, 4, RED),
  rect(150, 142, 56, 34, RED, 5) + line('M150 154h-14M206 154h14', INK, 7) + rect(146, 134, 64, 9, '#C3CAD9', 4),
  d('steam', line('M164 122q-8-8 0-16M180 122q-8-8 0-16M196 122q-8-8 0-16', '#fff', 5)),
  // 小廚師
  kid(272, 270, { shirt: '#fff', arms: ['down', 'up'], hat: hat.chef(), badge: d('apron', rect(-8, -36, 16, 14, RED, 3), rect(-8, -36, 16, 14, GRN, 3)) }),
  d('whisk', line('M301 208V194', INK, 6) + ellipse(301, 178, 9, 15, '#fff') + line('M301 164v28', INK, 2)),
  // 料理台上
  path('M322 176q0-24 6-24h36q6 0 6 24Z', '#fff') + d('eggs', ellipse(338, 148, 8, 10, '#FFE0C2') + ellipse(354, 148, 8, 10, '#FFE0C2')),
  d('carrot', path('M372 208l-34 16 8 10Z', ORG) + line('M374 206l12-8M376 212l12 0', '#1C8C6B', 4)),
  critter(66, 290, { color: '#C3CAD9', scale: 0.55 }) + d('milk', cup(118, 290, '#fff')),
].join('');

const bathroom = (d) => [
  bg('#BDEBFF'),
  line('M0 40H400M0 80H400M0 120H400M0 160H400M0 200H400', '#A3DDF7', 3) + line([40, 100, 160, 220, 280, 340].map((x) => `M${x} 0V226`).join(''), '#A3DDF7', 3),
  rect(278, 30, 88, 96, '#E8F8FF', 40) + line('M300 64l18-18M306 78l28-28', '#fff', 5),
  pane(28, 30, 70, 56, '#9FE3FF', d('cloud', cloud(64, 62, 0.6), '')),
  floor(226, '#8FCBEA'),
  // 蓮蓬頭
  line('M196 130V40h-34', INK, 8) + path('M136 56q0-20 22-20t22 20Z', '#C3CAD9') + d('water', line('M144 64v20M158 64v28M172 64v20', BLU, 4)),
  // 浴缸
  kid(140, 226, { hair: '#5B3A26', arms: ['up', 'up'], hat: d('duckcap', '', at(0, -2, ellipse(0, 0, 14, 8, YEL) + circle(9, -9, 7, YEL) + path('M15-10l8 2-8 3Z', ORG))) }),
  [[70, 180, 13], [96, 176, 17], [188, 176, 18], [214, 182, 12]].map(([x, y, r]) => circle(x, y, r, '#fff')).join(''),
  rect(44, 184, 194, 15, '#fff', 7) + path('M54 199H228q-2 58-38 58H92q-36 0-38-58Z', '#fff') + d('emblem', star(142, 230, 14, YEL), heart(142, 230, RED)),
  line('M96 258l-8 16M186 258l8 16', INK, 9),
  d('bubble', circle(226, 146, 12, '#fff') + circle(246, 128, 7, '#fff')) + circle(34, 150, 9, '#fff'),
  d('boat', path('M196 182h34l-7 10h-20Z', RED) + path('M212 180v-22l14 20Z', YEL)),
  // 洗手台
  rect(330, 176, 16, 84, '#fff') + path('M284 164h108q-6 28-54 28t-54-28Z', '#fff') + line('M338 164v-18h-14', INK, 7),
  d('brush', line('M372 162l4-36', INK, 8) + line('M372 162l4-36', RED, 3) + rect(367, 118, 13, 10, '#fff', 2)) + cup(372, 164, SKY),
  rect(290, 148, 22, 16, d('soap', GRN, YEL), 5),
  // 地上
  ellipse(120, 286, 62, 11, PNK),
  d('duck', path('M250 276q14 6 20-6h6a11 11 0 1 1 12 12q-2 12-20 12t-18-18Z', YEL) + dot(284, 266, 2.4) + path('M292 268l10 3-10 4Z', ORG)),
  d('towel', rect(246, 60, 26, 54, ORG, 2) + line('M246 100h26', '#fff', 5)),
  d('bottle', bottle(24, 262, PUR)) + rect(350, 262, 34, 28, '#fff', 4) + circle(367, 276, 6, '#C3CAD9'),
].join('');

const library = (d) => [
  bg('#F7DDB5'),
  rect(18, 22, 226, 168, BRN, 4) + rect(28, 32, 206, 44, DRK) + rect(28, 84, 206, 44, DRK) + rect(28, 136, 206, 44, DRK),
  books(34, 76, [RED, YEL, BLU, GRN, PUR, ORG], 12, 38) + d('globe', circle(134, 56, 14, SKY) + path('M126 48q8-8 12 0l-4 8-8 2Z', GRN) + line('M126 74h16', INK, 6)) + books(162, 76, [SKY, RED, YEL, '#fff', GRN], 12, 38),
  books(34, 128, [GRN, '#fff', RED], 12, 38) + d('gap', books(70, 128, [YEL, PUR], 12, 38)) + books(104, 128, [ORG, BLU, YEL], 12, 38) + at(166, 128, critter(0, 0, { color: '#A8703F', ears: d('toy', 'bear', 'bunny'), scale: 0.45 })) + books(190, 128, [PNK, SKY, RED], 12, 38),
  books(34, 180, [BLU, ORG, '#fff', PNK, RED], 12, 38) + d('stack', rect(112, 170, 50, 10, GRN) + rect(116, 160, 42, 10, YEL) + rect(112, 150, 48, 10, RED)) + books(180, 180, [YEL, GRN, PUR, BLU], 12, 38),
  pane(278, 34, 92, 80, '#BFE9FF', d('window', tree(324, 114, 0.7), pine(324, 114, 0.7))),
  floor(208, '#C98552'),
  ellipse(196, 268, 170, 26, RED),
  // 讀書的孩子們
  kid(84, 280, { shirt: YEL, style: 'long', pants: PUR, arms: ['hold', 'hold'] }) + d('cover', path('M60 256V234q12-6 24 0 12-6 24 0v22q-12-6-24 0-12-6-24 0Z', BLU), path('M60 256V234q12-6 24 0 12-6 24 0v22q-12-6-24 0-12-6-24 0Z', PNK)),
  critter(168, 284, { color: '#fff', ears: 'cat', belly: '#F2E6D8' }) + d('glasses', circle(158, 226, 8, 'none') + circle(178, 226, 8, 'none') + line('M166 226h4')),
  // 沙發
  path('M246 268V214q0-18 18-18h100q18 0 18 18v54Z', GRN) + rect(238, 230, 22, 44, GRN, 9) + rect(368, 230, 22, 44, GRN, 9) + rect(260, 246, 108, 24, '#7CE8BC', 6),
  kid(314, 290, { shirt: ORG, arms: ['down', 'hold'], scale: 0.95 }) + d('cocoa', cup(352, 244, RED)),
  line('M268 196V150', INK, 6) + path('M248 152l8-26h24l8 26Z', d('lamp', YEL, SKY)),
  d('butterfly', at(262, 18, butterfly(0, 0, PNK), 'scale(.7)')),
].join('');

const market = (d) => [
  bg('#FFF3D6'),
  [0, 1, 2, 3, 4, 5, 6, 7].map((i) => path(`M${i * 50} -4h50v30q-25 22-50 0Z`, i % 2 ? '#fff' : i === 4 ? d('awning', RED, YEL) : RED)).join(''),
  // 貨架
  rect(20, 62, 180, 118, '#fff', 4) + line('M20 120H200'),
  [36, 60, 84].map((x) => rect(x - 9, 88, 20, 32, ORG, 3)).join('') + d('can', rect(100, 92, 20, 28, GRN, 4), rect(100, 92, 20, 28, RED, 4)) + d('juice', bottle(152, 120, YEL)) + bottle(180, 120, PNK),
  circle(42, 166, 12, RED) + circle(66, 166, 12, RED) + circle(54, 148, 12, RED) + d('melon', circle(108, 160, 19, '#2F9E6E') + line('M100 144q-8 16 0 32M116 144q8 16 0 32', INK, 2)) + d('pine', path('M152 178q-8-30 14-30t14 30Z', YEL) + path('M166 148l-12-14 10 4 2-10 2 10 10-4Z', GRN)),
  // 招牌
  rect(226, 60, 60, 44, SKY, 6) + d('sign', at(256, 82, fish(0, 0, ORG, 1, '#fff', 0.8)), at(256, 82, path('M-14 8q0-22 14-22t14 22Z', PUR))) + line('M240 60V44M272 60V44'),
  floor(208, '#E3C9F2'),
  // 收銀台
  rect(268, 178, 128, 84, BLU, 4) + rect(262, 168, 140, 14, '#fff', 3),
  kid(352, 208, { shirt: GRN, style: 'bun', arms: ['down', 'down'], hat: d('cap', hat.cap(RED), '') }) + fill(BLU, rect(320, 184, 74, 30, BLU)),
  rect(276, 134, 42, 34, '#C3CAD9', 4) + rect(282, 140, 30, 13, d('till', GRN, RED), 2),
  heart(330, 224, '#fff'),
  // 推車
  kid(78, 280, { shirt: PNK, style: 'pig', arms: ['down', 'out'] }),
  d('bread', path('M150 226l12-46q8-10 16 2l-6 46Z', '#E8A860') + line('M160 194l12 4M158 206l12 4', INK, 2)),
  circle(206, 222, 13, d('cabbage', GRN, PUR)) + rect(176, 204, 16, 26, '#fff', 2),
  line('M106 218h20l14 46h84', INK, 6) + path('M130 226h100l-10 32h-80Z', '#D9DDF2') + line('M156 226l4 32M182 226v32M208 226l-4 32M134 242h92', INK, 2),
  wheel(152, 276, 9) + d('wheel', wheel(212, 276, 9)),
  d('banana', path('M246 284q26 6 30-20 10 32-22 32Z', YEL)),
  d('puppy', critter(24, 292, { color: '#E8B06A', ears: 'dog', ear: DRK, scale: 0.6 })),
].join('');

const toyshop = (d) => [
  bg('#FFD0E0'),
  stripes('#FFC0D5', 26),
  rect(14, 92, 372, 10, BRN) + rect(14, 184, 372, 10, BRN),
  // 上層
  critter(46, 90, { color: '#C98552', ears: 'bear', scale: 0.8, tail: false, extra: d('scarf', line('M-16-35q16 10 32 0', GRN, 7)) }),
  at(112, 92, rect(-22, -22, 20, 20, RED, 2) + rect(2, -22, 20, 20, YEL, 2) + rect(-10, -44, 20, 20, d('block', BLU, GRN), 2)),
  path('M162 90V56q14-32 28 0v34Z', '#fff') + path('M162 74l-12 16h12ZM190 74l12 16h-12Z', RED) + d('rocket', circle(176, 60, 6, SKY)),
  at(246, 92, line('M0-12v-36') + path('M0-50l24 32H0Z', d('sail', YEL, PUR)) + path('M-30-16h60l-12 16h-36Z', BLU)),
  // 鼓和喇叭
  rect(308, 58, 50, 34, RED, 4) + ellipse(333, 58, 25, 8, '#fff') + d('drum', line('M308 66l12 24 13-22 13 22 12-24', YEL, 3)) + line('M322 48l16 8M350 40l-8 14', BRN, 5),
  // 中層
  at(60, 184, rect(-36, -36, 46, 26, GRN, 4) + rect(8, -48, 26, 38, RED, 4) + rect(-30, -50, 10, 16, INK) + d('smoke', circle(-24, -66, 8, '#fff') + circle(-10, -74, 6, '#fff')) + wheel(-24, -8, 9, YEL) + wheel(0, -8, 9, YEL) + wheel(24, -8, 9, YEL)),
  at(152, 184, path('M-26 0q0-40 26-40t26 40Z', PUR) + circle(0, -50, 15, '#fff') + path('M-13-56q13-22 26 0Z', RED) + face(0, -50, 5) + d('nose', circle(0, -48, 6, RED))),
  at(238, 184, rect(-30, -44, 60, 44, YEL, 5) + rect(-20, -34, 40, 24, '#fff', 3) + line('M-14-54l14 10 14-10') + d('tv', dot(-8, -24) + dot(8, -24) + line('M-6-18q6 4 12 0', INK, 2), heart(0, -22, RED))),
  d('ball', ball(302, 164, 18, SKY, '#fff')),
  d('duck', at(352, 182, path('M-20-26q16 8 22-6h6a12 12 0 1 1 14 14q-2 18-22 18t-20-26Z', YEL) + path('M24-30l10 3-10 4Z', ORG) + dot(14, -32, 2.5))),
  floor(236, '#C9A0E8'),
  kid(96, 288, { shirt: SKY, arms: ['down', 'up'] }) + kid(284, 288, { shirt: ORG, style: 'pig', arms: ['up', 'down'], pants: PNK, hair: d('hair', '#5B3A26', '#E8A33D') }),
  d('robot', at(192, 288, rect(-18, -40, 36, 30, '#C3CAD9', 4) + rect(-13, -62, 26, 20, '#C3CAD9', 4) + dot(-5, -52) + dot(5, -52) + line('M-9-10V0M9-10V0', INK, 7) + line('M0-62v-8') + circle(0, -72, 4, RED))),
  d('yoyo', line('M123 222V252', INK, 2) + circle(124, 260, 10, PNK) + circle(124, 260, 3, '#fff')),
  gift(20, 250, 38, 36, GRN, d('gift', YEL, RED)),
  at(362, 288, path('M-22 0l6-34h32l6 34Z', BLU) + line('M-14-34q14-24 28 0') + d('bag', star(0, -16, 10, YEL))),
].join('');

const badminton = (d) => [
  bg('#CDEBD8'),
  rect(-6, 96, 412, 26, '#A6D9B8') + specks([[40, 92], [76, 90], [112, 93], [290, 92], [326, 90], [362, 93]], '#FFD8B5', 13) + specks([[35, 90], [45, 90], [71, 88], [81, 88], [107, 91], [117, 91], [285, 90], [295, 90], [321, 88], [331, 88], [357, 91], [367, 91]], INK, 2),
  rect(-6, 100, 412, 26, '#7FC79B'),
  // 計分板
  rect(152, 16, 96, 50, INK, 8) + rect(160, 23, 36, 36, RED, 4) + rect(204, 23, 36, 36, BLU, 4) + line('M178 32v18', '#fff', 5) + d('score', line('M215 31h13v10h-13v10h13', '#fff', 5), line('M222 31v20', '#fff', 5)),
  d('light', path('M40 6h60l-10 16H50Z', YEL)) + path('M300 6h60l-10 16H310Z', YEL),
  d('flag', path('M306 44h36v24h-36Z', PNK) + line('M306 44v44')),
  floor(196, '#3FA36B'),
  line('M10 292L50 206H350L390 292Z', '#fff', 4) + line('M28 252H372', '#fff', 4),
  // 球網
  rect(192, 124, 10, 150, BRN, 3) + path('M197 130l-34-20v62l34 22Z', '#fff') + line('M188 125v62M178 119v62M168 113v62M197 146l-34-21M197 162l-34-21M197 178l-34-21', INK, 1.5),
  // 選手
  kid(88, 270, { shirt: RED, pants: INK, arms: ['down', 'up'], scale: 1.15, badge: d('number', line('M0-38v14', '#fff', 5), line('M-5-38h10v7H-5v7H5', '#fff', 3.5)) }),
  line('M120 192L134 166', INK, 6) + ellipse(142, 144, 17, 22, d('racket', '#FFF3A8', PNK)) + line('M135 128v32M143 124v40M151 128v32M128 138h28M127 150h30', INK, 1.5),
  kid(306, 270, { shirt: BLU, pants: INK, style: 'pig', arms: ['up', 'down'], scale: 1.15, hat: d('band', '', path('M-19 12q19-12 38 0v7q-19-12-38 0Z', YEL)) }),
  line('M274 192L262 168', INK, 6) + ellipse(252, 146, 17, 22, '#FFF3A8') + line('M245 130v32M253 126v40M261 130v32M238 140h28M237 152h30', INK, 1.5),
  d('shuttle', at(218, 92, path('M-7 4L-14-20Q0-26 14-20L7 4Z', '#fff') + line('M-3 2L-6-20M3 2L6-20', INK, 2) + path('M-8 3H8q0 11-8 11T-8 3Z', RED))),
  // 地上
  d('bottle', bottle(30, 286, SKY, RED)),
  rect(338, 254, 52, 34, d('bag', PUR, ORG), 8) + line('M350 254q14-18 28 0', INK, 5),
  d('towel', rect(224, 276, 40, 16, '#fff', 3) + line('M256 276v16', RED, 4)),
  d('tube', rect(140, 278, 44, 15, YEL, 7) + line('M172 278v15')),
].join('');

export const DAILY = [
  { id: 'classroom', name: '上課了', bg: '#FFE09A', draw: classroom, diffs: [D('sum', 200, 60, 20, '黑板的數字'), D('drawing', 112, 97, 23, '黑板的圖案'), D('chalk', 218, 126, 20, '板擦'), D('clock', 332, 57, 20, '時鐘的指針'), D('poster', 33, 62, 26, '海報的顏色'), D('glasses', 330, 154, 21, '老師的眼鏡'), D('hair', 196, 191, 39, '女生的髮型'), D('book', 78, 223, 29, '書'), D('apple', 234, 217, 20, '蘋果'), D('bag', 302, 262, 26, '書包的顏色'), D('plant', 365, 218, 25, '盆栽')] },
  { id: 'bedroom', name: '晚安臥室', bg: '#B7A6F5', draw: bedroom, diffs: [D('stars', 73, 67, 38, '窗外的星星'), D('bunting', 191, 33, 47, '三角旗'), D('rocket', 342, 42, 24, '火箭模型'), D('eyes', 99, 173, 20, '小朋友的眼睛'), D('blanket', 172, 218, 46, '棉被的圖案'), D('bow', 268, 246, 20, '小熊的蝴蝶結'), D('lamp', 345, 141, 26, '檯燈的顏色'), D('alarm', 362, 176, 20, '鬧鐘'), D('slipper', 130, 279, 38, '拖鞋'), D('ball', 32, 282, 20, '球的花紋')] },
  { id: 'kitchen', name: '小廚師', bg: '#A6E3D6', draw: kitchen, diffs: [D('magnet', 44, 95, 20, '冰箱的磁鐵'), D('note', 52, 161, 23, '便條紙'), D('spatula', 190, 73, 21, '鍋鏟的形狀'), D('ladle', 234, 63, 29, '湯勺'), D('oven', 177, 237, 24, '烤箱裡的東西'), D('steam', 178, 114, 25, '蒸氣'), D('apron', 272, 241, 20, '圍裙的顏色'), D('whisk', 301, 186, 30, '打蛋器'), D('eggs', 346, 148, 23, '雞蛋'), D('carrot', 363, 216, 32, '紅蘿蔔'), D('milk', 118, 278, 20, '牛奶')] },
  { id: 'bathroom', name: '泡泡浴', bg: '#93D6F5', draw: bathroom, diffs: [D('cloud', 62, 57, 29, '窗外的雲'), D('water', 158, 78, 21, '蓮蓬頭的水'), D('duckcap', 144, 134, 25, '頭上的小鴨'), D('bubble', 233, 139, 26, '泡泡'), D('boat', 213, 175, 24, '玩具船'), D('brush', 373, 141, 30, '牙刷'), D('soap', 301, 156, 20, '肥皂的顏色'), D('duck', 276, 277, 33, '黃色小鴨'), D('towel', 259, 87, 34, '毛巾'), D('bottle', 24, 239, 29, '沐浴乳'), D('emblem', 142, 228, 20, '浴缸的圖案')] },
  { id: 'library', name: '圖書館', bg: '#F2C98A', draw: library, diffs: [D('globe', 134, 57, 22, '地球儀'), D('gap', 82, 109, 26, '架上的書'), D('toy', 166, 89, 20, '架上的玩偶'), D('stack', 137, 165, 32, '疊起來的書'), D('window', 326, 74, 41, '窗外的樹'), D('cover', 84, 243, 28, '書的顏色'), D('glasses', 168, 226, 25, '貓咪的眼鏡'), D('cocoa', 352, 231, 20, '杯子'), D('lamp', 268, 139, 23, '燈的顏色'), D('butterfly', 262, 16, 23, '蝴蝶')] },
  { id: 'market', name: '超級市場', bg: '#FFD98F', draw: market, diffs: [D('awning', 224, 18, 28, '遮雨棚的顏色'), D('can', 110, 106, 20, '罐頭的顏色'), D('juice', 152, 97, 29, '果汁'), D('melon', 108, 159, 26, '西瓜'), D('pine', 166, 152, 31, '鳳梨'), D('sign', 252, 81, 30, '招牌的圖案'), D('cap', 358, 121, 31, '店員的帽子'), D('till', 297, 146, 20, '收銀機的螢幕'), D('bread', 164, 199, 30, '麵包'), D('cabbage', 206, 217, 20, '高麗菜的顏色'), D('wheel', 212, 277, 20, '推車的輪子'), D('banana', 262, 280, 23, '香蕉'), D('puppy', 25, 270, 30, '小狗')] },
  { id: 'toyshop', name: '玩具店', bg: '#FFB3CD', draw: toyshop, diffs: [D('scarf', 46, 64, 21, '小熊的圍巾'), D('block', 112, 58, 20, '積木的顏色'), D('rocket', 176, 60, 20, '火箭的窗戶'), D('sail', 257, 60, 20, '船帆的顏色'), D('drum', 333, 78, 32, '鼓的花紋'), D('smoke', 42, 115, 21, '火車的煙'), D('nose', 152, 135, 20, '小丑的鼻子'), D('tv', 238, 164, 20, '電視的圖案'), D('ball', 302, 163, 25, '球'), D('duck', 359, 160, 34, '小鴨'), D('hair', 284, 213, 35, '頭髮的顏色'), D('robot', 192, 251, 46, '機器人'), D('yoyo', 124, 246, 30, '溜溜球'), D('gift', 38, 260, 30, '緞帶的顏色'), D('bag', 362, 271, 20, '袋子的星星')] },
  { id: 'badminton', name: '羽球比賽', bg: '#A3DDB8', draw: badminton, diffs: [D('score', 221, 41, 20, '比分'), D('light', 70, 14, 37, '電燈'), D('flag', 324, 66, 29, '旗子'), D('number', 88, 234, 20, '球衣的號碼'), D('racket', 142, 144, 26, '球拍的顏色'), D('band', 306, 185, 25, '髮帶'), D('shuttle', 218, 87, 25, '羽毛球'), D('bottle', 30, 263, 29, '水壺'), D('bag', 364, 271, 30, '球袋的顏色'), D('towel', 244, 284, 27, '毛巾'), D('tube', 162, 285, 29, '羽球筒')] },
];
