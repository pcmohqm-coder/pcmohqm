/* منوی پایین موبایل — مشترک همهٔ صفحه‌ها: ساخت نوار و کشو، بستن، و اسکرول درست به بخش‌ها */
(function(){
  var SUP=!!document.querySelector('link[href*="support.css"]');
  var HOME=/\/(index\.html)?$/.test(location.pathname);
  var PAGE=location.pathname.split('/').pop()||'index.html';
  var CL=SUP?'clients.html':'https://pcmohqm-coder.github.io/pcmohqm/clients.html';
  var ic={
    home:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    services:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    request:'<path d="M21 3L3 11l7 3 3 7z"/><path d="M10 14l11-11"/>',
    portfolio:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    clients:'<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6M9 11h.01M15 11h.01"/>',
    faq:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
    about:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    contact:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    login:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    site:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    theme:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  function svg(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+ic[k]+'</svg>'}
  function h(id){return (HOME?'#':'index.html#')+id}
  var items=SUP?[
    ['home','خانه',h('home')],['services','خدمات ما',h('services')],['request','ثبت سفارش',h('request')],
    ['portfolio','نمونه‌کارها',h('posters')],['clients','مشتریان ما',CL],['faq','سؤالات متداول','faq.html'],
    ['about','درباره ما','about.html'],['contact','ارتباط با ما',h('contact')],['site','سایت اصلی','https://www.pcmohqm.ir']
  ]:[
    ['home','خانه',h('home')],['services','خدمات ما',h('services')],['request','ثبت سفارش',h('request')],
    ['portfolio','نمونه‌کارها',h('portfolio')],['clients','مشتریان ما',CL],['faq','سؤالات متداول','faq.html'],
    ['about','درباره ما','about.html'],['contact','ارتباط با ما',h('contact')],['login','ورود','auth.html']
  ];
  var bar=[items[0],items[1],items[2]];
  function ext(u){return /^https?:/.test(u)}
  function build(){
    var old=document.getElementById('bnav'),oldS=document.getElementById('sheet'),soc='';
    if(oldS){var so=oldS.querySelector('.sheetSoc');if(so)soc=so.outerHTML;}
    if(!soc)soc='<div class="sheetSoc"><a href="https://eitaa.com/pc_mohqm" target="_blank" rel="noopener"><img class="soc" src="assets/icons/eitaa.png" alt="ایتا" width="24" height="24"></a><a href="https://t.me/pc_mohqm" target="_blank" rel="noopener"><img class="soc" src="assets/icons/telegram.png" alt="تلگرام" width="24" height="24"></a><a href="https://www.instagram.com/pc_mohqm" target="_blank" rel="noopener"><img class="soc" src="assets/icons/instagram.png" alt="اینستاگرام" width="24" height="24"></a></div>';
    if(old)old.remove();if(oldS)oldS.remove();
    var b=document.createElement('nav');b.className='bnav';b.id='bnav';b.setAttribute('aria-label','ناوبری پایین');
    b.innerHTML=bar.map(function(x){return '<a href="'+x[2]+'" data-s="'+x[0]+'">'+svg(x[0])+'<span>'+x[1]+'</span></a>'}).join('')+'<button type="button" id="menuBtn" aria-expanded="false" aria-controls="sheet" aria-label="منو">'+svg('menu')+'<span>منو</span></button>';
    var s=document.createElement('div');s.className='sheet';s.id='sheet';s.hidden=true;
    s.innerHTML='<div class="sheetBg" data-close></div><div class="sheetBox" role="dialog" aria-modal="true" aria-label="منو"><div class="sheetHead"><b>منو</b><button type="button" data-close aria-label="بستن">✕</button></div><div class="sheetLinks">'+
      items.map(function(x){var e=ext(x[2])&&x[2].indexOf(location.host)<0;return '<a href="'+x[2]+'"'+(e?' target="_blank" rel="noopener"':'')+'><i>'+svg(x[0])+'</i><span>'+x[1]+'</span></a>'}).join('')+
      '<button type="button" id="themeBtn3"><i>'+svg('theme')+'</i><span class="tl"></span></button></div>'+soc+'</div>';
    document.body.appendChild(b);document.body.appendChild(s);document.body.classList.add('hasnav');
    var menu=b.querySelector('#menuBtn');
    menu.onclick=function(){s.hidden?open():close()};
    s.addEventListener('click',function(e){if(e.target.closest('[data-close]'))close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!s.hidden)close()});
    var tb=s.querySelector('#themeBtn3');
    function dark(){return document.documentElement.getAttribute('data-theme')==='dark'}
    function paint(){tb.querySelector('.tl').textContent=dark()?'حالت روشن':'حالت تاریک'}
    paint();
    tb.onclick=function(){var r=document.documentElement,d=!dark();if(d)r.setAttribute('data-theme','dark');else r.removeAttribute('data-theme');try{localStorage.setItem('pcm_theme',d?'dark':'light')}catch(e){}paint();if(window.pcmThemeToast)pcmThemeToast(d)};
    function open(){s.hidden=false;menu.setAttribute('aria-expanded','true');document.body.style.overflow='hidden'}
    function close(){s.hidden=true;menu.setAttribute('aria-expanded','false');document.body.style.overflow=''}
    // مارک فعال
    [].forEach.call(b.querySelectorAll('a[data-s]'),function(a){
      var u=a.getAttribute('href').split('#')[0]||PAGE;if(!HOME&&u===PAGE&&u!=='index.html')a.classList.add('on');
    });
  }
  var needBuild=SUP||!document.getElementById('bnav');
  if(needBuild)build();
  /* تنظیمات: لینک مشتریان در سایت اصلی از پنل مدیریت */
  if(!SUP){try{fetch('api/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'public_content'})}).then(function(r){return r.json()}).then(function(d){var u=d&&d.settings&&d.settings['link.clients'];if(u&&/^https:\/\//.test(u))[].forEach.call(document.querySelectorAll('.sheetLinks a[href*="clients.html"]'),function(a){a.href=u})}).catch(function(){})}catch(e){}}
  /* اسکرول درست به بخش‌ها (بعد از بستن کشو) */
  function offset(){var hd=document.querySelector('header.hd,.top');return (hd?hd.getBoundingClientRect().height:0)+22}
  function goTo(id,smooth){
    var el=document.getElementById(id);if(!el)return false;
    var y=id==='home'?0:el.getBoundingClientRect().top+window.pageYOffset-offset();
    window.scrollTo({top:Math.max(0,y),behavior:smooth?'smooth':'auto'});return true;
  }
  function closeAny(){var s=document.getElementById('sheet');if(s&&!s.hidden){s.hidden=true;var m=document.getElementById('menuBtn');if(m)m.setAttribute('aria-expanded','false')}document.body.style.overflow=''}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a||!a.closest('.bnav,.sheet'))return;
    var u;try{u=new URL(a.href,location.href)}catch(x){return}
    var same=u.origin===location.origin&&u.pathname.replace(/index\.html$/,'')===location.pathname.replace(/index\.html$/,'');
    if(!same){closeAny();return}
    if(!u.hash){e.preventDefault();closeAny();window.scrollTo({top:0,behavior:'smooth'});return}
    var id=u.hash.slice(1);if(!document.getElementById(id))return;
    e.preventDefault();closeAny();
    setTimeout(function(){goTo(id,true);try{history.replaceState(null,'',u.hash)}catch(x){}},40);
  },true);
  /* ورود از صفحه دیگر با #بخش */
  if(location.hash&&location.hash.length>1){
    var id=decodeURIComponent(location.hash.slice(1)),n=0;
    var t=setInterval(function(){n++;if(document.getElementById(id)&&n>=2){goTo(id,false)}if(n>=6)clearInterval(t)},250);
  }
  /* نوار پایین: بخش فعال با اسکرول (فقط صفحهٔ اصلی سایت پشتیبانی؛ سایت اصلی کد خودش را دارد) */
  if(SUP&&HOME){var ids=['home','services','request'];
    var spy=function(){var y=innerHeight*.45,cur='home';ids.forEach(function(i){var el=document.getElementById(i);if(el&&el.getBoundingClientRect().top<=y)cur=i});
      var c=document.getElementById('contact');if(c&&c.getBoundingClientRect().top<=y)cur=null;
      [].forEach.call(document.querySelectorAll('#bnav a[data-s]'),function(a){a.classList.toggle('on',a.dataset.s===cur)})};
    var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){spy();tk=false})}},{passive:true});spy();}
})();
