(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var esc=function(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML};
var ICONS={"monitor": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18\"/>", "phone": "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2.5\"/><path d=\"M11 18.5h2\"/>", "play": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M10 9l5 3-5 3z\"/>", "brain": "<path d=\"M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 5 1V4a3 3 0 0 0-2 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-5 1\"/><path d=\"M12 8v8\"/>", "pen": "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>", "chart": "<path d=\"M4 20V4M4 20h16\"/><path d=\"M8 16v-5M12 16V8M16 16v-8\"/>", "shop": "<path d=\"M4 9l1.5-5h13L20 9\"/><path d=\"M4 9v11h16V9M4 9a3 3 0 0 0 5.3 1.8A3 3 0 0 0 14.7 10.8 3 3 0 0 0 20 9\"/>", "camera": "<path d=\"M4 8h3l2-3h6l2 3h3v12H4z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>", "star": "<path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>", "doc": "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>", "chat": "<path d=\"M4 5h16v11H9l-5 4z\"/><path d=\"M8 9h8M8 12h5\"/>", "gear": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2\"/>", "check": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12.5l3 3 5-6\"/>", "bolt": "<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>", "shield": "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>", "cloud": "<path d=\"M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.5 4 4 0 0 1 17.5 18z\"/>"};
var MGR={tg:'bagherian07',ei:'bagherian07'};
var root=document.documentElement;
/* تم */
function isDark(){return root.getAttribute('data-theme')==='dark'}
var tb=$('#themeBtn');function paint(){if(tb)tb.setAttribute('aria-pressed',isDark())}
if(tb)tb.onclick=function(){if(isDark())root.removeAttribute('data-theme');else root.setAttribute('data-theme','dark');try{localStorage.setItem('pcm_theme',isDark()?'dark':'light')}catch(e){}paint()};paint();
/* منو */
var sheet=$('#sheet'),menuBtn=$('#menuBtn');
function openSheet(){sheet.hidden=false;menuBtn.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';var f=sheet.querySelector('.sheetLinks a');if(f)f.focus()}
function closeSheet(){sheet.hidden=true;menuBtn.setAttribute('aria-expanded','false');document.body.style.overflow=''}
menuBtn.onclick=function(){sheet.hidden?openSheet():closeSheet()};
sheet.addEventListener('click',function(e){if(e.target.closest('[data-close]'))closeSheet()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sheet.hidden){closeSheet();menuBtn.focus()}});
/* نوار پایین فقط در صفحه اصلی بخش فعال را با اسکرول عوض می‌کند */
var spy=['home','services','request','about'].map(function(id){return{id:id,el:document.getElementById(id)}}).filter(function(x){return x.el});
var links=$$('#bnav a[data-s]');
if(document.body.classList.contains('home')){
 var spyNow=function(){var y=innerHeight*.45,cur=null;spy.forEach(function(x){if(x.el.getBoundingClientRect().top<=y)cur=x.id});
  var f=document.getElementById('faq');if(f&&f.getBoundingClientRect().top<=y)cur=null;
  links.forEach(function(a){a.classList.toggle('on',a.dataset.s===(cur||'home')&&(cur!==null||scrollY<200))})};
 var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){spyNow();tk=false})}},{passive:true});spyNow();
}
/* ظاهر شدن آرام */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});rv.forEach(function(x){io.observe(x)})}else rv.forEach(function(x){x.classList.add('in')});
/* لوگو موشن: تکرار پیوسته و نرم */
(function(){var v=$('#lmVid');if(!v)return;var mob=matchMedia&&matchMedia('(max-width:899px)').matches;
 v.poster=mob?'assets/media/logo-motion-poster-m.webp':'assets/media/logo-motion-poster.webp';v.muted=true;v.src=mob?'assets/media/logo-motion-m.mp4':'assets/media/logo-motion.mp4';
 var sx=null,rd=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function p(){if(sx)sx.style.display=v.muted?'':'none'}p();
 var sb=$('#vSnd');if(sb)sb.onclick=function(){v.muted=!v.muted;p();if(!v.muted)v.play().catch(function(){})};
 if(rd){v.removeAttribute('autoplay');v.addEventListener('loadedmetadata',function(){v.currentTime=Math.max(0,v.duration-.05)});return}
 v.addEventListener('timeupdate',function(){var d=v.duration||10,t=v.currentTime;v.classList.toggle('fade',t>d-.5||t<.06)});
 function go(){var r=v.play();if(r&&r.catch)r.catch(function(){})}go();
 v.addEventListener('pause',function(){if(!document.hidden&&!v.ended&&v.dataset.user!=='1')go()});
 document.addEventListener('visibilitychange',function(){if(!document.hidden)go()});
 ['touchstart','click'].forEach(function(ev){document.addEventListener(ev,function(){if(v.paused)go()},{once:true,passive:true})});
})();
/* کارت‌های خدمات */
function bindServices(){var g=$('#svcGrid');if(!g||g.dataset.b)return;g.dataset.b=1;g.addEventListener('click',function(e){var c=e.target.closest('.svcCta');if(c){var sel=$('#service');if(sel){var v=c.getAttribute('data-svc');[].forEach.call(sel.options,function(o){if(o.text===v)sel.value=o.value||o.text})}return}
 var h=e.target.closest('.svcHead');if(!h)return;var card=h.parentNode,open=!card.classList.contains('open');
 [].forEach.call(g.querySelectorAll('.svc.open'),function(x){x.classList.remove('open');x.querySelector('.svcHead').setAttribute('aria-expanded','false');x.querySelector('.svcBody').hidden=true});
 if(open){card.classList.add('open');h.setAttribute('aria-expanded','true');card.querySelector('.svcBody').hidden=false}})}
bindServices();
/* سفارش */
function msg(){var g=function(i,d){var e=$('#'+i);return (e&&e.value)||d};return 'سلام، برای دریافت خدمت پیام می‌دهم.\n\nخدمت: '+g('service','خدمت مشخص نشده')+'\nنام: '+g('name','بدون نام')+'\nراه ارتباطی: '+g('orderContact','بدون راه ارتباطی')+'\nروش تماس دلخواه: '+g('via','—')+'\nفوریت: '+g('urgency','عادی')+'\nتوضیحات: '+g('details','بدون توضیحات')}
function openOrder(t){var text=msg(),n=$('#formNote');if(t==='tg'){n.textContent='در حال انتقال سفارش به تلگرام مدیر...';window.open('https://t.me/'+MGR.tg+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')}else{n.textContent='سفارش آماده شد؛ ایتا را باز می‌کنیم. اگر متن خودکار وارد نشد، متن کپی‌شده را ارسال کنید.';window.open('https://eitaa.com/'+MGR.ei,'_blank','noopener,noreferrer');if(navigator.clipboard)navigator.clipboard.writeText(text).catch(function(){})}}
var b1=$('#sendTelegram'),b2=$('#sendEitaa');if(b1)b1.addEventListener('click',function(){openOrder('tg')});if(b2)b2.addEventListener('click',function(){openOrder('ei')});
/* ===== محتوای قابل ویرایش (content.json) ===== */
var BASES={eitaa_channel:'https://eitaa.com/',telegram_channel:'https://t.me/',instagram:'https://www.instagram.com/',aparat:'https://www.aparat.com/',rubika:'https://rubika.ir/page/'},SUF={aparat:'/short-videos'};
var T={};
function setPf(s){var b=(s||{})["pf.base"];if(!b||!/^https:\/\//.test(b))b="https://www.pcmohqm.ir/portfolio.html";$$("#pfs .pfi").forEach(function(a){a.href=b.replace(/#.*$/,"")+"#"+a.dataset.c})}
function applySettings(s){if(!s)return;T=s;
 $$('[data-k]').forEach(function(el){var v=s[el.getAttribute('data-k')];if(v!=null&&v!=='')el.textContent=v});
 Object.keys(BASES).forEach(function(k){var v=s[k];if(!v||!/^[A-Za-z0-9_.]{3,40}$/.test(v))return;
  $$('[data-link="'+k+'"]').forEach(function(a){a.href=BASES[k]+v+(SUF[k]||'')});
  $$('[data-handle="'+k+'"]').forEach(function(a){a.textContent='@'+v})});
 if(s.mgr_telegram&&/^[A-Za-z0-9_.]{3,40}$/.test(s.mgr_telegram)){MGR.tg=s.mgr_telegram;var q=$('#qkTg');if(q)q.href='https://t.me/'+s.mgr_telegram}
 if(s.mgr_eitaa&&/^[A-Za-z0-9_.]{3,40}$/.test(s.mgr_eitaa)){MGR.ei=s.mgr_eitaa;var q2=$('#qkEi');if(q2)q2.href='https://eitaa.com/'+s.mgr_eitaa}
 var tu=$('#toastGo');if(tu&&/^https?:\/\//.test(s['toast.url']||''))tu.href=s['toast.url'];
}
function renderServices(list){var g=$('#svcGrid');if(!g||!list||!list.length)return;
 g.innerHTML=list.map(function(s,i){return '<article class="svc k'+(i%5)+'"><button class="svcHead" type="button" aria-expanded="false" aria-controls="sm'+i+'"><span class="ci"><svg viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[s.icon]||ICONS.star)+'</svg></span><h3>'+esc(s.title)+'</h3><p>'+esc(s.desc)+'</p><span class="svcTog">توضیح بیشتر <i aria-hidden="true">▾</i></span></button><div class="svcBody" id="sm'+i+'" hidden><p>'+esc(s.more||s.desc)+'</p><a class="svcCta" href="'+esc(/^https:\/\//.test(s.href||'')?s.href:'index.html#request')+'" data-svc="'+esc(s.title)+'">'+esc(s.link||'درخواست این خدمت')+' ←</a></div></article>'}).join('');
 bindServices();
 var sel=$('#service');if(sel){var cur=sel.value;sel.innerHTML='<option value="">انتخاب کنید...</option>'+list.map(function(x){return '<option>'+esc(x.title)+'</option>'}).join('')+'<option>سایر</option>';sel.value=cur}}
function renderFaq(list){var f=$('#faqList');if(!f||!list||!list.length)return;var n=parseInt(f.getAttribute('data-limit')||'0',10);if(n)list=list.slice(0,n);
 f.innerHTML=list.map(function(x){return '<details class="faqItem"><summary>'+esc(x.q)+'</summary><p>'+esc(x.a)+'</p></details>'}).join('')}
/* اعلان انتهای صفحه */
var toastDone=false;
function setupToast(){var t=$('#toast');if(!t)return;
 var key='sp_toast_seen';try{if(sessionStorage.getItem(key)){toastDone=true}}catch(e){}
 var show=function(){if(toastDone||T['toast.on']==='0')return;if(document.documentElement.scrollHeight<innerHeight*1.4)return;toastDone=true;try{sessionStorage.setItem(key,'1')}catch(e){}
  t.hidden=false;requestAnimationFrame(function(){requestAnimationFrame(function(){t.classList.add('tOn')})});setTimeout(hide,16000)};
 var hide=function(){t.classList.remove('tOn');setTimeout(function(){t.hidden=true},500)};
 $('#toastX').onclick=hide;
 var chk=function(){if(scrollY+innerHeight>=document.documentElement.scrollHeight-70)show()};
 var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){chk();tk=false})}},{passive:true})}
setupToast();

function safeU(u){u=(u||'').trim();return /^https?:\/\//i.test(u)?u:''}
function renderAds(list){var g=$('#adsGrid');if(!g)return;list=(list||[]).filter(function(a){return a&&a.img}).slice(0,2);if(!list.length)return;
 var out=list.map(function(a){var u=safeU(a.url),im='<img src="'+esc(a.img)+'" alt="'+esc(a.title||'تبلیغ')+'" loading="lazy">';return u?'<a class="adB" href="'+esc(u)+'" target="_blank" rel="sponsored noopener">'+im+'</a>':'<div class="adB">'+im+'</div>'});
 if(out.length<2)out.push('<div class="adSlot"><b>اینجا جای تبلیغ شماست</b>پوستر یا بنر برندتان را اینجا نمایش دهید<a href="index.html#request">ثبت درخواست تبلیغ ←</a></div>');g.innerHTML=out.join('')}
function cpHref(c){return 'client.html?c='+encodeURIComponent(c.id||c.name)}
function cItem(c){return '<a class="ci2" href="'+cpHref(c)+'"><span class="cl"><img src="'+esc(c.logo)+'" alt="'+esc(c.name)+'" loading="lazy"></span><span class="cn">'+esc(c.name)+'</span></a>'}
function renderAllClients(list){var g=$('#cgrid');if(!g)return;list=(list||[]).filter(function(c){return c&&c.logo&&c.name});
 if(!list.length){var e=$('#cempty');if(e)e.hidden=false;return}
 var cats={},order=[];list.forEach(function(c){var k=(c.cat||'').trim()||'سایر';if(!cats[k]){cats[k]=[];order.push(k)}cats[k].push(c)});
 var chips=$('#ccats'),cur='',q='';
 function draw(){var h='',n=0;order.forEach(function(k){if(cur&&cur!==k)return;var l=cats[k].filter(function(c){return !q||c.name.indexOf(q)>-1});if(!l.length)return;n+=l.length;
   h+='<section class="cgrp"><h2 class="cgt">'+esc(k)+' <small>'+l.length+'</small></h2><div class="cgrid">'+l.map(cItem).join('')+'</div></section>'});
  g.innerHTML=h||'<p class="cempty">موردی پیدا نشد.</p>'}
 function mkChips(){if(!chips)return;if(order.length<2){chips.hidden=true;return}
  chips.innerHTML=['']. concat(order).map(function(k){return '<button type="button" class="cchip'+(k===cur?' on':'')+'" data-c="'+esc(k)+'">'+(k?esc(k)+' <small>'+cats[k].length+'</small>':'همه <small>'+list.length+'</small>')+'</button>'}).join('');
  [].forEach.call(chips.querySelectorAll('button'),function(b){b.onclick=function(){cur=b.getAttribute('data-c');mkChips();draw()}})}
 var s=$('#csearch');if(s){s.hidden=list.length<10;s.oninput=function(){q=s.value.trim();draw()}}
 mkChips();draw()}
function renderClientPage(list){var box=$('#cpage');if(!box)return;var id=new URLSearchParams(location.search).get('c')||'';
 var c=(list||[]).filter(function(x){return x&&(x.id===id||x.name===id)})[0];
 if(!c){box.innerHTML='<p class="cempty">این مشتری پیدا نشد.</p>';return}

 document.title=c.name+(c.cat?' — '+c.cat:'')+' | خدمات دیجیتال محمد';
 (function(){var base=location.origin+location.pathname,url=base+'?c='+encodeURIComponent(c.id||c.name),desc=(c.about||(c.name+(c.cat?'، '+c.cat:'')+(c.addr?' — '+c.addr:'')+'؛ از مشتریان و همکاران خدمات دیجیتال محمد.')).replace(/\s+/g,' ').slice(0,300);
  function mt(sel,attr,key,val){var e=document.querySelector(sel);if(!e){e=document.createElement('meta');e.setAttribute(attr,key);document.head.appendChild(e)}e.setAttribute('content',val)}
  mt('meta[name=description]','name','description',desc);mt('meta[name=robots]','name','robots','index,follow,max-image-preview:large');
  mt('meta[property="og:title"]','property','og:title',c.name+' | خدمات دیجیتال محمد');mt('meta[property="og:description"]','property','og:description',desc);mt('meta[property="og:url"]','property','og:url',url);
  if(c.photo||c.logo){var im=new URL(c.photo||c.logo,location.href).href;mt('meta[property="og:image"]','property','og:image',im)}
  var cn=document.querySelector('link[rel=canonical]');if(!cn){cn=document.createElement('link');cn.rel='canonical';document.head.appendChild(cn)}cn.href=url;
  var ld={'@context':'https://schema.org','@type':'LocalBusiness','name':c.name,'url':url,'description':desc};
  if(c.logo)ld.logo=new URL(c.logo,location.href).href;if(c.photo)ld.image=new URL(c.photo,location.href).href;else if(c.logo)ld.image=ld.logo;
  if(c.cat)ld.additionalType=c.cat;if(c.phone)ld.telephone=c.phone;if(c.addr)ld.address={'@type':'PostalAddress','streetAddress':c.addr,'addressCountry':'IR'};
  var sa=[];if(c.ig)sa.push('https://www.instagram.com/'+String(c.ig).replace(/[^\w.]/g,''));if(c.tg)sa.push('https://t.me/'+String(c.tg).replace(/[^\w]/g,''));if(safeU(c.url))sa.push(safeU(c.url));if(sa.length)ld.sameAs=sa;
  var sc=document.createElement('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.appendChild(sc)})();
 var ph=(c.phone||'').replace(/[^\d+]/g,''),ig=(c.ig||'').replace(/[^\w.]/g,''),tg=(c.tg||'').replace(/[^\w]/g,''),u=safeU(c.url),b='';
 if(ph)b+='<a class="btn gold" href="tel:'+esc(ph)+'">📞 '+esc(c.phone)+'</a>';
 if(c.addr)b+='<a class="btn line" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.addr)+'">📍 مشاهده روی نقشه</a>';
 if(ig)b+='<a class="btn line" target="_blank" rel="noopener nofollow" href="https://www.instagram.com/'+esc(ig)+'"><img class="soc" src="assets/icons/instagram.png" alt="" width="22" height="22"> @'+esc(ig)+'</a>';
 if(tg)b+='<a class="btn line" target="_blank" rel="noopener nofollow" href="https://t.me/'+esc(tg)+'"><img class="soc" src="assets/icons/telegram.png" alt="" width="22" height="22"> @'+esc(tg)+'</a>';
 if(u)b+='<a class="btn line" target="_blank" rel="noopener nofollow" href="'+esc(u)+'">🌐 مشاهده سایت</a>';
 box.innerHTML='<div class="cpHead"><span class="cl big"><img src="'+esc(c.logo)+'" alt="'+esc(c.name)+'"></span><h1 class="title">'+esc(c.name)+'</h1>'+(c.cat?'<span class="cpCat">'+esc(c.cat)+'</span>':'')+(c.about?'<p class="subt">'+esc(c.about)+'</p>':'')+'</div>'+(c.photo?'<div class="cpPhoto"><img src="'+esc(c.photo)+'" alt="'+esc(c.name)+'" loading="lazy"></div>':'')+(c.addr?'<p class="cpAddr">📍 '+esc(c.addr)+'</p>':'')+'<div class="cpBtns">'+b+'</div>'}
function renderClients(list){var sec=$('#clients'),tr=$('#mtrack');if(!sec||!tr)return;list=(list||[]).filter(function(c){return c&&c.logo&&c.name});
 if(!list.length){sec.hidden=true;return}sec.hidden=false;
 var one=function(c){var inner='<span class="cl"><img src="'+esc(c.logo)+'" alt="'+esc(c.name)+'" loading="lazy"></span><span class="cn">'+esc(c.name)+'</span>';return '<a class="ci2" href="'+cpHref(c)+'">'+inner+'</a>'};
 var h=list.map(one).join('');var m=$('#marq');
 /* بدون تکرار: اگر همه‌ی لوگوها در عرض صفحه جا شوند ثابت و وسط‌چین می‌مانند؛ فقط وقتی بیشتر شدند نوار حرکت می‌کند */
 tr.innerHTML='<div class="mset">'+h+'</div>';var set=tr.firstChild;m.classList.remove('go','still');tr.style.removeProperty('--dur');
 if(set.scrollWidth<=m.clientWidth-24){m.classList.add('still');return}
 var clone=set.cloneNode(true);clone.setAttribute('aria-hidden','true');[].forEach.call(clone.querySelectorAll('a'),function(a){a.tabIndex=-1});tr.appendChild(clone);
 tr.style.setProperty('--dur',Math.max(18,list.length*5)+'s');m.classList.add('go')}
fetch('content.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d)return;
 applySettings(d.settings);setPf(d.settings);renderServices(d.services);renderFaq(d.faq);renderAds(d.ads);renderClients(d.clients);renderAllClients(d.clients);renderClientPage(d.clients)}).catch(function(){});
})();
