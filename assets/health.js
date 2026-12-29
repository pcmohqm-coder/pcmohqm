/* اگر سایت اصلی (ثبت‌نام/اشتراک) باز نشد، پیام راهنما نشان بده؛ سفارش و پشتیبانی از همین سایت ادامه دارد */
(function(){
  var MAIN=['https://www.pcmohqm.ir/','https://pcmohqm.ir/'];
  function bar(){ if(document.getElementById('hbar'))return; try{if(sessionStorage.getItem('pcm_hbar'))return}catch(e){} var d=document.createElement('div'); d.id='hbar'; d.setAttribute('role','status');
    d.style.cssText='position:fixed;inset:0 0 auto 0;z-index:99999;background:#7C4205;color:#fff;padding:10px 14px;font:700 13px/1.8 Vazirmatn,Tahoma,sans-serif;text-align:center;direction:rtl';
    d.innerHTML='ℹ️ سایت اصلی (ثبت‌نام و اشتراک) موقتاً در دسترس نیست. سفارش و پشتیبانی از همین سایت و شناسه @pc_mohqm ادامه دارد.';
    var x=document.createElement('button'); x.textContent='✕'; x.setAttribute('aria-label','بستن'); x.style.cssText='position:absolute;top:50%;left:10px;transform:translateY(-50%);background:rgba(255,255,255,.18);border:0;color:#fff;width:28px;height:28px;border-radius:50%;font-size:14px;cursor:pointer'; x.onclick=function(){d.remove();try{sessionStorage.setItem('pcm_hbar','1')}catch(e){}}; d.style.paddingLeft='46px'; d.appendChild(x);
    document.body.appendChild(d); }
  function ping(u){ return new Promise(function(res,rej){ var c=new AbortController(),t=setTimeout(function(){c.abort()},7000);
    fetch(u+'api/ping.php',{cache:'no-store',signal:c.signal}).then(function(r){clearTimeout(t); return r.json()}).then(function(j){ j&&j.ok?res():rej() }).catch(rej)})}
  function run(){ ping(MAIN[0]).catch(function(){return ping(MAIN[1])}).catch(function(){ setTimeout(function(){ ping(MAIN[0]).catch(function(){bar()}) },2500) }) }
  if(location.protocol==='file:')return;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run); else run();
})();
