// کار بدون اینترنت: همهٔ فایل‌ها یک بار ذخیره می‌شن. بعد از هر تغییر در فایل‌ها، عدد VERSION رو یکی بیشتر کن.
const VERSION = 'zig-v17';
const FILES = ['./', 'index.html', 'zigorat-cover-maker.html', 'zigorat-size-guide.html', 'zigorat-map-kit.html', 'zigorat-video-editor.html', 'lib/video-engine.mjs', 'video-whisper-worker.js', 'manifest.webmanifest', 'update.js', 'ghalatyab.js', 'Ghalatyab-Regular.woff2', 'GhalatyabNotes-Regular.woff2',
  'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'apple-touch-icon.png', 'cover-styles.webp',
  'baloo.ttf', 'changa.ttf', 'estedad.ttf', 'jomhuria.ttf', 'kufi.ttf', 'lalezar.ttf', 'markazi.ttf', 'messiri.ttf', 'reemkufi.ttf', 'ruqaa.ttf', 'sahel.ttf', 'shabnam.ttf', 'vazirmatn.ttf'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// اول از اینترنت (تا نسخهٔ جدید برسه؛ no-cache یعنی نسخه‌ی کهنه‌ی حافظه‌ی مرورگر رو قبول نکن)، اگه اینترنت نبود از حافظه
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
});
