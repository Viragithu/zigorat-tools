/* غلط‌یاب: فونت «غلط یاب» (github.com/mallahyari/ghalatyab، مجوز OFL) را روی جعبه‌های نوشتن می‌گذارد
   تا زیر غلط‌های املایی و نیم‌فاصله‌های جاافتاده خط قرمز بکشد. فقط ظاهر را عوض می‌کند؛ متن دست نمی‌خورد.
   حالت در localStorage['ghalatyab'] است: 'line' (پیش‌فرض) | 'notes' (با حرف درست سبز) | 'off'.
   روی بوم (canvas) اثری ندارد، پس کاور و ویدئوی خروجی خط قرمز نمی‌گیرند. */
(function () {
  'use strict';
  var KEY = 'ghalatyab';
  var base = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/[^/]*$/, '') : '';
  var BOX = 'textarea,input[type=text]:not([inputmode]),input[type=search],input:not([type]):not([inputmode]),[contenteditable=true]';
  var sel = function (cls) { return BOX.split(',').map(function (s) { return 'html.' + cls + ' ' + s; }).join(','); };
  var css = '@font-face{font-family:Ghalatyab;src:url(' + base + 'Ghalatyab-Regular.woff2) format("woff2");font-weight:400;font-display:swap}' +
    '@font-face{font-family:GhalatyabNotes;src:url(' + base + 'GhalatyabNotes-Regular.woff2) format("woff2");font-weight:400;font-display:swap}' +
    sel('gy') + '{font-family:Ghalatyab,Vazirmatn,system-ui,-apple-system,Tahoma,sans-serif!important}' +
    sel('gyn') + '{font-family:GhalatyabNotes,Vazirmatn,system-ui,-apple-system,Tahoma,sans-serif!important}' +
    'html.gyn textarea,html.gyn [contenteditable=true]{line-height:2.5!important}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function mode() { try { return localStorage.getItem(KEY) || 'line'; } catch (e) { return 'line'; } }
  function apply() {
    var m = mode(), r = document.documentElement;
    r.classList.toggle('gy', m === 'line'); r.classList.toggle('gyn', m === 'notes');
  }
  function set(m) { try { localStorage.setItem(KEY, m); } catch (e) {} apply(); }
  apply();
  // صفحه‌های دیگرِ همین برنامه (تب دیگر) هم همان لحظه عوض شوند
  window.addEventListener('storage', function (e) { if (e.key === KEY) apply(); });

  // کروم گاهی بعد از ویرایش، خط قدیمی را نگه می‌دارد؛ با عوض کردن ویژگی فونت دوباره کشیده می‌شود
  var flip = false;
  document.addEventListener('input', function (e) {
    if (mode() === 'off') return;
    var t = e.target; if (!t || !t.style) return;
    if (!(t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || t.isContentEditable)) return;
    flip = !flip; t.style.fontFeatureSettings = flip ? '"calt" 1' : '"calt" 1, "kern" 1';
  }, true);

  window.Ghalatyab = {
    mode: mode, set: set,
    MODES: [['line', 'روشن: فقط خط قرمز زیر غلط'], ['notes', 'روشن، با حرف درست به رنگ سبز زیرش'], ['off', 'خاموش']],
    label: function () { return mode() === 'off' ? 'خاموش' : 'روشن'; },
    ABOUT: 'موقع نوشتن، زیر غلط‌های املایی (مثل «گزاشتم») و نیم‌فاصله‌های جاافتاده (مثل «می روم») خط قرمز می‌کشد. بدون اینترنت کار می‌کند و متن تو را عوض نمی‌کند. همه‌ی غلط‌ها را پیدا نمی‌کند و گاهی روی اسم‌ها و کلمه‌های کم‌کاربرد اشتباه خط می‌کشد.'
  };
})();
