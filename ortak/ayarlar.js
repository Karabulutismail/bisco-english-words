// Bisco English Words · Ayarlar penceresi (2 Aralık 2026).
// Kullanıcı: "anadili başta yanlış seçenler için haritada düzeltme olması gerek, çok ayarımız oldu, onları ayarlar butonu koyup içinde toplayalım,
// veli işlemine gerek yok ayarları açarken."
// Tek pencerede: yazılış (yazisiz / yazili), ana dil, ses, rehber eli (Otomatik / Hep açık / Kapalı), veli yazıları ve Baştan başla.
// Pencereyi açmak için veli kapısı yok; yalnızca "Baştan başla" veliye açıklama ve çarpma sorusu ister.
// Kayıtlar eskisi gibi: bisco-words-ilerleme (mod, anaDil, rehber, rehberYazi), bisco-ses (BiscoSes.sesAc). Yazılar veli içindir: küçük Türkçe + İngilizce.
// Kullanılan modüller (varsa): BiscoDil (dil.js), BiscoSes (muzik.js), BiscoRehber (rehber.js). Olmayan satır gösterilmez.
window.BiscoAyarlar = (function () {
  'use strict';
  const KAYIT = 'bisco-words-ilerleme';
  const oku = () => { try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch (e) { return {}; } };
  const yaz = k => { try { localStorage.setItem(KAYIT, JSON.stringify(k)); } catch (e) {} };
  // dişli simgesi (üst sıradaki düğme ve pencere başlığı)
  const DISLI = '<svg viewBox="0 0 32 32"><path d="M13.6 3h4.8l.8 3.6 2.4 1 3.1-2 3.4 3.4-2 3.1 1 2.4 3.6.8v4.8l-3.6.8-1 2.4 2 3.1-3.4 3.4-3.1-2-2.4 1-.8 3.6h-4.8l-.8-3.6-2.4-1-3.1 2-3.4-3.4 2-3.1-1-2.4L2.2 18.4v-4.8l3.6-.8 1-2.4-2-3.1 3.4-3.4 3.1 2 2.4-1z" fill="#9FB4C8" stroke="#5B2F1C" stroke-width="2" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.6" fill="#FFF3D6" stroke="#5B2F1C" stroke-width="2"/></svg>';
  function stil() {
    if (document.getElementById('bisco-ayar-stil')) return;
    const s = document.createElement('style'); s.id = 'bisco-ayar-stil';
    s.textContent = `
.ay-ortu{position:fixed;inset:0;z-index:39000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,40,70,.55);animation:ayGir .2s ease-out}
@keyframes ayGir{from{opacity:0}to{opacity:1}}
.ay-kutu{width:min(100%,420px);max-height:calc(100% - 16px);overflow-y:auto;background:#FFF8EA;border:4px solid #fff;border-radius:26px;box-shadow:0 10px 0 #E2B871,0 18px 40px rgba(0,0,0,.35);padding:14px 14px 10px;color:#5B2F1C;font:15px/1.35 "Arial Rounded MT Bold","Nunito","Segoe UI",system-ui,sans-serif;display:flex;flex-direction:column;gap:12px}
.ay-ust{display:flex;align-items:center;gap:10px}
.ay-ust svg{width:36px;height:36px;flex:none}
.ay-ust b{font-size:20px;flex:1}
.ay-x{width:42px;height:42px;border-radius:50%;border:0;background:#EFE2C8;box-shadow:0 3px 0 #D9C39A;display:grid;place-items:center;cursor:pointer;padding:0}
.ay-x svg{width:20px;height:20px}
.ay-satir{background:#fff;border-radius:18px;box-shadow:0 4px 0 #EAD7B0;padding:10px 10px 12px;display:flex;flex-direction:column;gap:8px}
.ay-ad{font-weight:800;font-size:15px}
.ay-ad small{font-weight:600;opacity:.6;margin-left:6px;font-size:12px}
.ay-sec{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}
.ay-sec button,.ay-dil{min-height:44px;border:0;border-radius:14px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;background:#EFE2C8;color:#8A6A44;box-shadow:0 3px 0 #D9C39A;padding:6px 8px;-webkit-tap-highlight-color:transparent}
.ay-sec button.secili{background:#3DB46D;color:#fff;box-shadow:0 4px 0 #2A8A50}
.ay-sec button:active,.ay-dil:active{transform:translateY(2px)}
.ay-dil{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#F4FAFF;color:#2F5F8A;box-shadow:0 3px 0 #BFD9EE;text-align:left}
.ay-dil span{opacity:.7;font-size:12px;font-weight:600}
.ay-not{font-size:12px;opacity:.65;margin:0}
.ay-sec button.ay-sil1{background:#FFF0EC;color:#B5462F;box-shadow:0 3px 0 #EBC3B8}
.ay-veli{margin:0;font-size:13px;line-height:1.4}
.ay-veli b{color:#B5462F}
.ay-carp{text-align:center;font-size:28px;font-weight:900;letter-spacing:1px;color:#2F5F8A}
.ay-cevap button{font-size:18px}
.ay-yanlis{color:#B5462F;opacity:1}`;
    document.head.appendChild(s);
  }
  // bu uygulamanın bütün kayıtları (ortak/yeni-baslangic.js'teki listeyle aynı tutulur; başka projelerin kayıtlarına dokunulmaz)
  const ANAHTARLAR = ['bisco-words-ilerleme', 'bisco-words-dunya', 'bisco-words-hikaye', 'bisco-words-harita', 'bisco-muzik', 'bisco-ses', 'bisco-ezgi'];
  function bastanBasla() {
    try { ANAHTARLAR.forEach(a => localStorage.removeItem(a)); } catch (e) {}
    const altSayfa = /\/(dunya|ders|harita)\/[^\/]*$/.test(location.pathname);
    location.href = altSayfa ? '../' : './';
  }
  const X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="#5B2F1C" stroke-width="3" stroke-linecap="round"/></svg>';
  // ac({kapaninca}) → pencereyi açar; kapanınca kapaninca() çağrılır (sayfa ses simgesini vb. yeniler)
  function ac(secenek) {
    secenek = secenek || {}; stil();
    if (document.querySelector('.ay-ortu')) return;
    const tik = () => { try { window.BiscoSes && BiscoSes.tik(); } catch (e) {} };
    const o = document.createElement('div'); o.className = 'ay-ortu';
    const k = document.createElement('div'); k.className = 'ay-kutu'; o.appendChild(k);
    const kapat = () => { o.remove(); secenek.kapaninca && secenek.kapaninca(); };
    function secim(ad, alt, secenekler, simdiki, fn) {
      const s = document.createElement('div'); s.className = 'ay-satir';
      s.innerHTML = `<div class="ay-ad">${ad}<small>${alt}</small></div><div class="ay-sec"></div>`;
      const sec = s.querySelector('.ay-sec');
      for (const [deger, yazi] of secenekler) {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = yazi; if (deger === simdiki) b.className = 'secili';
        b.addEventListener('click', () => { tik(); fn(deger); ciz(); }); sec.appendChild(b);
      }
      return s;
    }
    function ciz() {
      const kay = oku();
      k.innerHTML = `<div class="ay-ust">${DISLI}<b>Settings <small style="font-size:13px;opacity:.6">· Ayarlar</small></b><button class="ay-x" type="button" aria-label="Close">${X}</button></div>`;
      k.querySelector('.ay-x').addEventListener('click', () => { tik(); kapat(); });
      // 1. yazılış (okuma sorusuyla aynı kayıt). Yazılışıyla seçilip ana dil yoksa ana dil hemen sorulur.
      if (window.BiscoDil) {
        k.appendChild(secim('Spelling', 'Yazılışını da öğrensin mi?', [['yazisiz', 'Resim ve ses'], ['yazili', 'Yazılışıyla']], kay.mod, m => {
          const y = oku(); y.mod = m; yaz(y);
          if (m === 'yazili' && !y.anaDil) BiscoDil.dilSec(() => { ciz(); try { BiscoDil.ceviriYukle(); } catch (e) {} }, true);
        }));
        // 2. ana dil: yanlış seçen buradan düzeltir (kullanıcı, 2 Aralık 2026)
        const s = document.createElement('div'); s.className = 'ay-satir';
        s.innerHTML = `<div class="ay-ad">Your language<small>Ana dil</small></div>`;
        const d = document.createElement('button'); d.type = 'button'; d.className = 'ay-dil';
        d.innerHTML = `<b></b><span>Değiştir / Change ›</span>`; d.querySelector('b').textContent = kay.anaDil ? BiscoDil.ad(kay.anaDil) : '—';
        d.addEventListener('click', () => { tik(); BiscoDil.dilSec(() => { ciz(); try { BiscoDil.ceviriYukle(); } catch (e) {} }, true); });
        s.appendChild(d);
        const n = document.createElement('p'); n.className = 'ay-not'; n.textContent = 'Yazılışıyla modunda kelime kartındaki çeviri ve veli yazıları bu dile göre.'; s.appendChild(n);
        k.appendChild(s);
      }
      // 3. ses (müzik, kelime ve sözlerin hepsi)
      if (window.BiscoSes && BiscoSes.sesAc) k.appendChild(secim('Sound', 'Ses', [[true, 'Açık / On'], [false, 'Kapalı / Off']], !!BiscoSes.ses, v => BiscoSes.sesAc(v)));
      // 4. rehber eli ve veli yazıları (eskiden Veli düğmesi + veli kapısı arkasındaydı)
      if (window.BiscoRehber && BiscoRehber.ayar) {
        const a = BiscoRehber.ayar();
        const r = secim('Helping hand', 'Rehber eli', [['oto', 'Otomatik'], ['acik', 'Hep açık'], ['kapali', 'Kapalı']], a.mod, m => { const y = oku(); y.rehber = m; yaz(y); });
        const n = document.createElement('p'); n.className = 'ay-not'; n.textContent = 'Otomatik: ilk temalarda ve yeni etkinliklerde gösterir. Kapalı: yalnızca el düğmesine basınca.'; r.appendChild(n);
        k.appendChild(r);
        k.appendChild(secim('Parent notes', 'Veli yazıları', [[true, 'Açık'], [false, 'Kapalı']], a.yazi, v => { const y = oku(); y.rehberYazi = v; yaz(y); }));
      }
      // 5. baştan başla (2 Aralık 2026, kullanıcı: "harita ve ders arasında geçişte, resetle ve başa dön de koyabiliriz ayarlara").
      // Çocuk yanlışlıkla silmesin diye (kullanıcı: "ikinci bir onay dokunuşunda açıklama yapalım veli için, bir de çarpma işlemi koyalım"):
      // 1) düğme → 2) veliye açıklama + çarpma sorusu (3–9 × 3–9, dört seçenek). Doğru cevap silip açılış sayfasına ilk kullanıcı gibi döner;
      // yanlış cevapta yeni soru gelir. Vazgeç pencereyi eski hâline getirir.
      const bs = document.createElement('div'); bs.className = 'ay-satir';
      bs.innerHTML = `<div class="ay-ad">Start over<small>Baştan başla</small></div><div class="ay-sec"><button type="button" class="ay-sil1">Baştan başla / Start over</button></div>`;
      bs.querySelector('.ay-sil1').addEventListener('click', () => { tik(); veliSorusu(); });
      function veliSorusu(yanlis) {
        const a = 3 + Math.floor(Math.random() * 7), b = 3 + Math.floor(Math.random() * 7), dogru = a * b;
        const secenek = new Set([dogru]);
        for (const f of [a, b, -a, -b, 1, -1, 10, -10]) { if (secenek.size >= 4) break; const v = dogru + f; if (v > 0) secenek.add(v); }
        const liste = [...secenek].sort(() => Math.random() - .5);
        bs.innerHTML = `<div class="ay-ad">Start over<small>Baştan başla · veli için</small></div>
<p class="ay-veli">Bu işlem bu cihazdaki <b>bütün ilerlemeyi siler</b>: yıldızlar, pullar, açılan sayfalar, yazılış ve ana dil seçimi. Uygulama ilk açılıştaki gibi baştan başlar ve bu geri alınamaz.<br>Devam etmek için işlemi çözün:</p>
<div class="ay-carp">${a} × ${b} = ?</div>
<div class="ay-sec ay-cevap"></div>
${yanlis ? '<p class="ay-not ay-yanlis">Olmadı, yeni bir soru geldi.</p>' : ''}
<div class="ay-sec"><button type="button" class="ay-vazgec">Vazgeç / Cancel</button></div>`;
        const cevap = bs.querySelector('.ay-cevap');
        liste.forEach(v => {
          const d = document.createElement('button'); d.type = 'button'; d.textContent = v;
          d.addEventListener('click', () => { tik(); if (v === dogru) bastanBasla(); else veliSorusu(true); });
          cevap.appendChild(d);
        });
        bs.querySelector('.ay-vazgec').addEventListener('click', () => { tik(); ciz(); });
      }
      k.appendChild(bs);
    }
    ciz();
    o.addEventListener('click', e => { if (e.target === o) kapat(); });
    document.body.appendChild(o);
  }
  return { ac, DISLI };
})();
