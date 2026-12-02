// Bisco English Words · gösteri modu (2 Aralık 2026).
// Kullanıcı: "Token harcamadan walkthrough videoları üretebilmemiz için gösteri modunu nasıl yapabilirim? acaba bana 1000 temadan 100 video üretebilmem için
// bir araç mı tasarlarsın?" → Uygulama bir temayı kendi kendine baştan sona oynar; ekranda bir parmak (rehber eldiveni) dokunulacak yere gider ve dokunur.
// Kaydı gosteri/ (Gösteri stüdyosu) yapar; bu dosya yalnızca oynatır.
//   adres: ders/?gosteri=1&bolge=12&ders=5&mod=yazisiz   (isteğe bağlı: &dil=tr ana dil, &yanlis=0.1 yanlış cevap oranı, &hiz=1)
// Yalnızca adreste "gosteri" varsa çalışır; yoksa hiçbir şey yapmaz.
// Kayıtlar: gösteri, cihazın gerçek ilerlemesine (localStorage) DOKUNMAZ. Sayfa açılınca localStorage bellekteki boş bir kayıtla değiştirilir
// (rehber eli kapalı, tam sürüm, yönergeler ilk kez söylenecek gibi). Sayfa kapanınca bu kayıt silinir.
// Akış: açılış (Oyna) → sesli sayfa (10 nokta) → Ders 1 → 2 → 3 → bölge dersi (+ cümleler) → yıldızlar → pul ödülü. Pul defteri açılıp Kid ve Cousin
// sevinince biter. Konuşma durağı gösteride yok (mikrofon gerekir).
// Çerçeveye (Gösteri stüdyosu) iletiler: {bisco: 'gosteri', durum: 'basladi' | 'bitti' | 'takildi', bolge, sn}
(function () {
  'use strict';
  const A = new URLSearchParams(location.search);
  if (!A.has('gosteri')) return;
  window.BISCO_GOSTERI = true;

  // ---- 1) bellekte kayıt: gerçek ilerleme korunur ----
  const bellek = new Map();
  const sahte = {
    getItem: k => bellek.has(String(k)) ? bellek.get(String(k)) : null,
    setItem: (k, v) => { bellek.set(String(k), String(v)); },
    removeItem: k => { bellek.delete(String(k)); },
    clear: () => bellek.clear(),
    key: i => [...bellek.keys()][i] ?? null,
    get length() { return bellek.size; }
  };
  try { Object.defineProperty(window, 'localStorage', { configurable: true, get: () => sahte }); } catch (e) { }
  const mod = A.get('mod') === 'yazili' ? 'yazili' : 'yazisiz';
  sahte.setItem('bisco-words-ilerleme', JSON.stringify({ mod, anaDil: A.get('dil') || (mod === 'yazili' ? 'en' : 'tr'), rehber: 'kapali', rehberYazi: false, tamSurum: true }));

  const YANLIS = Math.min(.5, Math.max(0, parseFloat(A.get('yanlis') || '0') || 0));
  const HIZ = Math.min(3, Math.max(.3, parseFloat(A.get('hiz') || '1') || 1));   // düşünme ve parmak hızları (sesler değişmez)
  const w = ms => new Promise(r => setTimeout(r, ms / HIZ));
  const duraksa = (a, b) => w(a + Math.random() * (b - a));                      // "düşünme" payı: dokunuşlar makine gibi görünmesin
  const ilet = (durum, ek) => { try { parent.postMessage(Object.assign({ bisco: 'gosteri', durum, bolge: +(A.get('bolge') || 1) }, ek || {}), '*'); } catch (e) { } };

  // ---- 2) parmak: rehberin eldiveni; gider, basar, halka çıkar, sonra öğeye tıklanır ----
  const KOK = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/gosteri\.js.*$/, '');
  const UC = { x: 20, y: 3 };
  let parmak = null, halkaKok = null;
  function parmakKur() {
    if (parmak) return;
    const s = document.createElement('style');
    s.textContent = `#gosteri-parmak{position:fixed;left:0;top:0;width:64px;height:96px;z-index:45000;pointer-events:none;transition:transform .6s cubic-bezier(.4,0,.2,1),opacity .3s;filter:drop-shadow(0 6px 5px rgba(0,0,0,.35));opacity:0}
#gosteri-parmak img{display:block;width:100%;height:100%;transform-origin:20px 3px;transition:transform .14s}
#gosteri-parmak.bas img{transform:scale(.86)}
.gosteri-halka{position:fixed;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:4px solid #FFD23F;z-index:44999;pointer-events:none;animation:gosteriHalka .6s ease-out forwards}
@keyframes gosteriHalka{from{transform:scale(.3);opacity:1}to{transform:scale(1.5);opacity:0}}`;
    document.head.appendChild(s);
    parmak = document.createElement('div'); parmak.id = 'gosteri-parmak';
    parmak.innerHTML = `<img src="${KOK}gorseller/rehber/eldiven.png" alt="" draggable="false">`;
    document.body.appendChild(parmak);
    parmak.style.transition = 'none'; parmak.style.transform = `translate(${innerWidth * .72}px,${innerHeight * .82}px)`; void parmak.offsetWidth; parmak.style.transition = '';
    halkaKok = document.body;
  }
  const gorunur = e => { if (!e || !e.isConnected || e.hidden) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false;
    const c = getComputedStyle(e); return c.visibility !== 'hidden' && c.display !== 'none'; };   // saydamlığa bakılmaz: giriş animasyonu 0'dan başlar
  async function dokun(e, sonra) {
    if (!gorunur(e)) return false;
    parmakKur(); parmak.style.opacity = '.95';
    const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    parmak.style.transform = `translate(${x - UC.x}px,${y - UC.y}px)`;
    await w(620);
    if (!e.isConnected) return false;
    parmak.classList.add('bas');
    const h = document.createElement('div'); h.className = 'gosteri-halka'; h.style.left = x + 'px'; h.style.top = y + 'px'; halkaKok.appendChild(h); setTimeout(() => h.remove(), 700);
    await w(120); e.click(); await w(150); parmak.classList.remove('bas');
    await w(sonra == null ? 300 : sonra);
    return true;
  }
  const $ = s => document.querySelector(s);
  const $$ = (s, k) => [...(k || document).querySelectorAll(s)];
  // sayfanın genel değişkenleri (D, BOLGE_NO, calan …) sayfa betiğinde; çalışma anında okunur
  const kilitli = () => { try { return !!D.kilit; } catch (e) { return false; } };
  const kb = async (ms) => { const t = Date.now(); while (kilitli() && Date.now() - t < (ms || 9000)) await w(40); };
  const sesBitsin = async (ms) => { const t = Date.now(); while (Date.now() - t < (ms || 8000)) { let c = null; try { c = calan; } catch (e) { } if (!c) return; await w(60); } };
  const turBul = () => {
    if ($('.klavye')) return 11;
    if ($('.harf-taslar')) return 10;
    if ($('.eslestir')) { const ses = $('.es.ses'), yazi = $('.es.kelime'); return ses ? (yazi ? 7 : 3) : 8; }
    if ($('.ses-secenekler')) return $('.dy-resim.yakin') ? 6 : 2;
    if ($('.dy.evet')) return 4;
    if ($('.secenekler.yazi')) return 9;
    if ($('.secenekler')) return 1;
    return 0;
  };

  // ---- 3) sürücü ----
  const islenen = new WeakSet(), yanlisDers = new Set();
  let bitti = false;
  async function soruOyna(soruEl, hd) {
    // derste en çok 1 yanlış: video doğal görünür, yıldız ve pul tehlikeye girmez
    let dersAnahtar = ''; try { dersAnahtar = BOLGE_NO + '-' + DERS_NO; } catch (e) { }
    const h = hd.s, tur = turBul(), yanlisYap = Math.random() < YANLIS && !yanlisDers.has(dersAnahtar);
    if (yanlisYap) yanlisDers.add(dersAnahtar);
    await sesBitsin(); await duraksa(500, 1000);
    if (tur === 11) {
      const kelime = hd.en.toLowerCase(), tus = c => $$('.tus', soruEl).find(t => t.textContent === c);
      const dolu = $$('.harf-kutu', soruEl).filter(k => k.classList.contains('dolu')).length;
      for (let i = dolu; i < kelime.length; i++) { const t = tus(kelime[i]); if (!t) break; await dokun(t, 120); }
      return;
    }
    if (tur === 10) {
      const kelime = hd.en.toLowerCase();
      for (let g = 0; g < 20; g++) {
        const kut = $$('.harf-kutu', soruEl); const i = kut.findIndex(k => k.classList.contains('bos') && !k.classList.contains('dolu')); if (i < 0) break;
        const dt = $$('.harf-tas:not(.kullanildi)', soruEl).find(t => t.dataset.h === kelime[i]); if (!dt) break;
        await dokun(dt, 200); await kb();
      }
      return;
    }
    if ([3, 7, 8].includes(tur)) {
      const sol = $$('.sutun:first-child .es', soruEl), sag = $$('.sutun:last-child .es', soruEl);
      for (const r of sol) {
        if (r.classList.contains('tamam') || !soruEl.isConnected) continue;
        await kb(); await dokun(r, 250); await sesBitsin(3000);
        const es = sag.find(x => x.dataset.s === r.dataset.s); if (!es) break;
        await duraksa(200, 500); await dokun(es, 350); await kb(); await sesBitsin(3000);
      }
      return;
    }
    if (tur === 2 || tur === 6) {
      const dug = $$('.ses-secenek', soruEl), onay = soruEl.querySelector('.onay');
      // çocuk gibi: önce bir iki sese dokunup dinler, sonra doğrusunu seçip ✓
      for (const d of dug.filter(x => x.dataset.s !== h).slice(0, 1)) { await dokun(d, 200); await sesBitsin(4000); }
      const dogru = dug.find(x => x.dataset.s === h); await dokun(dogru, 200); await sesBitsin(4000);
      if (yanlisYap) { /* 2 ve 6'da yanlış gösterilmez: akış uzar */ }
      await duraksa(200, 400); if (!soruEl.querySelector('.ses-secenek.dogru')) await dokun(onay, 300);
      await kb(); return;
    }
    if (tur === 4) {
      const ad = (RESIM[h] || '').split('/').pop(); const im = soruEl.querySelector('.dy-resim img');
      const eslesir = im && ad && decodeURI(im.src).endsWith('/' + ad);
      const dogru = soruEl.querySelector(eslesir ? '.dy.evet' : '.dy.hayir'), yanlis = soruEl.querySelector(eslesir ? '.dy.hayir' : '.dy.evet');
      if (yanlisYap) { await dokun(yanlis, 300); await kb(); await sesBitsin(3000); await duraksa(300, 600); }
      await dokun(dogru, 300); await kb(); return;
    }
    const secs = $$('.secenek', soruEl);
    if (yanlisYap) { const yl = secs.find(x => x.dataset.s !== h); if (yl) { await dokun(yl, 300); await kb(); await sesBitsin(3000); await duraksa(400, 800); } }
    const d = secs.find(x => x.dataset.s === h); if (d) await dokun(d, 300);
    await kb();
  }
  async function cumleOyna(s) {
    await sesBitsin(); await duraksa(500, 900);
    const ileri = s.querySelector('.devam');
    if (ileri) { if (!await dokun(ileri, 300)) islenen.delete(s); return; }   // dokunulamadıysa sonraki turda yeniden denenir
    if (s.querySelector('.serit-secenekler')) { await dokun(s.querySelector('[data-dogru]'), 300); await kb(); return; }
    if (s.dataset.dogru) { await dokun(s.querySelector(`.secenek[data-s="${CSS.escape(s.dataset.dogru)}"]`), 300); await kb(); return; }
    if (s.dataset.cumle) for (const k of s.dataset.cumle.replace(/[.,!?]/g, '').split(/\s+/)) {
      const t = $$('.diz-tas:not(.kullanildi)', s).find(x => x.dataset.k === k); if (!t) break; await dokun(t, 150);
    }
    await kb();
  }
  async function sayfaOyna(kok) {
    await w(1200);
    for (let tur = 0; tur < 3; tur++) {
      const kalan = $$('.nokta:not(.dinlendi), .etiket:not(.dinlendi)', kok); if (!kalan.length) break;
      for (const n of kalan) {
        if (!kok.isConnected) return;
        await dokun(n, 150);
        const t = Date.now(); while (n.classList.contains('caliyor') && Date.now() - t < 7000) await w(60);
        await duraksa(250, 500);
      }
    }
    const t = Date.now(); let dv; while (!gorunur(dv = kok.querySelector('.sayfa-devam')) && Date.now() - t < 4000) await w(60);
    await w(900); await dokun(dv, 400);
  }
  async function surucu() {
    const t0 = Date.now(); let sonImza = '', imzaZaman = Date.now(), acilisGoruldu = false;
    ilet('basladi');
    while (!bitti) {
      try { await adim(); } catch (e) { window.__gosteriHata = String(e && e.stack || e); ilet('hata', { mesaj: String(e && e.message || e) }); await w(500); }
    }
    if (parmak) parmak.style.opacity = '0';
    async function adim() {
      await w(120);
      // takılma: ekran 60 sn değişmezse bitir (stüdyo kaydı keser, sıradakine geçer)
      const imza = (() => { try { return BOLGE_NO + '-' + DERS_NO + '-' + D.yapilan + '-' + (D.cumleYapilan || 0) + '-' + ($('#sahne').firstElementChild || {}).className + '-' + !$('#ortu').hidden; } catch (e) { return ''; } })();
      if (imza !== sonImza) { sonImza = imza; imzaZaman = Date.now(); }
      else if (Date.now() - imzaZaman > 60000) { bitti = true; ilet('takildi', { sn: Math.round((Date.now() - t0) / 1000), yer: imza }); return; }
      // ses kilidi düğmesi (tarayıcı sesi engellediyse)
      const kilit = $('.ses-kilit-dugme'); if (gorunur(kilit)) { await dokun(kilit, 200); return; }
      // son: pul defteri açık, ileri düğmesi çıktı → Kid ve Cousin sevinirken birkaç saniye daha, sonra bitti
      const pul = $('.pul-devam'); if (gorunur(pul)) { await w(4500); bitti = true; ilet('bitti', { sn: Math.round((Date.now() - t0) / 1000) }); return; }
      const ortu = $('#ortu');
      if (ortu && !ortu.hidden) { const d = ortu.querySelector('.devam'); if (gorunur(d)) { await sesBitsin(); await duraksa(500, 900); await dokun(d, 300); } return; }
      const acilis = $('.acilis');
      if (acilis) { if (!acilisGoruldu) { acilisGoruldu = true; await w(1600); } const o = acilis.querySelector('.oynat'); if (gorunur(o)) await dokun(o, 500); return; }
      const sayfa = $('.sayfa-ekran'); if (sayfa && sayfa.querySelector('.sayfa') && !islenen.has(sayfa)) { islenen.add(sayfa); await sayfaOyna(sayfa); return; }
      const bitis = $('.bitis');
      if (bitis) {
        if (islenen.has(bitis)) return;
        const dev = bitis.querySelector('.devam'); if (!gorunur(dev)) return;
        islenen.add(bitis); await w(1500); await sesBitsin(); await w(700); if (!await dokun(dev, 400)) islenen.delete(bitis); return;
      }
      let cumle = false; try { cumle = D.cumleBitti; } catch (e) { }
      const s = $('.soru');
      if (cumle && s) {
        await kb(); if (!s.isConnected || islenen.has(s)) return;
        const ileri = s.querySelector('.devam'); if (ileri && ileri.style.visibility === 'hidden') return;
        islenen.add(s); await cumleOyna(s); return;
      }
      if (s && !islenen.has(s)) {
        await kb(); if (!s.isConnected) return;
        let y = null; try { y = D.kuyruk[0]; } catch (e) { }
        if (!y || !y.sabit) return;
        islenen.add(s); await soruOyna(s, y.sabit); return;
      }
    }
  }
  addEventListener('load', () => setTimeout(surucu, 300));
})();
