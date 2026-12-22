// Satu versi = satu cache. Berkas isi memakai nama berisi sidik jari, jadi yang tidak berubah disalin dari cache lama.
const VERSI = '2026.12.22-51b2', NAMA = 'siaporto-' + VERSI, BERKAS = ["./","widget.js","font.woff2","ikon.svg","ikon-180.png","ikon-192.png","manifest.webmanifest","isi/952140c00b.bin","isi/09b2ba0fc6.bin","isi/fd6403e70a.bin","isi/3bd9cf49f8.bin","isi/3eafda1272.bin","isi/5b65d5c84e.bin","isi/211c61ae30.bin","isi/05803a5f2b.bin"];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAMA);
  await Promise.all(BERKAS.map(async f => {
    const lama = f.startsWith('isi/') && await caches.match(f);
    const r = lama || await fetch(f, { cache: 'no-cache' });
    if (!r.ok) throw new Error(f + ' ' + r.status);
    await c.put(f, r);
  }));
})().catch(async err => { await caches.delete(NAMA); throw err; })));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('siaporto-') && k !== NAMA) await caches.delete(k);
  await clients.claim();
})()));
self.addEventListener('message', e => { if (e.data === 'pakai') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(NAMA);
    const kunci = e.request.mode === 'navigate' ? './' : e.request;
    return await c.match(kunci, { ignoreSearch: true }) || fetch(e.request);
  })());
});
