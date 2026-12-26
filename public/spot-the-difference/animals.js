// 動物朋友
import { INK, RED, ORG, YEL, GRN, SKY, BLU, PUR, PNK, BRN, DRK, fill, circle, ellipse, rect, path, line, at, dot, star, heart, face, cloud, tube, bg, floor, hill, stripes, specks, hat, critter, bird, fish, butterfly, penguin, sun, moon, tree, pine, flower, bush, mushroom, rock, pane, bottle, flag, bone, D } from './art.js';

const safari = (d) => [
  bg('#FFE9B0'),
  d('sun', circle(330, 52, 28, ORG), circle(330, 52, 28, YEL)),
  d('birds', line('M250 40q7-9 12 0 5-9 12 0M222 60q7-9 12 0 5-9 12 0', INK, 4)),
  d('cloud', cloud(52, 44, 0.8)),
  hill(196, '#F2CF6B', 8),
  // 金合歡樹
  path('M222 204l-6-60-26-30h12l20 20 18-24h12l-22 36 4 58Z', DRK) + path('M160 112q0-28 62-28t62 28q-62 14-124 0Z', '#5FAE57'),
  // 長頸鹿
  tube('M70 262v-36M108 262v-36', YEL, 8) + path('M58 232q0-34 40-34h8L112 96h20l-4 110q0 26-14 30Z', YEL) + path('M106 98q-2-26 20-26 10 0 28 12 6 14-10 16h-16Z', YEL) + line('M114 74V60M126 72V58', INK, 4) + dot(114, 59, 5) + dot(126, 57, 5) + dot(130, 84),
  specks([[84, 214], [70, 224], [120, 130]], BRN, 7) + d('spots', specks([[116, 158], [112, 186]], BRN, 8)),
  // 大象
  tube('M264 268v-26M320 268v-26', '#A7B0D8', 14) + path('M242 246q-6-64 52-64 58 0 52 64Z', '#A7B0D8') + tube('M250 210q-28 8-28 44', '#A7B0D8', 11) + circle(258, 200, 28, '#A7B0D8') + path('M266 176q36-8 34 22-4 24-28 20-14-20-6-42Z', d('ear', '#D3D9F2', PNK)) + dot(248, 198) + d('tusk', path('M242 218q-2 14-14 14 0-10 4-16Z', '#fff')),
  d('tail', line('M346 220q16 6 12 26', INK, 5)),
  d('bird', bird(324, 164, SKY, -1)),
  hill(266, '#DDB84F', 3),
  // 獅子
  at(170, 288, circle(0, -52, 34, d('mane', ORG, DRK)) + critter(0, 0, { color: '#FFC85E', ears: 'bear', scale: 0.85 })),
  d('grass', line('M28 288v-22M38 288l8-20M20 288l-8-16', '#5FAE57', 5)),
  rock(376, 286, '#C3B08A', 0.8),
  ellipse(268, 288, 34, 8, SKY),
].join('');

const polar = (d) => [
  bg('#243B7A'),
  line('M10 44Q80 10 140 44T260 40', GRN, 10) + line('M20 62Q80 30 140 62T250 58', PUR, 8) + d('star', star(272, 92, 13, YEL)),
  specks([[30, 90], [180, 20], [290, 24], [380, 100], [220, 96]]),
  d('moon', moon(340, 50)),
  path('M-6 176L60 104 110 150 160 116 220 176Z', '#A8D8F5') + path('M260 176l50-52 40 30 56-34v56Z', '#A8D8F5'),
  fill('#3D7DD8', rect(-5, 176, 410, 60, '#3D7DD8')) + line('M-5 176H405'),
  d('whale', at(48, 34, path('M196 186q0-28 40-28 34 0 46 22 10 0 14-14 14 6 4 20-4 12-14 12h-84Z', '#6F8FE8') + dot(212, 180) + line('M226 156q-8-20-18-14M226 156q8-20 18-14', '#fff', 4), 'scale(.8)')),
  hill(222, '#EAF6FF', 6),
  // 冰屋
  path('M10 262q0-66 62-66t62 66Z', '#fff') + line('M20 234h104M30 214h84M50 200v14M92 200v14M40 214v20M76 214v20M106 214v20', '#9CC4E8', 2.5) + path('M52 262v-18q20-26 40 0v18Z', d('igloo', INK, YEL)),
  penguin(180, 268, d('hat', hat.beanie(RED), hat.beanie(GRN))),
  penguin(238, 274, '', d('scarf', line('M-22-34q22 10 44 0', RED, 8) + line('M12-30v16', RED, 8))),
  // 北極熊
  critter(326, 276, { color: '#fff', belly: '#E3F1FC', ears: 'bear', tail: false }) + d('fish', at(282, 236, fish(0, 0, ORG), 'scale(.7)')),
  line('M376 288V214', INK, 10) + line('M376 288V214', BRN, 5) + rect(352, 206, 48, 22, YEL, 3) + d('sign', line('M362 217h28M382 211l8 6-8 6', INK), heart(376, 217, RED)),
  d('hole', ellipse(130, 284, 26, 8, '#3D7DD8')),
  d('snowball', circle(30, 280, 11, '#fff') + circle(52, 284, 8, '#fff')),
].join('');

const frog = (x, y, c, extra = '') => at(x, y, ellipse(-22, -4, 14, 8, c) + ellipse(22, -4, 14, 8, c) + ellipse(0, -16, 27, 19, c) + circle(-13, -34, 9, c) + circle(13, -34, 9, c) + dot(-13, -34, 4) + dot(13, -34, 4) + line('M-12-14q12 10 24 0') + extra);

const pond = (d) => [
  bg('#C9F2E4'),
  d('sun', sun(356, 40, 18)),
  hill(92, '#8FD487', 6),
  ellipse(200, 210, 226, 120, SKY),
  line('M30 170V70M46 172V88', '#1C8C6B', 6) + rect(23, 50, 14, 38, DRK, 7) + d('cattail', rect(39, 70, 14, 36, DRK, 7)),
  d('dragonfly', line('M120 54l36 12', INK, 6) + ellipse(130, 44, 7, 15, '#fff') + ellipse(146, 48, 7, 15, '#fff') + circle(116, 53, 6, RED)),
  // 鴨子一家
  path('M232 140q30 10 38-10h8a18 18 0 1 1 20 18q-2 18-32 18t-34-26Z', '#fff') + path('M308 128l16 5-15 6Z', ORG) + dot(294, 128),
  path('M192 158q14 5 18-5h4a9 9 0 1 1 10 9q-1 8-16 8t-16-12Z', YEL) + dot(222, 151, 2) + d('duckling', path('M150 162q14 5 18-5h4a9 9 0 1 1 10 9q-1 8-16 8t-16-12Z', YEL) + dot(180, 155, 2)),
  // 荷葉與青蛙
  path('M22 226a56 20 0 1 0 60-18l-4 18Z', '#3FA34D') + frog(74, 224, GRN, d('crown', at(0, -38, hat.crown(YEL)))),
  path('M260 250a62 22 0 1 0 66-20l-4 20Z', '#3FA34D') + frog(318, 250, d('frog', '#A6DE6A', ORG)),
  d('fly', dot(356, 188, 6) + ellipse(347, 180, 7, 4, '#fff') + ellipse(365, 180, 7, 4, '#fff')),
  // 荷花
  path('M188 230q-28-14-18-30 14 2 18 12 0-20 8-26 8 6 8 26 4-10 18-12 10 16-18 30Z', d('lotus', PNK, YEL)),
  // 魚和烏龜
  fish(196, 262, ORG, 1, d('koi', '#fff', '')),
  d('turtle', path('M100 262q2-24 26-24t26 24Z', '#2F9E6E') + circle(160, 256, 9, '#8EDB6B') + dot(162, 254, 2) + ellipse(112, 264, 8, 5, '#8EDB6B') + ellipse(142, 264, 8, 5, '#8EDB6B')),
  line('M240 196q10-6 20 0M100 184q10-6 20 0M250 288q10-6 20 0', '#fff', 4),
  rock(376, 296, '#A7B0C8', 0.9) + d('snail', line('M362 268h28', '#F2C478', 8) + circle(372, 260, 10, PUR) + line('M390 266v-12', INK, 2)),
  rock(16, 298, '#A7B0C8', 1),
].join('');

const forest = (d) => [
  bg('#D8F5C8'),
  pine(28, 196, 1.3, '#7DC98A') + pine(130, 180, 1.1, '#7DC98A') + pine(260, 184, 1.2, '#7DC98A') + pine(376, 190, 1.3, '#7DC98A'),
  hill(190, '#8FD06A'),
  // 大樹和貓頭鷹
  path('M176 246q10-60-4-130h58q-12 70 4 130Z', '#9A6236') + path('M130 116a34 34 0 0 1 4-66 40 40 0 0 1 66-24 40 40 0 0 1 70 26 34 34 0 0 1 2 64Z', '#3FA34D'),
  d('apple', circle(152, 78, 9, RED) + circle(246, 92, 9, RED), circle(246, 92, 9, RED)),
  ellipse(202, 158, 18, 23, INK) + ellipse(202, 164, 14, 16, '#C98552') + d('owl', specks([[196, 156], [208, 156]], '#fff', 6) + dot(196, 156) + dot(208, 156), line('M190 157q5 5 10 0M204 157q5 5 10 0', '#fff')) + path('M199 162h6l-3 6Z', YEL),
  // 熊、兔子、狐狸
  critter(76, 262, { color: '#A8703F', ears: 'bear', belly: '#E8C49A', scale: 1.1 }),
  d('honey', path('M92 250q-2-26 4-26h24q6 0 4 26Z', YEL) + rect(94, 218, 28, 8, '#fff', 3)),
  critter(302, 260, { color: '#fff', ears: 'bunny', ear: d('bunny', '#fff', PNK), belly: '#FFE3EC', tail: false }),
  d('carrot', path('M330 236l24-22 8 8-26 22Z', ORG) + line('M358 218l10-10M362 220l12-2', '#1C8C6B', 4)),
  hill(258, '#6FBF55', 4),
  d('hedgehog', path('M148 284q0-26 28-26 24 0 32 22l8 4Z', DRK) + path('M194 268q14 4 22 16h-24Z', '#F2C478') + dot(202, 277, 2.5) + line('M160 268l-6-6M172 262l-3-7M184 262l2-7', INK)),
  mushroom(256, 288, d('mushroom', RED, PUR)) + mushroom(36, 292, YEL),
  d('flower', flower(362, 294, '#fff')),
  d('squirrel', at(334, 118, path('M-6 10q-24-6-14-26 14-6 12 12Z', ORG) + ellipse(4, 6, 10, 13, ORG) + circle(10, -10, 9, ORG) + dot(13, -11, 2))) + line('M308 134h62', INK, 13) + line('M308 134h62', '#9A6236', 7),
  d('butterfly', butterfly(66, 118, PNK), butterfly(66, 118, BLU)),
].join('');

const garden = (d) => [
  bg('#C6ECFF'),
  cloud(76, 44, 0.8) + d('cloud', cloud(230, 36, 0.7)),
  d('sun', sun(346, 48, 22), sun(346, 48, 22, ORG)),
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => path(`M${i * 42 - 6} 196v-54l15-14 15 14v54Z`, '#fff')).join('') + line('M-6 160H406M-6 182H406', INK, 2),
  hill(196, '#8FD06A', 4),
  // 大向日葵
  line('M70 268V150', '#1C8C6B', 9) + path('M70 220q-30-22-44 0 22 16 44 0Z', '#3FA34D') + [...Array(12)].map((_, i) => `<ellipse cx="70" cy="100" rx="9" ry="20" fill="${YEL}" transform="rotate(${i * 30} 70 130)"/>`).join('') + circle(70, 130, 24, d('sunflower', DRK, ORG)) + face(70, 128, 7),
  // 蜜蜂
  ellipse(154, 82, 10, 16, '#fff') + ellipse(172, 82, 10, 16, '#fff') + ellipse(162, 104, 27, 18, YEL) + d('bee', line('M156 88v32M170 88v32', INK, 6), line('M156 88v32', INK, 6)) + dot(144, 100) + line('M142 110q4 3 8 0', INK, 2),
  // 瓢蟲
  circle(214, 230, 13, INK) + path('M180 246q0-34 32-34t32 34Z', d('ladybug', RED, YEL)) + dot(200, 236, 5) + dot(222, 236, 5) + dot(212, 222, 5),
  // 毛毛蟲
  [0, 1, 2, 3].map((i) => circle(296 + i * 22, 250 - (i % 2) * 6, 15, i % 2 ? '#A6DE6A' : GRN)).join('') + circle(290, 240, 19, '#A6DE6A') + face(290, 240, 6) + line('M282 222l-5-12M298 222l5-12', INK, 4) + d('shoes', specks([[318, 262], [340, 264], [362, 258]], RED, 6)),
  d('butterfly', butterfly(262, 126, PUR), butterfly(262, 126, PUR, INK)),
  hill(268, '#6FBF55', 3),
  // 澆水壺
  path('M112 286v-38h42v38Z', d('can', SKY, PNK)) + tube('M156 270l18-18', d('can', SKY, PNK), 5) + line('M112 256q-22 4 0 24'),
  d('snail', line('M226 288h42', '#F2C478', 10) + circle(242, 274, 15, ORG) + line('M268 284v-16M262 284v-14', INK, 3)),
  flower(30, 294, PNK) + d('tulip', line('M194 294v-18', '#1C8C6B', 4) + path('M184 276v-20l10 8 10-8v20q-10 8-20 0Z', RED)) + flower(380, 294, '#fff'),
].join('');

const catroom = (d) => [
  bg('#FFE3C2'),
  stripes('#FFD9AE', 22),
  pane(34, 34, 96, 78, '#BFE9FF', d('window', cloud(82, 76, 0.7), sun(82, 72, 14))),
  rect(236, 30, 66, 50, '#fff', 3) + d('picture', fish(270, 55, ORG, 1, '#fff', 0.8), heart(269, 56, RED)),
  floor(222, '#E8A878'),
  ellipse(180, 262, 118, 28, PUR) + ellipse(180, 262, 88, 18, '#fff'),
  // 貓跳台
  rect(334, 116, 16, 160, '#E8C49A') + rect(300, 272, 88, 14, BRN, 4) + rect(306, 182, 74, 12, BRN, 4) + rect(312, 108, 62, 12, BRN, 4),
  line('M334 226h16M334 238h16M334 250h16M334 150h16M334 162h16', INK, 2),
  critter(342, 110, { color: '#8C99CC', scale: 0.72 }) + d('ball', line('M312 194v22', INK, 2) + circle(312, 224, 9, RED)),
  d('cat3', path('M340 182q-4-30 22-28 26 2 18 28Z', '#fff') + path('M348 160l-2-14 11 8ZM366 156l8-12 3 14Z', '#fff') + dot(354, 168, 2) + dot(366, 168, 2)),
  // 主角
  critter(110, 264, { color: ORG, extra: d('collar', line('M-16-36q16 10 32 0', RED, 6) + circle(0, -30, 5, YEL)) }),
  critter(196, 268, { color: '#3A3A55', belly: '#fff', nose: PNK, eyes: d('blackcat', specks([[-10, -58], [10, -58]], '#fff', 6) + dot(-10, -58) + dot(10, -58), line('M-15-58q5 5 10 0M5-58q5 5 10 0', '#fff')) }),
  // 毛線球、魚骨、碗
  circle(258, 268, 18, d('yarn', PNK, SKY)) + line('M244 260q14 0 26 16M250 254q12 6 22 16M274 276q12 14 24 6', INK, 2),
  path('M18 288l6-22h46l6 22Z', d('bowl', BLU, RED)) + ellipse(47, 266, 23, 7, DRK),
  d('fishbone', line('M152 288h34M160 280v16M170 281v14', INK, 4) + path('M186 280l12 8-12 8Z', '#fff')),
  d('mouse', path('M26 222q2-24 24-24 12 0 20 24Z', '#C3CAD9') + circle(38, 202, 7, PNK) + dot(60, 214, 2.5) + line('M26 220q-14 0-14-12')),
  d('lamp', line('M190-4V24') + path('M168 48q2-26 22-26t22 26Z', YEL)),
].join('');

const dogpark = (d) => [
  bg('#BFE9FF'),
  d('sun', sun(42, 42, 18)) + cloud(290, 40, 0.8),
  tree(66, 180, 1.1) + tree(350, 176, 0.95, d('tree', '#3FA34D', '#FFB62E')),
  hill(168, '#A6DE6A', 6),
  // 狗屋
  rect(154, 118, 86, 70, RED) + path('M142 122l55-44 55 44Z', BLU) + path('M176 188v-28q21-26 42 0v28Z', INK) + d('bonesign', bone(197, 112, 0.7), star(197, 108, 9, YEL)),
  // 骨頭、球、飛盤
  d('frisbee', ellipse(268, 92, 22, 8, YEL)),
  critter(100, 262, { color: '#E8B06A', ears: 'dog', ear: DRK, extra: d('tongue', path('M-4-44h9v8q-4 5-9 0Z', RED)) }),
  critter(200, 270, { color: '#fff', ears: 'dog', ear: INK, extra: fill(INK, d('patch', circle(10, -58, 8, INK))) + dot(-10, -58) + circle(10, -58, 3, '#fff') }),
  critter(302, 262, { color: '#C9C3BC', ears: 'bear', extra: line('M-16-36q16 10 32 0', d('collar', BLU, RED), 6) }),
  hill(268, '#7CC74F', 3),
  d('ball', circle(148, 280, 12, RED) + line('M138 276q10 8 20 0', '#fff', 4)),
  d('bone', bone(252, 284, 0.8)),
  d('hydrant', path('M28 286v-32q12-18 24 0v32Z', RED) + rect(22, 258, 36, 8, YEL, 2) + rect(24, 282, 32, 8, RED, 2)),
  d('bowl', path('M344 290l5-18h40l5 18Z', SKY) + ellipse(369, 272, 20, 6, DRK)),
  d('butterfly', butterfly(122, 72, ORG)),
].join('');

const aquarium = (d) => [
  bg('#FFD9A8'),
  rect(16, 24, 368, 226, '#54BDEB', 14),
  fill('#7ACDF2', path('M60 27h50L70 246H24ZM210 27h40l-20 219h-60Z', '#7ACDF2')),
  path('M18 222Q110 206 200 222T382 216V238q0 12-12 12H30q-12 0-12-12Z', '#FFE0A3'),
  // 魚群
  fish(84, 74, ORG, -1) + fish(196, 68, d('fish1', YEL, GRN), 1, BLU) + d('fish2', fish(320, 74, PUR, -1, YEL)),
  // 河豚
  path('M158 142l22-13v26Z', '#F2C478') + circle(136, 142, 27, '#F2C478') + fill('#fff', path('M114 154q22 24 44 0-10 12-22 12t-22-12Z', '#fff')) + line('M136 110v-7M108 130l-7-4M108 156l-7 5M136 174v7M160 160l6 5M160 124l6-5', INK, 4) + dot(128, 136, 4) + dot(146, 136, 4) + d('puffer', circle(137, 152, 5, RED), line('M130 151q7 6 14 0')),
  // 海馬
  path('M250 116q22-2 22 20 0 10 6 22 4 26-20 32-12 0-10-10 14 0 10-14-14-14-10-30l-16-2Z', d('seahorse', PNK, ORG)) + dot(256, 128),
  // 城堡
  rect(306, 170, 60, 56, '#C9B8E8') + path('M300 170v-16h14v8h14v-8h16v8h14v-8h14v16Z', '#C9B8E8') + path('M326 226v-18q10-14 20 0v18Z', INK) + d('flag', flag(336, 162, RED, 28)),
  line('M46 226q-10-20 0-38t0-36M66 226q8-16 0-32', '#1C8C6B', 8) + d('weed', line('M204 224q-10-18 0-34t0-30', '#1C8C6B', 8)),
  d('bubbles', circle(200, 118, 9, '#fff') + circle(214, 102, 6, '#fff')) + circle(50, 118, 7, '#fff'),
  d('shell', path('M84 232q-6-20 18-20t18 20Z', PNK) + line('M102 212v20', INK, 2)),
  path('M238 236q0-18 20-18t20 18Z', d('crab', RED, PUR)) + circle(250, 212, 4, '#fff') + circle(266, 212, 4, '#fff') + tube('M236 230l-10-12M280 230l10-12', RED, 4),
  `<rect x="16" y="24" width="368" height="226" rx="14" fill="none" stroke-width="7"/>`,
  floor(266, BRN),
  d('food', bottle(48, 266, RED, YEL) + star(48, 252, 5, '#fff')),
].join('');

const birds = (d) => [
  bg('#FFE0EC'),
  cloud(60, 40, 0.8),
  d('kite', path('M344 14l22 28-22 34-22-34Z', RED) + line('M344 76q-12 14 0 24') + line('M322 42h44M344 14v62', INK, 2)),
  hill(246, '#A6DE6A', 5),
  path('M176 300q14-90-2-200l24-10q4 40 16 60 30-30 80-34l4 14q-50 10-74 44-12 60 0 126Z', '#9A6236'),
  path('M178 130Q110 122 40 150l-4-14Q110 100 176 112Z', '#9A6236'),
  [[206, 72], [160, 74], [246, 92], [120, 98], [290, 100], [56, 126]].map(([x, y]) => bush(x, y + 18, PNK, 0.95)).join(''),
  d('blossom', at(160, 66, flower(0, 24, '#fff'))),
  // 鳥巢
  bird(86, 132, BLU, 1, '#CFE4FF') + d('worm', line('M116 132q6 14 14 6', RED, 5)),
  d('eggs', ellipse(268, 126, 8, 11, '#fff') + ellipse(286, 126, 8, 11, '#fff')) + path('M242 128h70q-4 26-35 26t-35-26Z', BRN) + line('M252 138h50M262 146h30', INK, 2),
  bird(326, 126, d('bird2', YEL, GRN), -1),
  // 鳥屋
  line('M100 146v24', INK) + rect(74, 184, 52, 48, YEL) + path('M64 188l36-30 36 30Z', d('house', RED, BLU)) + circle(100, 206, 10, INK) + line('M100 224v-1', INK, 7),
  // 啄木鳥
  at(238, 200, path('M14 26l6 26-16-18Z', INK) + ellipse(8, 8, 13, 24, INK) + circle(4, -20, 13, '#fff') + path('M-8-18l-20 2 20 6Z', YEL) + dot(1, -21) + d('crest', path('M-2-32q8-18 20 2l-4 10Z', RED))),
  // 地上
  d('hen', path('M296 270q0-36 30-28 4-24 24-20 4 20-2 34-6 24-30 24-22 0-22-10Z', '#fff') + path('M330 222q4-12 10-4 8-8 10 4Z', RED) + path('M356 234l12 4-12 5Z', ORG) + dot(346, 234)),
  bird(56, 268, ORG, 1) + d('bowtie', path('M66 278l-9-6v12ZM66 278l9-6v12Z', BLU)),
  d('flower', flower(134, 292, RED)),
  d('nut', path('M382 292q-14-16-2-20 16 0 14 12-4 8-12 8Z', DRK)),
].join('');

export const ANIMALS = [
  { id: 'safari', name: '非洲草原', bg: '#F7D78A', draw: safari, diffs: [D('sun', 330, 52, 31, '太陽的顏色'), D('birds', 248, 47, 33, '飛鳥'), D('spots', 114, 172, 27, '長頸鹿的斑點'), D('ear', 282, 196, 25, '大象的耳朵'), D('tusk', 235, 224, 20, '象牙'), D('tail', 352, 233, 21, '大象的尾巴'), D('bird', 325, 164, 35, '大象背上的小鳥'), D('mane', 170, 233, 38, '獅子的鬃毛'), D('grass', 29, 277, 25, '草叢'), D('cloud', 50, 38, 37, '雲')] },
  { id: 'polar', name: '企鵝冰原', bg: '#A8CCF0', draw: polar, diffs: [D('moon', 343, 50, 28, '月亮'), D('whale', 248, 169, 50, '鯨魚'), D('igloo', 72, 246, 24, '冰屋的門'), D('hat', 180, 193, 22, '企鵝的帽子'), D('scarf', 238, 250, 31, '企鵝的圍巾'), D('fish', 277, 236, 27, '北極熊的魚'), D('sign', 376, 218, 21, '牌子的圖案'), D('hole', 130, 284, 33, '冰洞'), D('snowball', 39, 280, 27, '雪球'), D('star', 272, 91, 20, '星星')] },
  { id: 'pond', name: '青蛙池塘', bg: '#A9E3CF', draw: pond, diffs: [D('sun', 356, 40, 41, '太陽'), D('cattail', 46, 87, 24, '香蒲'), D('dragonfly', 133, 48, 30, '蜻蜓'), D('duckling', 170, 161, 27, '小鴨子'), D('crown', 74, 180, 23, '青蛙王子的皇冠'), D('frog', 318, 230, 40, '青蛙的顏色'), D('lotus', 196, 208, 32, '荷花的顏色'), D('koi', 195, 262, 21, '魚的條紋'), D('turtle', 134, 253, 41, '烏龜'), D('snail', 376, 260, 23, '蝸牛'), D('fly', 356, 184, 23, '蒼蠅')] },
  { id: 'forest', name: '森林好朋友', bg: '#B4E3A0', draw: forest, diffs: [D('apple', 152, 78, 20, '蘋果'), D('owl', 202, 156, 20, '貓頭鷹的眼睛'), D('honey', 108, 234, 23, '蜂蜜罐'), D('bunny', 302, 169, 25, '兔子的耳朵'), D('carrot', 352, 226, 29, '紅蘿蔔'), D('hedgehog', 182, 269, 41, '刺蝟'), D('mushroom', 256, 262, 23, '蘑菇的顏色'), D('flower', 362, 274, 26, '小白花'), D('squirrel', 332, 112, 28, '松鼠'), D('butterfly', 66, 115, 27, '蝴蝶的顏色')] },
  { id: 'garden', name: '昆蟲花園', bg: '#A9DFF7', draw: garden, diffs: [D('cloud', 228, 31, 33, '雲'), D('sun', 346, 48, 25, '太陽的顏色'), D('sunflower', 70, 130, 28, '向日葵的臉'), D('bee', 170, 104, 24, '蜜蜂的條紋'), D('ladybug', 212, 229, 35, '瓢蟲的顏色'), D('shoes', 340, 260, 33, '毛毛蟲的鞋子'), D('butterfly', 262, 121, 22, '蝴蝶的點點'), D('can', 145, 267, 37, '澆水壺的顏色'), D('snail', 247, 275, 31, '蝸牛'), D('tulip', 194, 275, 26, '鬱金香')] },
  { id: 'catroom', name: '貓咪的家', bg: '#FFCF9A', draw: catroom, diffs: [D('window', 82, 72, 37, '窗外的天氣'), D('picture', 265, 55, 30, '牆上的畫'), D('ball', 312, 215, 25, '逗貓球'), D('cat3', 361, 163, 28, '白色小貓'), D('collar', 110, 233, 24, '橘貓的鈴鐺'), D('blackcat', 196, 210, 22, '黑貓的眼睛'), D('yarn', 258, 268, 22, '毛線球的顏色'), D('bowl', 47, 278, 32, '碗的顏色'), D('fishbone', 175, 288, 30, '魚骨頭'), D('mouse', 40, 208, 35, '老鼠'), D('lamp', 190, 25, 30, '吊燈')] },
  { id: 'dogpark', name: '狗狗公園', bg: '#A9DDF7', draw: dogpark, diffs: [D('sun', 42, 37, 41, '太陽'), D('tree', 352, 107, 50, '樹的顏色'), D('bonesign', 197, 109, 29, '狗屋的招牌'), D('frisbee', 268, 92, 29, '飛盤'), D('tongue', 100, 223, 20, '狗狗的舌頭'), D('patch', 210, 212, 20, '狗狗眼睛的斑塊'), D('collar', 302, 228, 24, '項圈的顏色'), D('ball', 148, 281, 20, '球'), D('bone', 252, 284, 32, '骨頭'), D('hydrant', 40, 267, 29, '消防栓'), D('bowl', 369, 278, 32, '狗碗'), D('butterfly', 122, 69, 30, '蝴蝶')] },
  { id: 'aquarium', name: '水族箱', bg: '#FFC98A', draw: aquarium, diffs: [D('fish1', 190, 68, 34, '小魚的顏色'), D('fish2', 326, 74, 37, '紫色的魚'), D('puffer', 137, 152, 20, '河豚的嘴巴'), D('seahorse', 256, 153, 41, '海馬的顏色'), D('flag', 349, 148, 21, '城堡的旗子'), D('weed', 204, 192, 41, '水草'), D('bubbles', 205, 111, 22, '泡泡'), D('shell', 102, 222, 26, '貝殼'), D('food', 48, 243, 29, '魚飼料'), D('crab', 258, 227, 23, '螃蟹的顏色')] },
  { id: 'birds', name: '小鳥之家', bg: '#FFC6DC', draw: birds, diffs: [D('kite', 344, 57, 50, '風箏'), D('blossom', 160, 70, 26, '樹上的花'), D('worm', 123, 136, 20, '小鳥的蟲'), D('eggs', 276, 120, 23, '鳥蛋'), D('bird2', 333, 126, 27, '小鳥的顏色'), D('house', 100, 173, 37, '鳥屋的屋頂'), D('crest', 246, 170, 20, '啄木鳥的頭冠'), D('hen', 332, 247, 43, '母雞'), D('bowtie', 66, 278, 20, '小鳥的領結'), D('flower', 134, 272, 26, '花'), D('nut', 384, 282, 20, '橡果')] },
];
