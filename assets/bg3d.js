/* پس‌زمینهٔ کهکشانی خدمات دیجیتال محمد — WebGL خام، بدون کتابخانهٔ بیرونی
   رنگ‌ها از خود لوگو: مشکی عمیق، آبی نئونی، فیروزه‌ای و طلایی. */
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
    try { gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch (e) {}
    if (!gl) { root.classList.add('no3d'); return; }
    doc.body.insertBefore(cv, doc.body.firstChild);
    doc.body.classList.add('has3d');

    var st = doc.createElement('style');
    st.textContent = 'html{background:var(--bg)}body.has3d{background:transparent!important}' +
      '#bg3d{position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;z-index:-1;pointer-events:none;display:block}' +
      ':root:not([data-theme=dark]) #bg3d{opacity:.42}' +
      'body.has3d .hero{background:transparent!important}body.has3d .hbg{opacity:.06}' +
      'body.has3d .hshade{background:linear-gradient(180deg,rgba(3,4,10,.18),rgba(3,4,10,.02) 55%,rgba(3,4,10,.42))!important}' +
      'body.has3d .hd{background:rgba(4,5,12,.78)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}';
    doc.head.appendChild(st);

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

    /* ---- سحابی (تمام‌صفحه) ---- */
    var OCT = lowPower ? 3 : 4;
    var FS_NEB =
      'precision mediump float;uniform vec2 uRes;uniform float uT;uniform float uS;uniform vec2 uM;' +
      'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);' +
      'return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}' +
      'float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<' + OCT + ';i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}' +
      'void main(){' +
      'vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;' +
      'vec2 p=uv*1.5+uM*.12;p.y+=uS*.55;p.x+=uT*.006;' +
      'vec2 q=vec2(fbm(p+vec2(0.,uT*.012)),fbm(p+vec2(5.2,1.3)-uT*.01));' +
      'float r=fbm(p+3.2*q+vec2(uT*.016,-uT*.01));' +
      /* نوار کهکشان مورب */
      'float ca=.52,sa=.85;vec2 b=vec2(ca*p.x-sa*p.y,sa*p.x+ca*p.y);' +
      'float band=exp(-pow((b.y+.35*sin(b.x*.9+uT*.03)+.15*uS+.3)*.8,2.));' +
      'float band2=exp(-pow((b.y-1.3+.4*sin(b.x*.7+2.))*.9,2.));' +
      'float dens=smoothstep(.08,.62,r)*(.55+band*1.25+band2*.6);' +
      'vec3 bg=vec3(.010,.012,.028);' +
      'vec3 blue=vec3(.02,.30,.95),cyan=vec3(.05,.70,1.),gold=vec3(1.5,.98,.08),deep=vec3(.02,.08,.38);' +
      'vec3 c=mix(deep,blue,smoothstep(.2,.8,q.x));' +
      'c=mix(c,cyan,smoothstep(.55,.95,q.y)*.55);' +
      'c=mix(c,gold,smoothstep(.45,.8,q.x*.6+r*.7)*(.3+.7*band));' +
      'vec3 col=bg+c*dens*1.25;' +
      /* هستهٔ درخشان طلایی در نوار */
      'col+=gold*pow(band,3.)*smoothstep(.55,1.,r)*.15;' +
      'col+=vec3(.2,.55,1.)*pow(max(r-.6,0.),2.)*1.4*band;' +
      /* غبار تاریک */
      'col*=.7+.3*smoothstep(.25,.75,fbm(p*2.3+7.));' +
      /* وینیت */
      'col=1.-exp(-col*1.15);float v=1.-.5*dot(uv,uv)*.8;col*=clamp(v,.45,1.);' +
      'gl_FragColor=vec4(col,1.);}';
    var VS_Q = 'attribute vec2 aQ;void main(){gl_Position=vec4(aQ,0.,1.);}';

    /* ---- ستاره‌ها (نقطه‌ای، با پارالاکس) ---- */
    var VS_STAR =
      'attribute vec4 aP;uniform float uS;uniform vec2 uM;uniform float uPx;uniform float uT;varying float vA;varying float vK;' +
      'void main(){float par=.15+.85*aP.w;float y=fract(aP.y-uS*par*.9);' +
      'vec2 p=vec2(aP.x*2.-1.,y*2.-1.)+uM*par*.05;gl_Position=vec4(p,0.,1.);' +
      'gl_PointSize=uPx*(.7+aP.z*aP.z*3.2)*(.55+par*.6);' +
      'vA=.45+.55*sin(uT*(.6+aP.z*1.8)+aP.x*40.);vK=fract(aP.z*17.+aP.w*5.);}';
    var FS_STAR =
      'precision mediump float;varying float vA;varying float vK;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);if(d>.5)discard;' +
      'float a=pow(smoothstep(.5,0.,d),1.6)*(.35+.65*vA);' +
      'vec3 c=vK<.62?vec3(.92,.95,1.):(vK<.84?vec3(1.,.82,.38):vec3(.45,.75,1.));gl_FragColor=vec4(c*a,a);}';

    var PN, PS;
    try { PN = prog(VS_Q, FS_NEB); PS = prog(VS_STAR, FS_STAR); }
    catch (err) { root.classList.add('no3d'); cv.remove(); doc.body.classList.remove('has3d'); return; }

    function buf(arr) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); return b; }
    var qbuf = buf(new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]));
    var seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var NS = lowPower ? 120 : (narrow ? 170 : 300), sd = new Float32Array(NS * 4);
    for (var i = 0; i < NS; i++) { sd[i * 4] = rnd(); sd[i * 4 + 1] = rnd(); sd[i * 4 + 2] = rnd(); sd[i * 4 + 3] = rnd(); }
    var sbuf = buf(sd);

    function U(p, n) { return gl.getUniformLocation(p, n); }
    var un = { res: U(PN, 'uRes'), t: U(PN, 'uT'), s: U(PN, 'uS'), m: U(PN, 'uM') }, an = gl.getAttribLocation(PN, 'aQ');
    var us = { s: U(PS, 'uS'), m: U(PS, 'uM'), px: U(PS, 'uPx'), t: U(PS, 'uT') }, as = gl.getAttribLocation(PS, 'aP');

    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, lowPower ? .75 : 1);
    function resize() {
      var w = innerWidth, h = innerHeight;
      if (w === W && Math.abs(h - H) < 120) return;
      W = w; H = h;
      cv.width = Math.max(2, Math.round(w * dpr)); cv.height = Math.max(2, Math.round(h * dpr));
      gl.viewport(0, 0, cv.width, cv.height);
      draw(last);
    }
    var px = 0, py = 0, cxs = 0, cys = 0, scr = 0, scrT = 0;
    addEventListener('pointermove', function (e) { px = e.clientX / innerWidth - .5; py = .5 - e.clientY / innerHeight; }, { passive: true });
    function onScroll() { scrT = (window.scrollY || 0) / Math.max(1, innerHeight) * .22; if (reduce) { scr = scrT; draw(last); } }
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', resize);

    var last = 0;
    function draw(t) {
      var sec = t / 1000;
      scr += (scrT - scr) * (reduce ? 1 : .07);
      cxs += (px - cxs) * .04; cys += (py - cys) * .04;
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      gl.useProgram(PN);
      gl.uniform2f(un.res, cv.width, cv.height); gl.uniform1f(un.t, sec); gl.uniform1f(un.s, scr); gl.uniform2f(un.m, cxs, cys);
      gl.bindBuffer(gl.ARRAY_BUFFER, qbuf); gl.enableVertexAttribArray(an); gl.vertexAttribPointer(an, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6); gl.disableVertexAttribArray(an);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(PS);
      gl.uniform1f(us.s, scr); gl.uniform2f(us.m, cxs, cys); gl.uniform1f(us.px, 4.2 * Math.max(dpr, .85) * (narrow ? .9 : 1.1)); gl.uniform1f(us.t, sec);
      gl.bindBuffer(gl.ARRAY_BUFFER, sbuf); gl.enableVertexAttribArray(as); gl.vertexAttribPointer(as, 4, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, NS); gl.disableVertexAttribArray(as);
    }

    var running = true, acc = 0;
    function loop(ts) {
      if (!running) return;
      if (lowPower) { acc += 1; if (acc % 2) { requestAnimationFrame(loop); return; } }
      last = ts; draw(ts); requestAnimationFrame(loop);
    }
    doc.addEventListener('visibilitychange', function () { running = !doc.hidden && !reduce; if (running) requestAnimationFrame(loop); });
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); running = false; cv.style.display = 'none'; doc.body.classList.remove('has3d'); });
    resize(); onScroll(); scr = scrT;
    last = 4000;
    if (reduce) { draw(last); } else { requestAnimationFrame(loop); }
    root.classList.add('has3d-ready');
  }

  if (doc.body) start(); else doc.addEventListener('DOMContentLoaded', start);
})();
