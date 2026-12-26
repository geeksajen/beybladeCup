import { GROUPS, SCENES, drawScene } from './scenes.js';

const HINTS = 3;
const $ = (id) => document.getElementById(id);
const pics = [...document.querySelectorAll('.pic')];

/* ---------- 存在這台裝置的紀錄（無痕模式可能不能存，不影響遊玩） ---------- */

const KEY = 'spotTheDifference';
const save = { count: 5, muted: false, stars: {} };
try {
  Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}'));
} catch {
  /* 沒有紀錄就用預設值 */
}
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    /* 存不了就只在這次有效 */
  }
}

/* ---------- 音效 ---------- */

let audio;
function play(notes) {
  if (save.muted) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume();
    notes.forEach(([freq, delay, length]) => {
      const t = audio.currentTime + delay;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + length);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + length);
    });
  } catch {
    /* 沒有聲音也能玩 */
  }
}
const SOUND = {
  hit: [[660, 0, 0.15], [990, 0.1, 0.25]],
  miss: [[180, 0, 0.18]],
  hint: [[520, 0, 0.12], [620, 0.12, 0.2]],
  win: [[523, 0, 0.2], [659, 0.14, 0.2], [784, 0.28, 0.2], [1047, 0.42, 0.5]],
};

/* ---------- 選圖 ---------- */

const starRow = (n) =>
  [1, 2, 3]
    .map((i) => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.7-5.9-3.3-5.9 3.3 1.2-6.7L2.5 9.5l6.6-.9Z"/></svg>`)
    .join('');

function showMenu() {
  round = null;
  $('game').hidden = true;
  $('menu').hidden = false;
  drawStars();
  if (lastScene) document.querySelector(`[data-scene="${lastScene}"]`).scrollIntoView({ block: 'center' });
}

function drawStars() {
  document.querySelectorAll('[data-count]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.count) === save.count)));
  const starsOf = (s) => save.stars[`${s.id}-${save.count}`] || 0;
  SCENES.forEach((s) => {
    const el = document.querySelector(`[data-scene="${s.id}"] .stars`);
    el.innerHTML = starRow(starsOf(s));
    el.setAttribute('aria-label', `${starsOf(s)} 顆星`);
  });
  GROUPS.forEach((g, i) => {
    $(`done${i}`).textContent = `完成 ${g.scenes.filter(starsOf).length} / ${g.scenes.length}`;
  });
}

// 縮圖只在一開始畫一次，之後只更新星星
function buildMenu() {
  $('jump').innerHTML = GROUPS.map((g, i) => `<button type="button" class="btn" data-group="${i}">${g.name}</button>`).join('');
  $('cards').innerHTML = GROUPS.map((g, i) => {
    const cards = g.scenes.map(
      (s) =>
        `<button type="button" class="card" data-scene="${s.id}"><svg viewBox="0 0 400 300" aria-hidden="true">${drawScene(s)}</svg><div>${s.name}<span class="stars" role="img"></span></div></button>`,
    );
    return `<section class="group" id="group${i}"><h2>${g.name}<small id="done${i}"></small></h2><div class="cards">${cards.join('')}</div></section>`;
  }).join('');
}

/* ---------- 一局遊戲 ---------- */

let round = null;
const lastUsed = {};
let lastScene = null; // 回到選圖時捲到剛剛玩的那一張

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function start(scene) {
  // 上一局沒出現過的優先，重玩才會有新的地方可以找
  const used = lastUsed[scene.id] || [];
  const picked = shuffle(scene.diffs)
    .sort((a, b) => used.includes(a.id) - used.includes(b.id))
    .slice(0, save.count);
  lastScene = scene.id;
  lastUsed[scene.id] = picked.map((x) => x.id);

  // 每個不同隨機改在其中一張圖
  const changed = [new Set(), new Set()];
  picked.forEach((x) => changed[Math.random() < 0.5 ? 0 : 1].add(x.id));

  round = { scene, picked, found: new Set(), misses: 0, hints: 0, seconds: 0, hinted: null };
  pics.forEach((pic, i) => {
    pic.innerHTML = drawScene(scene, changed[i]) + '<g class="marks"></g><g class="help"></g>';
  });
  $('menu').hidden = true;
  $('game').hidden = false;
  $('game').style.setProperty('--scene', scene.bg);
  $('say').innerHTML = '';
  scrollTo(0, 0);
  updateBar();
}

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function updateBar() {
  const total = round.picked.length;
  const n = round.found.size;
  const slots = $('slots');
  if (slots.children.length !== total) slots.innerHTML = '<i></i>'.repeat(total);
  [...slots.children].forEach((el, i) => el.classList.toggle('on', i < n));
  slots.setAttribute('aria-label', `找到 ${n} 個，共 ${total} 個`);
  $('clock').textContent = clock(round.seconds);
  $('hintLeft').textContent = HINTS - round.hints;
  $('hint').disabled = round.hints >= HINTS || !!round.hinted || n === total;
}

function say(text) {
  const span = document.createElement('span');
  span.textContent = text;
  $('say').replaceChildren(span);
}

const addTo = (layer, svg) => pics.forEach((p) => p.querySelector(layer).insertAdjacentHTML('beforeend', svg));

function tap(e) {
  if (!round || round.found.size === round.picked.length) return;
  const pic = e.currentTarget;
  const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(pic.getScreenCTM().inverse());
  // 小螢幕上點擊範圍至少 22px，手指才點得到
  const least = 22 * (400 / pic.clientWidth);
  const distance = (x) => Math.hypot(x.x - point.x, x.y - point.y);
  // 範圍重疊時，還沒找到的優先
  const isFound = (x) => round.found.has(x.id);
  const hit = round.picked
    .filter((x) => distance(x) <= Math.max(x.r, least))
    .sort((a, b) => isFound(a) - isFound(b) || distance(a) - distance(b))[0];

  if (!hit) {
    round.misses++;
    play(SOUND.miss);
    const cross = `d="M-9-9L9 9M9-9L-9 9" transform="translate(${point.x} ${point.y})"`;
    const help = pic.querySelector('.help');
    help.insertAdjacentHTML('beforeend', `<g><path class="miss" stroke-width="12" ${cross}/><path class="miss" ${cross}/></g>`);
    const mark = help.lastElementChild;
    setTimeout(() => mark.remove(), 800);
    say('這裡一樣喔，再找找看');
    return;
  }
  if (round.found.has(hit.id)) {
    say('這裡找過了');
    return;
  }

  round.found.add(hit.id);
  if (round.hinted === hit.id) {
    round.hinted = null;
    pics.forEach((p) => p.querySelector('.lens')?.remove());
  }
  const ring = `cx="${hit.x}" cy="${hit.y}" r="${hit.r}" pathLength="100"`;
  addTo('.marks', `<circle class="ring" stroke="#fff" stroke-width="10" ${ring}/><circle class="ring" stroke="#FF2E4D" stroke-width="5" ${ring}/>`);
  say(`找到了！${hit.name}`);
  updateBar();
  if (round.found.size === round.picked.length) {
    play(SOUND.win);
    const finished = round;
    setTimeout(() => round === finished && win(), 900);
  } else {
    play(SOUND.hit);
  }
}

function hint() {
  const left = round.picked.filter((x) => !round.found.has(x.id));
  if (!left.length || round.hinted || round.hints >= HINTS) return;
  const target = left[Math.floor(Math.random() * left.length)];
  round.hints++;
  round.hinted = target.id;
  // 圈大一點、偏一點，還是要自己找
  const x = target.x + (Math.random() * 24 - 12);
  const y = target.y + (Math.random() * 24 - 12);
  addTo('.help', `<circle class="lens" cx="${x}" cy="${y}" r="${target.r + 20}"/>`);
  play(SOUND.hint);
  say('看看圈圈附近');
  updateBar();
}

function win() {
  const { misses, hints, scene, seconds } = round;
  const cost = misses + hints * 3;
  const stars = cost <= 2 ? 3 : cost <= 8 ? 2 : 1;
  const key = `${scene.id}-${save.count}`;
  save.stars[key] = Math.max(save.stars[key] || 0, stars);
  persist();
  $('winStars').innerHTML = starRow(stars);
  $('winStars').setAttribute('aria-label', `${stars} 顆星`);
  $('winText').textContent = `花了 ${clock(seconds)}。` + (stars === 3 ? '眼睛好厲害！' : '少點錯、少用提示，星星會更多。');
  $('win').showModal();
}

/* ---------- 按鈕 ---------- */

function drawMute() {
  $('mute').innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9.5v5h4l5 4v-13l-5 4Z"/><path d="${save.muted ? 'M17 9.5l5 5M22 9.5l-5 5' : 'M17 9q2.5 3 0 6M20 6.5q4 5.5 0 11'}"/></svg>`;
  $('mute').setAttribute('aria-label', save.muted ? '開啟聲音' : '關閉聲音');
}

pics.forEach((p) => p.addEventListener('click', tap));
$('back').onclick = showMenu;
$('hint').onclick = hint;
$('mute').onclick = () => {
  save.muted = !save.muted;
  persist();
  drawMute();
};
$('cards').onclick = (e) => {
  const card = e.target.closest('[data-scene]');
  if (card) start(SCENES.find((s) => s.id === card.dataset.scene));
};
document.querySelectorAll('[data-count]').forEach((b) => {
  b.onclick = () => {
    save.count = Number(b.dataset.count);
    persist();
    drawStars();
  };
});
$('jump').onclick = (e) => {
  const b = e.target.closest('[data-group]');
  if (b) $(`group${b.dataset.group}`).scrollIntoView();
};
$('next').onclick = () => {
  $('win').close();
  start(SCENES[(SCENES.indexOf(round.scene) + 1) % SCENES.length]);
};
$('again').onclick = () => {
  $('win').close();
  start(round.scene);
};
$('home').onclick = () => {
  $('win').close();
  showMenu();
};
// 按 Esc 或手機返回鍵關掉過關畫面時，回到選圖
$('win').addEventListener('cancel', showMenu);

setInterval(() => {
  if (!round || document.hidden || round.found.size === round.picked.length) return;
  round.seconds++;
  $('clock').textContent = clock(round.seconds);
}, 1000);

drawMute();
buildMenu();
showMenu();
