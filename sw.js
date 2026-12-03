// ポン出しデッキ：オフラインで起動できるように画面ファイルを端末に保存する
const CACHE = 'pondashi-v48';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  // 1つ取れなくても他は保存する（index.html だけは必須）
  e.waitUntil(
    caches.open(CACHE).then(c =>
      Promise.allSettled(FILES.map(f => fetch(f, { cache: 'reload' }).then(r => { if (r.ok) return c.put(f, r); throw new Error(f); })))
        .then(rs => { if (rs[0].status === 'rejected' && rs[1].status === 'rejected') throw new Error('index.html を保存できませんでした'); })
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

// ネットがあれば最新を取りに行き、なければ保存済みを使う
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(req);
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return r; }
      // サイトが消えている・壊れている（404 など）ときも、保存済みがあればそれを使う
      const hit = await caches.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' && (await caches.match('./index.html') || await caches.match('./')));
      return hit || r;
    } catch (err) {
      const hit = await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') return (await caches.match('./index.html')) || (await caches.match('./'));
      throw err;
    }
  })());
});
