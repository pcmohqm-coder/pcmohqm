/* پس‌زمینهٔ سه‌بعدی خدمات دیجیتال محمد — WebGL خام، بدون هیچ کتابخانهٔ بیرونی */
(function () {
  'use strict';
  if (window.__bg3d) return;
  window.__bg3d = 1;
  var doc = document, root = doc.documentElement;
  var reduce = false, lowPower = false;
  try {
    reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || (navigator.deviceMemory && navigator.deviceMemory <= 2);
  } catch (e) {}
  var narrow = Math.min(innerWidth, innerHeight) < 600;

  function start() {
    var cv = doc.createElement('canvas');
    cv.id = 'bg3d';
    cv.setAttribute('aria-hidden', 'true');
    var gl = null;
    try {
      gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
    } catch (e) {}
    if (!gl) { root.classList.add('no3d'); return; }
    doc.body.insertBefore(cv, doc.body.firstChild);
    doc.body.classList.add('has3d');

    var st = doc.createElement('style');
    st.textContent = 'html{background:var(--bg)}body.has3d{background:transparent!important}' +
      '#bg3d{position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;z-index:-1;pointer-events:none;display:block}' +
      ':root:not([data-theme=dark]) #bg3d{opacity:.5}' +
      'body.has3d .hero{background:transparent!important}body.has3d .hbg{opacity:.1}' +
      'body.has3d .hshade{background:linear-gradient(180deg,rgba(5,2,3,.25),rgba(5,2,3,.05) 55%,rgba(5,2,3,.5))!important}' +
      'body.has3d .hd{background:rgba(5,2,3,.78)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}';
    doc.head.appendChild(st);

    /* ---------- shaders ---------- */
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }
    function prog(vs, fs) {
      var p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      return p;
    }
    var P1, P2;
    try {
      P1 = prog(
        'attribute vec3 aPos;attribute vec3 aNor;uniform mat4 uVP;uniform mat4 uM;varying vec3 vN;varying vec3 vP;' +
        'void main(){vec4 w=uM*vec4(aPos,1.);vP=w.xyz;vN=mat3(uM)*aNor;gl_Position=uVP*w;}',
        'precision mediump float;varying vec3 vN;varying vec3 vP;uniform vec3 uCam;uniform vec3 uCol;uniform vec4 uMat;uniform vec2 uFog;' +
        'vec3 env(vec3 r){float h=r.y*.5+.5;vec3 c=mix(vec3(.015,.02,.045),vec3(.09,.15,.34),smoothstep(0.,1.,h));' +
        'c+=vec3(1.,.78,.35)*pow(max(dot(r,normalize(vec3(.6,.7,.4))),0.),12.)*1.7;' +
        'c+=vec3(.2,.5,1.)*pow(max(dot(r,normalize(vec3(-.7,-.2,.5))),0.),9.)*1.3;' +
        'c+=vec3(1.)*pow(max(dot(r,normalize(vec3(0.,1.,-.2))),0.),36.)*.9;return c;}' +
        'void main(){vec3 N=normalize(vN);vec3 V=normalize(uCam-vP);vec3 R=reflect(-V,N);' +
        'float fr=pow(1.-max(dot(N,V),0.),3.);vec3 e=env(R);' +
        'vec3 diff=uCol*(.22+.78*max(dot(N,normalize(vec3(.5,.8,.6))),0.));' +
        'vec3 spec=e*mix(vec3(1.),uCol*1.35,uMat.x);' +
        'vec3 col=mix(diff*.7,spec,uMat.y)+uCol*uMat.z*(.35+fr*1.4);' +
        'float d=length(uCam-vP);float f=clamp((uFog.y-d)/(uFog.y-uFog.x),0.,1.);' +
        'gl_FragColor=vec4(col*f*uMat.w,f*uMat.w);}'
      );
      P2 = prog(
        'attribute vec4 aP;uniform mat4 uVP;uniform float uT;uniform float uS;varying float vA;varying float vK;' +
        'void main(){vec3 p=aP.xyz;p.y+=sin(uT*.35+aP.w*6.28)*.35;p.x+=cos(uT*.27+aP.w*9.)*.25;vec4 c=uVP*vec4(p,1.);gl_Position=c;' +
        'gl_PointSize=uS*(.5+fract(aP.w*7.))*(9./max(c.w,.5));vA=clamp(1.-c.w/46.,0.,1.);vK=fract(aP.w*13.);}',
        'precision mediump float;varying float vA;varying float vK;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);if(d>.5)discard;' +
        'float a=smoothstep(.5,0.,d)*vA;vec3 c=mix(vec3(1.,.78,.25),vec3(.35,.65,1.),step(.55,vK));gl_FragColor=vec4(c*a,a);}'
      );
    } catch (err) { root.classList.add('no3d'); cv.remove(); doc.body.classList.remove('has3d'); return; }

    /* ---------- math ---------- */
    function persp(f, a, n, fa) {
      var t = 1 / Math.tan(f / 2), r = 1 / (n - fa);
      return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (n + fa) * r, -1, 0, 0, 2 * n * fa * r, 0];
    }
    function mul(a, b) {
      var o = new Array(16);
      for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
      return o;
    }
    function model(x, y, z, rx, ry, s) {
      var cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      return [cy * s, sx * sy * s, -cx * sy * s, 0, 0, cx * s, sx * s, 0, sy * s, -sx * cy * s, cx * cy * s, 0, x, y, z, 1];
    }

    /* ---------- geometry ---------- */
    function buf(arr, target) {
      var b = gl.createBuffer(); gl.bindBuffer(target || gl.ARRAY_BUFFER, b);
      gl.bufferData(target || gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); return b;
    }
    function mk(pos, nor, idx) {
      return { p: buf(new Float32Array(pos)), n: buf(new Float32Array(nor)), i: buf(new Uint16Array(idx), gl.ELEMENT_ARRAY_BUFFER), c: idx.length };
    }
    function sphere(la, lo) {
      var p = [], n = [], ix = [], i, j;
      for (i = 0; i <= la; i++) {
        var th = i * Math.PI / la, st = Math.sin(th), ct = Math.cos(th);
        for (j = 0; j <= lo; j++) {
          var ph = j * 2 * Math.PI / lo, x = Math.cos(ph) * st, z = Math.sin(ph) * st;
          p.push(x, ct, z); n.push(x, ct, z);
        }
      }
      for (i = 0; i < la; i++) for (j = 0; j < lo; j++) {
        var a = i * (lo + 1) + j, b = a + lo + 1;
        ix.push(a, b, a + 1, b, b + 1, a + 1);
      }
      return mk(p, n, ix);
    }
    function torus(R, r, seg, tube) {
      var p = [], n = [], ix = [], i, j;
      for (i = 0; i <= seg; i++) {
        var u = i * 2 * Math.PI / seg, cu = Math.cos(u), su = Math.sin(u);
        for (j = 0; j <= tube; j++) {
          var v = j * 2 * Math.PI / tube, cv2 = Math.cos(v), sv = Math.sin(v);
          p.push((R + r * cv2) * cu, (R + r * cv2) * su, r * sv);
          n.push(cv2 * cu, cv2 * su, sv);
        }
      }
      for (i = 0; i < seg; i++) for (j = 0; j < tube; j++) {
        var a = i * (tube + 1) + j, b = a + tube + 1;
        ix.push(a, b, a + 1, b, b + 1, a + 1);
      }
      return mk(p, n, ix);
    }
    function flat(verts, faces) {
      var p = [], n = [], ix = [], k = 0;
      faces.forEach(function (f) {
        var a = verts[f[0]], b = verts[f[1]], c = verts[f[2]];
        var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
        var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1;
        f.forEach(function (vi) { p.push(verts[vi][0], verts[vi][1], verts[vi][2]); n.push(nx / l, ny / l, nz / l); ix.push(k++); });
      });
      return mk(p, n, ix);
    }
    var octa = flat([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]],
      [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [4, 3, 0], [1, 3, 4], [5, 3, 1], [0, 3, 5]]);
    var s = 0.62, cubeV = [[-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s], [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s]];
    var cube = flat(cubeV, [[4, 5, 6], [4, 6, 7], [1, 0, 3], [1, 3, 2], [0, 4, 7], [0, 7, 3], [5, 1, 2], [5, 2, 6], [7, 6, 2], [7, 2, 3], [0, 1, 5], [0, 5, 4]]);
    var geos = { sph: sphere(18, 24), tor: torus(1, .16, 36, 14), tor2: torus(1, .07, 40, 10), oct: octa, cube: cube };

    /* ---------- scene ---------- */
    var C = {
      gold: [1, .72, .06], gold2: [1, .84, .2], blue: [.02, .42, .91], navy: [.0, .12, .5],
      turq: [.5, .8, .88], black: [.09, .09, .11], cream: [.99, .98, .84]
    };
    var MATS = {
      metal: [.9, .85, .12, 1], glass: [.55, .8, .55, .96], chrome: [.8, .9, .0, 1], matte: [.2, .5, .08, 1]
    };
    var kinds = [
      ['tor', 'gold', 'metal', 1.5], ['sph', 'blue', 'glass', 1.0], ['cube', 'gold2', 'metal', 1.0], ['tor2', 'turq', 'glass', 1.9],
      ['oct', 'black', 'chrome', 1.1], ['sph', 'gold', 'metal', .8], ['tor', 'blue', 'glass', 1.2], ['cube', 'navy', 'glass', .9],
      ['oct', 'gold', 'metal', .9], ['sph', 'cream', 'matte', .55], ['tor2', 'gold2', 'metal', 1.4], ['sph', 'navy', 'glass', 1.15]
    ];
    var WH = 36, count = lowPower ? 20 : (narrow ? 26 : 38);
    var objs = [], seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    for (var i = 0; i < count; i++) {
      var k = kinds[i % kinds.length];
      objs.push({
        g: geos[k[0]], col: C[k[1]], mat: MATS[k[2]], sc: k[3] * (.7 + rnd() * .8),
        xn: (rnd() < .5 ? -1 : 1) * (.35 + rnd() * .85), y: 6 - (i / count) * (WH + 12) + (rnd() - .5) * 3, z: -13 + rnd() * 15,
        rx: rnd() * 6, ry: rnd() * 6, vx: (rnd() - .5) * .5, vy: (rnd() - .5) * .6, ph: rnd() * 6.28, d: 0
      });
    }
    var NP = lowPower ? 140 : (narrow ? 200 : 320), pd = new Float32Array(NP * 4);
    for (i = 0; i < NP; i++) {
      pd[i * 4] = (rnd() - .5) * 26; pd[i * 4 + 1] = 8 - rnd() * (WH + 16); pd[i * 4 + 2] = -14 + rnd() * 17; pd[i * 4 + 3] = rnd();
    }
    var pbuf = buf(pd);

    /* ---------- uniforms ---------- */
    function U(p, n) { return gl.getUniformLocation(p, n); }
    var u1 = { vp: U(P1, 'uVP'), m: U(P1, 'uM'), cam: U(P1, 'uCam'), col: U(P1, 'uCol'), mat: U(P1, 'uMat'), fog: U(P1, 'uFog') };
    var a1 = { pos: gl.getAttribLocation(P1, 'aPos'), nor: gl.getAttribLocation(P1, 'aNor') };
    var u2 = { vp: U(P2, 'uVP'), t: U(P2, 'uT'), s: U(P2, 'uS') }, a2 = gl.getAttribLocation(P2, 'aP');

    /* ---------- size / input ---------- */
    var W = 0, H = 0, asp = 1, dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5);
    function resize() {
      var w = innerWidth, h = innerHeight;
      if (w === W && Math.abs(h - H) < 120) return;
      W = w; H = h; asp = w / h;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      objs.forEach(function (o) { o.x = o.xn * Math.max(asp * 7.6, 3.9); });
      draw(last);
    }
    var px = 0, py = 0, cxs = 0, cys = 0;
    addEventListener('pointermove', function (e) { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; }, { passive: true });
    var prog_ = 0;
    function onScroll() {
      var max = Math.max(1, doc.documentElement.scrollHeight - innerHeight);
      prog_ = Math.min(1, Math.max(0, (window.scrollY || 0) / max));
      if (reduce) draw(last);
    }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', resize);

    /* ---------- draw ---------- */
    var last = 0, camY = 0, camYt = 0;
    function draw(t) {
      var sec = t / 1000;
      camYt = -prog_ * WH;
      camY += (camYt - camY) * (reduce ? 1 : .08);
      cxs += (px * 1.6 - cxs) * .05; cys += (py * .8 - cys) * .05;
      var cam = [cxs, camY - cys, 14];
      var P = persp(.96, asp, .5, 60);
      var V = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -cam[0], -cam[1], -cam[2], 1];
      var VP = mul(P, V);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      /* ذرات */
      gl.useProgram(P2); gl.depthMask(false); gl.blendFunc(gl.ONE, gl.ONE);
      gl.uniformMatrix4fv(u2.vp, false, new Float32Array(VP)); gl.uniform1f(u2.t, sec); gl.uniform1f(u2.s, dpr * (narrow ? 5 : 7));
      gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.enableVertexAttribArray(a2); gl.vertexAttribPointer(a2, 4, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, NP);
      gl.disableVertexAttribArray(a2);
      /* اشیا */
      gl.useProgram(P1); gl.depthMask(true); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniformMatrix4fv(u1.vp, false, new Float32Array(VP)); gl.uniform3f(u1.cam, cam[0], cam[1], cam[2]); gl.uniform2f(u1.fog, 12, 42);
      gl.enableVertexAttribArray(a1.pos); gl.enableVertexAttribArray(a1.nor);
      for (var j = 0; j < objs.length; j++) {
        var o = objs[j];
        o.x2 = o.x + Math.sin(sec * .3 + o.ph) * .35; o.y2 = o.y + Math.sin(sec * .4 + o.ph * 1.7) * .5;
        o.d = Math.hypot(o.x2 - cam[0], o.y2 - cam[1], o.z - cam[2]);
      }
      var order = objs.slice().sort(function (a, b) { return b.d - a.d; });
      for (j = 0; j < order.length; j++) {
        o = order[j];
        if (Math.abs(o.y2 - cam[1]) > 17) continue;
        gl.uniform3fv(u1.col, o.col); gl.uniform4fv(u1.mat, o.mat);
        gl.uniformMatrix4fv(u1.m, false, new Float32Array(model(o.x2, o.y2, o.z, o.rx + sec * o.vx, o.ry + sec * o.vy, o.sc)));
        gl.bindBuffer(gl.ARRAY_BUFFER, o.g.p); gl.vertexAttribPointer(a1.pos, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, o.g.n); gl.vertexAttribPointer(a1.nor, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, o.g.i);
        gl.drawElements(gl.TRIANGLES, o.g.c, gl.UNSIGNED_SHORT, 0);
      }
      gl.disableVertexAttribArray(a1.pos); gl.disableVertexAttribArray(a1.nor);
    }

    var running = true, acc = 0;
    function loop(ts) {
      if (!running) return;
      if (lowPower) { acc += 1; if (acc % 2) { requestAnimationFrame(loop); return; } }
      last = ts; draw(ts); requestAnimationFrame(loop);
    }
    doc.addEventListener('visibilitychange', function () {
      running = !doc.hidden && !reduce;
      if (running) requestAnimationFrame(loop);
    });
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); running = false; cv.style.display = 'none'; doc.body.classList.remove('has3d'); });
    resize(); onScroll();
    last = 1500;
    if (reduce) { draw(last); } else { requestAnimationFrame(loop); }
    root.classList.add('has3d-ready');
  }

  if (doc.body) start(); else doc.addEventListener('DOMContentLoaded', start);
})();
