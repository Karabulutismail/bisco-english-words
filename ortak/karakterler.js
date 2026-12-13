// Bisco English Words · karakter odası ve yıldız kumbarası (4 Aralık 2026).
// Kullanıcı: "Toplam 50 tane karakterimiz olacak, her 20 ya da 25 Yıldız ile bir karakter kilidi açılabilecek. Karakterlere yine haritadaki bir buton ile
// ulaşılabilecek açılmayan karakterler kilitli ve silik görünecek kilidi açılanlar renklenecek. En başta olacak biskokit karakteri ve onda kilit olmayacak.
// Karakterleri açmanın Bir sırası olmayacak yeterli yıldıza sahip olan kullanıcı istediği karakteri açabilecek sahip olduğu yıldızla. Saymayı bilmeyen
// öğrenciler için biriken yıldızlar dikey bir saydam kumbara için de gösterilebilir." Sonra: "20 yıldız".
// - Yıldızlar derslerden gelir (bisco-words-ilerleme → dersler[*].yildiz). Harcanan = 20 × (açılan karakter sayısı − BiscoKid). Elde = kazanılan − harcanan.
// - Kayıt: localStorage 'bisco-words-karakter' = { acik: ['biscokid', …] }. BiscoKid hep açık.
// - Kumbara: haritanın sol altında saydam kavanoz; içinde 20 yıldızlık yer. 20 yıldız dolunca kavanoz parlar (bir karakter açılabilir).
// - Kadro: 10 aile karakteri (BiscoGrandma ve BiscoGrandpa dahil) + 41 bisküvi arkadaş. Arkadaşların adı aynı zamanda öğrettiğimiz kelime (ses: kelime arşivi); resimleri Flow'da
//   üretilir (gorseller/arkadaslar/<anahtar>.webp). Resmi henüz olmayan karakter soru işaretli gölge olarak görünür ve açılamaz.
//   İstemler: ARŞİVLER\KARAKTERLER\Arkadaşlar\Arkadaş karakterler listesi.csv
window.BiscoKarakter = (function () {
  'use strict';
  const BEDEL = 20, KAYIT = 'bisco-words-karakter', DERS_KAYIT = 'bisco-words-ilerleme';
  // [anahtar, görünen ad, kelime (ses)]; aile resimleri eski uygulamanın karakter klasöründe, arkadaşlar gorseller/arkadaslar
  const AILE = [['biscokid', 'BiscoKid', ''], ['biscocousin', 'BiscoCousin', 'cousin'], ['biscomom', 'BiscoMom', 'mom'], ['biscodad', 'BiscoDad', 'dad'],
    ['biscosister', 'BiscoSister', 'sister'], ['biscobrother', 'BiscoBrother', 'brother'], ['biscouncle', 'BiscoUncle', 'uncle'], ['biscoaunt', 'BiscoAunt', 'aunt'],
    // 4 Aralık 2026, kullanıcı: "5 kişilik çekirdek ailemiz var + 3 kişilik yan aile ile 8 oldu + grandpa ve grandma ile 10 oldu. grandpa ve grandma olsun mutlaka"
    ['biscograndma', 'BiscoGrandma', 'grandma'], ['biscograndpa', 'BiscoGrandpa', 'grandpa']];
  // 4 Aralık 2026, kullanıcı: "biscodoctor biscoteacher gibi mesleklerden de üretelim", sonra "biscochef, biscodoctor, biscotroaut gibi isimler bulalım".
  // Görünen ad Bisco ile kurulur (çoğu Bisco + meslek, uyanlarda kaynaştırma: Biscientist; 5 Aralık 2026: Biscotronaut yerine BiscoAstronaut). Söylenen ses kelimenin kendisi (anahtar: doctor).
  // Kullanıcı: "biscoflower çiçek şeklinde bisco karakteri mesela", "böyle beyin fırtınası yap", "biscohero"; sonra "önerdiğin 42 ile devam et".
  // Kadro (ARŞİVLER\KARAKTERLER\Arkadaşlar\Beyin fırtınası - Bisco arkadaş adları.md): 14 meslek, 10 kurabiye kalıbı biçimi, 10 hayvan biçimi,
  // 8 hayal ve macera. Biçim karakterlerinde gövdenin kendisi o biçimde bisküvidir. Üçüncü öğe söylenen kelimedir (yoksa anahtar). 5 Aralık 2026: hero kelimesi 90 Hero Tales'e girdi, BiscoHero artık "hero" der (kullanıcı: "bisco hero karakterine tıklayınca da o hero sesi çalsın"); hero aynı gün 87. temaya taşındı. BiscoChef "chef" der (cook mesleği chef oldu; resim anahtarı cook kaldı).
  const ARKADAS = [['cook', 'BiscoChef', 'chef'], ['astronaut', 'BiscoAstronaut'], ['doctor', 'BiscoDoctor'], ['firefighter', 'BiscoFirefighter'], ['farmer', 'BiscoFarmer'],
    ['pilot', 'BiscoPilot'], ['police-officer', 'BiscoPolice'], ['builder', 'BiscoBuilder'], ['scientist', 'Biscientist'], ['vet', 'BiscoVet'],
    ['teacher', 'BiscoTeacher'], ['painter', 'BiscoPainter'], ['baker', 'BiscoBaker'], ['singer', 'BiscoSinger'],
    ['flower', 'BiscoFlower'], ['star', 'BiscoStar'], ['heart', 'BiscoHeart'], ['sun', 'BiscoSun'], ['moon', 'BiscoMoon'], ['cloud', 'BiscoCloud'],
    ['snowflake', 'BiscoSnowflake'], ['apple', 'BiscoApple'], ['shell', 'BiscoShell'], ['cupcake', 'BiscoCupcake'],
    ['bear', 'BiscoBear'], ['cat', 'BiscoCat'], ['dog', 'BiscoDog'], ['rabbit', 'BiscoRabbit'], ['owl', 'BiscoOwl'], ['turtle', 'BiscoTurtle'],
    ['bee', 'BiscoBee'], ['butterfly', 'BiscoButterfly'], ['penguin', 'BiscoPenguin'], ['octopus', 'Biscopus'],
    ['hero', 'BiscoHero'], ['robot', 'BiscoRobot'], ['dragon', 'BiscoDragon'], ['alien', 'BiscoAlien'], ['snowman', 'BiscoSnowman'],
    ['king', 'BiscoKing'], ['queen', 'BiscoQueen']];
  // 4 Aralık 2026, kullanıcı: "uzay gemisi gibi bir karakter olmaz bence" → BiscoRocket çıktı. Kadro: 10 aile + 41 arkadaş.
  // 12 Aralık 2026: varsayılan aile klasörü bu dosyanın yerinden bulunur (kur() çağrılmadan önce çizilen resimler yayında 404 veriyordu);
  // github-yayini.ps1 yayında bu satırı BURASI + 'app/karakter/' yapar
  const BURASI = ((document.currentScript && document.currentScript.src) || '').replace(/ortak\/karakterler\.js.*$/, '');
  let KAR_KOK = BURASI + 'app/karakter/', ARK_KOK = '../gorseller/arkadaslar/';
  const LISTE = AILE.map(([k, ad, ses]) => ({ k, ad, ses, aile: true })).concat(ARKADAS.map(([k, ad, ses]) => ({ k, ad, ses: ses == null ? k : ses, aile: false })));
  const resim = c => c.aile ? KAR_KOK + c.k + '.png' : ARK_KOK + c.k + '.webp';
  // 13 Aralık 2026: seçilen karakterin özel hareketi (ortak/karakter-ozel.js); sayfalar ayrıca yüklemesin diye buradan eklenir
  if (!window.BiscoOzel && BURASI && !document.querySelector('script[src*="karakter-ozel.js"]')) { const s = document.createElement('script'); s.src = BURASI + 'ortak/karakter-ozel.js'; document.head.appendChild(s); }

  // 9 Aralık 2026: BiscoDancer yerine BiscoBaker geldi (dancer kelimesi baker oldu). Eski kayıttaki açık 'dancer' baker sayılır; harcanan yıldız boşa gitmez.
  const ESKI_ANAHTAR = { dancer: 'baker' };
  function oku() { try { const k = JSON.parse(localStorage.getItem(KAYIT)) || {}; if (!Array.isArray(k.acik)) k.acik = []; k.acik = [...new Set(k.acik.map(a => ESKI_ANAHTAR[a] || a))]; if (ESKI_ANAHTAR[k.secili]) k.secili = ESKI_ANAHTAR[k.secili]; if (!k.acik.includes('biscokid')) k.acik.unshift('biscokid'); return k; } catch (e) { return { acik: ['biscokid'] }; } }
  function yaz(k) { try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} }
  function kazanilan() { let y = 0; try { const d = JSON.parse(localStorage.getItem(DERS_KAYIT)) || {}; Object.values(d.dersler || {}).forEach(v => y += v.yildiz || 0); } catch (e) {} return y; }
  const harcanan = () => BEDEL * oku().acik.filter(k => k !== 'biscokid').length;
  const elde = () => Math.max(0, kazanilan() - harcanan());
  // 4 Aralık 2026, kullanıcı: "şu anda karakterleri kullanıma aç ki ben görebileyim, paketlemeden önce kilitleriz unutma."
  // Geliştirme anahtarı (ortak/gelistirme.js BISCO_KILITSIZ) açıkken bütün karakterler açık görünür; kayıt ve yıldızlar değişmez.
  // !!! PAKETLEMEDEN ÖNCE BISCO_KILITSIZ = false: karakter kilitleri de geri gelir !!!
  // Gösteri modunda (ortak/gosteri.js) anahtara bakılmaz: video, kilitleri 20 yıldızda bir sırayla açar (5 Aralık 2026).
  const acikMi = k => (!!window.BISCO_KILITSIZ && !window.BISCO_GOSTERI) || oku().acik.includes(k);
  // 5 Aralık 2026, kullanıcı: "yıldız ile açılan ve seçilen karakter eşlik edecek harita adımlarında ve oyun içi animasyon feedbacklerde (sesli değil)".
  // Eşlikçi: odada açık bir karaktere dokununca seçilir; yeni açılan karakter kendiliğinden seçilir. Kayıt: secili. Haritada yürür, derste sessiz
  // hareketlerle tepki verir (ortak/karakter-hareket.js → eslikci, esTepki, esYerinde).
  const secili = () => { const s = oku().secili; return s && acikMi(s) ? s : 'biscokid'; };
  function seciliYap(k) {
    const kay = oku(); if (kay.secili === k) return; kay.secili = k; yaz(kay);
    if (typeof window.kidAvatarYenile === 'function') try { window.kidAvatarYenile(); } catch (e) {}   // haritadaki yürüyen karakter hemen değişir
  }

  // ---- çizimler ----
  const YILDIZ_YOL = 'M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z';
  // saydam kavanoz: 20 yıldız yeri (4 sütun × 5 sıra, alttan dolar). n: kavanozdaki yıldız (0–20)
  function kavanoz(n) {
    let y = '';
    for (let i = 0; i < Math.min(n, BEDEL); i++) {
      const sira = Math.floor(i / 4), sut = i % 4, x = 11.5 + sut * 9.6 + (sira % 2 ? 2.4 : 0) - 1.2, yy = 64 - sira * 9.6;
      y += `<path d="${YILDIZ_YOL}" transform="translate(${x.toFixed(1)} ${yy.toFixed(1)}) scale(.44) rotate(${(i * 37) % 30 - 15} 12 12)" fill="#FFD23F" stroke="#B8730C" stroke-width="1.8" stroke-linejoin="round"/>`;
    }
    return `<svg viewBox="0 0 60 82" aria-hidden="true">
      <rect x="7" y="17" width="46" height="61" rx="14" fill="rgba(215,238,255,.38)" stroke="rgba(60,40,20,.55)" stroke-width="4.6"/>
      ${y}
      <rect x="7" y="17" width="46" height="61" rx="14" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="2.6"/>
      <path d="M14 28v36" stroke="rgba(255,255,255,.75)" stroke-width="3.4" stroke-linecap="round"/><path d="M14 69v2" stroke="rgba(255,255,255,.75)" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="15" y="11" width="30" height="8" rx="2" fill="rgba(215,238,255,.5)" stroke="rgba(255,255,255,.95)" stroke-width="2"/>
      <rect x="12" y="2.5" width="36" height="10" rx="4" fill="#F2A41E" stroke="#5B2F1C" stroke-width="2.4"/><path d="M17 7.5h26" stroke="#FFD36A" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }
  const GOLGE = '<svg viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="50" cy="112" rx="26" ry="5" fill="rgba(0,0,0,.12)"/><circle cx="50" cy="52" r="34" fill="#E9D7B5" stroke="#CDB48A" stroke-width="3" stroke-dasharray="7 6"/><path d="M38 108l6-24M62 108l-6-24" stroke="#CDB48A" stroke-width="7" stroke-linecap="round"/><text x="50" y="66" text-anchor="middle" font-size="40" font-weight="900" fill="#BFA377" font-family="Arial Rounded MT Bold,Nunito,sans-serif">?</text></svg>';
  const FIYAT = `<span class="kr-fiyat" aria-hidden="true">${BEDEL}<svg viewBox="0 0 24 24"><path d="${YILDIZ_YOL}" fill="#FFD23F" stroke="#B8730C" stroke-width="1.8"/></svg></span>`;
  const KILIT = '<svg class="kr-kl" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3" fill="#8A6A44" stroke="#fff" stroke-width="1.4"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#8A6A44" stroke-width="2.6" fill="none"/></svg>';
  const EVET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const HAYIR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="#5B2F1C" stroke-width="3" stroke-linecap="round"/></svg>';

  function stil() {
    if (document.getElementById('kr-stil')) return;
    const s = document.createElement('style'); s.id = 'kr-stil';
    s.textContent = `
#kumbaraD{position:fixed;left:max(10px,calc(50vw - 260px + 10px));bottom:max(14px,env(safe-area-inset-bottom));z-index:20000;width:60px;height:82px;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 4px 4px rgba(0,0,0,.3))}
#kumbaraD svg{width:100%;height:100%;display:block}
#kumbaraD .kr-sayi{position:absolute;right:-8px;top:-6px;min-width:26px;height:26px;border-radius:13px;padding:0 6px;background:#5B2F1C;border:2px solid #fff;color:#fff;font:800 14px/22px "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;text-align:center}
#kumbaraD:active{transform:translateY(3px)}
#kumbaraD .kr-pip{position:absolute;left:40px;bottom:2px;height:64px;width:auto;max-width:none;z-index:-1;pointer-events:none;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 5px rgba(255,240,200,.85));transform-origin:30% 100%;animation:krPip 3.2s ease-in-out infinite}
@keyframes krPip{0%,100%{transform:rotate(7deg)}50%{transform:rotate(12deg) translateX(3px)}}
#kumbaraD.dolu .kr-pip{animation:krPipHop 1s ease-in-out infinite}
@keyframes krPipHop{0%,60%,100%{transform:rotate(6deg)}30%{transform:translate(6px,-12px) rotate(0deg)}}
#kumbaraD .kr-pipk{position:absolute;left:78px;bottom:0;width:20px;height:20px}
#kumbaraD.dolu,.kr-kavanoz.dolu{animation:krDolu 1.6s ease-in-out infinite}
@keyframes krDolu{0%,100%{filter:drop-shadow(0 4px 4px rgba(0,0,0,.3)) drop-shadow(0 0 2px rgba(255,210,60,.6))}50%{filter:drop-shadow(0 4px 4px rgba(0,0,0,.3)) drop-shadow(0 0 14px rgba(255,210,60,1))}}
.kr-salla{animation:krSalla .5s ease-in-out}
@keyframes krSalla{0%,100%{transform:none}20%{transform:translateX(-7px) rotate(-4deg)}40%{transform:translateX(7px) rotate(4deg)}60%{transform:translateX(-5px) rotate(-2deg)}80%{transform:translateX(5px) rotate(2deg)}}
.kr-ust{display:flex;align-items:flex-end;gap:12px;padding:2px 2px 10px}
.kr-kavanoz{width:66px;height:90px;flex:none;position:relative}
.kr-kavanoz svg{width:100%;height:100%}
.kr-mini{flex:1;display:flex;flex-wrap:wrap;align-items:flex-end;gap:4px;min-height:40px}
.kr-mini svg{width:26px;height:36px}
.kr-mini b{font:800 20px "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;color:#5B2F1C;align-self:center;margin-left:2px}
.kr-izgara{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:max-content;align-content:start;gap:10px;padding:4px 2px 10px}
.kr-b{position:relative;display:block;width:100%;aspect-ratio:3/4;border:0;border-radius:18px;background:#fff;box-shadow:0 4px 0 #E2CFA8;padding:0;cursor:pointer;overflow:hidden;-webkit-tap-highlight-color:transparent}
.kr-b img,.kr-b>svg{position:absolute;left:6%;top:4%;width:88%;height:79%;object-fit:contain;pointer-events:none;transition:filter .9s,opacity .9s}
.kr-b.kilit img{filter:grayscale(1) brightness(1.05);opacity:.42}
.kr-b.yok{background:#FBF4E6;box-shadow:0 4px 0 #EADBC0;cursor:default}
.kr-b.yok>svg{opacity:.75}
.kr-b .kr-kl{position:absolute;right:5px;bottom:5px;width:24px;height:24px}
.kr-b .kr-fiyat{position:absolute;right:4px;top:4px;display:flex;align-items:center;gap:1px;background:#5B2F1C;color:#fff;border:2px solid #fff;border-radius:12px;padding:0 4px 0 6px;font:800 12px/18px "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;box-shadow:0 2px 3px rgba(0,0,0,.2);pointer-events:none}
.kr-b .kr-fiyat svg{width:14px;height:14px}
.kr-b.secilebilir{box-shadow:0 4px 0 #E2CFA8,0 0 0 3px #FFD23F;animation:krSecilir 1.6s ease-in-out infinite}
@keyframes krSecilir{0%,100%{box-shadow:0 4px 0 #E2CFA8,0 0 0 3px rgba(255,210,63,.5)}50%{box-shadow:0 4px 0 #E2CFA8,0 0 0 5px #FFD23F}}
.kr-b:not(.yok):active{transform:translateY(3px)}
.kr-b.hop img{animation:krHop .55s cubic-bezier(.3,1.5,.5,1)}
.kr-b.secili{box-shadow:0 4px 0 #2A8A1C,0 0 0 4px #3FBF2A}
.kr-b.secili::before{content:'';position:absolute;left:5px;top:5px;width:24px;height:24px;border-radius:50%;z-index:2;border:2px solid #fff;box-shadow:0 2px 3px rgba(0,0,0,.2);background:#3FBF2A url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7' fill='none' stroke='%23fff' stroke-width='3.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/16px no-repeat}
@keyframes krHop{0%,100%{transform:none}45%{transform:translateY(-14%) scale(1.06)}}
.kr-ad{position:absolute;left:0;right:0;bottom:5px;text-align:center;white-space:nowrap;letter-spacing:-.2px;font:700 10.5px/1.1 "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;color:#5B2F1C;opacity:.75;padding:0 3px;pointer-events:none}
.kr-sec{position:fixed;inset:0;z-index:31000;background:rgba(30,40,60,.55);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;animation:boGir .2s ease-out}
.kr-sec .kr-buyuk{position:relative;width:min(62vw,250px);aspect-ratio:3/4;border-radius:28px;background:#FFF8EA;border:5px solid #fff;box-shadow:0 10px 0 #E2B871,0 18px 40px rgba(0,0,0,.35)}
.kr-sec .kr-buyuk img{position:absolute;left:6%;top:5%;width:88%;height:90%;object-fit:contain;filter:grayscale(1);opacity:.45;transition:filter 1s,opacity 1s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.kr-sec .kr-buyuk.renkli img{filter:none;opacity:1;transform:scale(1.08)}
.kr-dugmeler{display:flex;gap:22px;align-items:center}
.kr-evet{width:96px;height:96px;border-radius:50%;border:5px solid #fff;background:#3FBF2A;box-shadow:0 7px 0 #2A8A1C;display:grid;place-items:center;cursor:pointer;position:relative;animation:nabizKr 1.2s ease-in-out infinite}
.kr-evet svg{width:54px;height:54px}
.kr-evet .kr-bedel{position:absolute;left:50%;bottom:-16px;transform:translateX(-50%);display:flex;align-items:center;gap:2px;background:#5B2F1C;color:#fff;border:2px solid #fff;border-radius:14px;padding:1px 8px 1px 4px;font:800 15px/20px "Arial Rounded MT Bold","Nunito",system-ui,sans-serif;white-space:nowrap}
.kr-evet .kr-bedel svg{width:18px;height:18px}
@keyframes nabizKr{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
.kr-hayir{width:62px;height:62px;border-radius:50%;border:4px solid #fff;background:#EFE2C8;box-shadow:0 5px 0 #D9C39A;display:grid;place-items:center;cursor:pointer}
.kr-hayir svg{width:28px;height:28px}
.kr-evet:active,.kr-hayir:active{transform:translateY(4px)}
.kr-ucan{position:fixed;width:26px;height:26px;z-index:32000;pointer-events:none;transition:transform .7s cubic-bezier(.5,0,.6,1),opacity .2s .6s}
.kr-yildiz{position:fixed;width:64px;height:64px;z-index:20500;pointer-events:none;filter:drop-shadow(0 0 6px rgba(255,220,80,.9)) drop-shadow(0 2px 2px rgba(0,0,0,.3))}
.kr-yildiz svg{width:100%;height:100%;display:block}
#kumbaraD.kr-yut{animation:krYut .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes krYut{0%{transform:none}35%{transform:scale(1.18,.86) translateY(4px)}70%{transform:scale(.94,1.08)}100%{transform:none}}
.kr-kv{position:fixed;width:12px;height:12px;border-radius:3px;z-index:32000;pointer-events:none;animation:kivil 1.1s ease-out forwards}
@media (prefers-reduced-motion:reduce){#kumbaraD .kr-pip,#kumbaraD.dolu,.kr-kavanoz.dolu,.kr-b.secilebilir,.kr-evet{animation:none}}`;
    document.head.appendChild(s);
  }

  // ---- harita düğmesi ----
  let dugme = null, sesCal = null, sozCal = null, bekleyen = 0;   // bekleyen: kazanılmış ama kavanoza henüz uçmamış yıldız (kavanoz onları saymaz)
  function guncelle() {
    if (!dugme) return;
    const e = Math.max(0, elde() - bekleyen), n = Math.min(e, BEDEL);
    // 13 Aralık 2026, kullanıcı: "yıldız kavanozunun oraya karakterle ilgili birşey ekleyelim ki anlaşılsın". Kavanozun arkasından sıradaki kilitli
    // karakter bakar (kilitli rozetiyle; kavanoz dolunca zıplar). Hepsi açıksa eşlikçi bakar.
    const pip = LISTE.find(c => !acikMi(c.k)) || LISTE.find(c => c.k === secili()), pipKilit = !acikMi(pip.k);
    dugme.innerHTML = `<img class="kr-pip" alt="" src="${resim(pip)}" onerror="this.remove()">` + kavanoz(n) + `<span class="kr-sayi">${e}</span>` +
      (pipKilit ? KILIT.replace('class="kr-kl"', 'class="kr-kl kr-pipk"') : '');
    dugme.classList.toggle('dolu', e >= BEDEL && LISTE.some(c => !acikMi(c.k)));
    dugme.setAttribute('aria-label', 'Characters: ' + e + ' stars');
    const ys = document.getElementById('yildizN'); if (ys) ys.textContent = e;   // üst çubuktaki sayı da elde kalan yıldız
  }
  // kur({ kok, ses: {tik, bip, parilti, kelime, soz, ton} })
  function kur(ayar) {
    ayar = ayar || {};
    if (ayar.karKok) KAR_KOK = ayar.karKok; if (ayar.arkKok) ARK_KOK = ayar.arkKok;
    sesCal = ayar.ses || window.BiscoSes || null;
    stil();
    dugme = document.createElement('button'); dugme.id = 'kumbaraD'; dugme.type = 'button';
    dugme.addEventListener('click', () => { if (sesCal) sesCal.tik(); oda(); });
    document.body.appendChild(dugme); guncelle();
    return dugme;
  }
  // ---- yıldızlar kavanoza uçar (6 Aralık 2026) ----
  // Kullanıcı: "kazanılan yıldızların kavanoza gittiğini gösteren bir animasyon ekleyelim". Harita, dersten dönünce yeni yıldız sayısını bekletir
  // (kavanoz eski sayıyı gösterir); her yıldız durağın üstünden yay çizerek sol alttaki kavanoza süzülür, kavanoz yutar ve sayı birer artar.
  function bekletYildiz(n) { bekleyen = Math.max(0, n | 0); guncelle(); }
  function yildizUcur(x, y, adet) {
    adet = Math.min(adet | 0, bekleyen || 0);
    if (!dugme || adet <= 0) return Promise.resolve();
    const yol = `<svg viewBox="0 0 24 24"><path d="${YILDIZ_YOL}" fill="#FFD23F" stroke="#B8730C" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    const uc = i => new Promise(res => setTimeout(() => {
      const h = dugme.getBoundingClientRect(), hx = h.left + h.width / 2, hy = h.top + h.height * .55;
      // 6 Aralık 2026, kullanıcı (gösterimden sonra): "Yes, bigger": yıldız 40 → 64 piksel; kavanoza girerken küçülür
      const s = el('div', 'kr-yildiz', yol); s.style.left = (x - 32) + 'px'; s.style.top = (y - 32) + 'px'; document.body.appendChild(s);
      const dx = hx - x, dy = hy - y, yay = Math.min(140, Math.max(70, Math.abs(dy) * .35));
      const an = s.animate([
        { transform: 'translate(0,0) scale(.3) rotate(0deg)', opacity: 0 },
        { transform: 'translate(0,-46px) scale(1.35) rotate(40deg)', opacity: 1, offset: .2 },
        { transform: `translate(${dx * .5}px,${dy * .5 - yay}px) scale(1.05) rotate(200deg)`, opacity: 1, offset: .6 },
        { transform: `translate(${dx}px,${dy}px) scale(.35) rotate(340deg)`, opacity: 1 }
      ], { duration: 1500, easing: 'ease-in-out', fill: 'forwards' });
      if (sesCal && sesCal.ton) sesCal.ton(660 + i * 90, .1, 'triangle', .05);
      an.finished.catch(() => {}).then(() => {
        s.remove(); bekleyen = Math.max(0, bekleyen - 1); guncelle();
        dugme.classList.remove('kr-yut'); void dugme.offsetWidth; dugme.classList.add('kr-yut');
        if (sesCal && sesCal.ton) sesCal.ton(1047 + i * 60, .14, 'sine', .07);
        res();
      });
    }, i * 380));
    return Promise.all(Array.from({ length: adet }, (_, i) => uc(i)));
  }

  // ---- karakter odası ----
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const yazili = () => { try { return (JSON.parse(localStorage.getItem(DERS_KAYIT)) || {}).mod === 'yazili'; } catch (e) { return false; } };
  function oda() {
    window.BiscoRehber && BiscoRehber.iptal && BiscoRehber.iptal();
    const o = el('div', 'bo-ortu'), k = el('div', 'bo-kutu'); o.appendChild(k);
    const ust = el('div', 'kr-ust'), kv = el('div', 'kr-kavanoz'), mini = el('div', 'kr-mini');
    const kapat = el('button', 'bo-kapat', HAYIR); kapat.setAttribute('aria-label', 'Close');
    ust.append(kv, mini, kapat); k.appendChild(ust);
    const iz = el('div', 'kr-izgara'); k.appendChild(iz);
    const kartlar = {};
    const ustBoya = () => {
      const e = elde(), dolu = Math.floor(e / BEDEL);
      kv.innerHTML = kavanoz(Math.min(e, BEDEL)); kv.classList.toggle('dolu', e >= BEDEL);
      // kavanozun yanında: dolu kavanoz başına küçük bir kavanoz (= açılabilecek karakter sayısı); 5'ten fazlası sayıyla
      const m = Math.max(0, dolu - 1);
      mini.innerHTML = m ? Array.from({ length: Math.min(m, 5) }, () => kavanoz(BEDEL)).join('') + (m > 5 ? `<b>+${m - 5}</b>` : '') : '';
      const sk = secili();
      LISTE.forEach(c => { const b = kartlar[c.k]; if (!b) return; const kilit = !acikMi(c.k); b.classList.toggle('kilit', kilit);
        b.classList.toggle('secili', c.k === sk);                                      // eşlikçi: yeşil çerçeve ve onay işareti
        b.classList.toggle('secilebilir', kilit && e >= BEDEL && !b.classList.contains('yok'));
        const kl = b.querySelector('.kr-kl'); if (kilit && !kl && !b.classList.contains('yok')) b.insertAdjacentHTML('beforeend', KILIT); if (!kilit && kl) kl.remove();
        // 4 Aralık 2026, kullanıcı: "kilitli karakterlerin sağ üst köşesinde 20 ve yıldız işareti olsun (fiyatı yani)"
        const fy = b.querySelector('.kr-fiyat'); if (kilit && !fy && !b.classList.contains('yok')) b.insertAdjacentHTML('beforeend', FIYAT); if (!kilit && fy) fy.remove(); });
      guncelle();
    };
    const adGoster = yazili();
    LISTE.forEach(c => {
      const b = el('button', 'kr-b'); b.type = 'button'; b.setAttribute('aria-label', c.ad);
      const img = new Image(); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      img.onerror = () => { b.classList.add('yok'); b.classList.remove('secilebilir', 'kilit'); img.remove(); b.insertAdjacentHTML('afterbegin', GOLGE); b.querySelectorAll('.kr-kl,.kr-fiyat').forEach(x => x.remove()); };
      img.src = resim(c); b.appendChild(img);
      if (adGoster) b.appendChild(el('span', 'kr-ad', c.ad));
      b.addEventListener('click', () => dokun(c, b, img));
      iz.appendChild(b); kartlar[c.k] = b;
    });
    function dokun(c, b, img) {
      if (b.classList.contains('yok')) { if (sesCal) sesCal.tik(); salla(b); return; }
      if (acikMi(c.k)) {
        seciliYap(c.k); ustBoya();                                                     // dokunulan açık karakter eşlikçi olur
        // 13 Aralık 2026, kullanıcı: "bir karakter seçilince animasyonlu bir şekilde ön plana çıksın ve bir hareket yapsın", "her karakterin farklı bir özel
        // animasyonu olursa daha iyi olur". Karakter kartından büyüyerek ortaya gelir, kendi özel hareketini yapar (adını söyler), kartına döner.
        if (window.BiscoOzel && window.BiscoHareket) {
          BiscoOzel.goster(c.k, { kaynak: b, ses: sesCal, kelime: c.ses || null }).then(() => { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); });
          if (sesCal && !c.ses) sesCal.parilti(); return; }
        b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop');
        // 5 Aralık 2026: hoplarken varsa sevinme pozu (ortak/karakter-hareket.js; kartın kendi hoplaması kalır)
        if (window.BiscoHareket && !b.classList.contains('bh')) BiscoHareket.kur(b, c.k, { bekle: false });
        if (window.BiscoHareket) BiscoHareket.oyna(b, 'zipla', { sinif: false }); if (sesCal && c.ses) sesCal.kelime(c.ses); else if (sesCal) sesCal.parilti();
        return; }
      if (elde() < BEDEL) { if (sesCal) { sesCal.bip(); sesCal.soz('daha-yildiz'); } salla(b); salla(kv); return; }
      if (sesCal) sesCal.tik(); sec(c, img.src);
    }
    function sec(c, src) {
      const p = el('div', 'kr-sec'), buyuk = el('div', 'kr-buyuk'), im = new Image(); im.alt = ''; im.src = src; buyuk.appendChild(im);
      const dg = el('div', 'kr-dugmeler'), hayir = el('button', 'kr-hayir', HAYIR), evet = el('button', 'kr-evet', EVET + `<span class="kr-bedel"><svg viewBox="0 0 24 24"><path d="${YILDIZ_YOL}" fill="#FFD23F" stroke="#B8730C" stroke-width="1.6"/></svg>${BEDEL}</span>`);
      hayir.setAttribute('aria-label', 'No'); evet.setAttribute('aria-label', 'Yes'); dg.append(hayir, evet); p.append(buyuk, dg); document.body.appendChild(p);
      hayir.addEventListener('click', () => { if (sesCal) sesCal.tik(); p.remove(); });
      p.addEventListener('click', e => { if (e.target === p) p.remove(); });
      evet.addEventListener('click', async () => {
        if (elde() < BEDEL) { p.remove(); return; }
        evet.disabled = hayir.disabled = true; evet.style.animation = 'none';
        const kay = oku(); if (!kay.acik.includes(c.k)) kay.acik.push(c.k); yaz(kay); seciliYap(c.k);   // yeni açılan karakter eşlikçi olur
        // 20 yıldız kavanozdan karaktere uçar (her biri bir notayla), sonra karakter renklenir
        const a = kv.getBoundingClientRect(), h = buyuk.getBoundingClientRect();
        for (let i = 0; i < BEDEL; i++) {
          const y = el('div', 'kr-ucan', `<svg viewBox="0 0 24 24"><path d="${YILDIZ_YOL}" fill="#FFD23F" stroke="#B8730C" stroke-width="1.6"/></svg>`);
          y.style.left = (a.left + a.width / 2 - 13) + 'px'; y.style.top = (a.top + a.height * .6 - 13) + 'px'; document.body.appendChild(y);
          const dx = h.left + h.width / 2 - (a.left + a.width / 2) + (Math.random() - .5) * h.width * .5, dy = h.top + h.height * .5 - (a.top + a.height * .6) + (Math.random() - .5) * h.height * .4;
          requestAnimationFrame(() => requestAnimationFrame(() => { y.style.transform = `translate(${dx}px,${dy}px) scale(1.3) rotate(200deg)`; y.style.opacity = '0'; }));
          setTimeout(() => y.remove(), 900);
          if (sesCal && sesCal.ton) sesCal.ton(523 + i * 32, .12, 'triangle', .06);
          if (i === 9) ustBoya();
          await new Promise(r => setTimeout(r, 55));
        }
        await new Promise(r => setTimeout(r, 650));
        buyuk.classList.add('renkli'); ustBoya();
        // 5 Aralık 2026: yeni arkadaş renklenince sevinir (iki hop; varsa sevinme pozu)
        if (window.BiscoHareket) { BiscoHareket.kur(buyuk, c.k, { bekle: false }); setTimeout(() => BiscoHareket.oyna(buyuk, 'sevin'), 500); }
        if (sesCal) sesCal.parilti();
        const renk = ['#FFD23F', '#3FBF2A', '#3C8DDE', '#FF8A3D', '#E0392B', '#9C6ADE'];
        for (let i = 0; i < 40; i++) { const q = el('div', 'kr-kv'); q.style.left = (h.left + h.width / 2) + 'px'; q.style.top = (h.top + h.height * .45) + 'px'; q.style.background = renk[i % renk.length];
          const aci = Math.random() * Math.PI * 2, r = 90 + Math.random() * 140; q.style.setProperty('--x', Math.cos(aci) * r + 'px'); q.style.setProperty('--y', Math.sin(aci) * r + 'px'); document.body.appendChild(q); setTimeout(() => q.remove(), 1200); }
        if (sesCal) { await sesCal.soz('yeni-arkadas'); if (c.ses) await sesCal.kelime(c.ses); }
        await new Promise(r => setTimeout(r, 500));
        p.remove();
        const kb = kartlar[c.k]; if (kb) { kb.scrollIntoView({ block: 'nearest' }); kb.classList.remove('hop'); void kb.offsetWidth; kb.classList.add('hop'); }
        // 13 Aralık 2026: yeni arkadaş kartına inmeden önce kendi özel hareketini bir kez gösterir (adı az önce söylendi; gösteri videosunun akışı bozulmasın diye orada yok)
        if (kb && window.BiscoOzel && window.BiscoHareket && !window.BISCO_GOSTERI) BiscoOzel.goster(c.k, { kaynak: kb, ses: sesCal });
      });
    }
    function salla(e) { e.classList.remove('kr-salla'); void e.offsetWidth; e.classList.add('kr-salla'); }
    kapat.addEventListener('click', () => { if (sesCal) sesCal.tik(); o.remove(); });
    o.addEventListener('click', e => { if (e.target === o) o.remove(); });
    document.body.appendChild(o);
    ustBoya();
    if (sesCal && elde() >= BEDEL && LISTE.some(c => !acikMi(c.k))) setTimeout(() => sesCal.soz('kimi-secersin'), 350);
  }
  return { kur, guncelle, oda, elde, kazanilan, resim, secili, bekletYildiz, yildizUcur, LISTE, BEDEL };
})();
