(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var ICONS=["monitor", "globe", "phone", "play", "brain", "pen", "chart", "shop", "camera", "star", "doc", "chat", "gear", "check", "bolt", "shield", "cloud"];
var GROUPS=[
 {id:'hero',label:'بالای صفحه',fields:[['hero.t1','عنوان اصلی (بخش اول)'],['hero.t2','کلمه رنگی عنوان'],['hero.lead','متن زیر عنوان','area'],['hero.tag','نوشته‌ی کوچک زیر متن'],['hero.cta1','دکمه‌ی اول (درباره ما)'],['hero.cta2','دکمه‌ی دوم (خدمات ما)']]},
 {id:'trust',label:'مزایا',fields:[['trust.1t','مزیت ۱ — عنوان'],['trust.1s','مزیت ۱ — توضیح'],['trust.2t','مزیت ۲ — عنوان'],['trust.2s','مزیت ۲ — توضیح'],['trust.3t','مزیت ۳ — عنوان'],['trust.3s','مزیت ۳ — توضیح']]},
 {id:'titles',label:'عنوان بخش‌ها',fields:[['clients.title','عنوان بخش مشتریان'],['clients.sub','زیرعنوان مشتریان'],['clients.all','متن دکمه مشاهده همه مشتریان'],['ads.title','عنوان بخش تبلیغات'],['ads.sub','زیرعنوان تبلیغات'],['services.title','عنوان بخش خدمات'],['services.sub','زیرعنوان خدمات'],['pf.title','عنوان بخش نمونه کارها'],['pf.sub','زیرعنوان نمونه کارها'],['pf.base','لینک صفحه نمونه کار سایت اصلی (https://…/portfolio.html)'],['order.title','عنوان فرم سفارش'],['order.sub','توضیح فرم سفارش'],['quick.title','عنوان ستون ارتباط سریع'],['quick.sub','توضیح ستون ارتباط سریع'],['faq.title','عنوان سؤالات متداول'],['faq.sub','زیرعنوان سؤالات'],['contact.title','عنوان صفحات مجازی']]},
 {id:'about',label:'درباره ما',fields:[['about.badge','برچسب بالای عنوان'],['about.h','عنوان'],['about.p1','پاراگراف اول','area'],['about.p2','پاراگراف دوم','area'],['about.p3','پاراگراف سوم','area'],['about.quote','جمله‌ی برجسته','area']]},
 {id:'contact',label:'ارتباط‌ها',fields:[['eitaa_channel','آیدی ایتا (بدون @)'],['telegram_channel','آیدی تلگرام'],['instagram','آیدی اینستاگرام'],['aparat','آیدی آپارات'],['rubika','آیدی روبیکا'],['mgr_telegram','آیدی تلگرام مدیر (دریافت سفارش)'],['mgr_eitaa','آیدی ایتا مدیر (دریافت سفارش)']]},
 {id:'footer',label:'پایین سایت',fields:[['foot.quote','شعار پایین سایت','area'],['foot.copy','متن کپی‌رایت'],['foot.id','آیدی کنار کپی‌رایت'],['foot.byname','نام گوشه‌ی پایین (لینک به صفحه ورودی)']]},
 {id:'toast',label:'اعلان انتهای صفحه',fields:[['toast.on','نمایش اعلان','sel'],['toast.title','عنوان اعلان'],['toast.text','متن اعلان','area'],['toast.btn','نوشته‌ی دکمه'],['toast.url','لینک دکمه (با https شروع شود)']]},
];
var D=null,sha=null,dirty=false,cfg={repo:'pcmohqm-coder/pcmohqm',branch:'main',token:''};
try{var sv=JSON.parse(localStorage.getItem('sp_admin_cfg')||'null');if(sv)cfg=Object.assign(cfg,sv)}catch(e){}
$('#repo').value=cfg.repo;$('#branch').value=cfg.branch;$('#token').value=cfg.token||'';
function msg(t,c){var m=$('#connMsg');m.textContent=t;m.className='msg '+(c||'')}
function setDirty(v){dirty=v;var d=$('#dirty');d.textContent=v?'تغییر ذخیره‌نشده دارید':'تغییر ذخیره‌نشده ندارید';d.classList.toggle('on',v)}
function b64(s){return btoa(unescape(encodeURIComponent(s)))}function unb64(s){return decodeURIComponent(escape(atob(s.replace(/\n/g,''))))}
function api(path,opt){opt=opt||{};opt.headers=Object.assign({'Accept':'application/vnd.github+json','Authorization':'Bearer '+cfg.token},opt.headers||{});return fetch('https://api.github.com/repos/'+cfg.repo+path,opt)}
function el(t,a,h){var e=document.createElement(t);if(a)Object.keys(a).forEach(function(k){e.setAttribute(k,a[k])});if(h!=null)e.innerHTML=h;return e}
function esc(s){var d=document.createElement('div');d.textContent=s==null?'':s;return d.innerHTML}
function build(){
 var tabs=$('#tabs'),panels=$('#panels');tabs.innerHTML='';panels.innerHTML='';
 var all=GROUPS.map(function(g){return{id:g.id,label:g.label}}).concat([{id:'services',label:'خدمات'},{id:'faq',label:'سؤالات متداول'},{id:'ads',label:'تبلیغات'},{id:'clients',label:'مشتریان'}]);
 all.forEach(function(g,i){var b=el('button',{type:'button','data-t':g.id},g.label);b.onclick=function(){show(g.id)};tabs.appendChild(b);panels.appendChild(el('div',{'class':'panel card',id:'p_'+g.id}))});
 GROUPS.forEach(function(g){var p=$('#p_'+g.id);p.appendChild(el('h3',null,g.label));var f=el('div',{'class':'fields'});
  g.fields.forEach(function(x){var k=x[0],w=el('div',x[2]==='area'?{'class':'full'}:null),inp;
   w.appendChild(el('label',{'for':'f_'+k},x[1]));
   if(x[2]==='area')inp=el('textarea',{id:'f_'+k});else if(x[2]==='sel'){inp=el('select',{id:'f_'+k},'<option value="1">نمایش بده</option><option value="0">نمایش نده</option>')}else inp=el('input',{id:'f_'+k});
   inp.value=(D.settings[k]!=null?D.settings[k]:'');inp.addEventListener('input',function(){D.settings[k]=inp.value;setDirty(true)});w.appendChild(inp);f.appendChild(w)});
  p.appendChild(f)});
 renderList('services');renderList('faq');renderMedia('ads');renderMedia('clients');show(all[0].id);
}
function show(id){$$('.panel').forEach(function(p){p.classList.toggle('on',p.id==='p_'+id)});$$('#tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.t===id)})}
function renderList(kind){
 var p=$('#p_'+kind);p.innerHTML='';p.appendChild(el('h3',null,kind==='services'?'کارت‌های خدمات':'سؤالات متداول'));
 var list=D[kind];
 list.forEach(function(it,i){
  var box=el('div',{'class':'item'});var top=el('div',{'class':'top'});top.appendChild(el('b',null,(kind==='services'?'خدمت ':'سؤال ')+(i+1)));
  var up=el('button',{'class':'btn sm',type:'button',title:'بالا'},'↑'),dn=el('button',{'class':'btn sm',type:'button',title:'پایین'},'↓'),rm=el('button',{'class':'btn sm red',type:'button'},'حذف');
  up.onclick=function(){if(i>0){var t=list[i-1];list[i-1]=list[i];list[i]=t;setDirty(true);renderList(kind)}};
  dn.onclick=function(){if(i<list.length-1){var t=list[i+1];list[i+1]=list[i];list[i]=t;setDirty(true);renderList(kind)}};
  rm.onclick=function(){if(confirm('این مورد حذف شود؟')){list.splice(i,1);setDirty(true);renderList(kind)}};
  top.appendChild(up);top.appendChild(dn);top.appendChild(rm);box.appendChild(top);
  var fs=kind==='services'?[['title','عنوان'],['desc','توضیح کوتاه','area'],['more','توضیح کامل (بعد از کلیک روی «توضیح بیشتر»)','area'],['link','نوشته‌ی دکمه'],['icon','آیکن','icon']]:[['q','سؤال'],['a','پاسخ','area']];
  fs.forEach(function(x){var k=x[0],inp;box.appendChild(el('label',null,x[1]));
   if(x[2]==='area')inp=el('textarea');else if(x[2]==='icon'){inp=el('select',null,ICONS.map(function(n){return '<option>'+n+'</option>'}).join(''))}else inp=el('input');
   inp.value=it[k]||'';inp.addEventListener('input',function(){it[k]=inp.value;setDirty(true)});box.appendChild(inp)});
  p.appendChild(box)});
 var add=el('button',{'class':'btn gold',type:'button'},kind==='services'?'+ افزودن خدمت':'+ افزودن سؤال');
 add.onclick=function(){list.push(kind==='services'?{icon:'star',title:'خدمت جدید',desc:'',more:'',link:'درخواست این خدمت'}:{q:'سؤال جدید',a:''});setDirty(true);renderList(kind);var items=$$('.item',p);if(items.length)items[items.length-1].scrollIntoView({block:'center'})};
 p.appendChild(add);
}

function resize(file,max,type){return new Promise(function(res,rej){var im=new Image(),u=URL.createObjectURL(file);im.onload=function(){var r=Math.min(1,max/Math.max(im.width,im.height)),w=Math.round(im.width*r),h=Math.round(im.height*r),c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');if(type==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,w,h)}x.drawImage(im,0,0,w,h);URL.revokeObjectURL(u);c.toBlob(function(b){b?res(b):rej()},type,.86)};im.onerror=function(){rej()};im.src=u})}
function uploadImg(file,max,type){
 if(!cfg.token)return Promise.reject(new Error('برای آپلود عکس، توکن را در بخش اتصال وارد کن.'));
 return resize(file,max,type).then(function(b){return new Promise(function(res,rej){var fr=new FileReader();fr.onload=function(){res(fr.result.split(',')[1])};fr.onerror=rej;fr.readAsDataURL(b)})}).then(function(b64s){
  var ext=type==='image/jpeg'?'jpg':'webp',path='media/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)+'.'+ext;
  return api('/contents/'+path,{method:'PUT',body:JSON.stringify({message:'آپلود تصویر از پنل مدیریت',content:b64s,branch:cfg.branch})}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error('آپلود انجام نشد: '+(j.message||r.status));return path})})})}
function renderMedia(kind){
 var p=$('#p_'+kind);if(!p)return;p.innerHTML='';var isAd=kind==='ads',list=D[kind];
 if(!isAd){list.forEach(function(c,n){if(!c.id)c.id='c'+n+Date.now().toString(36)});var cs={};list.forEach(function(c){if(c.cat)cs[c.cat]=1});var dl=el('datalist',{id:'catList'});Object.keys(cs).forEach(function(k){dl.appendChild(el('option',{value:k}))});p.appendChild(dl)}
 p.appendChild(el('h3',null,isAd?'بنرهای تبلیغاتی (حداکثر ۲ مورد)':'مشتریان و همکاران (نوار متحرک)'));
 p.appendChild(el('p',{'class':'hint'},isAd?'هر بنر یک عکس افقی (۱۶:۹) و یک لینک دارد. با کلیک روی بنر، لینک باز می‌شود.':'لوگوی هر مشتری با نام، دسته (صنف)، تماس، آدرس و آیدی‌ها؛ با کلیک روی لوگو صفحه اختصاصی خودش باز می‌شود. لوگوی مشتری را با اجازه‌ی خودش قرار بده.'));
 list.forEach(function(it,i){
  var box=el('div',{'class':'item'}),top=el('div',{'class':'top'});top.appendChild(el('b',null,(isAd?'بنر ':'مشتری ')+(i+1)));
  var up=el('button',{'class':'btn sm',type:'button'},'↑'),dn=el('button',{'class':'btn sm',type:'button'},'↓'),rm=el('button',{'class':'btn sm red',type:'button'},'حذف');
  up.onclick=function(){if(i>0){var t=list[i-1];list[i-1]=list[i];list[i]=t;setDirty(true);renderMedia(kind)}};
  dn.onclick=function(){if(i<list.length-1){var t=list[i+1];list[i+1]=list[i];list[i]=t;setDirty(true);renderMedia(kind)}};
  rm.onclick=function(){if(confirm('این مورد حذف شود؟')){list.splice(i,1);setDirty(true);renderMedia(kind)}};
  top.appendChild(up);top.appendChild(dn);top.appendChild(rm);box.appendChild(top);
  var key=isAd?'img':'logo',pv=el('img',{'class':'pv',alt:''});if(it[key])pv.src=it[key];box.appendChild(pv);
  var f=el('input',{type:'file',accept:'image/*'}),st=el('div',{'class':'msg'});
  f.onchange=function(){var fl=f.files[0];if(!fl)return;st.textContent='در حال آپلود...';st.className='msg';
   uploadImg(fl,isAd?1200:400,isAd?'image/jpeg':'image/webp').then(function(path){it[key]=path;pv.src=path+'?v='+Date.now();st.textContent='آپلود شد؛ برای اعمال، «انتشار روی سایت» را بزن.';st.className='msg ok';setDirty(true)}).catch(function(e){st.textContent=e.message||'آپلود انجام نشد';st.className='msg err'})};
  box.appendChild(el('label',null,isAd?'عکس بنر':'لوگو'));box.appendChild(f);box.appendChild(st);
  if(!isAd){var pv2=el('img',{'class':'pv',alt:'',style:'aspect-ratio:16/9;object-fit:cover;width:100%;max-width:360px'});if(it.photo)pv2.src=it.photo;var f2=el('input',{type:'file',accept:'image/*'}),st2=el('div',{'class':'msg'});
   f2.onchange=function(){var fl=f2.files[0];if(!fl)return;st2.textContent='در حال آپلود...';st2.className='msg';uploadImg(fl,1200,'image/jpeg').then(function(path){it.photo=path;pv2.src=path+'?v='+Date.now();st2.textContent='آپلود شد؛ برای اعمال، «انتشار روی سایت» را بزن.';st2.className='msg ok';setDirty(true)}).catch(function(e){st2.textContent=e.message||'آپلود انجام نشد';st2.className='msg err'})};
   var rm2=el('button',{'class':'btn sm red',type:'button'},'حذف عکس');rm2.onclick=function(){it.photo='';pv2.removeAttribute('src');setDirty(true)};
   box.appendChild(el('label',null,'عکس ۱۶:۹ صفحه مشتری (اختیاری؛ زیر لوگو نمایش داده می‌شود)'));box.appendChild(pv2);box.appendChild(f2);box.appendChild(rm2);box.appendChild(st2)}
  (isAd?[['title','عنوان (برای نابینایان/توضیح عکس)'],['url','لینک تبلیغ‌دهنده (https://...)']]:[['name','نام کسب‌وکار'],['cat','دسته / صنف (مثلاً آرایشگاه)'],['phone','شماره تماس'],['addr','آدرس'],['ig','آیدی اینستاگرام (بدون @)'],['tg','آیدی تلگرام (بدون @)'],['about','توضیح کوتاه (اختیاری)'],['url','لینک سایت (https://... اختیاری)']]).forEach(function(x){box.appendChild(el('label',null,x[1]));var inp=el('input');if(x[0]==='cat'){inp.setAttribute('list','catList')}inp.value=it[x[0]]||'';inp.addEventListener('input',function(){it[x[0]]=inp.value;setDirty(true)});box.appendChild(inp)});
  p.appendChild(box)});
 if(!isAd||list.length<2){var add=el('button',{'class':'btn gold',type:'button'},isAd?'+ افزودن بنر':'+ افزودن مشتری');add.onclick=function(){list.push(isAd?{title:'',img:'',url:''}:{id:'c'+Date.now().toString(36),name:'',logo:'',cat:'',photo:'',phone:'',addr:'',ig:'',tg:'',about:'',url:''});setDirty(true);renderMedia(kind);var it=$$('.item',p);it[it.length-1].scrollIntoView({block:'center'})};p.appendChild(add)}
}
function open(d,s){D=d;D.settings=D.settings||{};D.services=D.services||[];D.faq=D.faq||[];D.ads=D.ads||[];D.clients=D.clients||[];sha=s;$('#editor').hidden=false;$('#bar').hidden=false;build();setDirty(false)}
function load(){
 cfg.repo=$('#repo').value.trim();cfg.branch=$('#branch').value.trim()||'main';cfg.token=$('#token').value.trim();
 if(!/^[\w.-]+\/[\w.-]+$/.test(cfg.repo)){msg('نام مخزن را به شکل کاربر/نام بنویس.','err');return}
 try{localStorage.setItem('sp_admin_cfg',JSON.stringify(cfg))}catch(e){}
 msg('در حال بارگذاری...');
 if(!cfg.token){fetch('content.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){open(d,null);msg('بدون توکن فقط می‌توانی ویرایش کنی و فایل را دانلود کنی. برای انتشار مستقیم، توکن را وارد کن.','')}).catch(function(){msg('content.json پیدا نشد.','err')});return}
 api('/contents/content.json?ref='+encodeURIComponent(cfg.branch),{cache:'no-store'}).then(function(r){
  if(r.status===401||r.status===403){throw new Error('توکن معتبر نیست یا دسترسی «Contents» ندارد.')}
  if(r.status===404){throw new Error('مخزن یا فایل content.json پیدا نشد. اگر مخزن خصوصی است، دسترسی توکن را بررسی کن.')}
  return r.json()}).then(function(j){open(JSON.parse(unb64(j.content)),j.sha);msg('متصل شد. می‌توانی ویرایش کنی و «انتشار روی سایت» را بزنی.','ok')}).catch(function(e){msg(e.message||'خطا در اتصال','err')});
}
function pushSitemap(){
 var base='https://'+cfg.repo.split('/')[0]+'.github.io/'+cfg.repo.split('/')[1]+'/',today=new Date().toISOString().slice(0,10);
 var urls=['','clients.html','about.html','faq.html'].map(function(u){return base+u}).concat((D.clients||[]).filter(function(c){return c&&c.name}).map(function(c){return base+'client.html?c='+encodeURIComponent(c.id||c.name)}));
 var xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(function(u){return '  <url><loc>'+u.replace(/&/g,'&amp;')+'</loc><lastmod>'+today+'</lastmod></url>'}).join('\n')+'\n</urlset>\n';
 api('/contents/sitemap.xml?ref='+encodeURIComponent(cfg.branch),{cache:'no-store'}).then(function(r){return r.ok?r.json():{}}).then(function(j){
  var b={message:'به‌روزرسانی نقشه سایت',content:b64(xml),branch:cfg.branch};if(j&&j.sha)b.sha=j.sha;return api('/contents/sitemap.xml',{method:'PUT',body:JSON.stringify(b)})}).catch(function(){});
}
function publish(){
 if(!cfg.token){msg('برای انتشار مستقیم، توکن را در بخش اتصال وارد کن (یا فایل را دانلود و در مخزن جایگزین کن).','err');window.scrollTo({top:0,behavior:'smooth'});return}
 var btn=$('#publish');btn.disabled=true;btn.textContent='در حال انتشار...';
 var body={message:'به‌روزرسانی محتوای سایت پشتیبانی از پنل مدیریت',content:b64(JSON.stringify(D,null,1)),branch:cfg.branch};if(sha)body.sha=sha;
 api('/contents/content.json',{method:'PUT',body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j,s:r.status}})}).then(function(x){
  btn.disabled=false;btn.textContent='انتشار روی سایت';
  if(!x.ok){msg(x.s===409?'نسخه‌ی فایل روی GitHub تغییر کرده؛ دوباره «اتصال و بارگذاری» را بزن.':('انتشار انجام نشد: '+(x.j.message||x.s)),'err');window.scrollTo({top:0,behavior:'smooth'});return}
  sha=x.j.content.sha;pushSitemap();setDirty(false);msg('منتشر شد. تغییرات تا ۱ تا ۲ دقیقه دیگر روی سایت دیده می‌شود.','ok');window.scrollTo({top:0,behavior:'smooth'})}).catch(function(){btn.disabled=false;btn.textContent='انتشار روی سایت';msg('خطا در اتصال به اینترنت.','err')});
}
$('#connect').onclick=load;
$('#forget').onclick=function(){cfg.token='';$('#token').value='';try{localStorage.setItem('sp_admin_cfg',JSON.stringify(Object.assign({},cfg,{token:''})))}catch(e){}msg('توکن از این مرورگر پاک شد.','ok')};
$('#publish').onclick=publish;
$('#dl').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D,null,1)],{type:'application/json'}));a.download='content.json';a.click()};
$('#upl').onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{open(JSON.parse(r.result),sha);setDirty(true);msg('فایل بارگذاری شد؛ برای اعمال روی سایت «انتشار» را بزن.','ok')}catch(x){msg('فایل JSON معتبر نیست.','err')}};r.readAsText(f)};
window.addEventListener('beforeunload',function(e){if(dirty){e.preventDefault();e.returnValue=''}});
if(cfg.token)load();else{fetch('content.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){open(d,null)}).catch(function(){})}
})();
