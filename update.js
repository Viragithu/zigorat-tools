// به‌روزرسانی خودکار برنامه‌ی نصب‌شده (مخصوصاً آیفون که برنامه‌ی روی صفحه‌ی اصلی واقعاً بسته نمی‌شه)
(function(){
  if(!('serviceWorker' in navigator)||!location.protocol.startsWith('http'))return;
  const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(reg=>{
    const check=()=>reg.update().catch(()=>{});
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check();});
    setInterval(check,30*60*1000);
  }).catch(()=>{});
  // نسخه‌ی تازه رسید: یه نوار نشون بده؛ خودش صفحه رو عوض نمی‌کنه تا کار نیمه‌تموم از دست نره
  let shown=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(!had||shown)return; shown=true;
    const b=document.createElement('button');
    b.textContent='نسخه‌ی تازه آماده‌ست — بزن تا بیاد';
    b.style.cssText='position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:99999;border:0;border-radius:999px;padding:12px 20px;background:#111;color:#fff;font:700 15px system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.3);direction:rtl';
    b.onclick=()=>location.reload();
    document.body.appendChild(b);
  });
})();
