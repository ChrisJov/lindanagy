/* =========================================================
   Birthday storybook for 한나경 — script.js
   ★ EDIT EVERYTHING YOU NEED IN THE CONFIG BELOW ★
   ========================================================= */
const CONFIG = {
  // --- REPLACE THESE IMAGES WITH YOUR OWN CAPYBARA PNGs (floating stickers) ---
  capybaras: [
    'capybara/capybara-1.png',
    'capybara/capybara-2.png',
    'capybara/capybara-3.png',
    'capybara/ballon.png',
    
    // 'capybara/capybara-4.png',   <- add more here
  ],

  // --- BACKGROUND MUSIC ---
  // REPLACE music/birthday-song.mp3 WITH YOUR OWN MP3 (same filename), or change the path here.
  music: { src: 'btob.mp3', volume: 0.6, loop: true },

  // --- BOOK: 10 album + letter spreads ---------------------------------------
  // Photos: photos/album-01.jpg ... album-30.jpg (3 per page) — REPLACE THESE FILES
  // or change the paths below. Edit each caption/title/text freely.
  spreads: [
    { caption: 'Anna', title: 'Message,',
      text: `린다나경🩵 생일 축하해 아기 린다가 20살 생일이라니ㅠㅠ 영원히 아기다.👼🏻

우리가 만난 지 벌써 4개월이 지났어 그동안 너무 행복했던 기억이 많아서 모든 기억이 소중해 지금도 만나면 너무 즐겁고!!! 보고 싶다 곧 보자 종강하고 나서라도 만나자

요즘 우리 둘이 백거짓에 푹 빠져서 맨날 릴스 보내고 과몰입하고ㅎㅎ 즐거워 우리 만날 때도 막 공강인데도 만나줘서 너무 고마웠어 한정선도 사 오고ㅠㅠ 진짜 감동이었어🥹

내가 이렇게 편하게 생각하는 동생이 생길지 몰랐는데 필리핀 어학연수를 통해서 너무 좋은 동생언니를 만나서 행복해 정말 후회 없는 선택이었어 우리 모두가 다 그렇게 생각하는 거 같아서 더 애틋해😭😭

필리핀에서 좋은 사람을 너무 많이 만나서 필리핀이 더 좋은 기억으로 남은 거 같아 그중 한 사람이 린다나경이고🥰

20살 생일 가족들이랑 친구들이랑 행복하게 보내길 바라!!! 다시 한번 생일 축하해🎂🎉🥳💟💟💟

- 권가은` },
    { caption: 'Katie', title: 'Message',
      text: `린다나경❤️ 생일 축하해!!!!

필리핀에서 널 만난 건 내 인생의 행운이었던 거 같아💕 그때부터 항상 감동받거나 그런 일 있으면 하나하나 다 기억해주고 나 너무 좋게 봐줘서 항상 고마워 🥺

생일 물어보고 대답해주면 바로 달력에 적고… 사람이 남한테 관심 가지는 게 진짜 어려운 일인데 그게 당연하게 몸에 배어 있는 거 같아서 너무너무 신기하고 진짜 많이 배웠어.

우리 주려고 한정선 갔다가 다시 학교로 와준 것도 너무 감동이어서 나 진짜 내 친한 친구들한테 내 친구 중에 이런 친구가 있는데 너무너무 착하다라는 말만 엄청 했어 ㅎㅎㅎㅎ

항상 진심으로 대해줘서 너무 고마워🥲 너의 그 친절과 배려를 모두 다 알고 있어. 친절한 사람이 나중에 성공한대잖아!!! 진짜야. 좋은 사람 주변에는 좋은 사람이 많은 법이거든 ☺️☺️

생일 너무너무 축하하고 빨리 만나자❤️❤️❤️

- 유혜림`},
    { caption: 'Ellie', title: 'Me',
      text: `나의 아기 린다나경!!!! 생일 너무너무 축하해 🤍🤍

한 달 동안 같이 방 쓰면서 모든 순간이 너 덕분에 넘넘 즐겁구 행복햇섷ㅎ 올해 있었던 일들 중 행복했던 기억에 너가 참 많아~~

앞으로두 우리 같이 행복하자 ♡

-최민유`},
    { caption: 'Aina', title: 'Message',
      text: `나경아~~~ 생일 축하해💖🎂

필리핀 어학연수를 감으로써 너라는 사람을 알게 돼서 너무 운이 좋은 것 같아. 항상 따뜻한 말 자주 해주고, 옆에 있을 때 즐거움을 느끼게 해주는 사람이라서 고마워.

우리 1월에 놀러 가서 또 재미나게 놀자!! 졸업해서도 연락 자주 할 테니까 걱정하지 마.

세상에서 제일 행복한 하루 보냈으면 좋겠어, 내 키링녀🤍🤍🤍🤍🤍😍

- 고수연`},
    { caption: 'Chris', title: 'Message',
      text: `린다야, 생일 정말 정말 축하해! 

한국에서 항상 안전하고 건강하게 지냈으면 좋겠어. 자전거 탈 때도 늘 조심하고, 특히 일할 때는 충분히 쉬면서 건강 잘 챙겨!

비록 내가 멀리 떨어져 있지만, 절대 너를 실망시키지 않겠다고 약속할게. 우리의 우정은 거리에 따라 달라지는 게 아니니까.

내일은 너희와 함께 술 한잔할게! 오늘 너의 특별한 날을 마음껏 즐기고, 모든 순간을 행복하게 보내길 바라.

다시 한번 생일 정말 축하해, 린다!

— 이요셉`},
    { caption: 'Rayne', title: 'Message',
      text: `happy happy birthday linda! you know how much we value you as our youngest friend in our circle LOL 🤣 i'm really excited to see your future as a kindergarten teacher! it suits you. you have us as your support system. everything will be okay in your path, if you need someone to talk just chat us! we're not basically chatting each and everyday but we don't easily forget how good your heart is. again happy birthday and more birthday to come! see you in january!! 🫶🏼`},
    { caption: 'John', title: 'Message',
     text: `helloooo lindaaaa, happy birthday to youuu!! I wish you all the best and I hope u achieve all of your dreams. I’m really glad that I got to know youuu and become friends with you until now,  I hope this friendship will last forever. thank youu for being one of the energizer of our group, sleepy maknae!! see youuu soooon!! 🥳🍰`},
  ],
  signature: ' ♡ ♡ ♡',   // shown at the bottom of every letter
  finalNote: '✨ The last page… but one more surprise is waiting!',

  // --- FINAL GIFT CARD ---------------------------------------------------------
  gift: {
    photo: 'gift/gift-photo.jpg',          // REPLACE THIS IMAGE WITH YOUR OWN PHOTO
    title: 'Happy Birthday, Han Nagyeong! ♡',
    text: "enjoy your ㄹㅈㄷ day lindayang!!",
  },
};

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const wait = ms => new Promise(r => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- scenes & transitions ---------------- */
let currentScene = 'welcome';
function showScene(name) {
  const from = $('#scene-' + currentScene), to = $('#scene-' + name);
  if (from === to) return;
  from.classList.add('leaving'); from.classList.remove('active');
  setTimeout(() => from.classList.remove('leaving'), 800);
  to.classList.add('active');
  currentScene = name;
  document.body.dataset.scene = name;
}
/* purple "magic" wipe with sparkles — runs cb when screen is covered */
async function magicTransition(cb) {
  const m = $('#magic');
  m.classList.add('on');
  burst(innerWidth / 2, innerHeight / 2, 18);
  await wait(900); cb && cb(); await wait(450);
  m.classList.remove('on');
}
/* little sparkle / heart explosion at x,y */
function burst(x, y, n = 12) {
  const fx = $('#fx'), set = ['✦', '♡', '✧', '★', '❀'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = 'pop'; s.textContent = set[i % set.length];
    s.style.cssText = `left:${x}px;top:${y}px;font-size:${rand(14, 28)}px;color:${i % 2 ? '#fff' : '#ffe27a'};` +
      `--dx:${rand(-150, 150)}px;--dy:${rand(-150, 100)}px;text-shadow:0 0 8px #b79cf0`;
    fx.appendChild(s); setTimeout(() => s.remove(), 1000);
  }
}

/* ---------------- floating decorations ---------------- */
/* Welcome page only: capybaras all float straight UP (CSS handles the movement).
   Spread evenly across the width, with random size / speed / start time. */
function spawnCapybaras() {
  const bg = $('#bg');
  const n = innerWidth < 700 ? 14 : innerWidth < 1100 ? 18 : 24;     // <- how many capybaras
  for (let i = 0; i < n; i++) {
    const size = rand(40, 84);
    const img = document.createElement('img');
    img.src = CONFIG.capybaras[i % CONFIG.capybaras.length];
    img.alt = ''; img.className = 'capy'; img.draggable = false;
    img.style.setProperty('--x', ((i + rand(0.1, 0.9)) / n * 96 + 1) + '%');   // evenly spread
    img.style.setProperty('--s', size + 'px');
    img.style.setProperty('--o', rand(0.6, 0.95).toFixed(2));
    img.style.setProperty('--d', (rand(16, 28) * (84 / size) ** 0.4).toFixed(1) + 's');   // bigger = a bit faster
    img.style.setProperty('--delay', '-' + rand(0, 26).toFixed(1) + 's');                 // already mid-air on load
    bg.appendChild(img);
  }
}
function spawnTwinkles() {
  if (reduceMotion) return;
  const fx = $('#fx'), set = ['♡', '✦', '✧', '♡', '★'];
  setInterval(() => {
    if (fx.querySelectorAll('.twinkle').length > 14) return;
    const t = document.createElement('span');
    t.className = 'twinkle'; t.textContent = set[Math.floor(rand(0, set.length))];
    t.style.left = rand(2, 96) + '%'; t.style.fontSize = rand(12, 26) + 'px';
    t.style.setProperty('--d', rand(7, 12) + 's'); t.style.setProperty('--x', rand(-60, 60) + 'px');
    fx.appendChild(t); t.addEventListener('animationend', () => t.remove());
  }, 900);
}

/* ---------------- background music ---------------- */
/* One single Audio object for the whole site: it is never recreated or restarted,
   so flipping pages / switching scenes can't make it restart. */
const music = { audio: null, started: false, userMuted: false };
function musicPrime() {
  if (music.audio) return;

  const a = new Audio(CONFIG.music.src);
  a.loop = CONFIG.music.loop;
  a.volume = CONFIG.music.volume;
  a.preload = 'auto';

  music.audio = a;
}

function musicStart() {
  const a = music.audio || new Audio(CONFIG.music.src);

  if (!music.audio) {
    a.loop = CONFIG.music.loop;
    a.volume = CONFIG.music.volume;
    music.audio = a;
  }

  if (music.started) return;

  music.started = true;
  a.muted = music.userMuted;

  a.play().then(() => {
    $('#btn-music').hidden = false;
    syncMusicBtn();
  }).catch(error => {
    console.warn('Music playback was blocked:', error);
    music.started = false;
  });
}
function syncMusicBtn() {
  const b = $('#btn-music');
  b.textContent = music.userMuted ? '🔇' : '🔊';
  b.classList.toggle('muted', music.userMuted);
  b.setAttribute('aria-label', music.userMuted ? 'Unmute music' : 'Mute music');
}
function initMusic() {
  $('#btn-music').addEventListener('click', () => {
    music.userMuted = !music.userMuted;
    if (music.audio) { music.audio.muted = music.userMuted; if (!music.userMuted && music.audio.paused) music.audio.play().catch(() => {}); }
    syncMusicBtn();
  });
}

/* ---------------- 1. welcome ---------------- */
function initWelcome() {
  $('#btn-continue').addEventListener('click', () => showScene('cake'));
}

/* ---------------- 2. cake / candle ---------------- */
function initCake() {
  const flame = $('#flame'), cake = $('#cake');
  let done = false;
  async function blow(e) {
    if (done) return; done = true;
    musicPrime();                                   // unlock audio (silent) inside the click
    e && e.preventDefault && e.preventDefault();
    flame.classList.add('out'); $('#tap-hint').style.display = 'none';
    // tiny smoke puffs
    for (let i = 0; i < 6; i++) {
      const s = document.createElement('span');
      s.className = 'smoke'; s.style.setProperty('--sx', rand(-26, 26) + 'px'); s.style.animationDelay = i * 0.12 + 's';
      cake.appendChild(s); setTimeout(() => s.remove(), 2200);
    }
    const r = flame.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 10);
    $('#cake-text').textContent = 'Jankkaman imnida✨';
    await wait(1700);
    magicTransition(() => { showScene('book'); startBook(); musicStart(); });
  }
  flame.addEventListener('pointerdown', blow);   // works for mouse + touch
  flame.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') blow(e); });
}

/* ---------------- 3. book ---------------- */
const book = { leaves: [], cur: 0, busy: false, opened: false, fc: null, N: 0, timer: null, started: false, ended: false };

const photoExtensions = [
  'jpg', 'png', 'jpg', 'jpg', 'jpg',
  'jpg', 'jpg', 'jpg', 'jpg', 'jpg',
  'jpg', 'jpg', 'jpg', 'jpg', 'jpg',
  'jpg', 'jpg', 'jpg', 'jpg', 'jpg',
  'jpg',
  // Continue until all 30 photos
];

const photoPath = n =>
  `photos/album-${String(n).padStart(2, '0')}.${photoExtensions[n - 1]}`;
function face(cls, html) { const d = document.createElement('div'); d.className = 'face ' + cls; d.innerHTML = html; return d; }
function albumHTML(i) {
  const s = CONFIG.spreads[i], b = i * 3 + 1;
  const pics = [0, 1, 2].map(k => `<div class="polaroid"><img src="${photoPath(b + k)}" alt="Photo ${b + k}" loading="lazy"></div>`).join('');
  return `<div class="album"><h4>${s.caption}</h4><div class="photos">${pics}</div></div>`;
}
function letterHTML(i) {
  const s = CONFIG.spreads[i];
  return `<div class="letter"><h4>${s.title}</h4><div class="body">${s.text}</div><div class="sign">${CONFIG.signature}</div></div>`;
}
const introHTML = `<div class="center-page intro">
  <div class="big-emoji">🍰</div>
  <h3>Happy Birthday,</h3><h2>Han Nagyeong!</h2>
  <img class="page-capy" src="capybara/capy.png" alt=""><!-- REPLACE WITH YOUR CAPYBARA -->
</div>`;
const dedicationHTML = `<div class="center-page"><img class="page-capy" src="capybara/capy-2.png" alt=""><!-- REPLACE WITH YOUR CAPYBARA -->
  <p>A cute book<br>made just for</p><h3 style="font-size:2.2em;font-weight:400;color:var(--lav-d)">Linda Nagyeong ♡</h3></div>`;
const frontCoverHTML = `<div class="center-page"><img class="page-capy" src="capybara/capybara-2.png" alt=""><!-- REPLACE WITH YOUR CAPYBARA -->
  <h3>Happy Birthday</h3><h2>Han Nagyeong</h2><div class="kr"></div><div class="open-hint">Open it juseyo✦</div></div>`;
const finalHTML = `<div class="center-page"><div class="big-emoji">💜</div><p>You reached the last page.<br>Thank you for being you,<br>Nagyeong.</p>
  <img class="page-capy" src="capybara/capybara-3.png" alt=""><!-- REPLACE WITH YOUR CAPYBARA --></div>`;
const endHTML = `<div class="center-page"><h3 style="font-size:2.6em;font-weight:400;color:var(--lav-d)">The End</h3><p>…or maybe<br>just the beginning ✦</p></div>`;

function buildBook() {
  const el = $('#book'), anchor = $('#corner-l');
  // static pieces: cover/left page 0 (also becomes the closing cover) and right base
  const cover = document.createElement('div'); cover.className = 'leaf cover';
  cover.append(face('front', dedicationHTML), face('back cover-back', '<img src="capybara/capybara-1.png" alt="">'));
  cover.querySelector('.face.back').style.transform = 'rotateY(180deg)';
  cover.classList.add('closed');
  el.insertBefore(cover, anchor); book.cover = cover;

  const base = document.createElement('div'); base.className = 'base-right';
  base.append(face('front', endHTML)); el.insertBefore(base, anchor);

  // front cover (closed book): its back is the dedication page
  const fc = document.createElement('div'); fc.className = 'leaf right fcover'; fc.style.zIndex = 150;
  fc.append(face('front fcover', frontCoverHTML), face('back', dedicationHTML));
  fc.addEventListener('click', openBook);
  el.insertBefore(fc, anchor); book.fc = fc;

  // 11 leaves: leaf0 front = intro; leaf i front = letter i; back of leaf i = album i+1 (leaf10 back = final message)
  const N = CONFIG.spreads.length + 1; book.N = N;
  for (let i = 0; i < N; i++) {
    const leaf = document.createElement('div'); leaf.className = 'leaf right';
    leaf.style.zIndex = N - i + 1;
    leaf.append(face('front', i === 0 ? introHTML : letterHTML(i - 1)),
                face('back', i < N - 1 ? albumHTML(i) : finalHTML));
    el.insertBefore(leaf, anchor); book.leaves.push(leaf);
  }
}
function updateUI() {
  const page = Math.min(book.cur + 1, 11);
  $('#counter').textContent = `Page ${page} / 11`;
  $('#btn-prev').disabled = book.cur === 0 || book.ended;
  $('#btn-next').disabled = book.cur >= book.N || book.ended;
}
async function flip(dir) {
  if (!book.opened) return openBook();
  if (book.busy || book.ended) return;
  const i = dir > 0 ? book.cur : book.cur - 1;
  if (i < 0 || i >= book.N) return;
  clearTimeout(book.timer); $('#book-note').textContent = '';
  book.busy = true;
  const leaf = book.leaves[i];
  leaf.style.zIndex = 100;
  leaf.classList.toggle('flipped', dir > 0);
  book.cur += dir; updateUI();
  await wait(1150);
  leaf.style.zIndex = dir > 0 ? i + 3 : book.N - i + 1;
  book.busy = false;
  if (book.cur === book.N) {            // reached the final message page
    $('#book-note').textContent = CONFIG.finalNote;
    burst(innerWidth / 2, innerHeight / 2, 14);
    book.timer = setTimeout(closeBook, 4500);
  }
}
async function closeBook() {
  if (book.ended) return; book.ended = true; updateUI();
  const b = $('#book');
  b.classList.add('closing');
  $('#book-ui').style.opacity = 0;
  $('#book-note').textContent = '';
  for (let i = book.N - 1; i >= 0; i--) {
    const l = book.leaves[i];
    l.style.zIndex = 100 + (book.N - i);
    l.classList.remove('flipped');
    await wait(110);
  }
  book.fc.style.zIndex = 100 + book.N + 1;
  book.fc.classList.remove('flipped');
  await wait(650);
  book.cover.style.zIndex = 300;
  book.cover.classList.add('closed');
  b.classList.add('shut', 'closed-state');
  await wait(1300);
  burst(innerWidth / 2, innerHeight / 2, 14);   // sparkle on the closed book
  await wait(1300);                              // hold so the closed book stays visible
  magicTransition(() => { showScene('gift'); });
}
function startBook() {                 // book appears CLOSED, waiting to be tapped
  if (book.started) return; book.started = true;
  $('#book-area').classList.add('appear'); updateUI();
}
async function openBook() {            // cover swings open, book slides to the centre
  if (book.opened || book.busy) return;
  book.opened = true; book.busy = true;
  const b = $('#book');
  b.classList.remove('shut', 'closed-state');
  book.fc.style.zIndex = 150; book.fc.classList.add('flipped');
  book.cover.classList.remove('closed');
  $('#book-note').textContent = '';
  burst(innerWidth / 2, innerHeight / 2, 12);
  await wait(1150);
  book.fc.style.zIndex = 2; book.busy = false;
  $('#book-ui').classList.remove('hidden'); updateUI();
}
function initBook() {
  buildBook();
  $('#btn-next').addEventListener('click', () => flip(1));
  $('#btn-prev').addEventListener('click', () => flip(-1));
  $('#corner-r').addEventListener('click', () => flip(1));
  $('#corner-l').addEventListener('click', () => flip(-1));
  // keyboard + swipe
  addEventListener('keydown', e => { if (currentScene !== 'book') return; if (!book.opened && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) openBook(); if (e.key === 'ArrowRight') flip(1); if (e.key === 'ArrowLeft') flip(-1); });
  let sx = null; const area = $('#book-area');
  area.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  area.addEventListener('touchend', e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 45) flip(dx < 0 ? 1 : -1);
  });
}

/* ---------------- 4. gift ---------------- */
function initGift() {
  const gift = $('#gift'), card = $('#card');
  $('#card-title').textContent = CONFIG.gift.title;
  $('#card-photo').src = CONFIG.gift.photo;
  $('#card-letter').textContent = CONFIG.gift.text;
  let opened = false;
  async function open() {
    if (opened) return; opened = true;
    $('#gift-hint').style.display = 'none';
    gift.classList.add('opening');                       // ribbon loosens, lid lifts, glow appears (CSS)
    const r = gift.getBoundingClientRect();
    await wait(900); burst(r.left + r.width / 2, r.top + r.height * .3, 16);
    await wait(1100);
    $('#gift-stage').classList.add('gone');
    await wait(500);
    card.classList.add('show'); burst(innerWidth / 2, innerHeight / 2, 20);
  }
  gift.addEventListener('click', open);
  gift.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  $('#btn-replay').addEventListener('click', () => location.reload());
}

/* ---------------- boot ---------------- */
addEventListener('DOMContentLoaded', () => {
  spawnCapybaras(); spawnTwinkles();
  initWelcome(); initMusic(); initCake(); initBook(); initGift();
});
