// 出去玩
import { INK, RED, ORG, YEL, GRN, SKY, BLU, PUR, PNK, BRN, DRK, fill, circle, ellipse, rect, path, line, at, dot, star, heart, cloud, tube, bg, floor, hill, specks, hat, kid, critter, bird, penguin, sun, moon, tree, pine, flower, wheel, cup, ball, flag, D } from './art.js';

const beach = (d) => [
  bg('#A5E6FF'),
  d('sun', sun(52, 48, 22), circle(52, 48, 22, YEL) + cloud(66, 60, 0.8)),
  fill('#2FA8E0', rect(-5, 112, 410, 80, '#2FA8E0')) + line('M-5 112H405'),
  d('boat', path('M158 128h52l-10 18h-32Z', RED) + line('M182 128V78') + path('M184 80l22 40h-22Z', '#fff')),
  path('M244 124q-4-20 14-22 16 0 22 14 8 0 12-8 8 10-2 20-4 6-14 4Z', d('dolphin', '#8C99CC', PNK)) + dot(258, 114),
  line('M40 140q8-6 16 0M210 150q8-6 16 0M330 142q8-6 16 0', '#fff', 4),
  path('M-6 178Q60 160 130 180T270 178 406 172V306H-6Z', '#FFE0A3'),
  // 陽傘
  line('M94 268L78 150', INK, 9) + line('M94 268L78 150', '#fff', 4),
  path('M10 168Q16 108 74 100q64-2 82 50-24-10-40 4-22-10-36 6-20-8-34 6-16-8-36 2Z', RED) + path('M74 100q-26 20-28 66 14-14 34-6 0-34-6-60Z', d('umbrella', YEL, SKY)) + circle(74, 99, 5, '#fff'),
  path('M24 262h96l20 24H36Z', BLU) + d('towel', line('M44 262l12 24M70 262l12 24M96 262l12 24', '#fff', 5)),
  // 沙堡
  path('M190 272l6-44h64l6 44Z', '#F2C478') + rect(188, 206, 24, 30, '#F2C478') + rect(244, 206, 24, 30, '#F2C478') + rect(216, 194, 24, 36, '#F2C478') + path('M222 272v-16q6-10 12 0v16Z', DRK),
  d('flag', flag(228, 194, RED, 28)),
  d('bucket', path('M150 288l-6-32h32l-6 32Z', GRN) + line('M146 256q14-22 28 0')),
  kid(306, 280, { shirt: YEL, style: 'pig', hat: hat.straw(YEL), arms: ['down', 'hold'], pants: PNK }),
  d('icecream', path('M326 236l8 24 8-24Z', '#E8A860') + circle(334, 228, 11, PNK)),
  d('ball', ball(370, 270, 19, RED, '#fff')),
  d('crab', path('M246 292q0-16 17-16t17 16Z', ORG) + circle(257, 272, 3.5, '#fff') + circle(269, 272, 3.5, '#fff')),
  d('starfish', star(136, 214, 14, ORG, 0.55)),
  bird(330, 60, '#fff', -1, '#C3CAD9') + d('gull', line('M244 48q8-10 14 0 6-10 14 0', INK, 4)),
].join('');

const camping = (d) => [
  bg('#2B3A78'),
  specks([[30, 40], [120, 24], [180, 54], [230, 22], [380, 90], [150, 86], [270, 70]]),
  d('moon', moon(340, 46), circle(340, 46, 22, '#FFE27A')),
  d('comet', line('M66 60l34-22', YEL, 4) + star(62, 62, 9, YEL)),
  pine(24, 190, 1.2, '#2A6F6B') + pine(376, 194, 1.3, '#2A6F6B') + pine(200, 170, 0.8, '#2A6F6B') + pine(252, 174, 0.9, '#2A6F6B'),
  hill(180, '#4C9A62', 6),
  // 帳篷
  path('M36 246L110 122 184 246Z', ORG) + path('M110 122L84 246h52Z', d('tent', YEL, SKY)) + line('M110 122V108') + path('M110 150l-14 96h28Z', INK),
  d('owl', at(200, 112, ellipse(0, 0, 14, 17, DRK) + circle(-5, -5, 5, '#fff') + circle(5, -5, 5, '#fff') + dot(-5, -5, 2) + dot(5, -5, 2) + path('M-3 1h6l-3 5Z', YEL))),
  // 營火
  line('M206 262l52-16M206 246l52 16', INK, 15) + line('M206 262l52-16M206 246l52 16', BRN, 9),
  path('M232 178q32 34 22 58-22 18-44 0-8-26 22-58Z', ORG) + d('fire', path('M232 204q16 18 10 32-10 8-20 0-4-14 10-32Z', YEL)),
  kid(304, 270, { shirt: GRN, arms: ['out', 'down'], hat: d('hat', hat.beanie(RED), hat.cap(BLU)) }),
  line('M272 226L240 192', BRN, 4) + d('marsh', rect(230, 178, 17, 14, '#fff', 5)),
  critter(362, 276, { color: '#A8703F', ears: 'bear', belly: '#E8C49A', tail: false, scale: 0.9 }) + d('guitar', at(362, 262, ellipse(-4, 0, 17, 13, ORG) + line('M10-6L32-20', INK, 7) + circle(-4, 0, 5, INK))),
  d('lantern', at(172, 270, rect(-9, -22, 18, 22, YEL, 4) + rect(-11, -28, 22, 7, RED, 2) + rect(-11, 0, 22, 6, RED, 2) + line('M-7-28q7-14 14 0'))),
  d('bag', path('M24 288v-26q0-14 16-14t16 14v26Z', RED) + rect(30, 268, 20, 14, YEL, 3)),
  d('mug', cup(92, 284, SKY)),
  d('log', rect(286, 280, 40, 14, BRN, 7) + circle(322, 287, 7, '#F2C478')),
].join('');

const playground = (d) => [
  bg('#C2EEFF'),
  cloud(66, 40, 0.8),
  d('plane', at(212, 40, path('M-24-6h34q12 0 14 8-4 6-14 6H-20Z', '#fff') + path('M-4 2l-12 14h10L8 2ZM-24-6l-8-12h8l8 12Z', RED))),
  tree(376, 178, 1.1),
  hill(168, '#A6DE6A', 6),
  hill(234, '#FFE0A3', 5),
  // 溜滑梯
  line('M84 256V130M118 256V130', INK, 9) + line('M84 160h34M84 184h34M84 208h34M84 232h34', INK, 5),
  path('M114 142h26q30 14 48 96l24 8v14l-34-6Q160 178 114 164Z', RED) + d('slide', star(158, 178, 10, YEL)),
  rect(76, 134, 48, 10, YEL, 3) + path('M70 100l30-26 30 26Z', d('roof', GRN, ORG)) + line('M80 100v34M120 100v34', INK, 5),
  // 鞦韆
  line('M232 250L254 104H352L374 250', INK, 9) + line('M232 250L254 104H352L374 250', YEL, 3) + line('M280 106V196M322 106V196', INK, 3) + rect(274, 194, 54, 9, BLU, 3),
  kid(301, 226, { shirt: PNK, style: d('hair', 'pig', 'short'), arms: ['up', 'up'], scale: 0.95 }),
  kid(54, 288, { shirt: YEL, arms: ['up', 'down'], hat: hat.cap(BLU) }),
  d('balloon', line('M27 222Q14 200 22 176', INK, 2) + ellipse(22, 156, 16, 20, RED)),
  // 沙坑
  path('M150 292q30-34 62 0Z', '#F2C478') + d('shovel', line('M196 268l16-26', RED, 5) + path('M190 268l12 8-12 12-8-10Z', RED)),
  d('bucket', path('M232 290l-5-26h28l-5 26Z', SKY) + line('M229 264q12-18 24 0')),
  critter(352, 290, { color: '#fff', ears: 'dog', ear: ORG, scale: 0.65 }) + d('ball', ball(302, 278, 13, GRN, '#fff')),
  d('bird', bird(174, 92, ORG)),
  d('flower', flower(214, 230, PNK)),
].join('');

const funfair = (d) => [
  bg('#FFC9A8'),
  d('firework', star(28, 34, 13, YEL) + line('M28 10v-4M50 34h5M44 50l4 4M12 50l-4 4', RED, 4)),
  // 摩天輪
  line('M128 124L82 258M128 124l46 134', INK, 9),
  circle(128, 118, 84, 'none') + circle(128, 118, 72, 'none') + line('M128 34v168M44 118h168M69 59l118 118M187 59L69 177', INK, 3),
  [[128, 34, RED], [187, 59, YEL], [212, 118, GRN], [187, 177, BLU], [128, 202, ORG], [69, 177, SKY], [44, 118, PNK], [69, 59, PUR]].map(([x, y, c], i) => rect(x - 13, y - 6, 26, 24, i === 2 ? d('cabin', c, '#fff') : i === 6 ? d('cabin2', c, INK) : c, 6)).join('') + d('hub', star(128, 118, 17, YEL), circle(128, 118, 14, '#fff')),
  floor(250, '#F2A0A8'),
  // 旋轉木馬
  path('M232 126q74-70 148 0Z', RED) + path('M270 101q36-32 72 0l6 25h-84Z', '#fff') + circle(306, 82, 6, YEL) + d('carflag', path('M306 76V56l22 8-22 7', BLU)),
  path('M232 126h148v12q-18 12-37 0-18 12-37 0-18 12-37 0-18 12-37 0Z', YEL),
  line('M262 140v106M350 140v106', '#fff', 6) + rect(226, 236, 160, 18, PUR, 5),
  at(264, 206, path('M-24 16q-4-28 14-28h14l6-22 14 8-4 18 2 24H12V6H-10v10Z', d('horse', '#fff', PNK)) + dot(16, -22, 2.5)) + at(350, 206, path('M-24 16q-4-28 14-28h14l6-22 14 8-4 18 2 24H12V6H-10v10Z', ORG) + dot(16, -22, 2.5)),
  // 人
  kid(56, 290, { shirt: SKY, arms: ['down', 'up'], scale: 0.85 }) + d('candy', line('M80 234V216', INK, 4) + circle(80, 204, 14, PNK)),
  critter(196, 290, { color: '#fff', ears: 'bunny', ear: PNK, tail: false, scale: 0.85, extra: d('bow', path('M0-36l-13-8v16ZM0-36l13-8v16Z', BLU)) }),
  d('popcorn', path('M308 292l-6-30h32l-6 30Z', RED) + circle(308, 260, 7, '#fff') + circle(318, 254, 8, '#fff') + circle(329, 260, 7, '#fff')),
  d('ticket', rect(118, 272, 36, 18, YEL, 3) + line('M142 272v18', INK, 2)),
  d('bench', rect(352, 270, 44, 7, BRN, 2) + line('M358 277v14M390 277v14')),
].join('');

const train = (d) => [
  bg('#BFE9FF'),
  d('sun', sun(40, 40, 16)) + cloud(290, 36, 0.8),
  path('M-6 170L70 92 130 150 200 80 290 170Z', '#9CC9A8') + d('snow', path('M200 80l-20 20 12-2 8 10 10-10 9 1Z', '#fff')),
  hill(166, '#A6DE6A', 5),
  d('house', rect(326, 118, 46, 40, '#fff') + path('M318 122l31-26 31 26Z', RED) + rect(342, 136, 14, 22, DRK)),
  d('cow', at(28, 172, rect(-16, -18, 32, 18, '#fff', 7) + circle(18, -18, 8, '#fff') + fill(INK, circle(-4, -10, 5, INK)) + line('M-10 0v8M10 0v8', INK, 5))),
  // 車廂
  rect(16, 176, 112, 62, YEL, 6) + rect(10, 168, 124, 10, RED, 3) + rect(26, 186, 38, 30, '#D8F6FF', 3) + rect(80, 186, 38, 30, '#D8F6FF', 3),
  at(45, 216, circle(0, -14, 11, '#FFD8B5') + dot(-4, -14, 2) + dot(4, -14, 2) + path('M-11-15q0-13 11-13t11 13Z', DRK)) + d('passenger', at(99, 216, path('M-11-22l0-12 8 5ZM11-22l0-12-8 5Z', ORG) + circle(0, -14, 12, ORG) + dot(-4, -14, 2) + dot(4, -14, 2))),
  line('M128 226h24', INK, 7),
  // 火車頭
  rect(150, 150, 62, 88, BLU, 5) + rect(142, 140, 78, 12, RED, 4) + rect(162, 164, 38, 30, '#D8F6FF', 3) + d('driver', circle(181, 182, 11, '#FFD8B5') + path('M168 178q0-14 13-14t13 14Z', INK)),
  rect(212, 178, 104, 60, BLU, 8) + path('M276 178v-22h-6v-10h32v10h-6v22Z', INK) + d('dome', path('M230 178q0-18 14-18t14 18Z', YEL)),
  line('M224 206h80', YEL, 6) + circle(316, 206, 12, d('light', YEL, RED)) + path('M314 228h16l16 26h-32Z', RED),
  d('smoke', circle(290, 128, 11, '#fff') + circle(272, 110, 15, '#fff') + circle(244, 92, 12, '#fff')),
  [40, 104, 236, 270, 304].map((x) => wheel(x, 244, 14, YEL)).join('') + wheel(180, 238, 20, d('wheel', YEL, GRN)),
  line('M-5 262H405', INK, 6) + line([10, 50, 90, 130, 170, 210, 250, 290, 330, 370].map((x) => `M${x} 264v8`).join(''), DRK, 8),
  hill(276, '#7CC74F', 2),
  // 號誌
  line('M372 270V206', INK, 6) + rect(360, 172, 24, 42, INK, 8) + circle(372, 183, 8, d('signal', RED, GRN)) + circle(372, 202, 6, '#5A6080'),
  d('bunny', at(30, 292, path('M-7-20q-6-18 1-18t5 18ZM7-20q6-18-1-18t-5 18Z', '#fff') + circle(0, -14, 13, '#fff') + dot(-4, -15, 2) + dot(4, -15, 2))),
  d('sign', rect(200, 276, 40, 18, '#fff', 3) + line('M208 285h20M222 280l6 5-6 5', INK, 2.5)),
].join('');

const airport = (d) => [
  bg('#BDE6FF'),
  cloud(60, 48, 0.9) + cloud(330, 80, 0.7),
  d('heli', at(232, 40, line('M-22-16h44M0-16v8', INK, 4) + ellipse(0, 4, 20, 12, YEL) + line('M18 2h18v-8', INK, 4) + circle(-7, 2, 6, '#D8F6FF'))),
  d('balloon', at(136, 48, path('M-18 0a18 18 0 1 1 36 0q0 12-12 22H-6Q-18 12-18 0Z', RED) + rect(-6, 28, 12, 10, BRN, 2) + line('M-6 22v6M6 22v6', INK, 2))),
  // 塔台
  rect(330, 128, 28, 84, '#D9DDF2') + path('M314 102h60l-8 28h-44Z', d('tower', SKY, YEL)) + rect(310, 94, 68, 10, RED, 3) + line('M344 94V74') + d('antenna', circle(344, 70, 6, RED)),
  fill('#8C99CC', rect(-5, 206, 410, 100, '#8C99CC')) + line('M-5 206H405') + line('M10 284h40M90 284h40M170 284h40M250 284h40M330 284h40', '#fff', 6),
  // 飛機
  path('M36 156L18 104h26l34 46Z', d('tail', RED, GRN)),
  path('M34 150h178q52 4 62 32-6 24-42 26H84Q38 202 34 150Z', '#fff') + path('M232 156q30 6 40 22h-46Z', '#7ACDF2'),
  [88, 112, 160, 184].map((x) => circle(x, 172, 8, '#7ACDF2')).join('') + d('window', circle(136, 172, 8, '#7ACDF2')),
  d('stripe', star(212, 188, 9, YEL)),
  path('M112 190h56l-34 50h-26Z', BLU) + rect(128, 218, 32, 16, d('engine', ORG, PUR), 7),
  line('M214 208v18M92 206v20', INK, 5) + wheel(214, 230, 9) + wheel(92, 230, 9),
  // 行李車
  rect(272, 232, 40, 26, YEL, 4) + rect(280, 214, 24, 20, '#D8F6FF', 3) + wheel(282, 260, 8) + wheel(304, 260, 8) + line('M312 252h12', INK, 5) + rect(324, 250, 66, 8, INK, 2) + wheel(336, 262, 7) + wheel(378, 262, 7),
  rect(330, 230, 26, 20, RED, 3) + d('case', rect(360, 224, 24, 26, GRN, 3) + line('M366 224v-6h12v6')),
  kid(44, 292, { shirt: ORG, hat: hat.cap(BLU), arms: ['up', 'up'], scale: 0.8 }) + d('paddle', circle(20, 234, 9, RED)),
  d('cone', path('M176 268l10-28 10 28Z', ORG) + rect(168, 266, 36, 7, ORG, 2)),
  d('cat', critter(240, 296, { color: '#3A3A55', belly: '#fff', nose: PNK, scale: 0.55, eyes: fill('#fff', circle(-10, -58, 6, '#fff') + circle(10, -58, 6, '#fff')) + dot(-10, -58) + dot(10, -58) })),
].join('');

const street = (d) => [
  bg('#FFE7C2'),
  d('sun', circle(24, 30, 17, ORG)),
  // 房子
  rect(14, 80, 86, 132, RED) + path('M4 84l53-38 53 38Z', DRK) + rect(100, 48, 90, 164, SKY) + rect(190, 96, 100, 116, YEL) + rect(290, 60, 96, 152, PNK),
  d('chimney', path('M74 60V34h16v38Z', '#fff')),
  [[28, 100], [64, 100]].map(([x, y]) => rect(x, y, 22, 26, '#D8F6FF', 2)).join('') + rect(42, 160, 30, 52, d('door', GRN, BLU), 3),
  [[112, 64], [152, 64], [112, 104], [152, 104]].map(([x, y], i) => rect(x, y, 26, 26, i === 3 ? d('lit', '#D8F6FF', ORG) : '#D8F6FF', 2)).join('') + rect(112, 152, 66, 60, '#fff', 3) + d('shop', cup(145, 196, RED), heart(145, 182, RED)),
  path('M186 118h108v14q-14 14-27 0-14 14-27 0-14 14-27 0-14 14-27 0Z', '#fff') + rect(204, 152, 40, 36, '#D8F6FF', 2) + d('bread', path('M210 184q0-20 14-20t14 20Z', '#E8A860')) + rect(254, 152, 26, 60, BRN, 2),
  [[304, 76], [346, 76], [304, 120], [346, 120]].map(([x, y]) => rect(x, y, 26, 28, '#D8F6FF', 2)).join('') + d('cat', at(359, 148, path('M-9-12l0-10 7 4ZM9-12l0-10-7 4Z', ORG) + circle(0, -9, 10, ORG) + dot(-4, -10, 1.8) + dot(4, -10, 1.8))) + rect(324, 166, 30, 46, PUR, 3),
  fill('#8C99CC', rect(-5, 212, 410, 94, '#8C99CC')) + line('M-5 212H405') + line('M10 262h36M80 262h36M150 262h36M220 262h36M290 262h36M360 262h36', '#fff', 5),
  // 公車、腳踏車
  at(0, 26, rect(30, 180, 132, 62, ORG, 10) + [40, 70, 100].map((x) => rect(x, 190, 24, 20, '#D8F6FF', 3)).join('') + d('buswin', rect(130, 190, 24, 40, '#D8F6FF', 3), rect(130, 190, 24, 20, '#D8F6FF', 3)) + wheel(58, 244, 13) + wheel(134, 244, 13)),
  circle(236, 278, 16, 'none') + circle(288, 278, 16, 'none') + line('M236 278l14-26h28l10 26M250 252l12 26 16-26M276 244l4 10', d('bike', RED, YEL), 5) + line('M244 250h12M270 242h10', INK, 5),
  // 紅綠燈
  line('M372 256v-40', INK, 6) + rect(360, 168, 24, 54, INK, 7) + circle(372, 180, 6, d('red', RED, '#5A6080')) + circle(372, 195, 6, YEL) + circle(372, 210, 6, d('red', '#5A6080', GRN)),
  d('bird', bird(238, 74, BLU)),
  d('dog', critter(194, 262, { color: '#fff', ears: 'dog', ear: DRK, scale: 0.6 })),
  d('cone', path('M328 294l11-28 11 28Z', ORG)),
].join('');

const construction = (d) => [
  bg('#CDEBFF'),
  cloud(330, 40, 0.8),
  // 起重機
  line('M60 214V30M84 214V30M60 60l24 24M84 60L60 84M60 108l24 24M84 108l-24 24M60 156l24 24M84 156l-24 24', ORG, 6) + rect(22, 26, 210, 13, ORG, 2) + rect(52, 42, 40, 28, d('cab', '#D8F6FF', RED), 4),
  rect(18, 34, 26, 26, '#8C99CC', 2),
  line('M206 39v36', INK) + d('load', rect(176, 76, 60, 18, RED, 2), rect(176, 76, 60, 18, GRN, 2)),
  // 大樓骨架
  line('M270 214V96H376V214M270 156H376M322 96V214', INK, 13) + line('M270 214V96H376V214M270 156H376M322 96V214', YEL, 7),
  d('panel', rect(278, 104, 36, 44, '#D8F6FF')) + kid(350, 150, { shirt: ORG, hat: hat.helmet(d('hat', YEL, SKY)), arms: ['down', 'up'], scale: 0.55 }),
  d('flag', flag(376, 92, RED, 34)),
  floor(212, '#E8B26A'),
  // 挖土機
  rect(108, 180, 66, 44, YEL, 6) + rect(120, 146, 42, 38, YEL, 4) + rect(128, 152, 26, 24, '#D8F6FF', 2) + tube('M174 196L214 150 246 196', YEL, 9) + path('M232 194h28v16q-14 14-28 2Z', d('scoop', '#8C99CC', RED)),
  rect(98, 224, 88, 24, '#4A5478', 12) + circle(112, 236, 6, '#fff') + circle(172, 236, 6, '#fff') + d('track', circle(142, 236, 6, '#fff')),
  // 工人
  kid(40, 284, { shirt: ORG, hat: hat.helmet(YEL), arms: ['down', 'out'], badge: d('vest', line('M-8-52v34M8-52v34', YEL, 5)) }),
  d('hammer', line('M76 250V222', BRN, 6) + rect(64, 208, 24, 13, '#8C99CC', 2)),
  path('M196 284q36-56 78 0Z', '#C98552') + d('mole', at(236, 262, circle(0, -8, 12, DRK) + dot(-4, -10, 2) + dot(4, -10, 2) + circle(0, -5, 3, PNK))),
  d('cone', path('M118 288l12-32 12 32Z', ORG) + line('M124 274h12', '#fff', 5)),
  // 水泥車
  path('M352 236h38v36h-38Z', GRN) + rect(360, 242, 22, 14, '#D8F6FF', 2) + rect(288, 258, 66, 14, INK, 2) + path('M292 254l8-32 36-4 14 34Z', '#fff') + d('mixer', line('M306 226l10 26M326 222l10 30', RED, 5)) + wheel(306, 276, 10) + wheel(340, 276, 10) + d('wheel', wheel(376, 276, 10)),
  d('sign', path('M170 294l16-28 16 28Z', YEL) + line('M186 276v8M186 289v1', INK, 3)),
].join('');

const snow = (d) => [
  bg('#CFE8FF'),
  path('M-6 180L96 50 170 140 240 70 406 190V306H-6Z', '#E6F1FF') + path('M96 50L64 90l16-4 14 16 14-14 18 6Z', d('peak', '#fff', PNK)),
  line('M180 28L406 74') + d('cable', rect(272, 64, 34, 26, RED, 5) + rect(278, 69, 22, 10, '#D8F6FF', 2) + line('M289 50v14')),
  pine(30, 190, 1, '#5FAE8A') + pine(374, 200, 1.1, '#5FAE8A'),
  hill(196, '#fff', 8),
  // 小木屋
  rect(258, 134, 84, 66, BRN) + path('M246 138l54-44 54 44Z', '#fff') + rect(288, 162, 24, 38, DRK, 2) + d('cabin', rect(268, 148, 16, 16, YEL)) + d('wreath', circle(300, 122, 9, 'none') + line('M300 113a9 9 0 1 0 .1 0', GRN, 5)),
  // 雪人
  circle(92, 246, 36, '#fff') + circle(92, 190, 26, '#fff') + dot(83, 185) + dot(101, 185) + d('nose', path('M92 192l26 6-26 5Z', ORG)) + line('M82 204q10 7 20 0') + path('M70 168h44M76 168v-26h32v26Z', d('snowhat', '#4A5478', RED)),
  d('buttons', specks([[92, 236], [92, 252], [92, 268]], INK, 4)) + line('M70 212q22 14 44 0M108 214l8 24', RED, 9),
  line('M58 238L30 218M126 238l28-20', DRK, 5),
  // 滑雪和雪橇
  kid(202, 264, { shirt: SKY, hat: hat.beanie(d('beanie', YEL, PUR)), arms: ['out', 'out'] }) + line('M176 268h54', INK, 8) + line('M176 268h54', RED, 3) + line('M170 222l-8 46M234 222l8 46', INK, 3),
  critter(320, 270, { color: '#fff', ears: 'bunny', ear: PNK, tail: false, extra: d('mitten', heart(0, -18, RED)) }),
  line('M282 278h76q14 0 14-14', INK, 7),
  d('penguin', at(378, 288, penguin(0, 0), 'scale(.5)')),
  d('snowballs', circle(34, 288, 10, '#E6F1FF') + circle(52, 288, 10, '#E6F1FF') + circle(43, 274, 9, '#E6F1FF')),
  d('mug', cup(262, 292, RED)),
  specks([[20, 30], [60, 110], [150, 40], [200, 100], [240, 30], [330, 20], [380, 110], [140, 160]], '#fff', 4),
].join('');

export const OUTING = [
  { id: 'beach', name: '海邊玩水', bg: '#9ADFF7', draw: beach, diffs: [D('sun', 54, 48, 47, '太陽被雲遮住'), D('boat', 184, 112, 41, '帆船'), D('dolphin', 269, 117, 29, '海豚的顏色'), D('umbrella', 63, 133, 33, '陽傘的顏色'), D('towel', 76, 273, 40, '海灘巾的條紋'), D('flag', 241, 180, 21, '沙堡的旗子'), D('bucket', 160, 266, 28, '水桶'), D('icecream', 334, 239, 28, '冰淇淋'), D('ball', 370, 270, 26, '海灘球'), D('crab', 263, 280, 24, '螃蟹'), D('starfish', 136, 212, 20, '海星'), D('gull', 258, 45, 21, '海鷗')] },
  { id: 'camping', name: '星空露營', bg: '#8293D6', draw: camping, diffs: [D('moon', 341, 46, 29, '月亮的形狀'), D('comet', 77, 53, 30, '流星'), D('tent', 110, 187, 50, '帳篷的顏色'), D('owl', 200, 112, 23, '貓頭鷹'), D('fire', 232, 222, 25, '營火'), D('hat', 308, 180, 32, '帽子'), D('marsh', 238, 185, 20, '棉花糖'), D('guitar', 368, 257, 34, '小熊的吉他'), D('lantern', 172, 255, 27, '露營燈'), D('bag', 40, 268, 26, '背包'), D('mug', 92, 272, 20, '杯子'), D('log', 307, 287, 28, '木頭')] },
  { id: 'playground', name: '公園遊樂場', bg: '#B5E68A', draw: playground, diffs: [D('plane', 208, 39, 35, '飛機'), D('slide', 157, 177, 20, '溜滑梯的星星'), D('roof', 100, 87, 31, '屋頂的顏色'), D('hair', 301, 153, 37, '髮型'), D('balloon', 22, 178, 49, '氣球'), D('shovel', 197, 264, 30, '鏟子'), D('bucket', 241, 272, 24, '水桶'), D('ball', 302, 278, 20, '球'), D('bird', 172, 92, 35, '小鳥'), D('flower', 214, 210, 26, '花')] },
  { id: 'funfair', name: '遊樂園', bg: '#FFB899', draw: funfair, diffs: [D('firework', 31, 30, 31, '煙火'), D('cabin', 212, 124, 20, '摩天輪右邊的車廂'), D('cabin2', 44, 124, 20, '摩天輪左邊的車廂'), D('hub', 128, 117, 23, '摩天輪的中心'), D('carflag', 317, 66, 20, '旋轉木馬的旗子'), D('horse', 263, 197, 28, '木馬的顏色'), D('candy', 80, 212, 29, '棉花糖'), D('bow', 196, 259, 20, '兔子的蝴蝶結'), D('popcorn', 318, 269, 30, '爆米花'), D('ticket', 136, 281, 25, '門票'), D('bench', 374, 280, 29, '長椅')] },
  { id: 'train', name: '火車出發', bg: '#A8DDF5', draw: train, diffs: [D('sun', 40, 40, 39, '太陽'), D('snow', 199, 94, 26, '山頂的雪'), D('house', 349, 127, 38, '小房子'), D('cow', 33, 155, 28, '乳牛'), D('passenger', 99, 197, 22, '貓咪乘客'), D('driver', 181, 177, 20, '火車司機'), D('dome', 244, 169, 21, '火車頭上的圓頂'), D('light', 316, 206, 20, '車燈的顏色'), D('smoke', 266, 109, 41, '火車的煙'), D('wheel', 180, 238, 20, '大輪子的顏色'), D('signal', 372, 183, 20, '號誌燈'), D('bunny', 30, 272, 25, '兔子'), D('sign', 220, 285, 27, '指示牌')] },
  { id: 'airport', name: '飛機場', bg: '#A9CDEB', draw: airport, diffs: [D('heli', 239, 40, 36, '直升機'), D('balloon', 136, 58, 35, '熱氣球'), D('tower', 344, 117, 33, '塔台的窗戶'), D('antenna', 344, 70, 20, '塔台的燈'), D('tail', 47, 127, 32, '機尾的顏色'), D('window', 136, 172, 20, '飛機的窗戶'), D('stripe', 212, 187, 20, '飛機的星星'), D('engine', 144, 226, 20, '引擎的顏色'), D('case', 372, 232, 21, '行李箱'), D('paddle', 18, 234, 20, '指揮棒'), D('cone', 186, 256, 25, '三角錐'), D('cat', 244, 273, 30, '小黑貓')] },
  { id: 'street', name: '熱鬧的街道', bg: '#FFD49A', draw: street, diffs: [D('sun', 24, 30, 24, '太陽'), D('chimney', 82, 53, 26, '煙囪'), D('door', 57, 183, 27, '門的顏色'), D('lit', 165, 117, 20, '窗戶的燈'), D('shop', 145, 184, 20, '商店的圖案'), D('bread', 224, 174, 21, '麵包'), D('cat', 359, 137, 20, '窗邊的貓'), D('buswin', 142, 245, 20, '公車的門'), D('bike', 262, 262, 34, '腳踏車的顏色'), D('red', 372, 195, 25, '紅綠燈'), D('bird', 236, 74, 35, '小鳥'), D('dog', 196, 240, 30, '小狗'), D('cone', 339, 280, 21, '三角錐')] },
  { id: 'construction', name: '工地大車', bg: '#F5C98A', draw: construction, diffs: [D('cab', 72, 56, 24, '起重機的窗戶'), D('load', 206, 85, 34, '吊起來的東西'), D('panel', 296, 126, 29, '大樓的玻璃'), D('hat', 350, 103, 20, '安全帽的顏色'), D('flag', 387, 75, 24, '旗子'), D('scoop', 246, 205, 20, '挖土機的鏟斗'), D('track', 142, 236, 20, '履帶的輪子'), D('vest', 40, 250, 23, '工人的背心'), D('hammer', 76, 229, 28, '鐵鎚'), D('mole', 236, 254, 20, '地鼠'), D('cone', 130, 272, 23, '三角錐'), D('mixer', 321, 237, 23, '水泥車的條紋'), D('wheel', 376, 276, 20, '水泥車的輪子'), D('sign', 186, 280, 23, '警告牌')] },
  { id: 'snow', name: '滑雪場', bg: '#A8D1F5', draw: snow, diffs: [D('peak', 95, 76, 31, '山頂的顏色'), D('cable', 289, 70, 27, '纜車'), D('cabin', 276, 156, 20, '木屋的窗戶'), D('wreath', 300, 122, 20, '木屋的花圈'), D('nose', 105, 197, 20, '雪人的鼻子'), D('snowhat', 92, 155, 20, '雪人帽子的顏色'), D('beanie', 202, 173, 22, '毛帽的顏色'), D('mitten', 320, 254, 20, '兔子的愛心'), D('penguin', 378, 270, 25, '企鵝'), D('snowballs', 43, 281, 26, '雪球'), D('mug', 262, 280, 20, '杯子'), D('buttons', 92, 252, 25, '雪人的鈕扣')] },
];
