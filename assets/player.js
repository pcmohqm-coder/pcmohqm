/* موزیک پلیر پایین صفحه — خدمات دیجیتال محمد
   پلی‌لیست را از همین‌جا می‌شود تغییر داد. وضعیت (آهنگ، زمان، روشن/خاموش) بین صفحه‌ها حفظ می‌شود. */
(function () {
  var TRACKS = [
    { src: 'assets/music/unite.mp3', title: 'Unite', artist: 'Mark Eliyahu' },
    { src: 'assets/music/cheshmhayash.mp3', title: 'چشم‌هایش', artist: 'شجریان' },
    { src: 'assets/music/the-way.mp3', title: 'The Way (Instrumental)', artist: 'Zack Hemsey' },
    { src: 'assets/music/happiness.mp3', title: 'Happiness Does Not Wait', artist: 'Ólafur Arnalds' }
  ];
  var KEY = 'pcm_music', st = { i: 0, t: 0, on: true, min: false };
  try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') { st.i = (+s.i >= 0 && +s.i < TRACKS.length) ? +s.i : 0; st.t = +s.t || 0; st.on = s.on !== false; st.min = !!s.min; } } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent = '.mp{position:fixed;z-index:75;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom));width:min(440px,calc(100% - 24px));direction:rtl;font-family:Vazirmatn,Tahoma,sans-serif;color:#fff;background:rgba(5,15,43,.94);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14);border-radius:20px;box-shadow:0 12px 34px rgba(2,10,30,.45);padding:8px 10px 10px}' +
    '.mp.hasnav{bottom:calc(86px + env(safe-area-inset-bottom))}' +
    '.mp .r{display:flex;align-items:center;gap:6px}.mp .tt{flex:1;min-width:0;text-align:right;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:2px 4px}' +
    '.mp .tt b{display:block;font-size:13px;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mp .tt small{display:block;font-size:11px;color:#a9bde6;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.mp button.c{flex:none;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.mp button.c:hover{background:rgba(255,255,255,.2)}.mp button.pp{width:44px;height:44px;background:linear-gradient(135deg,#ffe96a,#f7c900);color:#0a1d4d;font-size:17px}' +
    '.mp .bar{height:4px;border-radius:4px;background:rgba(255,255,255,.18);margin-top:8px;cursor:pointer;overflow:hidden}.mp .bar i{display:block;height:100%;width:0;background:#ffd95a;border-radius:4px}' +
    '.mp .ls{display:none;margin-top:8px;border-top:1px solid rgba(255,255,255,.12);padding-top:6px}.mp.open .ls{display:block}' +
    '.mp .ls button{display:flex;width:100%;gap:8px;align-items:center;text-align:right;background:none;border:0;color:#dbe6ff;font:inherit;font-size:12.5px;padding:7px 6px;border-radius:10px;cursor:pointer}' +
    '.mp .ls button.on{background:rgba(255,217,90,.14);color:#ffd95a;font-weight:800}.mp .ls button span{opacity:.6;font-size:11px;margin-inline-start:auto}' +
    '.mp.min{width:auto;left:auto;right:12px;transform:none;padding:0;border-radius:50%}.mp.min .full{display:none}.mp .mini{display:none}.mp.min .mini{display:flex}' +
    '.mp.min .mini{width:48px;height:48px;border-radius:50%;border:0;background:none;color:#ffd95a;font-size:20px;cursor:pointer;align-items:center;justify-content:center}' +
    '@media(min-width:900px){.mp,.mp.hasnav{bottom:16px;left:16px;transform:none;width:380px}.mp.min{left:auto;right:16px;width:auto}}' +
    'body.hasmp{padding-bottom:calc(var(--mpb,0px) + 98px)}@media(min-width:900px){body.hasmp{padding-bottom:84px}}' +
    '@media print{.mp{display:none}}';
  document.head.appendChild(css);

  var a = new Audio(); a.preload = 'none'; a.volume = 0.7;
  var box = document.createElement('div'); box.className = 'mp'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'پخش‌کننده موسیقی');
  if (document.getElementById('bnav')) box.classList.add('hasnav');
  box.innerHTML = '<button class="mini" type="button" aria-label="باز کردن پخش‌کننده">♪</button>' +
    '<div class="full"><div class="r">' +
    '<button class="c pp" type="button" id="mpPlay" aria-label="پخش">▶</button>' +
    '<button class="c" type="button" id="mpNext" aria-label="آهنگ بعدی">⏭</button>' +
    '<button class="tt" type="button" id="mpTitle" aria-expanded="false" aria-label="فهرست آهنگ‌ها"><b></b><small></small></button>' +
    '<button class="c" type="button" id="mpPrev" aria-label="آهنگ قبلی">⏮</button>' +
    '<button class="c" type="button" id="mpMin" aria-label="کوچک کردن">▾</button></div>' +
    '<div class="bar" id="mpBar" role="progressbar" aria-label="پیشرفت آهنگ"><i></i></div>' +
    '<div class="ls" id="mpList"></div></div>';
  function mount() { document.body.appendChild(box); document.body.classList.add('hasmp'); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  var q = function (s) { return box.querySelector(s); };
  var playBtn = q('#mpPlay'), loaded = -1, userPaused = !st.on;
  function setUI() {
    var t = TRACKS[st.i]; q('.tt b').textContent = t.title; q('.tt small').textContent = t.artist;
    playBtn.textContent = a.paused ? '▶' : '❚❚'; playBtn.setAttribute('aria-label', a.paused ? 'پخش' : 'توقف');
    q('.mini').textContent = a.paused ? '♪' : '♫';
    [].forEach.call(q('#mpList').children, function (b, k) { b.classList.toggle('on', k === st.i); });
    try { if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: 'خدمات دیجیتال محمد' }); } catch (e) {}
  }
  q('#mpList').innerHTML = TRACKS.map(function (t, k) { return '<button type="button" data-k="' + k + '">' + (k + 1).toLocaleString('fa-IR') + '. ' + t.title + ' — ' + t.artist + '</button>'; }).join('');
  function load(i, t) { st.i = (i + TRACKS.length) % TRACKS.length; a.src = TRACKS[st.i].src; loaded = st.i; if (t) { var seek = function () { try { a.currentTime = t; } catch (e) {} }; a.addEventListener('loadedmetadata', seek, { once: true }); } st.t = t || 0; save(); setUI(); }
  function play() { if (loaded !== st.i) load(st.i, st.t); var p = a.play(); if (p && p.catch) p.catch(function () { setUI(); }); }
  function go(d) { var was = !a.paused || !userPaused; load(st.i + d, 0); if (was) { userPaused = false; st.on = true; play(); } save(); }
  playBtn.onclick = function () { if (a.paused) { userPaused = false; st.on = true; play(); } else { a.pause(); userPaused = true; st.on = false; } save(); setUI(); };
  q('#mpNext').onclick = function () { go(1); }; q('#mpPrev').onclick = function () { go(-1); };
  q('#mpList').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; load(+b.dataset.k, 0); userPaused = false; st.on = true; play(); save(); };
  q('#mpTitle').onclick = function () { var o = box.classList.toggle('open'); this.setAttribute('aria-expanded', o); };
  q('#mpMin').onclick = function () { st.min = true; box.classList.add('min'); box.classList.remove('open'); document.body.classList.remove('hasmp'); save(); };
  q('.mini').onclick = function () { st.min = false; box.classList.remove('min'); document.body.classList.add('hasmp'); save(); };
  q('#mpBar').onclick = function (e) { if (!a.duration) return; var r = this.getBoundingClientRect(); var f = (r.right - e.clientX) / r.width; a.currentTime = Math.max(0, Math.min(1, f)) * a.duration; };
  a.addEventListener('timeupdate', function () { if (a.duration) q('#mpBar i').style.width = (a.currentTime / a.duration * 100) + '%'; st.t = a.currentTime; if (!a._s || Date.now() - a._s > 1500) { a._s = Date.now(); save(); } });
  a.addEventListener('ended', function () { load(st.i + 1, 0); play(); });
  a.addEventListener('play', setUI); a.addEventListener('pause', setUI);
  a.addEventListener('error', function () { if (loaded >= 0) { setTimeout(function () { load(st.i + 1, 0); if (!userPaused) play(); }, 600); } });
  window.addEventListener('pagehide', save);
  if (st.min) { box.classList.add('min'); document.body && document.body.classList.remove('hasmp'); }
  try { if ('mediaSession' in navigator) { var ms = navigator.mediaSession;
    ms.setActionHandler('play', function () { playBtn.onclick(); }); ms.setActionHandler('pause', function () { playBtn.onclick(); });
    ms.setActionHandler('nexttrack', function () { go(1); }); ms.setActionHandler('previoustrack', function () { go(-1); }); } } catch (e) {}
  load(st.i, st.t);

  /* پخش خودکار: مرورگرها قبل از اولین لمس کاربر صدا را مجاز نمی‌کنند؛ پس اول تلاش مستقیم، بعد با اولین لمس/کلیک. */
  function arm() {
    if (userPaused) return;
    var done = function () { ['pointerdown', 'touchend', 'keydown', 'click'].forEach(function (ev) { document.removeEventListener(ev, kick, true); }); };
    var kick = function (e) { if (e && e.target && box.contains(e.target)) { done(); return; } if (!userPaused && a.paused) play(); done(); };
    ['pointerdown', 'touchend', 'keydown', 'click'].forEach(function (ev) { document.addEventListener(ev, kick, true); });
    var p = a.play(); if (p && p.then) p.then(function () { done(); setUI(); }).catch(function () {});
  }
  arm();
  /* وقتی تب پنهان می‌شود موسیقی قطع نشود ولی اگر کاربر خودش متوقف کرده بود دوباره شروع نشود */
})();
