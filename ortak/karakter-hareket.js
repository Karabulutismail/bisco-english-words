// Bisco English Words · karakter hareketleri (5 Aralık 2026).
// Kullanıcı: "tüm karakterlerimiz için oyun içi hareket animasyonlarımızı tamamlayalım" → seçenek: "Orta seçenek" (ortak hareket seti + aile için Flow pozları).
// Bütün 51 karakter (10 aile + 41 arkadaş) her yerde aynı hareketleri yapar: açılış, harita, ders rehberi, karakter odası.
// Hareketler: bekle (nefes ve hafif salınma, sürekli), yuru (adım sallanması, sürekli), zipla (tek zıplama), sevin (iki hop), dusun (baş eğip sallanma),
// uzgun (omuz düşürme), alkis, hayir (yana kafa sallama). Varsa poz resmi kullanılır (walk, jump, think, sad, clap, no); yoksa duruş resmiyle
// aynı hareket yapılır. Aynalama (sola yürüyüş) --bh-sx değişkeniyle bütün hareketlerle birlikte çalışır.
// Kullanım: kap içinde tek <img> bulunan bir öğe.
//   BiscoHareket.kur(kap, 'biscomom', {bekle: true})   → bekleme hareketi başlar, kap.dataset.bhK = anahtar
//   BiscoHareket.yuru(kap, true|false)                  → yürüme pozu ve adım sallanması
//   BiscoHareket.ayna(kap, true|false)
//   await BiscoHareket.oyna(kap, 'sevin')                → tek seferlik hareket; bitince bekleme ve duruş resmine döner
// Pozlar (Flow, yeşil zemin, BISCOENGLISH APP\gorseller\karakter-kes.ps1 ile kesilir). Yeni poz üretilince POZ tablosuna eklenir.
window.BiscoHareket = (function () {
  'use strict';
  const BURASI = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/karakter-hareket\.js.*$/, '');
  // aile resimlerinin klasörü: sayfa kendi KAR_KOK'unu verir (BiscoHareket.kok(KAR_KOK)); GitHub yayınında sayfadaki yol app/karakter/ olur
  let KAR_KOK = BURASI + 'app/karakter/';
  const OYUN_KOK = BURASI + 'gorseller/karakterler/';
  // anahtar → { poz: [dosya, boy katsayısı] }. Boy katsayısı: kollar havadaysa kesilen resim daha uzundur; gövde aynı boyda kalsın diye resim o kadar uzun çizilir.
  // Dosya adı / ile başlamıyorsa KAR_KOK'tadır; ~ ile başlıyorsa bu oyunun gorseller/karakterler klasöründedir.
  const POZ = {
    biscokid: { walk: ['biscokid-walk.png', 1], jump: ['biscokid-jump.png', 1.15], think: ['biscokid-think.png', 1], sad: ['biscokid-sad.png', 1] },
    // 5 Aralık 2026: Flow ("Nov 19 - 17:28", ajan, Nano Banana 2.1, 17 resim tek istekle): dokuz aile karakterinin yürüme (walk, sağa doğru) ve sevinme (jump) pozları
    biscocousin: { walk: ['biscocousin-walk.png', 1], jump: ['~biscocousin-cheer.png', 1.12], clap: ['~biscocousin-clap.png', 1] },
    biscomom: { walk: ['biscomom-walk.png', 1], jump: ['biscomom-jump.png', 1.12] },
    biscodad: { walk: ['biscodad-walk.png', 1], jump: ['biscodad-jump.png', 1.14] },
    biscosister: { walk: ['biscosister-walk.png', 1], jump: ['biscosister-jump.png', 1.1] },
    biscobrother: { walk: ['biscobrother-walk.png', 1], jump: ['biscobrother-jump.png', 1.14] },
    biscouncle: { walk: ['biscouncle-walk.png', 1], jump: ['biscouncle-jump.png', 1.1] },
    biscoaunt: { walk: ['biscoaunt-walk.png', 1], jump: ['biscoaunt-jump.png', 1.1] },
    biscograndma: { walk: ['biscograndma-walk.png', 1], jump: ['biscograndma-jump.png', 1.1] },
    biscograndpa: { walk: ['biscograndpa-walk.png', 1], jump: ['biscograndpa-jump.png', 1.18] },
    // 12 Aralık 2026, kullanıcı: "yıldızla açılacak olan farklı karakterlerin animasyon hareketleri eksik" → "Poz resmi + kod". 41 arkadaşın yürüme ve sevinme
    // pozları (Flow, Nano Banana 3 düzenleme, saydam zemin, 0 kredi). Aşağıdaki blok gorseller\arkadaslar\poz-hazirla.ps1 tarafından yazılır; elle düzeltilmez.
    // @ARKADAS-POZ-BAS
    'alien': { walk: ['@alien-walk.webp', 1], jump: ['@alien-jump.webp', 1] },
    'cook': { walk: ['@cook-walk.webp', 0.88] },
    'dragon': { walk: ['@dragon-walk.webp', 0.99], jump: ['@dragon-jump.webp', 0.99] },
    'hero': { walk: ['@hero-walk.webp', 0.8], jump: ['@hero-jump.webp', 0.8] },
    'king': { walk: ['@king-walk.webp', 0.99], jump: ['@king-jump.webp', 0.91] },
    'octopus': { walk: ['@octopus-walk.webp', 0.86], jump: ['@octopus-jump.webp', 0.87] },
    'owl': { walk: ['@owl-walk.webp', 0.99] },
    'penguin': { walk: ['@penguin-walk.webp', 0.93], jump: ['@penguin-jump.webp', 0.93] },
    'queen': { walk: ['@queen-walk.webp', 0.99], jump: ['@queen-jump.webp', 0.99] },
    'robot': { walk: ['@robot-walk.webp', 1], jump: ['@robot-jump.webp', 0.95] },
    'snowman': { walk: ['@snowman-walk.webp', 0.99], jump: ['@snowman-jump.webp', 1] },
    // @ARKADAS-POZ-SON
  };
  // 13 Aralık 2026, kullanıcı: "yanlış yapınca üzülme ve çeşitli pozlar yok mu" → aile karakterlerine düşünme (think), üzülme (sad) ve alkış (clap) pozları.
  // Aşağıdaki blok da poz-hazirla.ps1 tarafından yazılır (resimler KAR_KOK'ta, <anahtar>-<poz>.png).
  // @AILE-POZ-BAS
  // @AILE-POZ-SON
  // dosya öneki: ~ bu oyunun gorseller/karakterler klasörü, @ arkadaşların klasörü (gorseller/arkadaslar), / ya da adres olduğu gibi, yoksa KAR_KOK
  const yol = f => f[0] === '~' ? OYUN_KOK + f.slice(1) : f[0] === '@' ? BURASI + 'gorseller/arkadaslar/' + f.slice(1) : f[0] === '/' || /^\w+:/.test(f) ? f : KAR_KOK + f;
  const pozVar = (k, p) => !!(POZ[k] && POZ[k][p]);
  // duruş resmi: aile KAR_KOK'ta, arkadaşlar karakter odasının klasöründe (BiscoKarakter.resim; o dosyanın yüklenmediği ders sayfasında gorseller/arkadaslar)
  function taban(k) {
    const c = window.BiscoKarakter && BiscoKarakter.LISTE.find(x => x.k === k);
    return c ? BiscoKarakter.resim(c) : /^bisco/.test(k) ? KAR_KOK + k + '.png' : BURASI + 'gorseller/arkadaslar/' + k + '.webp';
  }
  const resim = (k, p) => p && pozVar(k, p) ? yol(POZ[k][p][0]) : taban(k);
  const katsayi = (k, p) => p && pozVar(k, p) ? POZ[k][p][1] || 1 : 1;
  // hareket → [poz, süre ms]
  const HAREKET = { zipla: ['jump', 650], sevin: ['jump', 1200], dusun: ['think', 1300], uzgun: ['sad', 1600], alkis: ['clap', 1600], hayir: ['no', 1400] };   // hayir: 13 Aralık 2026, kullanıcı: "hayır anlamında yana kafa sallayan hareket de üret bazen onu yapar"

  let stilKuruldu = false;
  function stil() {
    if (stilKuruldu) return; stilKuruldu = true;
    const s = document.createElement('style'); s.id = 'bh-stil';
    // img alttan büyür (transform-origin alt orta); bütün dönüşümler scaleX(var(--bh-sx)) içerir ki aynalı karakter de aynı hareketi yapsın
    s.textContent = `
.bh{--bh-sx:1}
.bh.bh-ayna{--bh-sx:-1}
.bh>img{transform-origin:50% 100%;transform:scaleX(var(--bh-sx))}
.bh.bh-bekle>img{animation:bhBekle 3s ease-in-out infinite;animation-delay:var(--bh-gecikme,0s)}
.bh.bh-yuru>img{animation:bhYuru .32s ease-in-out infinite}
.bh.bh-zipla>img{animation:bhZipla .65s cubic-bezier(.3,1.3,.6,1)}
.bh.bh-sevin>img{animation:bhZipla .6s cubic-bezier(.3,1.3,.6,1) 2}
.bh.bh-dusun>img{animation:bhDusun 1.3s ease-in-out}
.bh.bh-uzgun>img{animation:bhUzgun 1.6s ease-in-out}
.bh.bh-alkis>img{animation:bhAlkis .32s ease-in-out 5}
.bh.bh-hayir>img{transform-origin:50% 75%;animation:bhHayir 1.4s ease-in-out}
@keyframes bhBekle{0%,100%{transform:scaleX(var(--bh-sx)) scale(1,1) rotate(0)}25%{transform:scaleX(var(--bh-sx)) scale(1.015,.985) rotate(-1.5deg)}50%{transform:scaleX(var(--bh-sx)) scale(.99,1.02) rotate(0)}75%{transform:scaleX(var(--bh-sx)) scale(1.015,.985) rotate(1.5deg)}}
@keyframes bhYuru{0%,100%{transform:scaleX(var(--bh-sx)) translateY(0) rotate(-3deg)}50%{transform:scaleX(var(--bh-sx)) translateY(-8%) rotate(3deg)}}
@keyframes bhZipla{0%,100%{transform:scaleX(var(--bh-sx)) translateY(0) scale(1,1)}15%{transform:scaleX(var(--bh-sx)) translateY(0) scale(1.08,.9)}45%{transform:scaleX(var(--bh-sx)) translateY(-26%) scale(.96,1.05)}80%{transform:scaleX(var(--bh-sx)) translateY(0) scale(1.06,.92)}}
@keyframes bhDusun{0%,100%{transform:scaleX(var(--bh-sx)) rotate(0)}25%{transform:scaleX(var(--bh-sx)) rotate(-6deg)}55%{transform:scaleX(var(--bh-sx)) rotate(4deg)}80%{transform:scaleX(var(--bh-sx)) rotate(-3deg)}}
@keyframes bhUzgun{0%,100%{transform:scaleX(var(--bh-sx)) scale(1,1)}30%,70%{transform:scaleX(var(--bh-sx)) scale(1.04,.93) rotate(-2deg)}}
@keyframes bhAlkis{0%,100%{transform:scaleX(var(--bh-sx)) translateY(0) rotate(0)}50%{transform:scaleX(var(--bh-sx)) translateY(-5%) rotate(-2deg)}}
@keyframes bhHayir{0%,100%{transform:scaleX(var(--bh-sx)) translateX(0) rotate(0)}12%,44%,76%{transform:scaleX(var(--bh-sx)) translateX(-3%) rotate(-5deg)}28%,60%{transform:scaleX(var(--bh-sx)) translateX(3%) rotate(5deg)}90%{transform:scaleX(var(--bh-sx)) translateX(0) rotate(0)}}
@media (prefers-reduced-motion:reduce){.bh>img{animation:none!important}}`;
    document.head.appendChild(s);
  }
  const img = kap => kap && kap.querySelector('img');
  // poz resmini koyar; boy katsayısı img'nin yüksekliğine yansır (kap yüksekliğe göre boylanıyorsa). Resim yüklenmezse duruş resmine döner.
  function pozKoy(kap, p) {
    const i = img(kap), k = kap.dataset.bhK; if (!i || !k) return;
    const src = resim(k, p);
    if (i.getAttribute('src') !== src) {
      i.onerror = () => { i.onerror = null; if (p) { i.src = taban(k); i.style.height = ''; } };
      i.src = src;
    }
    const c = katsayi(k, p); i.style.height = kap.classList.contains('bh-boy') ? (c * 100).toFixed(1) + '%' : '';
  }
  // önceden yükle: ilk harekette boş kare görünmesin
  const yuklu = new Set();
  function onYukle(k) { if (!POZ[k] || yuklu.has(k)) return; yuklu.add(k); Object.keys(POZ[k]).forEach(p => { const i = new Image(); i.src = resim(k, p); }); }

  // secenek: { bekle: true, boy: true (kap yüksekliğe göre boylanır; img height:100%, poz katsayısı uygulanır) }
  function kur(kap, k, secenek) {
    if (!kap) return kap; secenek = secenek || {}; stil();
    kap.classList.add('bh'); kap.dataset.bhK = k;
    if (secenek.boy) kap.classList.add('bh-boy');
    kap.classList.toggle('bh-bekle', secenek.bekle !== false);   // bekle: false → yalnızca dokununca ya da çağrılınca hareket eder
    kap.style.setProperty('--bh-gecikme', (-Math.random() * 3).toFixed(2) + 's');   // yan yana duranlar aynı anda nefes almasın
    onYukle(k);
    return kap;
  }
  // anahtarı değiştirir (ör. haritada yürüyen karakter değişince); duruş resmi konur
  function degistir(kap, k) { if (!kap) return; kap.dataset.bhK = k; onYukle(k); pozKoy(kap, null); }
  function ayna(kap, acik) { if (kap) kap.classList.toggle('bh-ayna', !!acik); }
  function temizle(kap) { ['bh-yuru', 'bh-zipla', 'bh-sevin', 'bh-dusun', 'bh-uzgun', 'bh-alkis', 'bh-hayir'].forEach(c => kap.classList.remove(c)); }
  function yuru(kap, acik) {
    if (!kap) return; kap._bhNo = (kap._bhNo || 0) + 1; temizle(kap);
    kap.classList.toggle('bh-yuru', !!acik); pozKoy(kap, acik ? 'walk' : null);
  }
  // tek seferlik hareket; aynı kaptaki yeni hareket eskisini keser. Bitince duruş resmi geri gelir.
  // bh-bekle sınıfı hiç kaldırılmaz: stil sırasında sonra gelen hareket sınıfı onu bastırır, hareket bitince bekleme kendiliğinden sürer.
  function oyna(kap, ad, secenek) {
    const h = HAREKET[ad]; if (!kap || !h) return Promise.resolve();
    secenek = secenek || {};
    const no = kap._bhNo = (kap._bhNo || 0) + 1;
    temizle(kap); void kap.offsetWidth;
    pozKoy(kap, secenek.poz === false ? null : (secenek.poz || h[0]));
    if (secenek.sinif !== false) kap.classList.add('bh-' + ad);   // sinif: false → yalnızca poz değişir (kendi hareketi olan yerler: karakter odası kartı)
    return new Promise(bitti => setTimeout(() => {
      if (kap._bhNo === no) { kap.classList.remove('bh-' + ad); pozKoy(kap, null); }
      bitti();
    }, secenek.sure || h[1]));
  }
  const kok = y => { if (y) KAR_KOK = y; return KAR_KOK; };

  // ---- eşlikçi (5 Aralık 2026) ----
  // Kullanıcı: "yıldız ile açılan ve seçilen karakter eşlik edecek harita adımlarında ve oyun içi animasyon feedbacklerde (sesli değil)".
  // Karakter odasında açık bir karaktere dokununca o seçilir (kayıt: bisco-words-karakter → secili). Haritada o yürür; derste doğru ve yanlış cevapta,
  // ders bitişinde ve pul sevincinde o hareket eder. Ses yok. BiscoKid seçiliyse Kid'in Flow klipleri (ortak/kid-animasyon.js) oynar.
  // Gösteri modu window.BISCO_AVATAR ile kendi karakterini verir (son açılan).
  const KAR_KAYIT = 'bisco-words-karakter';
  function eslikci() {
    if (window.BISCO_AVATAR) { try { const k = window.BISCO_AVATAR(); if (k) return k; } catch (e) {} }
    try {
      const v = JSON.parse(localStorage.getItem(KAR_KAYIT)) || {}, s = v.secili;
      if (s && (s === 'biscokid' || (v.acik || []).includes(s) || (window.BISCO_KILITSIZ && !window.BISCO_GOSTERI))) return s;
    } catch (e) {}
    return 'biscokid';
  }
  // görünen boy (KARAKTER KİTABI oranları; Kid 58). Arkadaşlar 70 sayılır. Köşede ve bitişte en çok Kid'in 1,3 katı.
  const BOY = { biscokid: 58, biscocousin: 60, biscobrother: 76, biscosister: 88, biscouncle: 90, biscograndma: 90, biscoaunt: 92, biscograndpa: 92, biscomom: 94, biscodad: 100 };
  const oran = k => Math.min(1.3, (BOY[k] || 70) / 58);
  // Kid klip adı → ortak hareket (öteki karakterler için)
  const KLIP_HAREKET = { zipla: 'zipla', alkis: 'sevin', hopla: 'sevin', dusun: 'dusun', silk: 'dusun' };
  // Kid klibinin karesinde boşluk payı var (kare 300, Kid yaklaşık 215); öteki karakterler görünen boyu tutsun diye bu oranla küçülür
  const KLIP_DOLU = .72;
  // Flow klibi olan karakter (BiscoKid, BiscoCousin; kid-animasyon.js KARAKTER) klibiyle oynar; eski oynatıcıda yalnız Kid vardır
  const klipVar = (klip, k) => !!(window.BiscoKidAnim && (BiscoKidAnim.var ? BiscoKidAnim.var(klip, k) : (k === 'biscokid' && BiscoKidAnim.PARCA[klip])));
  setTimeout(() => { if (window.BiscoKidAnim && BiscoKidAnim.onYukle) BiscoKidAnim.onYukle(eslikci()); }, 0);
  let koseStil = false;
  function koseStilKur() {
    if (koseStil) return; koseStil = true; stil();
    const s = document.createElement('style');
    s.textContent = `.bh-kose{position:fixed;z-index:60;pointer-events:none;width:0;display:flex;justify-content:center;align-items:flex-end;right:max(88px,calc(env(safe-area-inset-right) + 88px));bottom:max(10px,env(safe-area-inset-bottom));transform:translateY(130%);transition:transform .28s cubic-bezier(.3,1.4,.6,1)}
.bh-kose.gir{transform:translateY(0)}
.bh-kose>img,.bh-yer>img{display:block;flex:none;height:100%;width:auto;max-width:none;filter:drop-shadow(0 6px 6px rgba(0,0,0,.25))}
.bh-yer{display:flex;justify-content:center;align-items:flex-end;margin:0 auto}
@media (prefers-reduced-motion:reduce){.bh-kose{transition:none}}`;
    document.head.appendChild(s);
  }
  // esTepki(klip, {boy}): derste köşeye kayarak girer, hareket eder, çıkar. klip: Kid klip adı (zipla, alkis, dusun …). Akışı ve dokunuşu engellemez.
  let koseNo = 0;
  async function esTepki(klip, secenek) {
    secenek = secenek || {}; const k = eslikci(), boy = secenek.boy || 130;
    if (klipVar(klip, k)) return BiscoKidAnim.oynat(klip, { boy, k });
    let ad = KLIP_HAREKET[klip] || klip;
    if (klip === 'alkis' && pozVar(k, 'clap')) ad = 'alkis';   // alkış pozu olan karakter alkışlar, olmayan sevinir (13 Aralık 2026)
    if (!HAREKET[ad]) return;
    koseStilKur(); const no = ++koseNo;
    document.querySelectorAll('.bh-kose,.kid-anim').forEach(e => e.remove());                // aynı anda tek eşlikçi
    const e = document.createElement('div'); e.className = 'bh-kose';
    e.style.height = Math.round(boy * KLIP_DOLU * oran(k)) + 'px';
    const i = new Image(); i.alt = ''; i.src = taban(k); e.appendChild(i); document.body.appendChild(e);
    kur(e, k, { boy: true, bekle: false });
    requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('gir')));
    await new Promise(r => setTimeout(r, 260));
    if (no !== koseNo) return e.remove();
    await oyna(e, ad);
    if (no !== koseNo) return e.remove();
    e.classList.remove('gir'); await new Promise(r => setTimeout(r, 320)); e.remove();
  }
  // esYerinde(klip, kap, boy): kutunun içinde (bitiş ekranı, pul sevinci) bir kez hareket eder ve duruş resminde kalır. Aynı kapta yeniden çağrılınca aynı öğe yeniden oynar.
  function esYerinde(klip, kap, boy) {
    if (!kap) return null; const k = eslikci(); boy = boy || 170;
    if (klipVar(klip, k)) { kap.querySelectorAll(':scope > .bh-yer, :scope > .kid-yerinde').forEach(e => e.remove()); return BiscoKidAnim.yerinde(klip, kap, boy, k); }   // klip her seferinde yeniden kurulur
    koseStilKur();
    let e = kap.querySelector(':scope > .bh-yer');
    if (!e || e.dataset.bhK !== k) {
      if (e) e.remove();
      e = document.createElement('div'); e.className = 'bh-yer';
      e.style.height = Math.round(boy * KLIP_DOLU * oran(k)) + 'px';
      const i = new Image(); i.alt = ''; i.draggable = false; i.src = taban(k); e.appendChild(i); kap.appendChild(e);
      kur(e, k, { boy: true, bekle: true });
    }
    oyna(e, KLIP_HAREKET[klip] || klip);
    return e;
  }
  return { kok, kur, degistir, ayna, yuru, oyna, resim, pozVar, POZ, stil, eslikci, esTepki, esYerinde };
})();
