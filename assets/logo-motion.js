/* لوگو موشن خدمات دیجیتال محمد: ورود وسط صفحه ← نشستن در هیرو ← حرکت‌های ملایم دائمی */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var DIR = 'assets/logo-motion/';
  /* موقعیت هر لایه روی بوم مربعی (درصد) */
  var POS = {
    phone: [44.792, 0.035, 17.118, 28.993],
    cable: [27.847, 24.375, 28.576, 23.507],
    globe: [1.013, 2.399, 53.8, 78.63],
    pill: [38.785, 11.285, 5.451, 11.701],
    wifi: [61.493, 7.882, 23.542, 12.188],
    dot: [68.09, 17.083, 9.653, 8.854],
    monitor: [63.75, 22.465, 32.639, 26.285],
    keyb: [13.125, 69.826, 41.076, 17.465],
    phones: [47.708, 69.201, 26.875, 23.924],
    insta: [73.993, 65.104, 19.34, 19.757],
    id: [19.167, 60.069, 56.736, 10.243],
    name: [20.625, 45.312, 53.472, 16.042],
    tech: [73.819, 49.653, 25.729, 13.611]
  };
  var ORDER = ['phone', 'cable', 'globe', 'pill', 'wifi', 'dot', 'monitor', 'keyb', 'phones', 'insta', 'id', 'name', 'tech'];
  var DEPTH = { base: 0, phone: 5, cable: 7, globe: 9, pill: 12, wifi: 24, dot: 28, monitor: 26, keyb: 30, phones: 34, insta: 32, id: 38, name: 44, tech: 40 };
  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function el(tag, cls) { var e = doc.createElement(tag); if (cls) e.className = cls; return e; }

  function build() {
    var box = el('div', 'lm'); box.setAttribute('role', 'img'); box.setAttribute('aria-label', 'لوگوی خدمات دیجیتال محمد');
    var tilt = el('div', 'lmTilt'); box.appendChild(tilt);
    var imgs = {};
    function add(n, pos) {
      var im = new Image(); im.src = DIR + n + '.webp?v=28'; im.alt = ''; im.decoding = 'async'; im.draggable = false;
      im.className = 'lmL lm-' + n; im.dataset.n = n;
      if (pos) { im.style.left = pos[0] + '%'; im.style.top = pos[1] + '%'; im.style.width = pos[2] + '%'; im.style.height = pos[3] + '%'; }
      else { im.style.left = '0'; im.style.top = '0'; im.style.width = '100%'; im.style.height = '100%'; }
      tilt.appendChild(im); imgs[n] = im; return im;
    }
    add('base');
    ORDER.forEach(function (n) { add(n, POS[n]); });
    var full = add('full'); full.classList.add('lm-full'); full.style.zIndex = '1000';
    var shine = el('div', 'lmShine'); tilt.appendChild(shine);
    return { box: box, tilt: tilt, imgs: imgs, shine: shine };
  }

  function whenLoaded(L) {
    var ps = Object.keys(L.imgs).map(function (k) {
      var im = L.imgs[k];
      return im.decode ? im.decode().catch(function () {}) : new Promise(function (r) { im.onload = im.onerror = r; });
    });
    return Promise.race([Promise.all(ps), new Promise(function (r) { setTimeout(r, 4500); })]);
  }

  /* زمان‌بندی ورود. k = ضریب سرعت (۱ = کامل، کمتر = سریع‌تر) */
  function assemble(L, W, k) {
    var anims = [], z = W / 440;
    function A(n, frames, delay, dur, ease, origin) {
      var im = L.imgs[n], d = (DEPTH[n] || 0) * z;
      if (origin) im.style.transformOrigin = origin;
      frames = frames.map(function (f) {
        var o = {}; for (var p in f) o[p] = f[p];
        o.transform = (f.transform || '') + ' translateZ(' + d.toFixed(1) + 'px)';
        return o;
      });
      var a = im.animate(frames, { duration: dur * k, delay: delay * k, easing: ease || 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
      anims.push(a); return a;
    }
    var OV = 'cubic-bezier(.2,1.35,.4,1)', OUT = 'cubic-bezier(.16,1,.3,1)';
    var T = function (x, y, extra) { return 'translate(' + (x * W).toFixed(1) + 'px,' + (y * W).toFixed(1) + 'px) ' + (extra || ''); };
    A('base', [{ opacity: 0, transform: 'scale(.62) rotate(-105deg)' }, { opacity: 1, transform: 'scale(1) rotate(0)' }], 0, 1050, OUT);
    A('globe', [{ opacity: 0, transform: T(-.55, .05, 'scale(.55) rotate(-35deg)') }, { opacity: 1, transform: T(0, 0, 'scale(1) rotate(0)') }], 420, 1250, OUT);
    A('phone', [{ opacity: 0, transform: T(0, -.95, 'rotate(9deg)') }, { opacity: 1, transform: T(0, 0, 'rotate(0)') }], 900, 950, OV);
    A('pill', [{ opacity: 0, transform: T(-.12, .02, 'scale(.6)') }, { opacity: 1, transform: T(0, 0, 'scale(1)') }], 1450, 720, OV);
    A('cable', [{ opacity: 0, clipPath: 'inset(0 0 100% 0)', transform: T(0, -.06) }, { opacity: 1, clipPath: 'inset(0 0 0 0)', transform: T(0, 0) }], 1780, 950, OUT);
    A('wifi', [{ opacity: 0, transform: 'scale(.05)' }, { opacity: 1, transform: 'scale(1)' }], 2200, 820, OV, '48% 111%');
    A('dot', [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1)' }], 2440, 620, OV);
    A('monitor', [{ opacity: 0, transform: T(.8, -.08, 'scale(.7) rotate(9deg)') }, { opacity: 1, transform: T(0, 0, 'scale(1) rotate(0)') }], 2700, 1050, OV);
    A('name', [{ opacity: 0, transform: T(0, -.55, 'scale(1.55)'), filter: 'blur(14px)' }, { opacity: 1, transform: T(0, 0, 'scale(1)'), filter: 'blur(0)' }], 3400, 900, OV);
    A('tech', [{ opacity: 0, transform: 'scale(0) rotate(-24deg)' }, { opacity: 1, transform: 'scale(1) rotate(0)' }], 3850, 720, OV);
    A('id', [{ opacity: 0, clipPath: 'inset(0 100% 0 0)', transform: T(-.08, 0) }, { opacity: 1, clipPath: 'inset(0 0 0 0)', transform: T(0, 0) }], 4200, 850, OUT);
    A('keyb', [{ opacity: 0, transform: T(-.55, .7, 'rotate(-26deg)') }, { opacity: 1, transform: T(0, 0, 'rotate(0)') }], 4550, 1050, OV);
    A('phones', [{ opacity: 0, transform: T(0, 1, 'rotate(9deg)') }, { opacity: 1, transform: T(0, 0, 'rotate(0)') }], 4900, 1100, OV, '50% 10%');
    A('insta', [{ opacity: 0, transform: 'scale(0) rotate(230deg)' }, { opacity: 1, transform: 'scale(1) rotate(0)' }], 5350, 900, OV);
    /* Final precision lock: crossfade to the exact approved master artwork. */
    A('full', [{ opacity: 0, transform: 'scale(1.025) translateZ(55px)', filter: 'brightness(1.35)' }, { opacity: 1, transform: 'scale(1) translateZ(55px)', filter: 'brightness(1)' }], 6250, 700, OUT);
    var end = 6950 * k + 120;
    return { anims: anims, end: end, finish: function () { anims.forEach(function (a) { try { a.finish(); } catch (e) {} }); }, clear: function () { anims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); ORDER.concat('base').forEach(function (n) { L.imgs[n].style.transformOrigin = ''; }); } };
  }

  /* ورود به حالت دائمی: چرخش ملایم با موس و حرکت‌های کوچک اجزا */
  function idle(L) {
    L.box.classList.add('idle');
    setZ(L);
    if (reduce) { L.box.classList.add('calm'); return; }
    var tx = 0, ty = 0, cx = 0, cy = 0, run = true;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var r = L.box.getBoundingClientRect(); if (!r.width) return;
      var x = (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2), y = (e.clientY - (r.top + r.height / 2)) / (innerHeight / 2);
      tx = Math.max(-1, Math.min(1, x)) * 6; ty = Math.max(-1, Math.min(1, y)) * -5;
    }, { passive: true });
    doc.addEventListener('visibilitychange', function () { run = !doc.hidden; if (run) requestAnimationFrame(tick); });
    function tick() {
      if (!run) return;
      cx += (tx - cx) * .08; cy += (ty - cy) * .08;
      L.box.style.setProperty('--ry', cx.toFixed(2) + 'deg'); L.box.style.setProperty('--rx', cy.toFixed(2) + 'deg');
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function setZ(L) {
    var z = (L.box.offsetWidth || 300) / 440;
    ORDER.concat('base').forEach(function (n) { L.imgs[n].style.setProperty('--z', ((DEPTH[n] || 0) * z).toFixed(1) + 'px'); });
  }

  function finalize(L) {
    L.box.classList.add('assembledFinal');
    if (L.imgs.full) { L.imgs.full.style.opacity = '1'; L.imgs.full.style.transform = 'translateZ(55px)'; }
    ORDER.concat('base').forEach(function (n) { if (L.imgs[n]) L.imgs[n].style.opacity = '0'; });
  }

  function shine(L) {
    L.shine.classList.remove('go'); void L.shine.offsetWidth; L.shine.classList.add('go');
  }

  function init() {
    var slot = doc.getElementById('lmHero'), ov = doc.getElementById('intro');
    if (!slot) return;
    var L = build();
    var seen = root.classList.contains('noIntro') || !ov;
    function settle(withFlight) {
      return new Promise(function (resolve) {
        function done() {
          slot.appendChild(L.box); L.box.style.cssText = ''; L.box.classList.remove('flying'); setZ(L);
          if (ov) { ov.remove(); }
          root.classList.remove('introLock');
          resolve();
        }
        if (!withFlight) { done(); return; }
        var st = ov.querySelector('.lmStage'), a = st.getBoundingClientRect(), b = slot.getBoundingClientRect();
        var s = b.width / a.width, dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
        ov.classList.add('out');
        var fl = st.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }],
          { duration: 1100, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' });
        fl.onfinish = done; setTimeout(done, 1500);
      });
    }

    if (seen) {
      /* بازدید تکراری: لوگو سریع در هیرو سوار می‌شود */
      slot.appendChild(L.box);
      whenLoaded(L).then(function () {
        if (reduce) { L.box.classList.add('ready'); finalize(L); idle(L); return; }
        L.box.classList.add('ready');
        var asm = assemble(L, slot.offsetWidth || 300, .42);
        setTimeout(function () { asm.clear(); finalize(L); idle(L); shine(L); }, asm.end);
      });
      return;
    }

    /* ورود کامل در مرکز صفحه */
    root.classList.add('introLock');
    try { window.scrollTo(0, 0); } catch (e) {}
    var stage = ov.querySelector('.lmStage');
    stage.appendChild(L.box); L.box.classList.add('flying');
    var skipped = false, started = false;
    function after(asm) {
      if (skipped) return; skipped = true;
      asm.clear(); finalize(L);
      try { sessionStorage.setItem('pcm_intro', '1'); } catch (e) {}
      idle(L);
      settle(true).then(function () { shine(L); });
    }
    whenLoaded(L).then(function () {
      if (started) return; started = true;
      ov.classList.add('go');
      if (reduce) { var q = assemble(L, stage.offsetWidth, .001); q.finish(); setTimeout(function () { after(q); }, 300); return; }
      var asm = assemble(L, stage.offsetWidth, 1);
      var t1 = setTimeout(function () { shine(L); }, asm.end - 200);
      var t2 = setTimeout(function () { after(asm); }, asm.end + 900);
      function skip() { clearTimeout(t1); clearTimeout(t2); asm.finish(); setTimeout(function () { after(asm); }, 60); }
      var sb = ov.querySelector('.lmSkip'); if (sb) sb.addEventListener('click', skip);
      ov.addEventListener('click', skip, { once: true });
    });
    /* اگر چیزی خراب شد، اینترو گیر نکند */
    setTimeout(function () { if (!skipped && !started) { started = true; skipped = true; slot.appendChild(L.box); finalize(L); try { ov.remove(); } catch (e) {} root.classList.remove('introLock'); idle(L); } }, 9000);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();
