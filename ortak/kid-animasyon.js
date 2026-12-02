// Bisco English Words · BiscoKid geri bildirim animasyonları (2 Aralık 2026).
// Kullanıcı: "doğru ve yanlış cevapta ya da bir bölüm tamamlandığında ekrana giren ve feedback veren bisco kid animasyonları yapabilir miyiz" → "3d olmaz mı?"
// Kaynak: Flow, Omni 1.2 Flash, 9:16 720p, BiscoKid karakteri, yeşil zemin (gorseller/kid-animasyon/kid-dogru-asil.mp4; istem ARŞİVLER\FLOW SAHNELERİ).
// ffmpeg ile zemin silindi ve parçalar kare şeridine (sprite) çevrildi: 15 kare/sn, kare 236×300, 6 sütun. Animasyonlu resim yerine şerit:
// her seferinde baştan oynar ve iPhone/Android'de aynı çalışır.
// Akışı durdurmaz: ekrana kayarak girer, oynar, çıkar; dokunuşları engellemez (pointer-events: none).
window.BiscoKidAnim = (function () {
  'use strict';
  const KOK = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/kid-animasyon\.js.*$/, '') + 'gorseller/kid-animasyon/';
  const W = 236, H = 300, KOL = 6, FPS = 15;
  // dusun: 2. klip ("yanlış cevap", kid-yanlis-asil.mp4) 1,0–2,8 sn, çenesine dokunup düşünür. silk: aynı klip 5,5–7,0 sn, avuçlar açık omuz silkme
  // (kullanıcı: "omuz silkmeyi de kullanabilirsin çeşitlilik olur"; kollar açıldığı için kare daha geniş: 270×300). Klibin 2. hareketi (baş parmak) küçük ve
  // yarı gizli, "OK" işaretine benziyordu: kullanılmadı (2 Aralık 2026). w, h: kare boyu (verilmezse 236×300).
  const PARCA = { zipla: { n: 24 }, alkis: { n: 23 }, hopla: { n: 19 }, dusun: { n: 28 }, silk: { n: 23, w: 270 } };
  const boyut = p => ({ pw: p.w || W, ph: p.h || H });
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
  function yukle(ad) { if (!yuklu[ad]) { const i = new Image(); i.src = KOK + 'kid-' + ad + '.webp'; yuklu[ad] = i.decode ? i.decode().catch(() => {}) : Promise.resolve(); } return yuklu[ad]; }
  Object.keys(PARCA).forEach(yukle);
  // oynat(ad, {yer: 'kose' | 'orta', boy: piksel yükseklik}) → oynayıp kaybolunca çözülür
  async function oynat(ad, secenek) {
    const p = PARCA[ad]; if (!p) return;
    secenek = secenek || {}; stilKur(); await yukle(ad);
    const no = ++sira; document.querySelectorAll('.kid-anim').forEach(e => e.remove());   // aynı anda tek BiscoKid
    const { pw, ph } = boyut(p), boy = secenek.boy || 150, olcek = boy / ph, sat = Math.ceil(p.n / KOL);
    const e = document.createElement('div'); e.className = 'kid-anim ' + (secenek.yer || 'kose');
    e.style.width = Math.round(pw * olcek) + 'px'; e.style.height = boy + 'px';
    e.style.backgroundImage = `url("${KOK}kid-${ad}.webp")`; e.style.backgroundSize = `${pw * KOL * olcek}px ${ph * sat * olcek}px`;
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
  function yerinde(ad, kap, boy) {
    const p = PARCA[ad]; if (!p || !kap) return null;
    boy = boy || 170; const { pw, ph } = boyut(p), olcek = boy / ph, sat = Math.ceil(p.n / KOL);
    const e = document.createElement('div'); e.className = 'kid-yerinde';
    e.style.cssText = `width:${Math.round(pw * olcek)}px;height:${boy}px;background-repeat:no-repeat;background-image:url("${KOK}kid-${ad}.webp");background-size:${pw * KOL * olcek}px ${ph * sat * olcek}px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.2))`;
    const kare = k => { e.style.backgroundPosition = `${-(k % KOL) * pw * olcek}px ${-Math.floor(k / KOL) * ph * olcek}px`; };
    kare(0); kap.appendChild(e);
    yukle(ad).then(() => { const t0 = performance.now(); const adim = t => { if (!e.isConnected) return; const k = Math.min(p.n - 1, Math.floor((t - t0) / 1000 * FPS)); kare(k); if (k < p.n - 1) requestAnimationFrame(adim); }; requestAnimationFrame(adim); });
    return e;
  }
  return { oynat, yerinde, PARCA };
})();
