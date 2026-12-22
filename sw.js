// Satu versi = satu cache. Model 3D disimpan halaman di cache terpisah (model3d). Berkas isi memakai nama berisi sidik jari, jadi yang tidak berubah disalin dari cache lama.
const VERSI = '2026.12.22-31e6', NAMA = 'siaporto-' + VERSI, BERKAS = ["./","widget.js","font.woff2","ikon.svg","ikon-180.png","ikon-192.png","manifest.webmanifest","tiga.js","3d/ATRIBUSI.txt","3d/N02-mini-dd0f4fffe4.webp","3d/N03-mini-c40b0ca427.webp","3d/N04-mini-53a13a2630.webp","3d/N05-mini-fdd64634bb.webp","3d/N06-mini-bac7332800.webp","3d/N07-mini-b07f85eecc.webp","3d/N08-mini-9c4b3ed07d.webp","3d/N09-mini-12038c26cf.webp","3d/N10-mini-5ce1ecddc5.webp","isi/bc64adcef5.bin","isi/b8dad39ea7.bin","isi/fd6403e70a.bin","isi/6eaa3198d9.bin","isi/3eafda1272.bin","isi/5b65d5c84e.bin","isi/211c61ae30.bin","isi/54d40b9587.bin"];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAMA);
  await Promise.all(BERKAS.map(async f => {
    const lama = /^(isi|3d)\//.test(f) && await caches.match(f);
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
