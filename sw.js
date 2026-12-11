/* નિત્ય વંદના – service worker
   - App shell (index.html, manifest, icons) offline chale
   - book.pdf ane book-index.json KYAREY cache nathi thata (hamesha GitHub thi taja) -
     app potey navi PDF ne IndexedDB ma sachve chhe
   - App shell ma ferfar karo to VERSION vadharo (nv-v4, nv-v5 ...) */
const VERSION = 'nv-v4';
const SHELL = [
  './', './index.html', './pdf.min.js', './pdf.worker.min.js', './page-flip.js', './pages.js', './manifest.json',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './apple-touch-icon.png', './favicon-32.png', './icon-maskable-1024.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;                       // HEAD vagere sidha network par
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;        // bahar na (CDN vagere) ne aadkhili nahi
  if (/\/(book\.pdf|book-index\.json)$/.test(url.pathname)) return;   // hamesha network

  const isPage = req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname);
  if (isPage) {
    // stale-while-revalidate: turant cache thi khule, pachhi background ma navu lai le (ETag thi halku)
    e.respondWith(
      caches.open(VERSION).then(async (cache) => {
        const cached = await cache.match('./index.html');
        const net = fetch(req, { cache: 'no-cache' }).then((res) => {
          if (res && res.ok) cache.put('./index.html', res.clone());
          return res;
        }).catch(() => null);
        return cached || (await net) || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
      })
    );
    return;
  }

  // baaki (icons, manifest): cache-first, na hoy to network
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
