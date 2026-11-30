// Bisco Picture Book · service worker (30 Kasım 2026). Kullanıcı: "PWA yap, kurulabilir ve çevrimdışı çalışsın".
// BISCOENGLISH APP\paket-kaynak\sw.js'in yöntemi: kopyala.ps1 icerik/dosyalar.js'i yazar (self.SURUM, self.DOSYA = {yol: içerik özeti}, self.KABUK = [önce inenler]).
// Önbellek anahtarı = yol + "?h=" + özet. Değişmeyen dosya yeni sürümde yeniden inmez; değişenin özeti değişir, yenisi iner, eskisi silinir.
// Kurulumda kabuk iner (sayfa, betikler, veri, küçük resimler); etkinleşince sahneler, sesler ve çeviriler arka planda iner, sayfaya ilerleme iletilir.
// Ses (Range isteği): önbellekteki tam dosyadan istenen parça 206 olarak verilir (Safari sesi ancak böyle çalar).
// dosyalar.js değişince tarayıcı bu worker'ı yeniler (kayıtta updateViaCache: 'none').
importScripts('icerik/dosyalar.js');
const ONBELLEK = 'bisco-kitap';
const KOK = new URL('./', self.registration.scope);
const anahtar = yol => new URL(yol, KOK).href + '?h=' + self.DOSYA[yol];
const dosyaUrl = yol => new URL(yol.split('/').map(encodeURIComponent).join('/'), KOK).href;

async function indir(yollar, bildir) {
  const c = await caches.open(ONBELLEK);
  let n = 0;
  for (let i = 0; i < yollar.length; i += 8) {
    await Promise.all(yollar.slice(i, i + 8).map(async yol => {
      const k = anahtar(yol);
      try { if (!(await c.match(k))) { const r = await fetch(dosyaUrl(yol), { cache: 'no-store' }); if (r.ok && r.status === 200) await c.put(k, r); } } catch (e) { }
      n++;
    }));
    if (bildir && (n % 64 < 8 || n === yollar.length)) bildir(n, yollar.length);
  }
}
async function yay(m) { for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(m); }
async function sayim() {
  const c = await caches.open(ONBELLEK), var_ = new Set((await c.keys()).map(r => r.url));
  const hepsi = Object.keys(self.DOSYA);
  return { tur: 'durum', n: hepsi.filter(y => var_.has(anahtar(y))).length, t: hepsi.length, surum: self.SURUM };
}

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(indir(self.KABUK)); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const gecerli = new Set(Object.keys(self.DOSYA).map(anahtar)), c = await caches.open(ONBELLEK);
    for (const r of await c.keys()) if (!gecerli.has(r.url)) await c.delete(r);
    await self.clients.claim();
    await indir(Object.keys(self.DOSYA), (n, t) => yay({ tur: 'indirme', n, t }));
    yay(await sayim());
  })());
});
self.addEventListener('message', e => { if (e.data === 'durum' && e.source) e.waitUntil(sayim().then(m => e.source.postMessage(m))); });

// Range isteği: tam yanıttan parça (206)
async function parca(istek, yanit) {
  const aralik = istek.headers.get('range'); const m = aralik && /^bytes=(\d*)-(\d*)$/.exec(aralik.trim());
  if (!m || yanit.status !== 200) return yanit;
  const veri = await yanit.arrayBuffer(), boy = veri.byteLength;
  let bas, son;
  if (m[1] !== '') { bas = +m[1]; son = m[2] !== '' ? Math.min(+m[2], boy - 1) : boy - 1; }
  else { bas = Math.max(0, boy - +m[2]); son = boy - 1; }
  if (bas > son || bas >= boy) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${boy}` } });
  return new Response(veri.slice(bas, son + 1), { status: 206, headers: {
    'Content-Type': yanit.headers.get('Content-Type') || 'application/octet-stream', 'Content-Range': `bytes ${bas}-${son}/${boy}`,
    'Content-Length': String(son - bas + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== KOK.origin || !u.pathname.startsWith(KOK.pathname)) return;
  let yol = decodeURIComponent(u.pathname.slice(KOK.pathname.length));
  if (yol === '' || yol.endsWith('/')) yol += 'index.html';
  if (!self.DOSYA[yol]) return;                                                  // listede olmayan dosya: tarayıcı kendisi ister
  const k = anahtar(yol);
  e.respondWith((async () => {
    const c = await caches.open(ONBELLEK), var_ = await c.match(k);
    if (var_) return parca(e.request, var_);
    try {
      const r = await fetch(dosyaUrl(yol), { cache: 'no-store' });
      if (r.ok && r.status === 200) { await c.put(k, r.clone()); return parca(e.request, r); }
      return r;
    } catch (err) { return new Response('Çevrimdışı ve bu dosya henüz indirilmedi.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
  })());
});
