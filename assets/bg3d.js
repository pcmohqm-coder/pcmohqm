/* Aurora background for خدمات دیجیتال محمد — brand blue, cyan and gold; no galaxy or stars. */
(function () {
  'use strict';
  if (window.__bg3dAurora) return;
  window.__bg3dAurora = 1;
  var doc = document, root = doc.documentElement;
  var reduce = false, lowPower = false;
  try {
    reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || (navigator.deviceMemory && navigator.deviceMemory <= 2);
  } catch (e) {}

  function start() {
    var cv = doc.createElement('canvas'); cv.id = 'bg3d'; cv.setAttribute('aria-hidden','true');
    var gl = null;
    try { gl = cv.getContext('webgl', { alpha:true, antialias:false, premultipliedAlpha:true, powerPreference:'low-power' }); } catch(e) {}
    if (!gl) { root.classList.add('no3d'); return; }
    doc.body.insertBefore(cv, doc.body.firstChild); doc.body.classList.add('has3d');
    var st=doc.createElement('style');
    st.textContent='html{background:var(--bg)}body.has3d{background:transparent!important}'+
      '#bg3d{position:fixed;inset:0;width:100%;height:100vh;height:100lvh;z-index:-1;pointer-events:none;display:block;opacity:.94}'+
      ':root:not([data-theme=dark]) #bg3d{opacity:.55}'+
      'body.has3d .hero{background:transparent!important}body.has3d .hbg{opacity:0!important}'+
      'body.has3d .hshade{background:linear-gradient(180deg,rgba(3,5,16,.30),rgba(3,5,16,.08) 52%,rgba(3,5,16,.48))!important}'+
      'body.has3d .hd{background:rgba(4,6,17,.78)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}'+
      'body.has3d .band{background:linear-gradient(145deg,rgba(3,8,28,.80),rgba(4,15,48,.76))!important}'+
      'body.has3d footer{background:rgba(3,7,23,.88)!important}';
    doc.head.appendChild(st);
    function shader(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
    var vs=shader(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
    var fsSrc='precision mediump float;uniform vec2 res;uniform float t;uniform float scrollP;uniform vec2 mouse;'+
      'float hash(float n){return fract(sin(n)*43758.5453);}'+
      'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=hash(dot(i,vec2(127.1,311.7)));float b=hash(dot(i+vec2(1.,0.),vec2(127.1,311.7)));float c=hash(dot(i+vec2(0.,1.),vec2(127.1,311.7)));float d=hash(dot(i+vec2(1.,1.),vec2(127.1,311.7)));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}'+
      'float ribbon(vec2 uv,float y,float phase,float width){float wave=sin(uv.x*2.4+phase)*.105+sin(uv.x*5.1-phase*1.3)*.035;float d=abs(uv.y-y-wave);return exp(-d*d/(width*width));}'+
      'void main(){vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;float m=mouse.x*.22+mouse.y*.12;float drift=t*.10+scrollP*5.5+m;'+
      'vec2 p=uv*vec2(1.25,1.0);float n=noise(p*2.1+vec2(drift*.25,-drift*.13));'+
      'float r1=ribbon(p,.28+sin(drift*.32)*.08,drift,.095);'+
      'float r2=ribbon(p,-.02+sin(drift*.24+2.)*.10,-drift*.82,.075);'+
      'float r3=ribbon(p,-.34+sin(drift*.19+4.)*.07,drift*.63+2.,.11);'+
      'float haze=exp(-pow((uv.y+.05+sin(uv.x*1.5+drift*.2)*.18),2.)/.42)*(.25+.75*n);'+
      'vec3 col=vec3(.004,.008,.025);vec3 blue=vec3(.008,.12,.72);vec3 cyan=vec3(.015,.62,.98);vec3 gold=vec3(1.,.63,.025);'+
      'col+=blue*(r1*.58+r3*.38+haze*.12);col+=cyan*(r2*.52+r1*.28);col+=gold*(r3*.17+r2*.08);'+
      'col+=cyan*pow(r1,3.)*.34+blue*pow(r2,3.)*.3;'+
      'float edge=smoothstep(1.15,.12,length(uv));col*=edge;col=1.-exp(-col*1.35);'+
      'gl_FragColor=vec4(col,1.);}';
    var fs=shader(gl.FRAGMENT_SHADER,fsSrc), pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.remove();doc.body.classList.remove('has3d');return;}
    var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    gl.useProgram(pr);var ap=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
    var ur=gl.getUniformLocation(pr,'res'),ut=gl.getUniformLocation(pr,'t'),us=gl.getUniformLocation(pr,'scrollP'),um=gl.getUniformLocation(pr,'mouse');
    var W=0,H=0,dpr=Math.min(devicePixelRatio||1,lowPower?.8:1);var mx=0,my=0,cx=0,cy=0,sp=0,spt=0,last=0,running=true;
    function resize(){W=innerWidth;H=innerHeight;cv.width=Math.max(2,Math.round(W*dpr));cv.height=Math.max(2,Math.round(H*dpr));gl.viewport(0,0,cv.width,cv.height);draw(last);}
    function scroll(){var max=Math.max(1,doc.documentElement.scrollHeight-innerHeight);spt=(scrollY||0)/max; if(reduce){sp=spt;draw(last);}}
    addEventListener('resize',resize,{passive:true});addEventListener('scroll',scroll,{passive:true});
    addEventListener('pointermove',function(e){if(e.pointerType&&e.pointerType!=='mouse')return;mx=e.clientX/Math.max(1,innerWidth)-.5;my=.5-e.clientY/Math.max(1,innerHeight);},{passive:true});
    function draw(ts){var sec=ts/1000;sp+=(spt-sp)*(reduce?1:.035);cx+=(mx-cx)*.035;cy+=(my-cy)*.035;gl.useProgram(pr);gl.uniform2f(ur,cv.width,cv.height);gl.uniform1f(ut,reduce?0:sec);gl.uniform1f(us,sp);gl.uniform2f(um,cx,cy);gl.drawArrays(gl.TRIANGLES,0,6);}
    function loop(ts){if(!running)return;last=ts;draw(ts);requestAnimationFrame(loop);}
    doc.addEventListener('visibilitychange',function(){running=!doc.hidden&&!reduce;if(running)requestAnimationFrame(loop);});
    cv.addEventListener('webglcontextlost',function(e){e.preventDefault();running=false;cv.style.display='none';doc.body.classList.remove('has3d');});
    resize();scroll();if(reduce)draw(0);else requestAnimationFrame(loop);root.classList.add('has3d-ready');
  }
  if(doc.body)start();else doc.addEventListener('DOMContentLoaded',start);
})();
