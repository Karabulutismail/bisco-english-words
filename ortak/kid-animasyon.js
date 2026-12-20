// Bisco English Words · BiscoKid geri bildirim animasyonları (2 Aralık 2026).
// Kullanıcı: "doğru ve yanlış cevapta ya da bir bölüm tamamlandığında ekrana giren ve feedback veren bisco kid animasyonları yapabilir miyiz" → "3d olmaz mı?"
// Kaynak: Flow, Omni 1.2 Flash, 9:16 720p, yeşil zemin (gorseller/kid-animasyon/kid-dogru-asil-2.mp4, kid-yanlis-asil-2.mp4; istem ARŞİVLER\FLOW SAHNELERİ).
// ffmpeg ile zemin silindi ve parçalar kare şeridine (sprite) çevrildi: 15 kare/sn, kare yüksekliği 300, 6 sütun. Animasyonlu resim yerine şerit:
// her seferinde baştan oynar ve iPhone/Android'de aynı çalışır.
// Akışı durdurmaz: ekrana kayarak girer, oynar, çıkar; dokunuşları engellemez (pointer-events: none).
window.BiscoKidAnim = (function () {
  'use strict';
  const TABAN = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/kid-animasyon\.js.*$/, '');
  const W = 236, H = 300, KOL = 6, FPS = 15;
  // 4 Aralık 2026: klipler yenilendi. Kullanıcı: "yıldızlar çıkınca beliren biscokid karakteri orijinaline benzemiyor, kısım denemede bu kim diye sordu".
  // Eski klipte kep öne dönüktü, yüz küçük, gövde inceydi. Yeni klipler asıl BiscoKid resmiyle başlar (Flow Frames → Start: kid-baslangic-kare.png,
  // Omni 1.2 Flash). Eskiler gorseller/kid-animasyon/eski/ içinde. Kesim: gorseller/kid-animasyon/kid-serit.ps1 (kırpma y 250–1000, kare yüksekliği 300).
  // kid-dogru-asil-2.mp4: zipla 1,0–2,6 sn (büyük zıplama, kollar havada), alkis 2,9–4,4 sn, hopla 1,0–2,8 sn (bitiş ekranı: aynı büyük zıplama,
  // gözü açık gülümseyerek biter; klibin sonundaki küçük hop zayıf kaldı). kid-yanlis-asil-2.mp4: dusun 1,0–2,8 sn (çenesine dokunup yukarı bakar),
  // silk 5,0–6,6 sn (avuçlar açık, geniş gülümsemeli omuz silkme). w, h: kare boyu (verilmezse 236×300); kollar açılan parçalarda kare daha geniş.
  const PARCA = { zipla: { n: 24, w: 274 }, alkis: { n: 23 }, hopla: { n: 28, w: 274 }, dusun: { n: 28 }, silk: { n: 24, w: 264 } };
  // 5 Aralık 2026: öteki karakterlerin klipleri. Kullanıcı: "üretmeyi deneyebilirsin hareketleri" → "Hareketli klip, önce deneme": pilot BiscoCousin.
  // Aynı yöntem: asıl resim başlangıç karesi (gorseller/karakter-klip/<k>-baslangic-kare.png), Flow Frames, Omni 1.2 Flash, 9:16 720p, 8 sn;
  // istemler ARŞİVLER\FLOW SAHNELERİ\Karakter geri bildirim klipleri - istemler.md. Kesim kid-serit.ps1 ile: X 0, Gen 720, Y 220, Yuk 740 (kare 292×300).
  // cousin-dogru.mp4: zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; cousin-yanlis.mp4: dusun 1,0–2,8, silk 5,0–6,6. Klibi olmayan karakter poz hareketiyle oynar (karakter-hareket.js).
  const KARAKTER = {
    biscokid: { kok: TABAN + 'gorseller/kid-animasyon/kid-', parca: PARCA, w: W },
    biscocousin: { kok: TABAN + 'gorseller/karakter-klip/biscocousin-', w: 292, olcek: .97, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoMom (5 Aralık 2026, aynı gün 2. karakter): mom-dogru.mp4 zipla 1,0–2,6, alkis 3,1–4,5, hopla 1,0–3,0; mom-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6.
    // Kesim X 110, Gen 540 (ince gövde; kare 219×300). Flow kredisi burada bitti; öteki karakterler 24 Aralık 2026'dan sonra.
    biscomom: { kok: TABAN + 'gorseller/karakter-klip/biscomom-', w: 219, olcek: 1.22, parca: { zipla: { n: 24 }, alkis: { n: 22 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoDad (6 Aralık 2026; kullanıcı: "yettiği kadar üretiriz", 60 kredinin 48'i): dad-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0;
    // dad-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (geniş kollar; kare 292×300). Karede ~%74 dolu → olcek 1.26 (görünen boy Kid'in 1,3 katı).
    biscodad: { kok: TABAN + 'gorseller/karakter-klip/biscodad-', w: 292, olcek: 1.26, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoSister (16 Aralık 2026; kullanıcı: "flow benim günlük limitimi 60 a çıkarıyor her gün, o yüzden karakterlerin hareketlerine devam edebiliriz"; 60 kredinin 48'i):
    // sister-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; sister-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (kare 292×300). Karede ~%78 dolu → olcek 1.21.
    biscosister: { kok: TABAN + 'gorseller/karakter-klip/biscosister-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoBrother (17 Aralık 2026; kullanıcı: "flowdaki karakter animasyonu için gereken kısa videolarımıza devam et kaldığın yerden kredi yettiği kadar"):
    // brother-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; brother-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (kare 292×300). Karede ~%78 dolu → olcek 1.21.
    biscobrother: { kok: TABAN + 'gorseller/karakter-klip/biscobrother-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoUncle (17 Aralık 2026 gece; kullanıcı: "flow video kredilerim azalmamış, karakter animasyonlarında nerede kaldıysan üretmeye devam et"; 60 kredinin 48'i):
    // uncle-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; uncle-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (kare 292×300), -KenarArindir
    // (yeşil bere, gözlük ve ayakkabı griye dönmesin). Karede ~%78 dolu → olcek 1.21. Fırçası elinde; omuz silkerken fırça el değiştiriyor.
    biscouncle: { kok: TABAN + 'gorseller/karakter-klip/biscouncle-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoAunt (18 Aralık 2026; kullanıcı: "flowda 52 kredimiz var. Oyun içi animasyon hareketlerini üretmeye devam edebilirsin kaldığın yerden"; Omni 1.2 Flash, 48 kredi;
    // Veo 3.1 Lite denemesi kullanılmadı): aunt-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; aunt-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6.
    // Kesim X 0, Gen 720 (kare 292×300), -KenarArindir (sarı şapka, gözlük, atkı ve çizme turuncuya dönmesin). Karede ~%77 dolu → olcek 1.21.
    biscoaunt: { kok: TABAN + 'gorseller/karakter-klip/biscoaunt-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } },
    // BiscoGrandma (20 Aralık 2026; kullanıcı: "flowda 52 kredimiz var. Oyun içi animasyon hareketlerini üretmeye devam edebilirsin kaldığın yerden"; Omni 1.2 Flash, 48 kredi):
    // grandma-dogru.mp4 zipla 1,0–2,6, alkis 3,0–4,4, hopla 1,0–3,0; grandma-yanlis.mp4 dusun 1,0–2,8, silk 5,0–6,6. Kesim X 0, Gen 720 (kare 292×300),
    // -KenarArindir -Esik 0.10:0.04 (0.13'te turkuaz hırka ve terlik yarı saydam kalıp soluk mavi-gri görünüyordu). Karede ~%77 dolu → olcek 1.21.
    biscograndma: { kok: TABAN + 'gorseller/karakter-klip/biscograndma-', w: 292, olcek: 1.21, parca: { zipla: { n: 24 }, alkis: { n: 21 }, hopla: { n: 30 }, dusun: { n: 28 }, silk: { n: 24 } } }
  };
  // olcek: karede karakter Kid'den daha dolu (Kid ~%72, Cousin ve Mom ~%77); görünen boy KARAKTER KİTABI oranına göre ayarlanır (en çok Kid'in 1,3 katı, karakter-hareket.js ile aynı)
  const olcekOf = k => kar(k).olcek || 1;
  const kar = k => KARAKTER[k || 'biscokid'];
  const parca = (ad, k) => { const c = kar(k); return c && c.parca[ad]; };
  const var_ = (ad, k) => !!parca(ad, k);
  const boyut = (p, k) => ({ pw: p.w || kar(k).w || W, ph: p.h || H });
  let stil = false, sira = 0;
  function stilKur() {
    if (stil) return; stil = true;
    const s = document.createElement('style');
    s.textContent = `.kid-anim{position:fixed;z-index:60;pointer-events:none;background-repeat:no-repeat;filter:drop-shadow(0 6px 6px rgba(0,0,0,.25));transition:transform .28s cubic-bezier(.3,1.4,.6,1),opacity .2s}
.kid-anim.kose{right:max(6px,env(safe-area-inset-right));bottom:max(6px,env(safe-area-inset-bottom));transform:translateY(120%)}
.kid-anim.orta{left:50%;top:50%;transform:translate(-50%,-50%) scale(.3);opacity:0}
.kid-anim.kose.gir{transform:translateY(0)}
.kid-anim.orta.gir{transform:translate(-50%,-50%) scale(1);opacity:1}
@media (prefers-reduced-motion:reduce){.kid-anim{transition:opacity .2s}}`;
    document.head.appendChild(s);
  }
  // önceden yükle: ilk gösterimde boş kare görünmesin
  const yuklu = {};
  const adres = (ad, k) => kar(k).kok + ad + '.webp';
  function yukle(ad, k) { const u = adres(ad, k); if (!yuklu[u]) { const i = new Image(); i.src = u; yuklu[u] = i.decode ? i.decode().catch(() => {}) : Promise.resolve(); } return yuklu[u]; }
  Object.keys(PARCA).forEach(ad => yukle(ad));
  // onYukle(k): o karakterin bütün kliplerini önceden yükler (eşlikçi seçilince)
  function onYukle(k) { const c = kar(k); if (c) Object.keys(c.parca).forEach(ad => yukle(ad, k)); }
  // oynat(ad, {yer: 'kose' | 'orta', boy: piksel yükseklik, k: karakter anahtarı}) → oynayıp kaybolunca çözülür
  async function oynat(ad, secenek) {
    secenek = secenek || {}; const k = secenek.k, p = parca(ad, k); if (!p) return;
    stilKur(); await yukle(ad, k);
    const no = ++sira; document.querySelectorAll('.kid-anim,.bh-kose').forEach(e => e.remove());   // aynı anda tek eşlikçi
    const { pw, ph } = boyut(p, k), boy = Math.round((secenek.boy || 150) * olcekOf(k)), olcek = boy / ph, sat = Math.ceil(p.n / KOL);
    const e = document.createElement('div'); e.className = 'kid-anim ' + (secenek.yer || 'kose');
    e.style.width = Math.round(pw * olcek) + 'px'; e.style.height = boy + 'px';
    e.style.backgroundImage = `url("${adres(ad, k)}")`; e.style.backgroundSize = `${pw * KOL * olcek}px ${ph * sat * olcek}px`;
    const kare = k => { e.style.backgroundPosition = `${-(k % KOL) * pw * olcek}px ${-Math.floor(k / KOL) * ph * olcek}px`; };
    kare(0); document.body.appendChild(e);
    requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('gir')));
    await new Promise(r => setTimeout(r, 200));
    const t0 = performance.now();
    await new Promise(bitti => {
      const adim = t => { if (no !== sira) return bitti(); const k = Math.min(p.n - 1, Math.floor((t - t0) / 1000 * FPS)); kare(k); if (k < p.n - 1) requestAnimationFrame(adim); else bitti(); };
      requestAnimationFrame(adim);
    });
    if (no !== sira) return;
    await new Promise(r => setTimeout(r, 150));
    e.classList.remove('gir'); await new Promise(r => setTimeout(r, 320)); e.remove();
  }
  // yerinde(ad, kap, boy): verilen kutunun içinde (ör. bitiş ekranı) bir kez oynar ve son karede kalır; öğeyi döndürür
  function yerinde(ad, kap, boy, kk) {
    const p = parca(ad, kk); if (!p || !kap) return null;
    boy = Math.round((boy || 170) * olcekOf(kk)); const { pw, ph } = boyut(p, kk), olcek = boy / ph, sat = Math.ceil(p.n / KOL);
    const e = document.createElement('div'); e.className = 'kid-yerinde';
    e.style.cssText = `width:${Math.round(pw * olcek)}px;height:${boy}px;background-repeat:no-repeat;background-image:url("${adres(ad, kk)}");background-size:${pw * KOL * olcek}px ${ph * sat * olcek}px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.2))`;
    const kare = k => { e.style.backgroundPosition = `${-(k % KOL) * pw * olcek}px ${-Math.floor(k / KOL) * ph * olcek}px`; };
    kare(0); kap.appendChild(e);
    yukle(ad, kk).then(() => { const t0 = performance.now(); const adim = t => { if (!e.isConnected) return; const k = Math.min(p.n - 1, Math.floor((t - t0) / 1000 * FPS)); kare(k); if (k < p.n - 1) requestAnimationFrame(adim); }; requestAnimationFrame(adim); });
    return e;
  }
  return { oynat, yerinde, PARCA, KARAKTER, var: var_, onYukle };
})();
